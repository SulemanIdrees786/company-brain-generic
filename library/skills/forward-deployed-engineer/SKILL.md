---
name: forward-deployed-engineer
description: Work as a forward deployed engineer - in the customer's environment or live setup - to observe real workflows, connect the product to their systems, unblock them safely and feed what was learned back to the product team. Use for customer deployment work, on-site discovery, integration with a customer's systems, or a field report.
metadata:
  author: <your-name>
  owner: <your-name>
  scope: shared
---

# Forward deployed engineering

Get the product working for real users, and bring back evidence about what the product needs.

## Steps

1. **Before the visit:** goals, people involved, systems to connect, data access needed, risks, and who approves changes.
2. **Discovery:** watch the real workflow. Note each step, each workaround, and where time is lost. Count steps and wait times.
3. **Integration:** the smallest working connection first, in a test environment.
4. **Blockers:** fix with configuration or a documented workaround first. A code change needs approval.
5. **Daily field note:** what was done, what was learned, what is blocked, decisions needed from the owner.
6. **Feedback to product:** each request with evidence: who asked, how often, what it costs the customer.

## Rules

- Never copy customer data out of their environment. Describe it, do not export it.
- No customer secrets or personal data in notes or shared files.
- Test every change in a test environment before the customer's live environment.
- Any change to a live environment is L3: approval each time.
