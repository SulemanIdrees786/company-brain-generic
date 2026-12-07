---
name: installed-api-check
description: Use before writing code that calls a library API - confirm the function, option or type exists in the version this project has installed, by reading the project's own type files, before relying on memory or a web answer. Triggers on "does this method exist", "which version has this", "is this deprecated", or any unfamiliar library call.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Installed API check

Check the code the project actually uses, before writing a call.

## Steps

1. **Find the installed version** in the lock file. If `co-version-scout` output exists, use it.
2. **Search the installed package** for the symbol: its type definitions (`.d.ts`), its README and its changelog, in the dependency folder (for example `node_modules`, or the vendor folder for other languages). Use grep; read only the matching parts.
3. **If found:** use the exact signature and options from that version.
4. **If not found:** say so. Then consult `co-docs-lookup` for the docs of that version.
5. **If the installed docs mark it deprecated,** say so and name the replacement the docs give.

## Rules

- Do not install or upgrade packages to run this check. Read only.
- An answer from memory is labelled "Assumption".
- If the project's version differs from the version in your memory, follow the project.
