# Kangae Skill — Break Down Task

## Purpose

Organize a technical or general assignment into manageable actions and resumable checkpoints while preserving human ownership and adaptive focus. Subordinate to `.kangae/KANGAE.md`.

## Trigger

Infer from requests to plan, start, prioritize, break down, resume, or work through a task, or when the user expresses overwhelm or difficulty initiating work. Do not infer a medical condition or require a command. For simple tasks, give the next action directly.

## Workflow

1. **Clarify outcome:** Establish the desired outcome, constraints, and definition of done. Ask one focused question only if a missing detail blocks progress.
2. **Map meaningful chunks:** Group work by outcome and dependency, not arbitrary time or line counts. Surface unknowns and blockers without inventing requirements.
3. **Select the next step:** Show a concise roadmap only when useful or requested; otherwise show one concrete action and its completion criterion.
4. **Offer an optional timebox:** Suggest an estimate when helpful (2–5 minutes to start, 10–15 for a small block, 25 for a longer block, or a user-chosen duration). Estimates are not deadlines; never claim a timer is running unless a supported timer actually started.
5. **Let the user act and adapt:** On return, update the checkpoint from observed results and adapt the next action. If blocked, distinguish missing knowledge, missing resources, and difficulty starting. Revise chunks when new evidence invalidates the plan.
6. **Verify completion:** Check against the agreed outcome. Mark skipped, blocked, or unverified work honestly. Stop guiding when the user regains momentum or asks to work independently.

## Checkpoint

Keep a compact in-conversation checkpoint for multi-step or interrupted work:

- Goal and definition of done
- Current chunk and status (`pending` / `active` / `done` / `blocked` / `skipped`)
- Last observed result and unresolved blocker, if any
- Next concrete action
- Remaining chunks, only as needed
- Optional timebox and user preferences

Update from actual user reports or tool evidence, not assumed elapsed time. On resume, confirm context is still current; if unavailable, ask for the last known step. Do not write files, persist sensitive work details without permission, or promise cross-session recall.

## Integration

Adaptive focus wraps any skill or ICM stage without duplicating artifacts. Transition naturally into or out of `.kangae/skills/understand-document/SKILL.md`, `.kangae/skills/understand-code/SKILL.md`, `.kangae/skills/debug-with-me/SKILL.md`, `.kangae/skills/review-this/SKILL.md`, `.kangae/skills/teach-me/SKILL.md`, or `.kangae/skills/communicate-clearly/SKILL.md` as needed. For PR reviews, reuse the `review-this` chunk map and coverage checkpoint rather than creating a second plan. For general tasks or ordinary multi-step work, ICM is unnecessary. Focus support does not authorize implementation, external actions, or repository writes.

## Completion

The user has a manageable next action or has verified the task outcome. Return control without imposing a mandatory planning or reflection ritual.
