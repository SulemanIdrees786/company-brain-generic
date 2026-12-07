#!/usr/bin/env node
/**
 * Maps model tiers (cheap | standard | strong) to the models each tool offers.
 * Data lives in registry/models.json. Agents and skills name tiers, not models.
 *
 *   node registry/resolve-models.js show     print the tier map for every tool
 *   node registry/resolve-models.js check    ask each provider whether the configured IDs still exist
 *                                            (reads the API key from the env var named in models.json; never stores it)
 */
const fs = require('fs');
const path = require('path');

const MAP_FILE = path.join(__dirname, 'models.json');
const TIERS = ['cheap', 'standard', 'strong'];

function loadMap(file = MAP_FILE) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

// Returns the model name for a tier, or null when the tool's default should be used.
function resolveTier(tool, tier, map = loadMap()) {
  if (!TIERS.includes(tier)) throw new Error(`unknown tier: ${tier}`);
  const t = map.tools[tool];
  if (!t) throw new Error(`unknown tool: ${tool}`);
  return t.tiers[tier] || null;
}

function headersFor(check, key) {
  if (check.auth === 'anthropic') return { 'x-api-key': key, 'anthropic-version': '2023-06-01' };
  if (check.auth === 'bearer') return { Authorization: `Bearer ${key}` };
  return {};
}

async function checkTool(name, t) {
  if (!t.check) return `${name}: no check endpoint defined`;
  const key = process.env[t.check.env];
  if (!key) return `${name}: skipped (set ${t.check.env} to check)`;
  const res = await fetch(t.check.url, { headers: headersFor(t.check, key), signal: AbortSignal.timeout(15000) });
  if (!res.ok) return `${name}: provider answered HTTP ${res.status}; nothing changed`;
  const body = await res.json();
  const live = new Set((body[t.check.list] || []).map(m => m.id || m.name));
  const lines = [`${name}:`];
  for (const tier of TIERS) {
    const id = (t.ids || {})[tier];
    if (!id) { lines.push(`  ${tier}: no model set (tool default)`); continue; }
    lines.push(`  ${tier}: ${id} ${live.has(id) ? 'OK' : 'NOT FOUND, update registry/models.json'}`);
  }
  return lines.join('\n');
}

async function main() {
  const cmd = process.argv[2] || 'show';
  const map = loadMap();
  if (cmd === 'show') {
    for (const [name, t] of Object.entries(map.tools)) {
      console.log(`${name}: ${TIERS.map(tier => `${tier}=${t.tiers[tier] || 'default'}`).join('  ')}`);
      if (t.note) console.log(`  note: ${t.note}`);
    }
    return;
  }
  if (cmd === 'check') {
    for (const [name, t] of Object.entries(map.tools)) console.log(await checkTool(name, t));
    return;
  }
  console.error('usage: resolve-models.js show | check');
  process.exit(1);
}

module.exports = { resolveTier, loadMap, TIERS };
if (require.main === module) main().catch(e => { console.error(e.message); process.exit(1); });
