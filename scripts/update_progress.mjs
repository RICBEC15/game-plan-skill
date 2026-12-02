#!/usr/bin/env node
// Makes the common changes to a game-plan progress.js file without hand-editing JSON,
// then runs check_progress.mjs on the result.
//
//   node update_progress.mjs <file> task <id> <todo|doing|done|blocked> [--note "…"] [--log "…"] [--next "…"]
//                                              [--ms <duration> | --minutes <n>] [--tokens <count>] [--attempts <n>]
//   node update_progress.mjs <file> measure <id> [--ms <duration> | --minutes <n>] [--tokens <count>] [--attempts <n>]
//   node update_progress.mjs <file> edit <id> [--title "…"] [--why "…"] [--done "…"]
//   node update_progress.mjs <file> revise --log "what the new version of the plan changes"
//
// assign and edit refuse a task that is already done: finished work is never rewritten.
//   node update_progress.mjs <file> assign <id> <haiku|sonnet|opus> <low|medium|high|xhigh|max> --note "why it changed"
//   node update_progress.mjs <file> next "what happens next"
//   node update_progress.mjs <file> log "diary entry"
//   node update_progress.mjs <file> apprentice <on|off>
//   node update_progress.mjs <file> adult <number> <ok|pending>
//   node update_progress.mjs <file> concept "name" "plain explanation" [--task <id>]
//   node update_progress.mjs <file> add <stage id> <new task id> "title" <model> <effort> --why "…" --done "…" [--note "…"] [--after <task id>]
//   node update_progress.mjs <file> later "idea kept for a later version"
//
// Every text is shown to the developer: plain words, their language.
// Removing or rewording tasks, and adding stages, is done by editing the file itself.

import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const MODELS = ['haiku', 'sonnet', 'opus'];
const EFFORTS = ['low', 'medium', 'high', 'xhigh', 'max'];
const STATUSES = ['todo', 'doing', 'done', 'blocked'];

function fail(message) {
  console.error('update_progress: ' + message);
  process.exit(2);
}

// ---------- arguments: positionals and --name "value" options ----------
const raw = process.argv.slice(2);
const pos = [];
const opt = {};
for (let i = 0; i < raw.length; i++) {
  if (raw[i].startsWith('--')) {
    const name = raw[i].slice(2);
    if (i + 1 >= raw.length) fail(`--${name} needs a value.`);
    opt[name] = raw[++i];
  } else {
    pos.push(raw[i]);
  }
}
const [file, command, ...args] = pos;
if (!file || !command) {
  fail('usage: node update_progress.mjs <file> <task|assign|next|log|apprentice|adult|concept> … (see the top of this script)');
}

// ---------- read ----------
let text;
try { text = readFileSync(file, 'utf8'); } catch (e) { fail(`cannot read ${file}: ${e.message}`); }
const a = text.indexOf('{');
const b = text.lastIndexOf('}');
if (!/^﻿?\s*window\.GAME_PLAN\s*=/.test(text) || a < 0 || b <= a) {
  fail('the file must start with "window.GAME_PLAN = {". Run check_progress.mjs to see what is wrong.');
}
let plan;
try { plan = JSON.parse(text.slice(a, b + 1)); } catch (e) {
  fail(`the file is not strict JSON (${e.message}). Fix it by hand, then run check_progress.mjs.`);
}

const today = (() => {
  const d = new Date();
  const two = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
})();

const allTasks = () => (Array.isArray(plan.milestones) ? plan.milestones : []).flatMap((m) => (Array.isArray(m.tasks) ? m.tasks : []));
function findTask(id) {
  const task = allTasks().find((k) => k.id === id);
  if (!task) fail(`no task with id "${id}". Known ids: ${allTasks().map((k) => k.id).join(', ')}`);
  return task;
}
function addLog(entry) {
  if (!Array.isArray(plan.log)) plan.log = [];
  plan.log.push({ date: today, text: entry });
}
function addNote(task, note) {
  task.notes = task.notes && task.notes.trim() ? task.notes.trim() + ' ' + note : note;
}
const oneOf = (value, allowed, what) => {
  if (!allowed.includes(value)) fail(`${what} must be one of: ${allowed.join(', ')} (got "${value ?? ''}").`);
  return value;
};
/**
 * Records how long the subagent ran and how many tokens it used, when given.
 * --ms takes the duration exactly as a completion notice reports it, so nobody has
 * to convert it by hand.
 */
function applyMeasures(task) {
  if (opt.ms !== undefined && opt.minutes !== undefined) fail('give --ms or --minutes, not both.');
  if (opt.ms !== undefined) {
    const ms = Number(opt.ms);
    if (!Number.isFinite(ms) || ms < 0) fail(`--ms must be a duration in milliseconds (got "${opt.ms}").`);
    task.minutes = Math.round(ms / 6000) / 10;
  }
  if (opt.minutes !== undefined) {
    const minutes = Number(opt.minutes);
    if (!Number.isFinite(minutes) || minutes < 0) fail(`--minutes must be a number, zero or more (got "${opt.minutes}").`);
    task.minutes = Math.round(minutes * 10) / 10;
  }
  if (opt.tokens !== undefined) {
    const tokens = Number(opt.tokens);
    if (!Number.isInteger(tokens) || tokens < 0) fail(`--tokens must be a whole number, zero or more (got "${opt.tokens}").`);
    task.tokens = tokens;
  }
  // How many times the task was run before it passed: evidence for re-planning.
  if (opt.attempts !== undefined) {
    const attempts = Number(opt.attempts);
    if (!Number.isInteger(attempts) || attempts < 1) fail(`--attempts must be a whole number, 1 or more (got "${opt.attempts}").`);
    task.attempts = attempts;
  }
  return opt.ms !== undefined || opt.minutes !== undefined || opt.tokens !== undefined || opt.attempts !== undefined;
}

