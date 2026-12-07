---
name: ai-dlc
description: AI-Driven Development Life Cycle (AI-DLC) - three phases (Inception, Construction, Operations), mob elaboration and construction, units of work, artifacts, greenfield vs brownfield
metadata:
  type: reference
---

The **AI-Driven Development Life Cycle (AI-DLC)** is a process model for AI-assisted software delivery.

## Three phases
| Phase | Question it answers | Team ritual |
|---|---|---|
| **Inception** | *What are we building?* | **Mob Elaboration** |
| **Construction** | *How do we build it?* | **Mob Construction** |
| **Operations** | *How do we run it?* | Deploy, run and monitor. CI/CD pipelines are a crucial part |

## Inception: Mob Elaboration
1. The product owner brings intents (business goals and desired outcomes).
2. The AI drafts clarifying questions and breaks the intents down into requirements and user stories.
3. The whole team validates the output together in one session (the "mob"), correcting and approving the AI's work.
- The output is split into **Units of Work**: independently buildable and deliverable chunks.

## Construction: Mob Construction
The team and the AI turn each Unit of Work into design and code. Design artifacts:
- Architecture
- Components
- APIs
- Coding standards
- Data model
- Dependencies

## Operations
Deployment, running and monitoring the system. CI/CD pipelines are central here.

## Other concepts
- **Configuration and artifacts:** each phase produces persisted artifacts (requirements, stories, units of work, design docs, code, pipeline config). They feed the next phase and serve as context for the AI.
- **Greenfield:** a new system from scratch. Inception starts from intents.
- **Brownfield:** an existing codebase. The AI first analyses the existing system (architecture, components, APIs, data model, dependencies) before planning changes.

**How to apply:** when AI-DLC, mob elaboration or construction, units of work, or these phases come up, use this vocabulary and flow. For brownfield work, analyse the existing code first. See [[feedback_check_existing_pattern]] and [[feedback_enforced_gates]].
