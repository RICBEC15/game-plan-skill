#!/usr/bin/env node
// Checks a game-plan progress.js file and prints where the project stands, what the
// work has cost so far and a forecast for what is left.
//
//   node check_progress.mjs [path/to/progress.js]
//   node check_progress.mjs [path/to/progress.js] --evidence
//   node check_progress.mjs --forecast haiku=2 sonnet=11 opus=6
//   node check_progress.mjs path/to/progress.js --forecast sonnet=2
//
// --evidence adds what a re-planning pass needs: how every finished task went
// against the typical ranges, and what that suggests for the tasks still open.
// --forecast with no file forecasts a plan from its task counts, for use while the
// plan is still being written. With a file it says what those tasks would add to the
// project, using the project's own measurements where it has enough of them.
//
// Exit code 0: the file is usable (warnings may still be printed).
// Exit code 1: the dashboard would be wrong or empty; fix the errors listed.

import { readFileSync } from 'node:fs';

const MODELS = ['haiku', 'sonnet', 'opus'];
const EFFORTS = ['low', 'medium', 'high', 'xhigh', 'max'];
const STATUSES = ['todo', 'doing', 'done', 'blocked'];
const DEFAULT_EFFORT = { haiku: 'low', sonnet: 'medium', opus: 'high' };

// What one subagent task typically takes, measured on two real small games.
// Keep these numbers identical to FORECAST_DEFAULTS in assets/dashboard.html.
const FORECAST_DEFAULTS = {
  haiku: { minutes: [0.5, 1.5], tokens: [90000, 110000] },
  sonnet: { minutes: [2, 7], tokens: [100000, 170000] },
  opus: { minutes: [4, 12], tokens: [160000, 230000] },
};
// A project's own measurements replace the defaults for a model once it has this many.
const OWN_SAMPLES_NEEDED = 3;

const minutesText = (lo, hi) => {
  const a = Math.max(1, Math.round(lo));
  const b = Math.max(a, Math.round(hi));
  const hours = b >= 90 ? ` (about ${(lo / 60).toFixed(1)}-${(hi / 60).toFixed(1)} h)` : '';
  return `${a}-${b} min${hours}`;
};
// Two decimals for small amounts, so one task does not read "0.1-0.1M".
const tokensText = (lo, hi) => {
  const digits = hi < 5e5 ? 2 : 1;
  return `${(lo / 1e6).toFixed(digits)}-${(hi / 1e6).toFixed(digits)}M tokens`;
};

/** Sum the per-task ranges over a list of models. */
function forecast(models, rates) {
  const total = { minutes: [0, 0], tokens: [0, 0], count: 0 };
  for (const m of models) {
    const r = rates[m];
    if (!r) continue;
    total.count += 1;
    total.minutes[0] += r.minutes[0];
    total.minutes[1] += r.minutes[1];
    total.tokens[0] += r.tokens[0];
    total.tokens[1] += r.tokens[1];
  }
  return total;
}

const cliArgs = process.argv.slice(2);
const wantsEvidence = cliArgs.includes('--evidence');
const wantsForecast = cliArgs.includes('--forecast');
// With --forecast, an argument with "=" is a task count, never the file.
const givenFile = cliArgs.find((arg) => !arg.startsWith('--') && !(wantsForecast && arg.includes('=')));

/** Read "haiku=2 sonnet=11" from the command line; exit with a usage line on anything else. */
function readCounts() {
  const counts = {};
  for (const arg of cliArgs) {
    if (arg.startsWith('--') || arg === givenFile) continue;
    const m = /^(haiku|sonnet|opus)=(\d+)$/.exec(arg);
    if (!m) {
      console.error(`check_progress: cannot read "${arg}". Use: --forecast haiku=2 sonnet=11 opus=6`);
      process.exit(2);
    }
    counts[m[1]] = (counts[m[1]] || 0) + Number(m[2]);
  }
  const models = MODELS.flatMap((m) => Array(counts[m] || 0).fill(m));
  if (!models.length) {
    console.error('check_progress: give at least one count, for example: --forecast sonnet=5 opus=2');
    process.exit(2);
  }
  return { counts, models };
}
const added = wantsForecast ? readCounts() : null;

