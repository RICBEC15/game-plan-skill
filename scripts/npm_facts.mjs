#!/usr/bin/env node
// Today's facts for npm packages, read from the registry. Read-only: installs nothing.
//
//   node npm_facts.mjs <package> [<package> ...]
//
// For each package: the latest version and its age, the licence, the official site,
// whether it supports the Node.js installed here, and which version to pin (the
// newest stable one that is at least two weeks old).

import { execFileSync } from 'node:child_process';

const MIN_AGE_DAYS = 14;
const NAME = /^(@[a-z0-9][a-z0-9._~-]*\/)?[a-z0-9][a-z0-9._~-]*$/;
const DAY = 24 * 60 * 60 * 1000;
const now = Date.now();
const day = (iso) => String(iso).slice(0, 10);
const ageDays = (iso) => Math.floor((now - new Date(iso).getTime()) / DAY);

const packages = process.argv.slice(2);
if (!packages.length) {
  console.error('usage: node npm_facts.mjs <package> [<package> ...]');
  process.exit(2);
}

// ---------- a small reader of Node version ranges ("engines") ----------
const parseVersion = (text) => {
  const m = /^v?(\d+)(?:\.(\d+|x|\*))?(?:\.(\d+|x|\*))?/.exec(text.trim());
  if (!m) return null;
  const num = (s) => (s === undefined || s === 'x' || s === '*' ? null : Number(s));
  return [Number(m[1]), num(m[2]), num(m[3])];
};
const compare = (a, b) => {
  for (let i = 0; i < 3; i++) {
    const d = (a[i] ?? 0) - (b[i] ?? 0);
    if (d !== 0) return d;
  }
  return 0;
};
/** true, false, or null when the comparator is of a kind this script does not read. */
function matches(version, comparator) {
  const m = /^(>=|<=|>|<|=|\^|~)?\s*(.+)$/.exec(comparator.trim());
  if (!m) return null;
  if (m[2] === '*' || m[2] === 'x') return true;
  const wanted = parseVersion(m[2]);
  if (!wanted) return null;
  const [major, minor, patch] = wanted;
  const floor = [major, minor ?? 0, patch ?? 0];
  switch (m[1] || '') {
    case '>=': return compare(version, floor) >= 0;
    case '>': return compare(version, floor) > 0;
    case '<=': return compare(version, floor) <= 0;
    case '<': return compare(version, floor) < 0;
    case '^': return major === 0
      ? version[0] === 0 && version[1] === (minor ?? 0) && compare(version, floor) >= 0
      : version[0] === major && compare(version, floor) >= 0;
    case '~': return version[0] === major && (minor === null || version[1] === minor) && compare(version, floor) >= 0;
    default:
      return version[0] === major && (minor === null || version[1] === minor) && (patch === null || version[2] === patch);
  }
}
function supportsNode(range) {
  const mine = parseVersion(process.version);
  let unknown = false;
  for (const alternative of String(range).split('||')) {
    const parts = alternative.trim().replace(/(>=|<=|>|<|=)\s+/g, '$1').split(/\s+/).filter(Boolean);
    if (!parts.length) return true;
    const results = parts.map((p) => matches(mine, p));
    if (results.includes(null)) { unknown = true; continue; }
    if (results.every(Boolean)) return true;
  }
  return unknown ? null : false;
}

// ---------- the registry ----------
function view(name) {
  // On Windows npm is a .cmd file, which needs a shell; the name was checked against NAME first.
  const windows = process.platform === 'win32';
  const out = execFileSync(windows ? 'npm.cmd' : 'npm',
    ['view', name, 'version', 'license', 'engines', 'homepage', 'time', '--json'],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], shell: windows, maxBuffer: 64 * 1024 * 1024 });
  return JSON.parse(out);
}

let problems = 0;
for (const name of packages) {
  console.log(name);
  if (!NAME.test(name)) {
    console.log('  not a valid package name; check the spelling letter by letter.\n');
    problems++;
    continue;
  }
  let info;
  try {
    info = view(name);
  } catch (e) {
    const text = String((e && e.stderr) || (e && e.message) || e);
    console.log(/E404|404 Not Found/.test(text)
      ? '  not found on the npm registry; check the name letter by letter.\n'
      : '  could not read the registry (no network, or npm missing): ' + text.split('\n')[0] + '\n');
    problems++;
    continue;
  }
  const latest = info.version;
  const time = info.time || {};
  const published = time[latest];
  const age = published ? ageDays(published) : null;
  console.log(`  latest:  ${latest}` + (published ? ` (published ${day(published)}, ${age} days ago)` : ' (date not verified)'));
  if (age !== null && age > 730) {
    console.log(`  note:    no release for ${Math.floor(age / 365)} years; check whether it is still maintained`);
  }
  console.log(`  licence: ${info.license || 'not stated'}`);
  console.log(`  site:    ${info.homepage || 'not stated'}`);

  const range = info.engines && info.engines.node;
  if (!range) {
    console.log('  node:    no requirement stated');
  } else {
    const ok = supportsNode(range);
    const verdict = ok === true ? `includes the installed ${process.version}`
      : ok === false ? `DOES NOT include the installed ${process.version}: not a candidate on this computer`
        : `could not be read automatically; compare with ${process.version} by hand`;
    console.log(`  node:    ${range} -> ${verdict}`);
    if (ok === false) problems++;
  }

  if (age === null) {
    console.log(`  pin:     ${latest} (date not verified: write "date not verified" in the plan)`);
  } else if (age >= MIN_AGE_DAYS) {
    console.log(`  pin:     ${latest}`);
  } else {
    const major = String(latest).split('.')[0];
    const older = Object.entries(time)
      .filter(([v, d]) => /^\d+\.\d+\.\d+$/.test(v) && v.split('.')[0] === major && ageDays(d) >= MIN_AGE_DAYS)
      .sort((a, b) => new Date(b[1]) - new Date(a[1]))[0];
    console.log(older
      ? `  pin:     ${older[0]} (published ${day(older[1])}); the latest is only ${age} days old`
      : `  pin:     ${latest}, with care: it is only ${age} days old and this major has no older version`);
  }
  console.log('');
}
process.exit(problems ? 1 : 0);
