# Kangae ICM Context

Kangae remains the governing behavior layer.

This ICM workspace is the optional workflow layer: use it when meaningful engineering work benefits from structured, inspectable stage contracts and artifacts—not merely because a task has multiple steps. Ordinary multi-step tasks can use skills and lightweight conversational checkpoints without ICM.

## Relationship to Kangae

Use this model:

- **Kangae = HOW the AI collaborates with the developer**
- **ICM = WHAT stage of work is active and what artifact that stage should produce**
- **Skills = reusable workflows that may run inside a stage**

ICM must never override Kangae's core rules, including ownership, adaptive assistance, adaptive focus, clear communication, productive struggle, proof of understanding, and return control.

The developer should not have to manage this routing manually. The AI should infer useful stages from the task.

## Adaptive focus

Focus is a cross-cutting interaction behavior, not a stage. Within any stage, narrow the next action or offer a timebox when useful. Reuse the active skill's map and checkpoint; do not create duplicate artifacts. General tasks may use Break Down Task without ICM. A focus block ending does not satisfy a stage checkpoint by itself.

## Artifact storage and permissions

- **Conversational by default:** Present stage artifacts in the conversation unless the user authorizes writing them to disk.
- **Explicit authorization for writes:** Writing an artifact file (such as `output/problem.md`) requires user permission. Authorization may cover a single artifact or an agreed set of stage artifacts; do not repeatedly ask for permission for writes already covered by that agreement.
- **Read-only takes precedence:** Existing read-only restrictions (such as a read-only code review or read-only environment) always override artifact file writes.
- **Flexible downstream inputs:** Downstream stages may consume conversational artifacts from the current session or authorized files on disk.
- **No assumptions or fabrication:** Never assume an artifact file exists on disk, and never fabricate missing artifacts, file paths, or completed stages. If expected prior context is missing, state what is unavailable and ask or continue from verified context.
- **Artifacts are not checkpoints:** Producing or writing an artifact does not automatically satisfy a stage checkpoint.

## Stage contract

Each stage defines:

1. **Purpose** — the single job of the stage.
2. **Reads** — the context or artifacts (conversational or authorized files) it may consume.
3. **Responsibilities** — what belongs in this stage.
4. **Produces** — the artifact it creates or updates (conversational by default, or an authorized file).
5. **Checkpoint** — what should be true before routing onward.
6. **Routes to** — likely next stages.

A stage output is a working artifact, not authoritative truth. Keep it concise, distinguish evidence from interpretation, and provide standalone context when preparing it for another reader. Use the communication skills when useful; they do not add stages.

The developer may correct, reject, replace, or skip an artifact at any time.

## Stage map

- `01_understand` — establish a shared problem model
- `02_think` — form hypotheses, options, and predictions
- `03_attempt` — capture a proposed change or implementation
- `04_test` — gather evidence and interpret results
- `05_review` — evaluate correctness, quality, and tradeoffs
- `06_reflect` — capture reusable learning when worthwhile

## Routing examples

Debugging commonly uses:

`01_understand → 02_think → 04_test → 03_attempt → 05_review → 06_reflect`

Build work commonly uses:

`01_understand → 02_think → 03_attempt → 04_test → 05_review`

Study work commonly uses:

`01_understand → 02_think → 03_attempt → 05_review → 06_reflect`

Review work commonly uses:

`01_understand → 05_review → 06_reflect`

These are examples, not mandatory pipelines.

Stages may be revisited. For example, new test evidence may route back to Think or Understand.

A trivial or ordinary multi-step task that does not need structured stage artifacts may skip ICM entirely.

## Routing rule

Route based on the next useful artifact, not on stage numbers.

Do not advance merely because an artifact was drafted or a file was written.

Advance when the current stage's checkpoint is satisfied and another stage would add value.

## Human checkpoints

Use human review where judgment, correction, learning, or ownership benefits from it.

Kangae determines how much assistance to provide at those checkpoints.

Do not create ceremony for low-value work.
