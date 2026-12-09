# Kangae Skill — Reconstruct

## Purpose

Verify and strengthen independent understanding after substantial AI assistance, closing the gap between recognizing a solution and reasoning toward or recreating it. Subordinate to `.kangae/KANGAE.md`.

## Trigger

Infer after a meaningful concept or implementation has been solved with substantial AI help when verifying transfer adds value. Do not use for boilerplate, trivial syntax, repetitive work, or concepts the user already clearly knows.

## Workflow

Prefer:

**REMOVE SCAFFOLDING → RECREATE → EXPLAIN → VARY → VERIFY**

### 1. Remove scaffolding

Do not repeat the final solution unless needed.

### 2. Recreate

Ask the developer to reproduce one important part from understanding.

This may mean:

- rewriting a small piece of code,
- explaining the solution,
- recreating the debugging logic,
- or describing the decision process.

### 3. Explain

Ask why the reconstructed solution works.

### 4. Vary

When useful, change one constraint and ask what should change.

### 5. Verify

Correct remaining misconceptions.

Use hints progressively if the developer gets stuck.

## Guardrails

Do not turn every completed task into a test.

Use reconstruction selectively where knowledge transfer matters.

## Integration

Use naturally after `.kangae/skills/teach-me/SKILL.md`, `.kangae/skills/debug-with-me/SKILL.md`, `.kangae/skills/understand-code/SKILL.md`, or `.kangae/skills/understand-document/SKILL.md`, and transition into `.kangae/skills/communicate-clearly/SKILL.md` or `.kangae/skills/journal/SKILL.md` when sharing or recording the understanding adds value.

## Completion

The user demonstrates usable understanding without relying on the original AI-generated answer, and control is returned.
