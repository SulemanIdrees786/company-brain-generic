---
name: recursive-data-traversal
description: Use when processing nested or tree-shaped data of unknown depth - children, siblings, nested collections, queries, compositions, cardinality/portion instances - where a context, fingerprint, path or index must be propagated from parents to leaves, or when the user says "P1" or "recursive / generic traversal".
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Generic Recursive Data Traversal (P1)

**Core rule:** inspect the real data structure first, then write ONE small generic walker that handles any nesting combination. Never one function per nesting shape.

## Requirements
- Read the actual payload/model and existing code; use the **real property names**.
- No fixed depth. No hardcoding to specific names/IDs/entities unless existing code requires it.
- Preserve existing validation, defaults, error handling and unrelated behavior. No new API/DB calls.

## Context propagation
```ts
// entering a new logical boundary (e.g. a cardinality instance): APPEND, never replace
const next = [...ctx, [boundaryId, index]];
// normal descendants (children, siblings, collections, queries): inherit
const childCtx = ctx;
```
- Each sibling instance gets its own index: `[A,1]`, `[A,2]`, `[A,3]`; its whole subtree uses that context.
- Nested boundary: `[["A",2],["B",1]]` ✅ — `[["B",1]]` ❌ (lost parent path).

## Shape
```ts
walkNode(node, ctx)        // decides: boundary? leaf? → recurse into every child-bearing property
walkCollection(list, ctx)  // iterates siblings, assigns per-sibling index when it is a boundary
walkItem(item, ctx)        // leaf: assign value from ctx, keep existing data, apply existing flags
```
❌ `processChildren / processSiblingChildren / processQueryChildren / processSiblingQueryChildren`

## Edge cases (must all be safe)
null/undefined · empty arrays · missing properties · duplicate references (track a `Set`/`WeakSet` of visited) · deep nesting · multiple sibling branches · multiple nested boundaries · mixed object/array.

## Output
1. Updated implementation + helpers, minimal diff
2. Short explanation of the traversal/context flow
3. Small example using the actual data structure
