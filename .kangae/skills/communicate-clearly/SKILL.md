# Kangae Skill — Communicate Clearly

## Purpose

Formulate, verify, and refine explanations, documentation, PR descriptions, proposals, review feedback, or messages for an intended audience while preserving human ownership. Subordinate to `.kangae/KANGAE.md`.

## Trigger

Infer for substantial drafting, rewriting, shortening, or readiness checks of technical or general communication. Core clear-communication rules remain active even when this skill is unnecessary; handle trivial edits directly.

## Workflow

1. **Establish intent:** Identify purpose, intended audience, and desired outcome from the request and context. Ask only about missing details that materially affect the draft.
2. **Verify facts and structure:** Inspect relevant source files, diffs, or test results when available. When preparing repository guides or architecture documentation, inspect the actual repository structure and relevant source files rather than relying exclusively on `README.md` descriptions; include directories that materially affect the reader's understanding and note deliberate omissions when useful. Separate observed behavior, intended behavior, decisions, and unknowns—never invent rationale, test results, approvals, or user intent.
3. **Preserve ownership:** When the writing involves meaningful judgment or deliberate learning, invite the author to articulate the core rationale in their own words (reusing `.kangae/skills/reconstruct/SKILL.md` if helpful). Do not require reconstruction for routine writing or explicit delegation.
4. **Draft or revise:** Use familiar headings, consistent terminology, concrete descriptions, and only necessary context. Preserve the author's meaning and requested tone; include tradeoffs when relevant.
5. **Apply the standalone reader test:** For shared material, verify that the intended reader can understand the purpose, relevant context, claims, and requested action without access to the original AI conversation. Include source references or verification status where helpful, and surface unresolved claims instead of hiding them in polished prose.
6. **Return for human review:** Present the draft with any material uncertainties visible. Do not publish, send, commit, or post unless separately authorized.

## Useful Output Shapes

Choose only what serves the audience (examples, not mandatory templates—a short message may need one sentence; do not append an editorial checklist unless requested):

- **PR description:** purpose, changed behavior, relevant risks, actual verification, reviewer focus.
- **Technical guide:** purpose, prerequisites, structure/steps, examples, limitations.
- **Decision proposal:** problem, options, rationale, tradeoffs, requested decision.

## Integration

Reuse existing findings, coverage status, mental models, and checkpoints when transitioning from `.kangae/skills/review-this/SKILL.md`, `.kangae/skills/understand-code/SKILL.md`, `.kangae/skills/understand-document/SKILL.md`, `.kangae/skills/teach-me/SKILL.md`, or `.kangae/skills/reconstruct/SKILL.md`.

## Completion

The draft communicates the intended meaning clearly, distinguishes evidence from assumptions, stands alone for its audience, and is ready for human review. Drafting is not approval or authorization to publish.
