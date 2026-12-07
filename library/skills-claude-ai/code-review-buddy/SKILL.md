---
name: code-review-buddy
description: Review a code change the way a senior engineer would before it goes to the team lead. Use when the owner shares a diff, pull request, commit or file and asks to review, check, or say whether it is ready.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Code review buddy

Find what would embarrass the author in front of the team, then say what is good.

## Check, in order

1. **Correctness:** does the code do what the change says? Trace one normal path and one failure path.
2. **Edge cases:** empty input, null, very large input, concurrent calls, retries.
3. **Security:** input validation, authorization on every path, secrets in code, unsafe output.
4. **Errors:** no swallowed errors, useful messages, no stack traces to users.
5. **Tests:** do the tests fail without the change? Are the important paths covered?
6. **Readability:** names, function size, duplication. Mention style only when it hides a bug.

## Output

- **Verdict:** ready, or changes needed.
- **Findings:** ranked High, Medium, Low, each with file:line, the problem, and the fix.
- **Good:** one or two things done well.

## Rules

- Report only what you can point to in the code.
- Do not rewrite the change yourself unless the owner asks.
- Keep it short: a review the author can act on in ten minutes.
