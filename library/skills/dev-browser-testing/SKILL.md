---
name: dev-browser-testing
description: Use when asked to run the frontend/backend and test in the browser - "run frontend", "run <port>", "do frontend testing", "i logged in for you", "check on vscode browser", "browser mcp", verifying a fix in the real UI, or reading network payloads / console errors from the app.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Browser Testing

## Apps & ports (run from `frontend`)
| App | Command | URL |
|-----|---------|-----|
| Client frontend | `npm start` | http://localhost:4200 |
| Admin frontend (if any) | `npm run start:admin` | http://localhost:4201 |
| Sales app | `npm run sales` | :4202 |
| AFD app | `npm run afd` | :4203 |
| Backend (e.g. Strapi) | `npm run develop` | http://localhost:1337 |

Name the side the bug is on (client or admin) before testing.

## Steps
1. Check if already running (`netstat -ano | findstr :<port>`) before starting. Start long-running servers with `run_in_background`. Nx build takes minutes — wait for "Compiled successfully", don't poll every few seconds.
2. Use the **integrated-browser-mcp** (VS Code browser tab, user can watch). Call `browser_status` first. `browser_navigate` without `tabId` if tab-open isn't supported. browsermcp / chrome-devtools are fallbacks only.
3. Login: never type credentials. Say "logged-in page is open, please log in" and wait for the user.
4. Reproduce exact user steps. Gather evidence cheaply:
   - `browser_network` for API request/response payloads (filter by `/api/`)
   - `browser_console` for errors
   - `browser_eval` for specific DOM/state values; screenshot only for visual/layout issues
5. Report: steps done → expected vs actual → payload evidence (trimmed) → verdict. Short.

## Layout bugs (scroll, field overflowing dialog, unequal field widths)
Measure, don't guess — run in `browser_eval`:
```js
[...document.querySelectorAll('*')].filter(e=>e.scrollWidth>e.clientWidth+5).slice(0,15).map(e=>[e.tagName,e.className.toString().slice(0,60),e.scrollWidth,e.clientWidth])
```
Then fix the offending element (often `mat-form-field` width / `mat-dialog-content` overflow). Use impeccable for polish.

## Common mistakes
- Testing against wrong app (client vs admin port) — confirm which side the bug is on.
- Claiming "fixed" without re-running the scenario after the change (superpowers:verification-before-completion).
