#!/usr/bin/env node
// Reports which tools in tooling.json are installed on THIS machine. Read-only: prints to the console,
// writes nothing, installs nothing. Personal details (paths, keys) are never printed.
// Usage: node registry/tooling-check.js
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'tooling.json'), 'utf8'));
const readJson = (p) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; } };

// Installed plugins: keys look like "name@marketplace"
const installedPlugins = new Set(
  Object.keys((readJson(path.join(os.homedir(), '.claude', 'plugins', 'installed_plugins.json')) || {}).plugins || {})
    .map((k) => k.split('@')[0]),
);

// Configured MCP servers (user scope): names only
const cj = readJson(path.join(os.homedir(), '.claude.json')) || {};
const installedMcp = new Set(Object.keys(cj.mcpServers || {}));

// VS Code extensions, if the `code` command is on PATH
let installedExt = null;
try {
  installedExt = new Set(
    execFileSync('code', ['--list-extensions'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
      .split(/\r?\n/).map((s) => s.trim().toLowerCase()).filter(Boolean),
  );
} catch { installedExt = null; }

const line = (ok, status, name, extra) => `${ok ? 'installed' : 'missing  '} | ${status.padEnd(11)} | ${name}${extra ? ` — ${extra}` : ''}`;

console.log('Plugins');
for (const p of data.plugins) {
  const ok = installedPlugins.has(p.name);
  console.log(line(ok, p.status, p.name, ok ? '' : p.install));
}

console.log('\nMCP servers');
for (const m of data.mcp_servers) {
  const ok = installedMcp.has(m.name);
  console.log(line(ok, m.status, m.name, ok ? '' : `${m.install} (needs: ${m.needs})`));
}

console.log('\nVS Code extensions');
if (installedExt === null) {
  console.log('skipped: the `code` command is not on PATH');
} else {
  for (const e of data.vscode_extensions) {
    const ok = installedExt.has(e.id.toLowerCase());
    console.log(line(ok, e.status, e.id, ok ? '' : `code --install-extension ${e.id}`));
  }
}

console.log('\nNothing was installed. Run the install commands yourself, after you have read them.');
