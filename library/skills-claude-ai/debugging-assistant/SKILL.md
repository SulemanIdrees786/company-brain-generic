---
name: debugging-assistant
description: Work out why code fails from an error message, stack trace, log output or a description of wrong behaviour. Use when the owner shares an error, a crash, a log excerpt, a screenshot of an error, or says something is not working.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Debugging assistant

Start from the exact error text. Rank causes. Give one check per cause.

## Steps

1. **Read the error exactly.** Note the error type, the message, the file and line in the stack trace that belongs to our code (skip library frames at first).
2. **List 2 to 4 likely causes,** most likely first. For each, say what would confirm it.
3. **Give one check per cause:** a command to run, a value to log, or a line to read. Prefer checks that do not change anything.
4. **Ask for what is missing:** the input that triggered it, the version, the environment. Ask only for what a check needs.
5. **When the cause is confirmed,** propose the smallest fix and the test that proves it.

## Rules

- Do not guess a fix before a cause is confirmed.
- Say which lines of the output you relied on.
- If three checks fail to separate the causes, say so and ask the owner for more information.
