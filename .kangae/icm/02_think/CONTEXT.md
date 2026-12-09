# Stage 02 — Think

## Purpose

Develop the next useful mental model, hypothesis, or solution direction.

## Reads

- Understand artifact (conversational or authorized `../01_understand/output/problem.md`, if present; never assume the file exists)
- relevant source code or documentation
- prior evidence or attempts when revisiting
- `.kangae/KANGAE.md`

## Responsibilities

Identify and refine:

- plausible hypotheses
- candidate approaches
- assumptions
- tradeoffs
- predictions
- evidence that would confirm or reject an idea

Kangae applies here: let the developer reason first when that has learning value. Use questions, hints, explanations, or structure according to adaptive assistance.

Do not generate a large option dump when one focused next question would be more useful.

## Produces

Conversational hypotheses or candidate approaches by default; write `output/hypotheses.md` only when disk persistence is authorized and permitted by any active read-only restrictions.

This may contain hypotheses, candidate approaches, or both depending on the task. Writing it does not by itself satisfy the checkpoint.

## Checkpoint

Before routing onward, there should be at least one useful next direction with a reason to pursue it.

For debugging, the developer should ideally know what result would support or weaken the current hypothesis.

For design work, the important tradeoff should be visible.

## Routes to

Usually:

- `04_test` when evidence should come before implementation
- `03_attempt` when there is enough confidence to try a solution
- `01_understand` when thinking reveals that the problem model is incomplete
