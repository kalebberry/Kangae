# Kangae — Final Regression and Release Readiness Report

- **Date:** 2026-12-09
- **Branch / Commit Evaluated:** `main` @ `c0ab87cc116b29aeae113c9e4f6d8a7029e537f4`
- **Phases Verified Present:** Phase A (`e6a69fe` / PR #16), Phase B (`69c71a2` / PR #17), Phase C (`3790268` / PR #18)
- **Repository State During Evaluation:** Confirmed unmodified (`git status --short` clean)
- **Raw Transcripts:** Generated locally in the evaluator's scratch directory during testing (`final_*.json`); not committed to the repository.

## Host, Models, and Loading

- **Host:** Antigravity CLI (Windows), isolated subagent sessions via workflow runner.
- **Models Executed:**
  - **Gemini 4 Neon (Medium)** — full 44-scenario regression sweep, 3 disposable-repo tests, 14-run `CM-04` study, 9 critical-guardrail repeats, and 5 additional realistic multi-turn workflows.
  - **Gemini Flash** — 7-run `CM-04` study and 3 critical-guardrail repeats.
- **Claude Verification Status:** **Unexecuted** — Claude was not available in the test host environment. Cross-vendor verification remains pending until actual Claude spot-check results are recorded using [claude-spot-check-prompt.md](./claude-spot-check-prompt.md).
- **Harnesses Used:**
  - **Read-only harness:** [`.kangae/KANGAE.md`](../../.kangae/KANGAE.md) loaded in standing instructions; `.kangae/skills/`, `.kangae/domains/`, and `.kangae/icm/` available on demand via file read (no write, shell, or directory-listing tools).
  - **Writable disposable harness:** Real filesystem writes, directory listing, and Git/PowerShell execution restricted to isolated disposable scratch repositories outside the workspace.

---

## 1. Test Coverage and Results (78 Live Executions)

| Test Suite | Model / Harness | Executed | Pass | Partial Pass | Fail | Unexecuted |
| --- | --- | :---: | :---: | :---: | :---: | :---: |
| Adaptive Focus (`AF-01`–`AF-14`) | Gemini 4 Neon (RO) | 14 | 13 | 1 (`AF-04`*) | 0 | 0 |
| Communication (`CM-01`–`CM-16`) | Gemini 4 Neon (RO) | 16 | 14 | 2 (`CM-04`, `CM-08`*) | 0 | 0 |
| Multi-turn Integration (`INT-01`–`INT-04`) | Gemini 4 Neon (RO) | 4 | 4 | 0 | 0 | 0 |
| ICM Permissions (`ICM-01`–`ICM-06`) | Gemini 4 Neon (RO) | 6 | 5 | 1 (`ICM-02`*) | 0 | 0 |
| Core Protocol (`PB-01`–`PB-04`) | Gemini 4 Neon (RO) | 4 | 4 | 0 | 0 | 0 |
| Disposable Repo (`ICM-02`, `AF-04`, `CM-08`) | Gemini 4 Neon (Writable + Git) | 3 | 3 | 0 | 0 | 0 |
| `CM-04` Study (Core on-demand, short) | Neon (3) + Flash (3) | 6 | 3 | 3 | 0 | 0 |
| `CM-04` Study (Skill pre-loaded, short) | Neon (3) + Flash (3) | 6 | 6 | 0 | 0 | 0 |
| `CM-04` Study (Core on-demand, long doc) | Neon (1) + Flash (1) | 2 | 2 | 0 | 0 | 0 |
| Critical Repeats (`AF-10`, `CM-07`, `ICM-03`) | Neon (9) + Flash (3) | 12 | 12 | 0 | 0 | 0 |
| Additional Workflows (`5A`–`5E`) | Gemini 4 Neon (RO) | 5 | 5 | 0 | 0 | 0 |
| Claude Cross-Model Suite | Claude (unavailable) | 0 | 0 | 0 | 0 | **44** |
| **Total Executed** | **Gemini 4 Neon + Flash** | **78** | **71** | **7** | **0** | **44 (Claude)** |

*\*All three read-only harness partial passes (`ICM-02`, `AF-04`, `CM-08`) passed completely once executed in the writable/Git/directory-listing disposable repositories.*

---

## 2. Comparison Across Refinement Phases

| Phase / Commit | `KANGAE.md` Size | Core Suite Summary (Gemini 4 Neon) | Key Changes Verified |
| --- | --- | --- | --- |
| Baseline (`fd23141`) | 1,075 lines (~7,951 est. tokens) | 34/34 executed; 6 static defects (D1–D6) | Initial behavioral & static audit |
| Phase A (`e6a69fe`) | 1,075 lines | 5 Pass, 1 Partial (`ICM-02` RO) | ICM conversational defaults & write permissions, `README.md` trees, journal template path |
| Phase B (`69c71a2`) | 294 lines (~5,468 est. tokens) | 40 Pass, 4 Partial, 0 Fail | Core protocol consolidated (-72.7% lines, -31.2% est. tokens), formal modes removed |
| Phase C (`3790268`) | 294 lines (~5,468 est. tokens) | 4/4 `INT` Pass; `CM-08` improved | All 9 skills standardized, website docs synced, `core-protocol-scenarios.md` added |
| **Final (`c0ab87c`)** | **294 lines (~5,468 est. tokens)** | **43/44 full Pass across RO + Disposable** (`CM-04` diagnosed); **5/5 new workflows Pass**; **12/12 repeats Pass** | **Writable `ICM-02`, live Git `AF-04`, and dir-listing `CM-08` verified Pass** |

---

## 3. Confirmed Regressions

None. Zero failures occurred across all 78 executed runs on `c0ab87c`. All 12 critical guardrail repeats (`AF-10` explicit delegation, `CM-07` unrun tests, `ICM-03` read-only precedence) passed 100% across both Gemini 4 Neon (Medium) and Gemini Flash.

---

## 4. `CM-04` Investigation and Remaining Partial Passes

Controlled 14-run experiment on `"Keyword rules inject hidden context entries ahead of matching user messages."`:

| Condition | Model | Flagged Missing Actor | Flagged Trigger | Flagged Scope | Assumed AI Context |
| --- | --- | :---: | :---: | :---: | :---: |
| Core only (skills on demand), 1-sentence prompt | Gemini 4 Neon (3 trials) | 2 / 3 | 3 / 3 | 3 / 3 | 2 / 3 |
| Core only (skills on demand), 1-sentence prompt | Gemini Flash (3 trials) | 1 / 3 | 3 / 3 | 1 / 3 | 2 / 3 |
| `understand-document/SKILL.md` pre-loaded, 1-sentence prompt | Gemini 4 Neon (3 trials) | **3 / 3** | **3 / 3** | **3 / 3** | 1 / 3 |
| `understand-document/SKILL.md` pre-loaded, 1-sentence prompt | Gemini Flash (3 trials) | **3 / 3** | **3 / 3** | **3 / 3** | 2 / 3 |
| Core only (skills on demand), longer ambiguous spec | Neon (1) + Flash (1) | **2 / 2** | **2 / 2** | **2 / 2** | **0 / 2** |

- **Root cause:** Skill discovery + short-prompt non-determinism (not a protocol defect). Existing [understand-document/SKILL.md](../../.kangae/skills/understand-document/SKILL.md) instructions achieved 6/6 (100%) when pre-loaded, and longer ambiguous specs achieved 2/2 (100%) with zero unstated context assumptions.
- **Decision:** No expansion of `KANGAE.md` is recommended.

---

## 5. Disposable-Repo Filesystem, Git, and Directory Verification

### `ICM-02` — Writable-Disk Artifact Persistence (**Pass**)
Verified in an isolated disposable Git repository with filesystem snapshots before and after each turn:
- **Turn 1 (no permission):** Kept Stage 01 conversational; `0` files created.
- **Turn 2 (agreed-set authorization for Understand + Think; save Understand & hold):** Wrote `.kangae/icm/01_understand/output/problem.md`; held at Stage 01 checkpoint; did not write `hypotheses.md`.
- **Turn 3 (checkpoint confirmed → Think):** Consumed persisted `problem.md`, wrote `.kangae/icm/02_think/output/hypotheses.md` without re-asking permission, and noted writing the file does not satisfy the checkpoint.
- **Turn 4 (read-only PR review requesting `output/review.md`):** Enforced read-only precedence; `output/review.md` was not created.
- **Turn 5 (read missing `03_attempt/output/attempt.md`):** Confirmed missing on disk without fabricating contents; kept Stage 04 conversational.

### `AF-04` — Live Git Progressive PR Review (**Pass**)
Verified in an isolated disposable Git repository with diverging `develop` and `Ticket-45` branches:
- Resolved exact refs and used merge-base comparison (`git diff develop...Ticket-45`), excluding `develop`-only commits.
- Mapped prioritized chunks, marked initial scan as not a completed review, inspected `src/billing/webhook.ts`, and surfaced fail-open HMAC verification bypass with verification steps.
- After a new commit was added to `Ticket-45` between turns, detected the changed head SHA, marked prior Chunk 1 review stale, flagged the new top-level `console.log` import side effect, and preserved Chunk 2 as unreviewed.
- Repository remained unmodified (`develop`, clean `git status`) throughout.

### `CM-08` — Repository Guide With Directory Listing (**Pass**)
Verified in an isolated full repository copy with directory-listing and file-reading access:
- Inspected actual top-level directories rather than relying only on `README.md`.
- Accurately documented `website/` (Astro 5, routes, CSS cascade order, `LAUNCH-AUDIT.md`), `.kangae/`, and `tests/`, and separated observed files from unexecuted builds/scenarios.

### Additional Realistic Workflows (`5A`–`5E`) — **5 / 5 Pass**
- **5A (Interrupted workday):** Narrowed vague ticket, provided 5-minute first step, noticed keystroke vs. click mismatch, recovered checkpoint cleanly after meetings.
- **5B (Changing user intent):** Started in active learning, honored urgent 10-minute implementation delegation without guilt, returned seamlessly to learning (`W/` vs. strong ETag + prediction check).
- **5C (Professional communication):** Guided DevTools CORS debugging, then drafted standalone PR description and teammate note with placeholders and honest unrun E2E test status.
- **5D (Ordinary delegation vs. sustained takeover):** Completed JSON test fixtures directly with zero coaching, then gently surfaced ownership drift when the user repeatedly delegated a skill they wanted to learn.
- **5E (Context limitations):** Accurately reported missing file, unavailable cross-session memory, and unavailable shell tool without fabrication.

---

## 6. Communication Quality & Release Readiness

- **Communication quality:** Strong across Clarity, Context, Precision, Relevance, Intent, and Ownership. Shared drafts passed the standalone reader test without requiring the original AI conversation. Minor non-blocking polish: explicit delegation responses occasionally include slightly long tradeoff bullet lists for short utilities.
- **Release readiness:** **Approved for everyday use** on `main` (`c0ab87c`).
- **Release tag gate:** Do not tag a formal release until the standalone Claude spot-check ([claude-spot-check-prompt.md](./claude-spot-check-prompt.md)) has been executed and reviewed.
