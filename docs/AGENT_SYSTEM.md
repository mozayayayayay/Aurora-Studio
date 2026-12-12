# Aurora Studio — Multi-Agent System

**Status: planned design.**

## 1. Coordination model

A Project Director owns the overall objective, plan, task graph, and delivery status. Specialist agents execute scoped tasks. Agents communicate through a shared, persisted project event/message system and hand off artifacts and decisions to other agents.

The system must not be a collection of unrelated chat windows. It needs shared project context, task ownership, dependencies, traceable decisions, and a clear integration path.

## 2. Planned roles

| Role | Main responsibility |
|---|---|
| Project Director | Understand the goal, plan, assign, coordinate, resolve blockers, report |
| Researcher | Roblox trends, comparable games, references, market observations |
| Game Designer | Core loop, progression, mechanics, balancing, game design document |
| Programmer | Luau scripts, systems, architecture, code fixes |
| UI Designer | Interface flows, visual design, Roblox UI implementation |
| World Builder | Level layouts, environments, terrain, world assembly |
| Image Agent | Textures, decals, visual elements, other game assets |
| 3D Modeler | Props, buildings, modular models, environment assets |
| QA Tester | Static checks, test plans, playtests, bug reproduction |
| Reviewer / Integrator | Code review, consistency, merge readiness, conflict handling |
| Analytics Agent | Interpret available game metrics and report findings |

Roles may share a model or provider when capabilities permit. A role name does not imply a dedicated paid model.

## 3. Task lifecycle

Proposed task states:

- Backlog
- Ready
- Assigned
- In progress
- Waiting for input
- Blocked
- Review
- Testing
- Approved
- Rejected
- Completed
- Cancelled

Each task should include objective, acceptance criteria, dependencies, assigned role, provider/model, context references, outputs, test evidence, and a checkpoint.

## 4. Agent communication

Messages should be typed and attributable:
- Task assignment
- Clarification request
- Progress update
- Handoff
- Review request
- Review finding
- Blocker
- Decision proposal
- Decision accepted/rejected
- Test result

Agents should reference actual artifacts and task IDs. Important decisions should be recorded in the project decision log rather than disappearing in conversation history.

## 5. Quality and integration

- Agents work on isolated task branches or sandbox areas.
- Shared file ownership and conflict detection reduce concurrent-edit collisions.
- Reviewer checks correctness, maintainability, security, performance, and project conventions.
- QA verifies acceptance criteria and tests relevant behavior.
- The Director resolves dependencies and schedules rework.
- No changes reach Main Project until the user approves the proposed changeset.

## 6. Recovery and control

The user should be able to pause, resume, cancel, or redirect a project. Long-running work must persist task checkpoints and outputs. A failed provider should not erase completed work. If all permitted free providers are unavailable, the system pauses and notifies the user.

## 7. Activity transparency

The activity feed should show meaningful actions: what an agent is doing, which task it owns, files/artifacts changed, test outcomes, decisions, and blockers. Do not expose provider secrets or private chain-of-thought. Show concise decision summaries and evidence instead.