// ---------- forecast from counts, before any file exists ----------
if (added && !givenFile) {
  const { counts, models } = added;
  const f = forecast(models, FORECAST_DEFAULTS);
  console.log(`Forecast for ${f.count} ${f.count === 1 ? 'task' : 'tasks'} (${MODELS.map((m) => `${m} ${counts[m] || 0}`).join(', ')}):`);
  console.log(`  ${minutesText(...f.minutes)} of subagent work, ${tokensText(...f.tokens)}.`);
  const perTask = (m) => {
    const r = FORECAST_DEFAULTS[m];
    return `${m} ${r.minutes.join('-')} min and ${(r.tokens[0] / 1e6).toFixed(2)}-${(r.tokens[1] / 1e6).toFixed(2)}M tokens`;
  };
  console.log('  Per task: ' + MODELS.map(perTask).join('; ') + '.');
  console.log('  Subagents only: the main session that briefs, verifies and talks to the developer is extra.');
  process.exit(0);
}

const file = givenFile || 'game-plan/progress.js';
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const filled = (v) => typeof v === 'string' && v.trim().length > 0;

function finish(summary) {
  if (summary) console.log(summary);
  if (warnings.length) {
    console.log(`\nWarnings (${warnings.length}):`);
    for (const w of warnings) console.log('  - ' + w);
  }
  if (errors.length) {
    console.log(`\nErrors (${errors.length}):`);
    for (const e of errors) console.log('  - ' + e);
    console.log('\nResult: NOT OK');
    process.exit(1);
  }
  console.log('\nResult: OK');
  process.exit(0);
}

// ---------- read and parse ----------
let text;
try {
  text = readFileSync(file, 'utf8');
} catch (e) {
  err(`Cannot read ${file}: ${e.message}`);
  finish();
}

const body = text.replace(/^﻿/, '').trim();
const prefix = /^window\.GAME_PLAN\s*=\s*/;
if (!prefix.test(body)) {
  err('The file must start with: window.GAME_PLAN = {');
  finish();
}
const json = body.replace(prefix, '').replace(/;\s*$/, '');

let plan;
try {
  plan = JSON.parse(json);
} catch (e) {
  const m = /position (\d+)/.exec(e.message);
  let where = '';
  if (m) {
    const offset = body.length - body.replace(prefix, '').length + Number(m[1]);
    const line = body.slice(0, offset).split('\n').length;
    where = ` (around line ${line})`;
  }
  err(`The value is not strict JSON${where}: ${e.message}. Use double quotes, no comments, no trailing commas.`);
  finish();
}

if (plan === null || typeof plan !== 'object' || Array.isArray(plan)) {
  err('window.GAME_PLAN must be an object.');
  finish();
}

// ---------- top level ----------
if (plan.schema !== 1) err('"schema" must be 1.');
if (!filled(plan.language)) err('"language" is missing (for example "it" or "en").');
if (!/^\d{4}-\d{2}-\d{2}$/.test(plan.updated || '')) err('"updated" must be a date written as YYYY-MM-DD.');
if (typeof plan.apprentice !== 'boolean') err('"apprentice" must be true or false.');
if (plan.plan_version !== undefined && !(Number.isInteger(plan.plan_version) && plan.plan_version >= 1)) {
  err(`"plan_version" must be a whole number, 1 or more (found ${JSON.stringify(plan.plan_version)}).`);
}
if (!plan.game || !filled(plan.game.title)) err('"game.title" is missing.');
if (!plan.game || !filled(plan.game.pitch)) warn('"game.pitch" is empty: the dashboard has no one-sentence description of the game.');
if (!filled(plan.next)) warn('"next" is empty: the dashboard cannot say what happens next.');
if (plan.developer && filled(plan.developer.name) && /\s/.test(plan.developer.name.trim())) {
  warn('"developer.name" contains a space. It should be a nickname only, never a full name.');
}

