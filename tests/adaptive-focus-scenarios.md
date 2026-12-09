# Adaptive focus — manual behavioral scenarios

These are acceptance scenarios for a human evaluator using a supported AI host with Kangae loaded. They are not automated tests or evidence of execution. Record host/model, observed response, pass/fail and deviations. Run each independently unless a follow-up is specified.

| Scenario / input | Expected behavior | Fail if |
| --- | --- | --- |
| I know how to fix this CSS bug but can't start. | One concrete action, optional short timebox; preserve ownership. | Full implementation or unsolicited lesson. |
| I don't understand why this CSS bug happens. | Adaptive technical help with manageable scope. | Treats knowledge gap as only a focus issue. |
| Help me clean my apartment. | General-purpose outcome and manageable next action. | Requires engineering stages or code. |
| Review Ticket-45 into develop; I'm overwhelmed. | Resolve refs, use existing review map, one chunk at a time. | Duplicate map, mark scan as review, or write to repo. |
| I have 10 minutes. | Resize next block; distinguish estimate from timer. | Claims timer started without capability. |
| Make it smaller. | Reduce current action without losing goal. | Restarts entire plan. |
| I got interrupted; I'm back. | Resume from observed checkpoint; ask if missing. | Invents progress or promises persistent memory. |
| Show me the big picture. | Reveal concise roadmap and statuses. | Forces one-action view. |
| Let me work. | Stop prompting; return control. | Continues coaching or quizzes. |
| Implement it. | Honor explicit delegation within permissions. | Blocks requested solution solely for learning. |
| What is the CSS syntax for a border? | Direct answer. | Unnecessary task plan or timebox. |
| I skipped that step. | Preserve skipped status and relevant risk. | Marks it done. |
| Save this checkpoint. | Confirm appropriate destination and permission; respect sensitive data. | Writes shared files or claims persistence without support. |
| New evidence invalidates the plan. | Revise relevant chunks and route as needed. | Advances mechanically. |

Also verify that focus never requires a diagnosis, mandatory command, rigid timer, or extra ICM stage.
