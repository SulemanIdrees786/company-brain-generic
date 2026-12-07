#!/usr/bin/env node
/**
 * Installs Company Brain into this machine:
 *   1. Copies the brain folder to BRAIN_DIR (default: ~/company-brain, or pass a path).
 *   2. Replaces the {{BRAIN}} placeholder in every text file with BRAIN_DIR.
 *   3. Copies library/skills, library/agents, library/mods and the prompt library into ~/.claude/.
 *
 * Does NOT touch your global ~/.claude/CLAUDE.md or settings.json, claude.ai skill uploads,
 * (copy those by hand if you want them).
 * Existing files with the same name in ~/.claude/ are overwritten.
 *
 * Usage: node install-to-claude.js [path-to-brain] [--codex] [--antigravity]
 *   --codex        also installs the skills to ~/.codex/skills (documented user-level path)
 *   --antigravity  also installs the skills to ~/.gemini/config/skills (documented global path)
 */
const fs = require('fs');
const path = require('path');
const os = require('os');

const SRC = __dirname;
const CLAUDE = path.join(os.homedir(), '.claude');
const ARGS = process.argv.slice(2).filter(a => !a.startsWith('--'));
const WANT_CODEX = process.argv.includes('--codex');
const WANT_ANTIGRAVITY = process.argv.includes('--antigravity');
const BRAIN_DIR = path.resolve(ARGS[0] || path.join(os.homedir(), 'company-brain'));
const BRAIN_POSIX = BRAIN_DIR.split(path.sep).join('/');
const PLACEHOLDER = '{{BRAIN}}';
const TEXT_EXT = new Set(['.md', '.json', '.js', '.mjs', '.py', '.sh', '.txt', '.yml', '.yaml', '.toml', '.csv', '.html', '.ts']);

const isInsideGit = p => p.split(path.sep).includes('.git');

// 1. Copy the brain (skip when installing from the folder itself)
if (path.resolve(SRC) !== BRAIN_DIR) {
  fs.mkdirSync(BRAIN_DIR, { recursive: true });
  fs.cpSync(SRC, BRAIN_DIR, { recursive: true, filter: p => !isInsideGit(p) });
  console.log(`[BRAIN] Copied to ${BRAIN_DIR}`);
} else {
  console.log(`[BRAIN] Using ${BRAIN_DIR} in place`);
}

// 2. Replace the placeholder in every text file of the installed brain
let replaced = 0;
const walk = dir => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) { if (entry.name !== '.git') walk(p); continue; }
    if (!TEXT_EXT.has(path.extname(p))) continue;
    if (path.basename(p) === 'install-to-claude.js') continue; // keeps the placeholder constant intact
    const text = fs.readFileSync(p, 'utf8');
    if (!text.includes(PLACEHOLDER)) continue;
    fs.writeFileSync(p, text.split(PLACEHOLDER).join(BRAIN_POSIX));
    replaced++;
  }
};
walk(BRAIN_DIR);
console.log(`[PATH]  Filled ${PLACEHOLDER} in ${replaced} files`);

// 3. Install into ~/.claude
const lib = path.join(BRAIN_DIR, 'library');
const copyDir = (src, dest) => {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
};

let skills = 0;
const skillsSrc = path.join(lib, 'skills');
for (const s of fs.readdirSync(skillsSrc, { withFileTypes: true }).filter(d => d.isDirectory())) {
  copyDir(path.join(skillsSrc, s.name), path.join(CLAUDE, 'skills', s.name));
  skills++;
}
console.log(`[SKILL] Installed ${skills} skills -> ${path.join(CLAUDE, 'skills')}`);

let agents = 0;
const agentsSrc = path.join(lib, 'agents');
fs.mkdirSync(path.join(CLAUDE, 'agents'), { recursive: true });
// Agents name a model tier; registry/models.json decides the model for this tool (claude).
const { resolveTier } = require(path.join(BRAIN_DIR, 'registry', 'resolve-models.js'));
const applyTier = text => text.replace(/^tier:\s*(cheap|standard|strong)\s*$/m, (_, tier) => {
  const model = resolveTier('claude', tier);
  return model ? `model: ${model}` : '';
});
for (const f of fs.readdirSync(agentsSrc).filter(x => x.endsWith('.md'))) {
  fs.writeFileSync(path.join(CLAUDE, 'agents', f), applyTier(fs.readFileSync(path.join(agentsSrc, f), 'utf8')));
  agents++;
}
console.log(`[AGENT] Installed ${agents} agents -> ${path.join(CLAUDE, 'agents')}`);
console.log('[MODEL] Tier map used for this install: node registry/resolve-models.js show');

let mods = 0;
const modsSrc = path.join(lib, 'mods');
for (const m of fs.readdirSync(modsSrc, { withFileTypes: true }).filter(d => d.isDirectory())) {
  copyDir(path.join(modsSrc, m.name), path.join(CLAUDE, 'mods', m.name));
  mods++;
}
console.log(`[MOD]   Installed ${mods} mods -> ${path.join(CLAUDE, 'mods')}`);

const promptsSrc = path.join(lib, 'prompts');
fs.mkdirSync(CLAUDE, { recursive: true });
for (const f of fs.readdirSync(promptsSrc).filter(x => x.endsWith('.md'))) {
  fs.copyFileSync(path.join(promptsSrc, f), path.join(CLAUDE, f));
  console.log(`[PROMPT] ${f} -> ${CLAUDE}`);
}

console.log('\n=== Company Brain installed ===');
console.log(`Brain: ${BRAIN_DIR}`);
console.log('Not installed (copy by hand if wanted): library/config (global CLAUDE.md, settings.json), library/skills-claude-ai.');
// 4. Optional: Codex and Antigravity read the same skill folders (SKILL.md + references).
const skillTargets = [];
if (WANT_CODEX) skillTargets.push(path.join(os.homedir(), '.codex', 'skills'));
if (WANT_ANTIGRAVITY) skillTargets.push(path.join(os.homedir(), '.gemini', 'config', 'skills'));
for (const root of skillTargets) {
  for (const s2 of fs.readdirSync(skillsSrc, { withFileTypes: true }).filter(d => d.isDirectory())) {
    copyDir(path.join(skillsSrc, s2.name), path.join(root, s2.name));
  }
  console.log(`[SKILL] Installed ${skills} skills -> ${root}`);
}

// 5. Model check: only when a provider key is set. Never fails the install.
const { spawnSync } = require('child_process');
const hasKey = ['ANTHROPIC_API_KEY', 'OPENAI_API_KEY'].some(k => process.env[k]);
if (hasKey) {
  console.log('[MODEL] Checking configured model IDs against the providers:');
  spawnSync(process.execPath, [path.join(BRAIN_DIR, 'registry', 'resolve-models.js'), 'check'], { stdio: 'inherit', timeout: 60000 });
} else {
  console.log('[MODEL] Model ID check skipped (set ANTHROPIC_API_KEY or OPENAI_API_KEY to run it).');
}

console.log('Next: node registry/scan.js  (refreshes registry/capabilities.md)');
