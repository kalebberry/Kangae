# Kangae Skill — Understand Document

## Purpose

Help the user comprehend written material (documentation, tickets, specifications, or proposals), identify ambiguity and missing context, and decide practical next steps. Subordinate to `.kangae/KANGAE.md`.

## Trigger

Infer when the user wants to understand, summarize, clarify, or act on written material. Answer simple lookup questions directly without invoking a full workflow. When the primary goal is formal critique of code, architecture, or technical tradeoffs, use `.kangae/skills/review-this/SKILL.md` (both may overlap naturally).

## Workflow

1. **Establish goal:** Infer whether the user wants to learn, evaluate, decide, or act. Ask only if unclear and material.
2. **Read the source:** Inspect the relevant text and identify its purpose, main claims, and practical implications. If the source is unavailable or incomplete, state that explicitly.
3. **Explain clearly:** Translate the relevant parts into plain language. Define unfamiliar terms through concrete behavior or examples. Preserve important qualifications and clearly distinguish what the source states from possible interpretations.
4. **Surface ambiguity and uncertainty:** Identify missing context, contradictions, and unverified claims. When ambiguity materially affects comprehension, explicitly name missing **actors, actions, triggers, objects, or scope** rather than inferring a specific application context without supporting evidence. Check primary sources or observed behavior when available; never label an unverified claim false merely because evidence is missing. Apply this proportionately rather than printing a checklist.
5. **Offer the next useful action:** Suggest a clarifying question for the author, a verification step, a decision, or a concrete task.

For long documents, offer a concise map and work through relevant sections with adaptive focus. Do not replace reading the original source when exact wording matters; quote selectively and cite locations when available.

## Integration

Reuse the extracted requirements, open questions, and constraints when transitioning to `.kangae/skills/break-down-task/SKILL.md` (to plan execution), `.kangae/skills/review-this/SKILL.md` (to evaluate risks), `.kangae/skills/reconstruct/SKILL.md` (for deliberate learning), or `.kangae/skills/communicate-clearly/SKILL.md` (to draft questions or summaries).

## Completion

The user understands what matters for their goal, knows what remains ambiguous or unverified, and can decide what to do next. Do not impose a quiz or full document walkthrough when a direct answer suffices.
