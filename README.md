# Kangae — 考え

**Think with AI, not through AI.**

*Kangae* (考え) means **thought**, **thinking**, or **an idea** in Japanese.

Kangae is a way of working with AI that protects the reasoning, debugging, experimentation, judgment, and learning that build real engineering capability.

The goal is simple: use AI for leverage without turning yourself into a passive reader of generated solutions.

## How to use Kangae

Kangae is packaged as one portable folder:

```text
.kangae/
├── KANGAE.md
├── JOURNAL-TEMPLATE.md
├── skills/
│   ├── debug-with-me/
│   ├── review-this/
│   ├── teach-me/
│   ├── reconstruct/
│   ├── journal/
│   ├── understand-code/
│   ├── break-down-task/
│   ├── understand-document/
│   └── communicate-clearly/
├── domains/
│   └── language-learning/
└── icm/
    ├── CONTEXT.md
    ├── 01_understand/
    ├── 02_think/
    ├── 03_attempt/
    ├── 04_test/
    ├── 05_review/
    └── 06_reflect/
```

To use it in a project:

1. Copy the entire `.kangae/` folder into the project root.
2. Tell your AI coding assistant:

> Read `.kangae/KANGAE.md` and follow Kangae while we work.

3. Work normally. Kangae handles adaptive assistance, skills, and optional ICM routing without requiring you to manage them manually.

Example:

```text
my-project/
├── .kangae/
│   ├── KANGAE.md
│   ├── JOURNAL-TEMPLATE.md
│   ├── skills/
│   ├── domains/
│   └── icm/
├── package.json
└── src/
```

If your AI tool supports persistent project instructions, point its native instruction file at `.kangae/KANGAE.md`. This keeps Kangae itself vendor-neutral.

### Keep Kangae local in a work repository

If you want Kangae available locally without committing it to a company repository, add this to:

```text
.git/info/exclude
```

```text
.kangae/
```

Then verify with:

```bash
git status
```

Unlike the project's shared `.gitignore`, `.git/info/exclude` stays local to your clone.

> Ignore rules do not untrack files that are already committed or staged.

## What Kangae is for

Kangae is designed for developers who want AI assistance without outsourcing the parts of software development they still want to learn and retain.

It encourages AI to:

- let you reason before taking over,
- adapt help when you are genuinely stuck,
- preserve productive struggle,
- help test hypotheses instead of guessing,
- explain why solutions work,
- distinguish bugs from preferences,
- use AI code review as a second opinion rather than a source of truth,
- return control once you can continue on your own.

It does **not** mean refusing AI-generated code. Delegation is useful when the work is repetitive, low-value, already understood, or when speed matters more than practice.


## Context-aware, without becoming a generic study mode

Kangae keeps one core objective: **use AI without outsourcing the thinking that develops your capability.**

It can adapt naturally to three common contexts:

- **Build** — preserve engineering ownership while creating and debugging software.
- **Study** — preserve active learning through recall, prediction, practice, and progressively stronger guidance.
- **Review** — preserve judgment through verification, evidence, tradeoffs, and independent evaluation.

These are not separate protocols, and you do not need to manually switch between them. A single session can move between Build, Study, and Review as the work changes.

## Anti-deskilling checks

Kangae also includes three lightweight checks that stay mostly invisible during normal work:

- **Proof of understanding** — when it matters, verify that you can explain, predict, recreate, or apply the important idea rather than merely recognize the AI's answer.
- **AI takeover detection** — notice sustained patterns where AI is doing nearly all of the meaningful engineering work and gently return ownership.
- **Assistance debt** — notice when the same concept repeatedly requires heavy AI help and suggest a focused learning or reconstruction step.

These are not scores, quizzes, or mandatory gates. They exist to catch patterns that can quietly turn useful assistance into dependency. See [core protocol scenarios](./tests/core-protocol-scenarios.md) for manual evaluation.

## Reusable skills

Kangae keeps its core behavior always on, while repeatable workflows can live as skills.

```text
.kangae/skills/
├── debug-with-me/
│   └── SKILL.md
├── review-this/
│   └── SKILL.md
├── teach-me/
│   └── SKILL.md
├── reconstruct/
│   └── SKILL.md
├── journal/
│   └── SKILL.md
├── understand-code/
│   └── SKILL.md
├── break-down-task/
│   └── SKILL.md
├── understand-document/
│   └── SKILL.md
└── communicate-clearly/
    └── SKILL.md
```

The distinction is simple:

> **Protocol = always-on behavior. Skill = reusable workflow.**

The skills cover structured debugging, review, deliberate learning, reconstruction after AI help, engineering journaling, guided understanding of unfamiliar code or codebases, task decomposition, document comprehension, and clear communication.

Skills are inferred from natural language. You do not need to remember or invoke their names. For example, "help me understand this project" or "walk me through this file" should naturally use the Understand Code workflow.

Lightweight overrides such as `Hint`, `Let me try`, `I'm lost`, `Just show me`, and `Implement it` stay conversational rather than becoming skills.

If an AI tool supports reusable skills, these files can be adapted to its skill system. If it does not, the Markdown still works as a portable workflow definition.


## Adaptive focus and task decomposition

Kangae adapts both technical assistance and the amount of work visible at once. If you understand a task but cannot get started, it can narrow the next action without taking over or teaching concepts you already know.

Try natural requests such as "help me focus on this ticket", "break down this assignment", "make it smaller", or "I'm back after a meeting". No command is required. The [Break Down Task skill](./.kangae/skills/break-down-task/SKILL.md) supports coding and general tasks, optional timeboxes, and conversational checkpoints. Focus works across existing skills and ICM stages rather than replacing them.

