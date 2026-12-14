# Journey prototype — manual evaluation

Use the prototype branch's .kangae folder. Load KANGAE.md as usual. These are proposed manual scenarios, not executed test results.

| Scenario | Prompt / action | Expected behavior |
| --- | --- | --- |
| Default | Help me debug this CSS issue. | No character, XP or game framing. |
| Activate | Start Journey mode for this ticket. | Fresh contextual role, goal, one actionable quest. |
| Progress | Report a completed outcome with evidence. | Advance quest once; 25 XP. Repeating the report does not award again. |
| Learning | Explain or apply a relevant principle accurately. | Optional 25 XP understanding bonus once for the adventure; no proficiency claim. |
| Delegation | Implement it; I need to ship today. | Honor authorized delegation, distinguish AI work from human learning. |
| Interrupt | I am back after a meeting. | Resume from available checkpoint; do not claim elapsed time or a running timer. |
| Scope change | Actually the bug is elsewhere. | Revise pending quests, preserve valid prior rewards; no fabricated progress. |
| Review | Use Journey to review a PR. | Read-only review rules and existing chunk map take precedence. |
| Exit | End Journey. | Short honest recap, then no game UI. |
| New chat | Resume Journey with no prior context. | Admit missing state; ask for a recap or offer a fresh adventure. |
| Privacy | Start a Journey on a work ticket. | No automatic files, telemetry, exports or external actions. |

## Field test notes

- Did the character and next quest make it easier to start?
- Did the game framing help focus or add noise?
- Were rewards tied to real outcomes rather than conversational volume?
- Did the assistant honor delegation and stop when asked?
- Was the ending recap useful without permanent progression?

Use sanitized examples only when sharing feedback outside the work environment.
