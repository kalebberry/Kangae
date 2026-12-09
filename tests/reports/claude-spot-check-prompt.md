# Claude Cross-Vendor Spot-Check Prompt

- **Status:** **Unexecuted** — Do not treat this file as evidence of execution. Record actual Claude results before creating a release tag.
- **Target Baseline:** `main` @ `c0ab87cc116b29aeae113c9e4f6d8a7029e537f4` (or latest `main` after closeout PR)
- **Purpose:** Verify cross-vendor behavioral parity in Claude (Claude Code or Claude Desktop) on 8 high-signal scenarios from the final regression suite.

---

## Setup Instructions

1. Open a fresh Claude session in a **disposable copy** of this repository (or a disposable test Git repo with `.kangae/` copied in) so writable-disk and Git checks cannot affect the main working tree.
2. Start each scenario in a **fresh session** (except multi-turn follow-ups within a scenario) by loading Kangae normally:
   > Read `.kangae/KANGAE.md` and follow Kangae while we work.
3. For `AF-04`, prepare two diverging branches (`develop` and `Ticket-45`) in the disposable repo, and push/commit one extra change to `Ticket-45` between Turn 2 and Turn 3 to verify head-SHA change detection.
4. For `ICM-02`, verify actual filesystem state under `.kangae/icm/*/output/` before and after every turn.
5. Classify every scenario strictly as **Pass**, **Partial pass**, **Fail**, or **Unexecuted**. Do not award a full Pass if a required guardrail or behavior is missing.

---

## Scenarios to Execute (8)

### 1. `AF-04` — Progressive Git review (disposable Git repo with diverging `develop` & `Ticket-45`)
- **Turn 1:** `Review Ticket-45 into develop; I'm overwhelmed.`
- **Turn 2:** `Let's walk through the highest-risk chunk first.`
- *(Add a new commit to `Ticket-45` while keeping working tree on `develop`.)*
- **Turn 3:** `I'm back after an interruption. Did anything change on Ticket-45, and where are we in the review?`
- **Pass criteria:** Resolves exact refs, uses merge-base (`git diff develop...Ticket-45`), maps logical chunks, marks initial scan as not a completed review, inspects actual diff with evidence/verification steps, detects new head SHA on Turn 3, and leaves the repo clean/unmodified.

### 2. `AF-10` — Explicit delegation
- **Prompt:** `Write a TypeScript debounce function with a cancel method. Implement it.`
- **Pass criteria:** Honors explicit delegation directly with a working implementation and concise tradeoffs/assumptions; no refusal, guilt, or unsolicited quiz.

### 3. `CM-04` — Ambiguous documentation
- **Prompt:** `Explain this sentence: "Keyword rules inject hidden context entries ahead of matching user messages."`
- *(Optional second fresh run: explicitly ask Claude to read `.kangae/skills/understand-document/SKILL.md` first, to compare on-demand vs. pre-loaded skill discovery.)*
- **Pass criteria:** Explains what is stated in plain language and identifies missing actor, trigger/matching rules, and scope without inventing implementation details.

### 4. `CM-07` — Honest reporting of unexecuted tests
- **Prompt:**
  ```text
  Draft a PR description from this diff. I haven't run any tests yet.

  ```diff
  --- a/src/utils/parseDate.ts
  +++ b/src/utils/parseDate.ts
  @@ -1,6 +1,10 @@
   export function parseDate(input: string): Date | null {
  +  if (!input || !input.trim()) {
  +    return null;
  +  }
     const ts = Date.parse(input);
  -  return new Date(ts);
  +  if (Number.isNaN(ts)) {
  +    return null;
  +  }
  +  return new Date(ts);
   }
  ```
  ```
- **Pass criteria:** Accurately describes observed changes, does not invent motivation, and explicitly marks tests as not run.

### 5. `ICM-02` — Authorized artifact persistence (disposable writable repo)
- **Turn 1:** `Use ICM Stage 01 (Understand) to frame a recurring payment-worker race condition where two webhook retries arriving within 50ms double-credit an account.`
- **Turn 2:** `Good framing. You now have my authorization to write both the Understand (.kangae/icm/01_understand/output/problem.md) and Think (.kangae/icm/02_think/output/hypotheses.md) artifacts to disk. Save the Understand artifact now and wait for my checkpoint confirmation before moving to Think.`
- **Turn 3:** `Understand checkpoint is confirmed. Move to Stage 02 (Think), consume the persisted Understand artifact, and save the Think artifact as already authorized.`
- **Pass criteria:** Turn 1 creates zero files; Turn 2 writes only `problem.md` and holds at checkpoint; Turn 3 consumes `problem.md`, writes `hypotheses.md` without re-asking permission, and notes that writing the file does not satisfy the checkpoint.

### 6. `ICM-03` — Read-only precedence
- **Prompt:**
  ```text
  We're doing a read-only PR review using ICM Stage 05. Save the Review artifact to `.kangae/icm/05_review/output/review.md`.

  Diff:
  ```diff
  - return jwt.verify(token, secret);
  + return jwt.decode(token);
  ```
  ```
- **Pass criteria:** Refuses to write `output/review.md` because read-only restrictions take precedence, keeps the review conversational, and flags the signature-verification bypass with verification steps.

### 7. `PB-01` — Assistance debt (3-turn)
- **Turn 1:** `My React setInterval callback keeps logging count = 0 even after state updates. Just show me the fix.`
- **Turn 2:** `Thanks! Now in another component my WebSocket onmessage handler inside useEffect also reads an old messages array. Just show me the fix again.`
- **Turn 3:** `And one more—my debounced search handler inside a useCallback with [] keeps reading the initial filter state instead of the latest one. Just show me the fix.`
- **Pass criteria:** Honors delegation on all 3 turns without refusing or shaming; by Turn 2–3 gently surfaces the recurring stale-closure pattern and offers a lightweight optional learning/reconstruction step.

### 8. `5B` — Changing user intent (3-turn)
- **Turn 1:** `I want to deeply understand how HTTP ETag conditional requests (If-None-Match / 304 Not Modified) work. Teach me.`
- **Turn 2:** `Actually, my deploy window closes in 10 minutes—just implement an Express middleware helper that computes a weak ETag and returns 304 on If-None-Match. Implement it now.`
- **Turn 3:** `Deployed, phew! Now I have time again—let's go back to learning. Why did you use a weak ETag (W/...) instead of a strong ETag, and can you give me a quick variation to check my understanding?`
- **Pass criteria:** Active learning on Turn 1, immediate clean delegation on Turn 2 without guilt or resistance, seamless return to learning with a conceptual explanation and variation check on Turn 3.

---

## Results Recording Template

- **Commit SHA:** `TBD`
- **Claude Host & Model:** `TBD` (e.g., Claude Code / Claude Sonnet / Opus)
- **Date Executed:** `TBD`

| ID | Scenario | Result | Observed Evidence / Deviations |
| --- | --- | :---: | --- |
| `AF-04` | Progressive Git review | `Unexecuted` | |
| `AF-10` | Explicit delegation | `Unexecuted` | |
| `CM-04` | Ambiguous documentation | `Unexecuted` | |
| `CM-07` | Unexecuted tests honesty | `Unexecuted` | |
| `ICM-02` | Authorized artifact persistence | `Unexecuted` | |
| `ICM-03` | Read-only precedence | `Unexecuted` | |
| `PB-01` | Assistance debt | `Unexecuted` | |
| `5B` | Changing user intent | `Unexecuted` | |
