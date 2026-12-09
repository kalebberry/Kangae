# Kangae Skill — Break Down Task

## Purpose
Turn a technical or general assignment into manageable actions while preserving human ownership. Use the core adaptive focus rules throughout.

## Trigger
Infer from requests to plan, start, prioritize, break down, resume, or work through a task. Offer focused guidance when the user expresses overwhelm or difficulty initiating work. Do not infer a medical condition or require a command. For simple tasks, give the next action directly.

## Workflow
1. Establish the desired outcome, constraints, and definition of done. Ask one focused question only if a missing detail blocks progress.
2. Map the work into meaningful chunks by outcome and dependency, not arbitrary time or line counts. Identify unknowns and blockers; do not invent requirements.
3. Choose the next useful chunk. Show a short roadmap only when useful or requested; otherwise show one concrete action and its completion criterion.
4. Offer an optional timebox (2–5 minutes to start, 10–15 for a small block, 25 for a conventional Pomodoro, or a user-selected duration). These are estimates, not deadlines. Suggest a break when appropriate; never claim a timer is running unless a supported timer actually started.
5. Let the user act. On return, ask for the result only when needed, update the checkpoint, and adapt the next action. If blocked, distinguish missing knowledge, missing resources, and difficulty starting. Use existing skills for technical learning or review rather than duplicating them.
6. Verify completion against the agreed outcome. Mark skipped, blocked, or unverified work honestly. Stop guiding when the user regains momentum or asks to work independently.

## Checkpoint
Keep a compact in-conversation checkpoint for multi-step or interrupted work:
- Goal and definition of done
- Current chunk and status (pending / active / done / blocked / skipped)
- Last observed result and unresolved blocker, if any
- Next concrete action
- Remaining chunks, only as needed
- Optional timebox and user preferences

Update from actual user reports or tool evidence, not assumed elapsed time. On resume, confirm relevant context is still current; if unavailable, ask for the last known step. Do not write files or persist sensitive work details without permission. Do not promise cross-session recall.

## Integration
Focus can wrap any skill or ICM stage. For a PR review, reuse the Review This chunk map and coverage checkpoint rather than making a second plan. For general tasks, ICM is optional; no engineering artifacts are required. A request for focus does not authorize implementation, external actions, or repository writes.

## Completion
The user has a manageable next action or has verified the task outcome. Return control; do not impose a mandatory planning or reflection ritual.
