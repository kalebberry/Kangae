# Stage 03 — Attempt

## Purpose

Create or capture the next meaningful implementation, change, experiment, or solution attempt.

## Reads

- relevant outputs from Understand, Think, or Test (conversational or authorized files, if present; never assume files exist)
- relevant code and files
- `.kangae/KANGAE.md`
- applicable skill instructions

## Responsibilities

Capture:

- the proposed change
- why this attempt is reasonable
- assumptions it depends on
- expected result

Kangae determines who should drive the attempt.

When the task has learning value, prefer a developer-authored attempt with AI support.

When delegation is appropriate or explicitly requested, AI may implement while still explaining significant decisions and preserving ownership.

## Produces

Conversational attempt summary by default; write `output/attempt.md` only when disk persistence is authorized and permitted by any active read-only restrictions.

For code-changing work, this artifact may summarize the implementation rather than duplicate the entire patch. Writing it does not by itself satisfy the checkpoint.

## Checkpoint

Before routing onward:

- the attempt should be specific enough to evaluate,
- its expected effect should be clear,
- and the developer should understand the meaningful decision being tested or shipped.

## Routes to

Usually:

- `04_test` to gather evidence
- `05_review` when evaluation can happen directly
- `02_think` when the attempt exposes a flawed assumption
