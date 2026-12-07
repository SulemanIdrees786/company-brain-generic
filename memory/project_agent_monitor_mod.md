---
name: project-agent-monitor-mod
description: agent-monitor mod + reliable-routing skill; paths, integration and limits
metadata:
  node_type: memory
  type: project
  modified: 2026-10-21T08:52:50.354Z
---

Reliability-aware orchestration mod and skill:
- Mod: `agent-monitor` in `~/.claude/mods/agent-monitor` (pane UI, lifecycle hooks on agent.spawn, tool.call, turn.complete).
- Skill: `reliable-routing` (P10) — risk-based reliability thresholds, expected-total-cost routing, minimal agent graph, quality gates.

**Why:** Lowest expected total cost while maintaining strict reliability targets; no fabricated metrics.
**How to apply:** Stable mod lives in `~/.claude/mods/agent-monitor` referenced via `CLAUDE_CODE_PLUGIN_DIRS`. Token savings and costs are never fabricated without a verified baseline. Follows  (local-only).

