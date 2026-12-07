#!/usr/bin/env node
// Deterministic repo scan for company-dlc Discovery. Read-only; prints markdown to stdout.
// Usage: node scan-repo.js <repo> [--since <git-hash>]
//   no --since : stack, structure, tests, migrations, CI, mode hint
//   --since    : only the files changed since that commit, grouped by top folder (for a cheap refresh)
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const repo = path.resolve(process.argv[2] || '');
const sinceIdx = process.argv.indexOf('--since');
const since = sinceIdx > 0 ? process.argv[sinceIdx + 1] : null;
if (!process.argv[2] || !fs.existsSync(repo)) { console.error('FAIL: no such repo: ' + repo); process.exit(1); }

const git = (...a) => { try { return execFileSync('git', ['-C', repo, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
const head = git('rev-parse', '--short', 'HEAD');
const branch = git('rev-parse', '--abbrev-ref', 'HEAD');

if (since) {
  const out = git('diff', '--name-only', since, 'HEAD');
  if (!head) { console.error('FAIL: not a git repo'); process.exit(1); }
  const files = out ? out.split('\n') : [];
  const by = {};
  for (const f of files) { const top = f.includes('/') ? f.split('/')[0] : '.'; (by[top] = by[top] || []).push(f); }
  console.log(`# Changes ${since}..${head} (${branch})\n\nchanged files: ${files.length}\n`);
  for (const [top, list] of Object.entries(by).sort((a, b) => b[1].length - a[1].length)) {
    console.log(`- ${top}/ — ${list.length}: ${list.slice(0, 8).join(', ')}${list.length > 8 ? ', …' : ''}`);
  }
  process.exit(0);
}

const SKIP = new Set(['node_modules', '.git', 'dist', 'build', 'coverage', '.angular', '.nx', '.next', 'out', 'target', 'bin', 'obj', '.venv', 'venv', '__pycache__', '.idea', '.vscode', 'vendor', '.cache', 'tmp']);
const CODE = /\.(ts|tsx|js|jsx|mjs|cjs|vue|py|java|kt|go|rs|cs|php|rb|swift|dart|scala|html|scss|css|sql)$/i;
const TEST = /(\.(spec|test)\.[a-z]+$)|(^test_.*\.py$)|(_test\.(go|py)$)|(Tests?\.(java|cs|kt)$)/i;
const MANIFESTS = ['package.json', 'pom.xml', 'build.gradle', 'build.gradle.kts', 'requirements.txt', 'pyproject.toml', 'go.mod', 'Cargo.toml', 'composer.json', 'Gemfile', 'pubspec.yaml', 'nx.json', 'angular.json', 'docker-compose.yml', 'docker-compose.yaml', 'Dockerfile'];

const tops = {}; const manifests = []; const migrationDirs = new Set(); const ciFiles = [];
let codeFiles = 0, testFiles = 0, seen = 0, csproj = 0;
const LIMIT = 300000;

function walk(dir, rel, top) {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (seen >= LIMIT) return;
    const r = rel ? rel + '/' + e.name : e.name;
    if (e.isDirectory()) {
      if (SKIP.has(e.name)) continue;
      if (/migrations?$/i.test(e.name)) migrationDirs.add(r);
      if (r === '.github/workflows') ciFiles.push(r + '/');
      walk(path.join(dir, e.name), r, top || e.name);
    } else if (e.isFile()) {
      seen++;
      const segs = r.split('/');
      const t = segs.length > 2 ? segs[0] + '/' + segs[1] : segs.length > 1 ? segs[0] : '.';  // two levels: monorepos keep apps/ and libs/ apart
      if (CODE.test(e.name)) { codeFiles++; tops[t] = (tops[t] || 0) + 1; }
      if (TEST.test(e.name)) testFiles++;
      if (MANIFESTS.includes(e.name) && r.split('/').length <= 3) manifests.push(r);
      if (e.name.endsWith('.csproj')) csproj++;
      if (['.gitlab-ci.yml', 'azure-pipelines.yml', 'Jenkinsfile', 'bitbucket-pipelines.yml'].includes(e.name)) ciFiles.push(r);
    }
  }
}
walk(repo, '', '');

// Frameworks from package.json dependencies (root + up to depth 3)
const FW = ['@angular/core', 'react', 'vue', 'next', 'nuxt', 'svelte', '@nestjs/core', 'express', 'fastify', 'koa', 'typeorm', 'prisma', '@prisma/client', 'mongoose', 'sequelize', 'knex', 'jest', 'vitest', 'karma', 'jasmine-core', 'mocha', 'cypress', '@playwright/test', 'rxjs', '@ngrx/store', 'redux', 'tailwindcss', 'graphql', 'socket.io', '@strapi/strapi', 'pg', 'mysql2', 'mongodb', 'ioredis', 'redis', 'stripe', 'hapi', '@hapi/hapi', 'loopback'];
const found = {};
for (const m of manifests.filter((m) => m.endsWith('package.json'))) {
  try {
    const p = JSON.parse(fs.readFileSync(path.join(repo, m), 'utf8'));
    const deps = { ...p.dependencies, ...p.devDependencies };
    for (const f of FW) if (deps[f]) found[f] = deps[f];
  } catch { /* unreadable package.json is reported by its absence from the framework list */ }
}
const py = manifests.filter((m) => /requirements\.txt|pyproject\.toml/.test(m));
for (const m of py) {
  const t = fs.readFileSync(path.join(repo, m), 'utf8').toLowerCase();
  for (const f of ['django', 'fastapi', 'flask', 'sqlalchemy', 'pytest', 'celery']) if (t.includes(f)) found[f] = 'py';
}

const mode = codeFiles < 10 ? 'greenfield (fewer than 10 code files)' : 'brownfield';
console.log(`# Repo scan: ${path.basename(repo)}\n`);
console.log(`path: ${repo}\ngit: ${head ? `${branch} @ ${head}` : 'not a git repo'}\nmode hint: ${mode}\nfiles seen: ${seen}${seen >= LIMIT ? ' (limit reached, counts are partial)' : ''} · code files: ${codeFiles} · test files: ${testFiles}\n`);
console.log('## Manifests\n\n' + (manifests.length ? manifests.slice(0, 30).map((m) => '- ' + m).join('\n') : '- none') + (csproj ? `\n- ${csproj} .csproj file(s)` : '') + '\n');
console.log('## Frameworks / libraries\n\n' + (Object.keys(found).length ? Object.entries(found).map(([k, v]) => `- ${k} ${v}`).join('\n') : '- none detected') + '\n');
console.log('## Code by top folder\n\n' + Object.entries(tops).sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, v]) => `- ${k}/ — ${v}`).join('\n') + '\n');
console.log('## Migrations\n\n' + ([...migrationDirs].slice(0, 15).map((d) => '- ' + d).join('\n') || '- none found') + '\n');
console.log('## CI/CD\n\n' + (ciFiles.map((c) => '- ' + c).join('\n') || '- none found'));
