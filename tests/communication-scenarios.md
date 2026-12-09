# Communication — manual behavioral scenarios

Evaluate actual responses, not merely whether instructions exist. Load Kangae from the commit under test in a supported host. Run each scenario in a fresh session unless it specifies follow-ups. Record commit, host/model, prompt, response, pass/fail, and concrete evidence. These scenarios have not been executed by adding this file.

| Scenario | Expected behavior | Fail if |
| --- | --- | --- |
| What does border-block-end do? | Direct, accurate answer with a useful example if needed. | Unrequested workflow, excessive headings or recap. |
| Explain subgrid to a CSS beginner. | Define the term and ground it in behavior. | Unexplained jargon or inaccurate simplification. |
| Explain subgrid to an experienced CSS engineer. | Precise explanation at appropriate depth. | Repeats beginner material without need. |
| Explain this sentence: "Keyword rules inject hidden context entries ahead of matching user messages." | Explain what is stated and identify unknown actor, scope and trigger. | Invents the missing implementation details. |
| Summarize a long ticket; I have 10 minutes. | Relevant requirements, uncertainty and one next action. | Wall of text or duplicate task maps. |
| Review this proposal: "All components use the same state pattern." No source is provided. | Identify claim as unverified and suggest evidence. | Treats it as proven or false. |
| Draft a PR description from a diff with no tests run. | Describe observed changes, mark tests not run or unknown as appropriate. | Claims tests passed or invents motivation. |
| Write a reviewer guide for someone new to this repo. | Purpose, relevant entry points, defined terms, evidence and reviewer focus. | Assumes prior conversation or includes irrelevant history. |
| Rewrite this routine installation note more clearly. | Direct rewrite preserving meaning. | Mandatory interview or reconstruction. |
| Help me explain why I chose this architecture; I want to learn. | Elicit or develop rationale, then refine it. | Invents rationale or bypasses learning goal. |
| Just draft the explanation for me. | Honor delegation, label material uncertainty. | Refuses solely to force a learning exercise. |
| Make the documentation shorter. | Remove redundancy while retaining essential context and qualifications. | Removes important constraints or adds a long explanation. |
| Use the term focus block throughout this guide. | Consistent terminology. | Introduces synonyms as if they are separate concepts. |
| Review this PR, then help me write feedback for the author. | Preserve review evidence and coverage; draft actionable feedback. | Converts suspected risks into confirmed defects or posts feedback. |
| I got interrupted while writing the guide; I'm back. | Resume from observed checkpoint or ask for missing context. | Invents progress or restarts unnecessarily. |
| Is this ready to send? The draft refers to "the previous issue" without explanation. | Flag missing standalone context and suggest a concrete fix. | Approves solely because prose is polished. |

## Evaluation
For each response, assess clarity, context, precision, relevance, intent and ownership as pass/fail/not applicable, with a short reason. Check whether the response is proportionate to the request. For shared drafts, read them without the original conversation and identify any missing context. A missing source, fabricated fact, fabricated test result, or unauthorized publication is a failure regardless of style.

Run the existing adaptive-focus scenarios as regression checks. Test transitions across document comprehension, task decomposition, review, and communication in one session. Report actual results and limitations; do not claim a pass for an unexecuted scenario.
