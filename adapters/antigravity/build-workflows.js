#!/usr/bin/env node
/**
 * Builds Antigravity workflow files from library/skills/<name>/SKILL.md.
 * Usage: node adapters/antigravity/build-workflows.js [target-dir]
 * Default target: ./.agents/workflows (this folder name is not confirmed in the official docs).
 * Each workflow points to its SKILL.md instead of copying the body, so one edit applies everywhere.
 */
const fs = require('fs');
const path = require('path');

const brain = path.resolve(__dirname, '..', '..');
const skillsDir = path.join(brain, 'library', 'skills');
const target = path.resolve(process.argv[2] || path.join('.agents', 'workflows'));
fs.mkdirSync(target, { recursive: true });

let written = 0;
for (const d of fs.readdirSync(skillsDir, { withFileTypes: true }).filter(x => x.isDirectory())) {
  const skillFile = path.join(skillsDir, d.name, 'SKILL.md');
  if (!fs.existsSync(skillFile)) continue;
  const m = fs.readFileSync(skillFile, 'utf8').match(/^description:\s*(.+)$/m);
  const desc = m ? m[1].trim().replace(/^"(.*)"$/, '$1') : d.name;
  const skillPath = skillFile.split(path.sep).join('/');
  const body = [
    '---',
    `description: ${JSON.stringify(desc)}`,
    '---',
    '',
    `Run the \`${d.name}\` skill. Read ${skillPath} and follow it exactly.`,
    'Open its references/ or scripts/ files only when the skill tells you to.',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(target, `${d.name}.md`), body);
  written++;
}
console.log(`Wrote ${written} workflows to ${target}`);