// ---------- commands ----------
switch (command) {
  case 'task': {
    const task = findTask(args[0]);
    task.status = oneOf(args[1], STATUSES, 'status');
    if (opt.note) addNote(task, opt.note);
    if (task.status === 'blocked' && !(task.notes && task.notes.trim())) fail('a blocked task needs --note saying why.');
    applyMeasures(task);
    if (opt.log) addLog(opt.log);
    if (opt.next) plan.next = opt.next;
    break;
  }
  case 'measure': {
    const task = findTask(args[0]);
    if (!applyMeasures(task)) fail('measure needs --ms or --minutes, --tokens and/or --attempts.');
    break;
  }
  case 'edit': {
    // Rewording an open task, for a change of plan. Its id stays the same.
    const task = findTask(args[0]);
    if (task.status === 'done') fail(`task ${task.id} is already done: finished tasks are not reworded.`);
    if (opt.title === undefined && opt.why === undefined && opt.done === undefined) fail('edit needs at least one of --title, --why, --done.');
    for (const [option, field] of [['title', 'title'], ['why', 'why_model'], ['done', 'done_when']]) {
      if (opt[option] === undefined) continue;
      if (!opt[option].trim()) fail(`--${option} cannot be empty.`);
      task[field] = opt[option];
    }
    if (opt.note) addNote(task, opt.note);
    break;
  }
  case 'revise': {
    // An approved re-planning pass: the plan gets a new version number and a diary line.
    if (!opt.log) fail('revise needs --log saying, in plain words, what the new version changes.');
    plan.plan_version = (Number.isInteger(plan.plan_version) && plan.plan_version >= 1 ? plan.plan_version : 1) + 1;
    addLog(opt.log);
    break;
  }
  case 'assign': {
    const task = findTask(args[0]);
    const model = oneOf(args[1], MODELS, 'model');
    const effort = oneOf(args[2], EFFORTS, 'effort');
    if (!opt.note) fail('assign needs --note saying why the model or effort changed.');
    if (task.status === 'done') fail(`task ${task.id} is already done: finished tasks keep the model and effort they were built with.`);
    task.model = model;
    task.effort = effort;
    addNote(task, opt.note);
    if (opt.log) addLog(opt.log);
    break;
  }
  case 'next':
    if (!args[0]) fail('next needs the sentence to show.');
    plan.next = args[0];
    break;
  case 'log':
    if (!args[0]) fail('log needs the diary text.');
    addLog(args[0]);
    break;
  case 'apprentice':
    plan.apprentice = oneOf(args[0], ['on', 'off'], 'apprentice') === 'on';
    break;
  case 'adult': {
    const list = Array.isArray(plan.adult) ? plan.adult : [];
    const n = Number(args[0]);
    if (!Number.isInteger(n) || n < 1 || n > list.length) fail(`adult needs a number from 1 to ${list.length}.`);
    list[n - 1].status = oneOf(args[1], ['ok', 'pending'], 'adult status');
    break;
  }
  case 'concept': {
    if (!args[0] || !args[1]) fail('concept needs a name and a plain explanation.');
    if (!Array.isArray(plan.concepts)) plan.concepts = [];
    const entry = { name: args[0], explained: args[1] };
    if (opt.task) entry.task = findTask(opt.task).id;
    const existing = plan.concepts.findIndex((c) => c && c.name === entry.name);
    if (existing === -1) plan.concepts.push(entry); else plan.concepts[existing] = entry;
    break;
  }
  case 'add': {
    const [stageId, taskId, title, model, effort] = args;
    const stages = Array.isArray(plan.milestones) ? plan.milestones : [];
    const stage = stages.find((m) => m.id === stageId);
    if (!stage) fail(`no stage with id "${stageId ?? ''}". Known ids: ${stages.map((m) => m.id).join(', ')}`);
    if (!taskId || !title) fail('add needs a stage id, a new task id and a title.');
    if (allTasks().some((k) => k.id === taskId)) fail(`the task id "${taskId}" is already used.`);
    oneOf(model, MODELS, 'model');
    oneOf(effort, EFFORTS, 'effort');
    if (!opt.why || !opt.done) fail('add needs --why (why this helper) and --done (what the developer sees when it works).');
    const task = { id: taskId, title, model, effort, status: 'todo', why_model: opt.why, done_when: opt.done, notes: opt.note || '' };
    if (!Array.isArray(stage.tasks)) stage.tasks = [];
    if (opt.after) {
      const at = stage.tasks.findIndex((k) => k.id === opt.after);
      if (at === -1) fail(`--after: no task "${opt.after}" in stage ${stageId}.`);
      stage.tasks.splice(at + 1, 0, task);
    } else {
      stage.tasks.push(task);
    }
    if (opt.log) addLog(opt.log);
    break;
  }
  case 'later':
    if (!args[0]) fail('later needs the idea to keep.');
    if (!Array.isArray(plan.later)) plan.later = [];
    plan.later.push(args[0]);
    break;
  default:
    fail(`unknown command "${command}". Commands: task, measure, assign, edit, next, log, apprentice, adult, concept, add, later, revise.`);
}

// ---------- write and check ----------
plan.updated = today;
writeFileSync(file, 'window.GAME_PLAN = ' + JSON.stringify(plan, null, 2) + ';\n', 'utf8');

const checker = join(dirname(fileURLToPath(import.meta.url)), 'check_progress.mjs');
const result = spawnSync(process.execPath, [checker, file], { stdio: 'inherit' });
process.exit(result.status ?? 1);
