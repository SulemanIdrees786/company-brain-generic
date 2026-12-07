#!/usr/bin/env node
// Literal per-ID coverage check. Ranges and prose summaries hide the one ID that is missing.
// Usage:
//   node trace-check.js <requirements.md> <target.md>           every requirement ID appears literally in target
//   node trace-check.js <requirements.md> <trace.md> --trace    every ID has a trace row with a UOW and a test
//   node trace-check.js <requirements.md> --ac                  every requirement row has acceptance criteria (AC column)
// Requirement IDs = first cell of each table row in requirements.md (R1, REQ-001, AUTH-03 ...).
// A trace row whose Status cell starts with "dropped" or "deferred" needs no UOW/test (cite the ADR there);
// in --ac mode the same holds for requirement rows with status dropped / deferred / exists.
// Exit 0 = PASS, 1 = FAIL.
const fs = require('fs');

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const [reqFile, targetFile] = args;
const traceMode = process.argv.includes('--trace');
const acMode = process.argv.includes('--ac');
if (!reqFile || (!targetFile && !acMode)) { console.log('FAIL: usage: trace-check.js <requirements.md> <target.md> [--trace] | <requirements.md> --ac'); process.exit(1); }
for (const f of acMode ? [reqFile] : [reqFile, targetFile]) if (!fs.existsSync(f)) { console.log('FAIL: no such file: ' + f); process.exit(1); }

const ID = /^[A-Z][A-Z0-9]*-?\d+$/;
const cells = (line) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim().replace(/\*\*/g, ''));
const rows = (text) => text.split(/\r?\n/).filter((l) => /^\s*\|/.test(l) && !/^\s*\|[\s:|-]+\|\s*$/.test(l)).map(cells);
const empty = (v) => !v || v === '-' || v === '—';

const reqRows = rows(fs.readFileSync(reqFile, 'utf8'));
const ids = [...new Set(reqRows.map((c) => c[0]).filter((c) => ID.test(c)))];
if (ids.length === 0) { console.log(`FAIL: no requirement IDs found in the first table column of ${reqFile}`); process.exit(1); }

if (acMode) {
  const header = reqRows.find((c) => !ID.test(c[0])) || [];
  const h = header.map((x) => x.toLowerCase());
  const cA = h.findIndex((x) => x === 'ac' || x.startsWith('acceptance'));
  const cS = h.findIndex((x) => x.startsWith('status'));
  if (cA < 0) { console.log('FAIL: requirements table needs an AC column, header was: ' + header.join(' | ')); process.exit(1); }
  const miss = reqRows.filter((c) => ID.test(c[0]) && !(cS >= 0 && /^(dropped|deferred|exists)/i.test(c[cS] || '')) && empty(c[cA])).map((c) => c[0]);
  console.log(`checked: ${ids.length} requirement IDs for acceptance criteria in ${reqFile}`);
  for (const m of miss) console.log(`MISSING ${m}: no acceptance criteria`);
  console.log(miss.length ? `FAIL (${miss.length})` : 'PASS');
  process.exit(miss.length ? 1 : 0);
}

const target = fs.readFileSync(targetFile, 'utf8');
const problems = [];

if (!traceMode) {
  for (const id of ids) {
    const re = new RegExp(`(^|[^A-Za-z0-9-])${id}([^A-Za-z0-9]|$)`, 'm');
    if (!re.test(target)) problems.push(`${id}: not in ${targetFile}`);
  }
} else {
  const tr = rows(target);
  const header = (tr[0] || []).map((h) => h.toLowerCase());
  const col = (name) => header.findIndex((h) => h.startsWith(name));
  const [cU, cT, cS] = [col('uow'), col('test'), col('status')];
  if (cU < 0 || cT < 0) { console.log('FAIL: trace table needs UOW and Tests columns, header was: ' + (tr[0] || []).join(' | ')); process.exit(1); }
  for (const id of ids) {
    const mine = tr.slice(1).filter((c) => c[0] === id);
    if (mine.length === 0) { problems.push(`${id}: no trace row`); continue; }
    for (const c of mine) {
      if (cS >= 0 && /^(dropped|deferred)/i.test(c[cS] || '')) continue;
      if (empty(c[cU])) problems.push(`${id}: no UOW`);
      if (empty(c[cT])) problems.push(`${id}: no test`);
    }
  }
}

console.log(`checked: ${ids.length} requirement IDs against ${targetFile}${traceMode ? ' (trace mode)' : ''}`);
for (const p of problems) console.log('MISSING ' + p);
console.log(problems.length ? `FAIL (${problems.length})` : 'PASS');
process.exit(problems.length ? 1 : 0);