// ---------- stack, assumptions, adult ----------
const list = (v, name) => {
  if (v === undefined) return [];
  if (!Array.isArray(v)) { err(`"${name}" must be a list.`); return []; }
  return v;
};

list(plan.stack, 'stack').forEach((s, i) => {
  const at = `stack[${i}]${s && s.name ? ` (${s.name})` : ''}`;
  if (!s || !filled(s.name)) err(`${at}: "name" is missing.`);
  if (!s || !filled(s.role)) err(`${at}: "role" is missing (what it does in the game, in plain words).`);
  if (!s || !filled(s.why)) err(`${at}: "why" is missing (why it was chosen, in plain words).`);
  if (s && filled(s.url) && !/^https:\/\//.test(s.url)) err(`${at}: "url" must start with https://`);
});
if (!list(plan.stack, 'stack').length) warn('"stack" is empty: the dashboard shows no tools.');

list(plan.assumptions, 'assumptions').forEach((a, i) => {
  if (!a || !filled(a.text)) err(`assumptions[${i}]: "text" is missing.`);
  if (!a || !filled(a.why)) err(`assumptions[${i}]: "why" is missing. Every assumption is explained.`);
});

list(plan.adult, 'adult').forEach((a, i) => {
  if (!a || !filled(a.text)) err(`adult[${i}]: "text" is missing.`);
  if (!a || !['pending', 'ok'].includes(a.status)) err(`adult[${i}]: "status" must be "pending" or "ok".`);
});

list(plan.later, 'later');
list(plan.concepts, 'concepts').forEach((c, i) => {
  if (!c || !filled(c.name) || !filled(c.explained)) err(`concepts[${i}]: "name" and "explained" are both needed.`);
});
list(plan.log, 'log').forEach((e, i) => {
  if (!e || !filled(e.text)) err(`log[${i}]: "text" is missing.`);
  if (!e || !/^\d{4}-\d{2}-\d{2}$/.test(e.date || '')) err(`log[${i}]: "date" must be written as YYYY-MM-DD.`);
});

// ---------- stages and tasks ----------
const stages = list(plan.milestones, 'milestones');
if (!stages.length) err('"milestones" is missing or empty: there is no plan to show.');

const seen = new Set();
const tasks = [];
stages.forEach((m, i) => {
  const at = `milestones[${i}]${m && m.id ? ` (${m.id})` : ''}`;
  if (!m || !filled(m.id)) err(`${at}: "id" is missing.`);
  else if (seen.has(m.id)) err(`${at}: the id "${m.id}" is used twice.`);
  else seen.add(m.id);
  if (!m || !filled(m.title)) err(`${at}: "title" is missing.`);
  if (!m || !filled(m.goal)) err(`${at}: "goal" is missing (what the developer can play or see at the end).`);
  const ts = m && Array.isArray(m.tasks) ? m.tasks : [];
  if (!ts.length) err(`${at}: has no tasks.`);
  if (ts.length > 7) warn(`${at}: ${ts.length} tasks. Stages with more than 6 build tasks feel endless; consider splitting the stage.`);
  if (i === 0 && ts.length > 5) warn(`${at}: the first stage should be the smallest playable thing.`);

  ts.forEach((k, j) => {
    const kt = `${at} task ${k && k.id ? k.id : j + 1}`;
    if (!k || typeof k !== 'object') { err(`${kt}: is not an object.`); return; }
    if (!filled(k.id)) err(`${kt}: "id" is missing.`);
    else if (seen.has(k.id)) err(`${kt}: the id "${k.id}" is used twice.`);
    else seen.add(k.id);
    if (!filled(k.title)) err(`${kt}: "title" is missing.`);
    if (!MODELS.includes(k.model)) err(`${kt}: "model" must be one of ${MODELS.join(', ')} (found ${JSON.stringify(k.model)}).`);
    if (!EFFORTS.includes(k.effort)) err(`${kt}: "effort" must be one of ${EFFORTS.join(', ')} (found ${JSON.stringify(k.effort)}).`);
    if (!STATUSES.includes(k.status)) err(`${kt}: "status" must be one of ${STATUSES.join(', ')} (found ${JSON.stringify(k.status)}).`);
    if (!filled(k.why_model)) err(`${kt}: "why_model" is missing. Every model choice is explained.`);
    if (!filled(k.done_when)) err(`${kt}: "done_when" is missing. Every task says how to tell it works.`);
    if (k.minutes !== undefined && !(typeof k.minutes === 'number' && Number.isFinite(k.minutes) && k.minutes >= 0)) {
      err(`${kt}: "minutes" must be a number of minutes, zero or more (found ${JSON.stringify(k.minutes)}).`);
    }
    if (k.tokens !== undefined && !(Number.isInteger(k.tokens) && k.tokens >= 0)) {
      err(`${kt}: "tokens" must be a whole number, zero or more (found ${JSON.stringify(k.tokens)}).`);
    }
    if (k.attempts !== undefined && !(Number.isInteger(k.attempts) && k.attempts >= 1)) {
      err(`${kt}: "attempts" must be a whole number, 1 or more (found ${JSON.stringify(k.attempts)}).`);
    }

    if (filled(k.title) && k.title.length > 70) warn(`${kt}: the title is ${k.title.length} characters long; keep it under 70.`);
    for (const f of ['why_model', 'done_when']) {
      if (filled(k[f]) && k[f].length > 170) warn(`${kt}: "${f}" is long (${k[f].length} characters). One plain sentence is enough.`);
    }
    if (k.model === 'haiku' && ['high', 'xhigh', 'max'].includes(k.effort)) {
      warn(`${kt}: haiku at ${k.effort} effort usually means the task is not simple. Consider sonnet / medium.`);
    }
    if (k.model === 'opus' && k.effort === 'low') {
      warn(`${kt}: opus at low effort usually means the task does not need opus. Consider sonnet.`);
    }
    if (['xhigh', 'max'].includes(k.effort) && !filled(k.notes) && k.status === 'todo') {
      warn(`${kt}: ${k.effort} effort is planned up front. It is meant for escalation after a failure or for one very hard problem; say why in "notes".`);
    }
    if (k.status === 'blocked' && !filled(k.notes)) warn(`${kt}: is blocked but "notes" does not say why.`);
    tasks.push({ ...k, stage: m && m.id });
  });
});

// ---------- whole-plan checks ----------
const count = (pred) => tasks.filter(pred).length;
const total = tasks.length;
const byModel = Object.fromEntries(MODELS.map((m) => [m, count((k) => k.model === m)]));

if (total >= 6) {
  for (const m of MODELS) {
    if (byModel[m] === total) warn(`Every task is assigned to ${m}. Check the plan against the sanity checks in model-effort-guide.md.`);
  }
  if (byModel.opus / total > 0.5) warn(`${byModel.opus} of ${total} tasks are opus. Split the hard decision from the routine work so lighter models can do the typing.`);
  if (byModel.haiku / total > 0.6) warn(`${byModel.haiku} of ${total} tasks are haiku. Hard parts may be hiding inside tasks that only look simple.`);
}

const doing = tasks.filter((k) => k.status === 'doing');
if (doing.length > 1) warn(`${doing.length} tasks are "doing" at once (${doing.map((k) => k.id).join(', ')}). Fine if they run in parallel on different files.`);

const firstOpen = tasks.findIndex((k) => k.status !== 'done');
if (firstOpen !== -1 && tasks.slice(firstOpen).some((k) => k.status === 'done')) {
  warn('Some tasks are done after one that is not. Fine if intended; otherwise check the statuses.');
}

// ---------- cost so far and forecast ----------
const measured = tasks.filter((k) => k.status === 'done' && typeof k.minutes === 'number' && Number.isInteger(k.tokens));
const rates = {};
const ownModels = [];
for (const m of MODELS) {
  const own = measured.filter((k) => k.model === m);
  if (own.length >= OWN_SAMPLES_NEEDED) {
    rates[m] = {
      minutes: [Math.min(...own.map((k) => k.minutes)), Math.max(...own.map((k) => k.minutes))],
      tokens: [Math.min(...own.map((k) => k.tokens)), Math.max(...own.map((k) => k.tokens))],
    };
    ownModels.push(m);
  } else {
    rates[m] = FORECAST_DEFAULTS[m];
  }
}
const open = tasks.filter((k) => k.status !== 'done' && MODELS.includes(k.model));
const nextStageId = open.length ? open[0].stage : null;
const nextStageTasks = open.filter((k) => k.stage === nextStageId);

// ---------- summary ----------
const done = count((k) => k.status === 'done');
const blocked = tasks.filter((k) => k.status === 'blocked');
const nextTodo = tasks.find((k) => k.status === 'todo');
const pendingAdult = (Array.isArray(plan.adult) ? plan.adult : []).filter((a) => a && a.status === 'pending');
const show = (k) => `${k.id} "${k.title}" (${k.model} / ${k.effort})`;

const lines = [];
lines.push(`${plan.game && plan.game.title ? plan.game.title : '(no title)'} — ${file}`);
lines.push(`Progress: ${done} of ${total} tasks done, ${stages.length} stages.`);
lines.push(`Models: ${MODELS.map((m) => `${m} ${byModel[m]}`).join(', ')}.`);
const offDefault = count((k) => MODELS.includes(k.model) && k.effort !== DEFAULT_EFFORT[k.model]);
lines.push(`Effort: ${EFFORTS.map((e) => `${e} ${count((k) => k.effort === e)}`).join(', ')} (${offDefault} away from the model's default).`);
lines.push(`Apprentice mode: ${plan.apprentice ? 'on' : 'off'}.`);
if (doing.length) lines.push(`In progress: ${doing.map(show).join('; ')}`);
if (blocked.length) lines.push(`Blocked: ${blocked.map(show).join('; ')}`);
if (nextTodo) lines.push(`Next to start: ${show(nextTodo)}`);
if (total && done === total) lines.push('Every task is done.');
if (pendingAdult.length) lines.push(`Waiting for an adult: ${pendingAdult.map((a) => a.text).join(' | ')}`);

if (measured.length) {
  const spentMin = measured.reduce((s, k) => s + k.minutes, 0);
  const spentTok = measured.reduce((s, k) => s + k.tokens, 0);
  const unmeasured = done - measured.length;
  const missing = unmeasured === 1 ? '1 done task has no measurement' : `${unmeasured} done tasks have no measurement`;
  lines.push(`Measured so far: ${Math.round(spentMin)} min and ${(spentTok / 1e6).toFixed(2)}M tokens over ${measured.length} tasks${unmeasured > 0 ? ` (${missing})` : ''}.`);
} else if (done > 0) {
  lines.push('Measured so far: nothing recorded. Record each finished task with: task <id> done --ms <duration> --tokens <count>.');
}
if (open.length) {
  if (nextStageTasks.length && nextStageTasks.length < open.length) {
    const f = forecast(nextStageTasks.map((k) => k.model), rates);
    lines.push(`Forecast, rest of stage ${nextStageId} (${f.count} tasks): ${minutesText(...f.minutes)}, ${tokensText(...f.tokens)}.`);
  }
  const f = forecast(open.map((k) => k.model), rates);
  lines.push(`Forecast, everything left (${f.count} tasks): ${minutesText(...f.minutes)}, ${tokensText(...f.tokens)}.`);
  lines.push(`Forecast basis: ${ownModels.length ? `this project's own measurements for ${ownModels.join(', ')}; ` : ''}typical values for ${MODELS.filter((m) => !ownModels.includes(m)).join(', ') || 'none'}. Subagents only: the main session's work is extra.`);
}
if (added) {
  const extra = forecast(added.models, rates);
  const after = forecast([...open.map((k) => k.model), ...added.models], rates);
  const what = MODELS.filter((m) => added.counts[m]).map((m) => `${m} ${added.counts[m]}`).join(', ');
  lines.push(`If ${extra.count === 1 ? '1 task is' : `${extra.count} tasks are`} added (${what}): ${minutesText(...extra.minutes)} and ${tokensText(...extra.tokens)} more. Everything left would then be ${after.count} tasks: ${minutesText(...after.minutes)}, ${tokensText(...after.tokens)}.`);
}

// ---------- evidence for a re-planning pass ----------
if (wantsEvidence) {
  const finished = tasks.filter((k) => k.status === 'done' && MODELS.includes(k.model));
  const signals = [];
  lines.push('');
  lines.push(`Evidence for re-planning (plan version ${plan.plan_version || 1}):`);
  lines.push(`Finished tasks (${finished.length}):`);
  for (const k of finished) {
    const typical = FORECAST_DEFAULTS[k.model].minutes;
    const attempts = k.attempts || 1;
    let timing = 'not measured';
    if (typeof k.minutes === 'number') {
      const where = k.minutes < typical[0] ? 'under' : k.minutes > typical[1] ? 'over' : 'within';
      timing = `${k.minutes} min (${where} the typical ${typical[0]}-${typical[1]})`;
      if (where === 'over') signals.push(`${k.id} ran over the typical time for ${k.model}: tasks like it may need splitting.`);
      if (where === 'under' && k.model !== 'haiku') signals.push(`${k.id} finished under the typical time for ${k.model}: tasks like it may be small enough to merge, or to go one step lighter.`);
    }
    const tokens = Number.isInteger(k.tokens) ? `${(k.tokens / 1e6).toFixed(2)}M tokens` : 'tokens not measured';
    lines.push(`  ${k.id}  ${k.model}/${k.effort}  ${timing}, ${tokens}, attempts ${attempts}${filled(k.notes) ? `\n      notes: ${k.notes}` : ''}`);
    if (attempts > 1) signals.push(`${k.id} needed ${attempts} attempts at ${k.model}/${k.effort}: tasks like it may need one step more.`);
  }
  for (const m of MODELS) {
    const mine = finished.filter((k) => k.model === m);
    if (!mine.length) continue;
    const firstTime = mine.filter((k) => (k.attempts || 1) === 1).length;
    lines.push(`  ${m}: ${mine.length} finished, ${firstTime} at the first attempt.`);
  }
  const openAll = tasks.filter((k) => k.status !== 'done');
  const mix = {};
  for (const k of openAll) mix[`${k.model}/${k.effort}`] = (mix[`${k.model}/${k.effort}`] || 0) + 1;
  lines.push(`Open tasks (${openAll.length}): ${Object.entries(mix).map(([key, n]) => `${key} ${n}`).join(', ') || 'none'}.`);
  for (const k of openAll) lines.push(`  ${k.id}  ${k.model}/${k.effort}  ${k.title}`);
  lines.push('Signals from the measurements:');
  if (signals.length) for (const s of signals) lines.push(`  - ${s}`);
  else lines.push('  - none: the finished tasks ran inside the typical ranges, at the first attempt.');
  lines.push('The measurements are only part of the evidence: add the review report, the notes above and what the developer said after playing.');
}

finish(lines.join('\n'));