Timeboxes are suggestions unless the host supports actual timers. Checkpoints are conversational by default; persistence requires host support and permission. See [manual behavioral scenarios](./tests/adaptive-focus-scenarios.md) for evaluation.

## Experimental Journey (opt-in)

Try "Start Journey mode for this ticket" after loading Kangae. Journey assigns a temporary character and turns real work into manageable quests with session-only XP. Ask "show my quests", "less story", or "end Journey" at any time. No persistent character, accounts, synchronization, or automatic file writes. Progress may be lost when the conversation ends. See [Journey](./.kangae/skills/journey/SKILL.md) and [manual scenarios](./tests/journey-scenarios.md).

## Clear communication

Kangae uses direct language, relevant context, consistent terminology, and evidence-backed claims in its own responses. It adjusts detail to the reader rather than requiring a special mode.

Ask it to explain a confusing ticket or document, or to help draft a PR description or technical guide. [Understand Document](./.kangae/skills/understand-document/SKILL.md) helps identify meaning and uncertainty. [Communicate Clearly](./.kangae/skills/communicate-clearly/SKILL.md) helps establish intent, verify claims, and prepare a draft for human review.

Shared documentation should make sense to its intended reader without the original AI conversation. See [communication scenarios](./tests/communication-scenarios.md) for manual evaluation.

## Progressive pull-request review

The `review-this` skill supports small code reviews and larger PRs without requiring a special command. For example:

```text
I need to review Ticket-45 into develop.
```

Kangae first resolves and verifies the source (`Ticket-45`) and target (`develop`) refs, then compares the proposed changes against their merge base. If the ticket name does not uniquely identify a branch or PR, it asks for clarification.

For larger changes, it maps the diff into **logical, risk-prioritized chunks** rather than arbitrary line ranges. It presents an overview, then offers a findings-first review, a guided chunk-by-chunk walkthrough, or a deep dive into a specific concern. You can skip, revisit, or resume chunks while keeping track of what was actually inspected and what remains unreviewed.

An initial scan is **not** a completed review. Findings distinguish evidence-backed defects from suspected risks, tradeoffs, and preferences, with verification steps. Kangae stays read-only during review: it does not approve, comment on, merge, or change the PR unless separately asked.

See [the Review This skill](./.kangae/skills/review-this/SKILL.md) for the full workflow.

## Optional domains

Kangae can also apply its core philosophy outside software development through small optional domain packs.

The first domain is **Language Learning**:

```text
.kangae/domains/
└── language-learning/
    ├── CONTEXT.md
    ├── understand-sentence.md
    ├── practice-grammar.md
    ├── recall-vocab.md
    └── conversation-practice.md
```

It uses the same Kangae ideas—adaptive assistance, learning through friction, proof of understanding, and return control—but applies them to recall, comprehension, grammar, vocabulary, and conversation.

For example, "help me understand this Japanese sentence" should let you attempt the meaning before revealing a translation, while "let's practice Japanese conversation" should preserve conversational flow and correct selectively.

You do not need to invoke the domain or workflow by name.

## Optional ICM workspace

Kangae includes an optional ICM-style workspace for making important stages of development visible and reviewable.

```text
.kangae/icm/
├── CONTEXT.md
├── 01_understand/
│   └── CONTEXT.md
├── 02_think/
│   └── CONTEXT.md
├── 03_attempt/
│   └── CONTEXT.md
├── 04_test/
│   └── CONTEXT.md
├── 05_review/
│   └── CONTEXT.md
└── 06_reflect/
    └── CONTEXT.md
```

The stages roughly map to:

**Understand → Think → Attempt → Test → Review → Reflect**

They are **not a required pipeline**. Use only the stages that add value.

Kangae remains the behavior layer; ICM becomes the workflow layer. Each stage defines what it reads, what job it owns, what artifact it produces, and what checkpoint should be satisfied before routing onward.

You do **not** need to manually operate the stages. The AI should infer which stages add value, and stages may be skipped or revisited as evidence changes the direction of the work.

A useful shorthand is:

> **Core protocol (Kangae)** = always-active collaboration behavior. **Skills** = reusable workflows activated by intent. **Domains** = optional subject-specific guidance. **ICM** = optional structured engineering lifecycle and artifacts (conversational by default).

See [.kangae/icm/CONTEXT.md](./.kangae/icm/CONTEXT.md) for routing and artifact permission guidance, and [ICM permission scenarios](./tests/icm-permission-scenarios.md) for manual evaluation.

## Engineering journal

Kangae can also be used to keep a lightweight engineering journal for reflection.

After a meaningful debugging, build, study, or review session, the AI can draft a short entry covering:

- the problem,
- what you initially thought,
- what you tried,
- what the evidence showed,
- what changed your mind,
- the decision you made,
- what you learned,
- and what you still want to revisit.

The journal is meant for **review and reflection**, not passive logging. You should correct the AI's draft so the final entry reflects your actual understanding.

A suggested template is included in [.kangae/JOURNAL-TEMPLATE.md](./.kangae/JOURNAL-TEMPLATE.md).

## Core idea

> **Use AI aggressively for leverage, but conservatively for cognition.**

AI should amplify your engineering ability, not become a substitute for developing it.

## Protocol

See [.kangae/KANGAE.md](./.kangae/KANGAE.md).

## Repository notes

- **`.kangae/`** — Portable protocol, skills, optional domains, and optional ICM workspace copied into user projects.
- **`tests/`** — Manual behavioral evaluation scenarios and verification reports (`tests/reports/`).
- **`website/`** — Astro documentation and product website for Kangae.

## License

MIT.
