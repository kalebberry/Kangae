# Vaelis Agent Skill

**Version:** 0.2.0  
**Compatible Core Version:** v0.3.0  
**Author:** Studio Eien  
**License:** MIT  

---

## 1. What is This?

This package contains the canonical **Vaelis Agent Skill**. It is a standalone, model-independent context package that helps AI coding assistants (Claude Code, Cursor, Google Antigravity, OpenAI Codex) make intent-first spatial decisions using Vaelis Core v0.3.0 (`vaelis.css` readable or `vaelis.min.css` minified) alongside native CSS.

---

## 2. File Manifest (8 Canonical Context Files)

```
vaelis/
├── SKILL.md                          # Primary context router (<100 lines)
├── README.md                         # Package documentation and installation guide
├── LICENSE                           # MIT License
├── references/
│   ├── api-contracts.md              # Technical attribute specifications and syntax contracts
│   └── architectural-laws.md         # The 7 Architectural Laws of Vaelis
├── principles/
│   ├── composition-guide.md          # Compositional philosophy, hierarchy, and negative space
│   └── anti-patterns.md              # 13 documented failure modes, traps, and remedies
├── workflows/
│   ├── compose-and-refine.md         # Step-by-step layout authoring workflow
│   └── diagnose-and-fix.md           # Defect diagnosis and repair runbook
└── examples/
    └── curated-specimens.md          # 8 illustrative architectural specimens with zero external dependencies
```

---

Design literacy & critique context: [Editorial Reference Library](./editorial/index.md). The eight canonical files remain the technical baseline; [Composition Critique](./editorial/critique.md) is connected directly to the authoring workflow for greenfield and multi-section refinement, while historical and digital studies are loaded on demand.

Optional game interface context: [Game UI Literacy](./game-ui/index.md). This supports DOM/CSS prototypes; game runtime, input and state are application responsibilities.

## 3. How It Works: Progressive Context Disclosure

The entry point `SKILL.md` contains concise routing rules (maintained under an internal design budget of $\le 100$ lines). When an assistant is asked a question or given a layout task:
1. The assistant loads `SKILL.md`.
2. Based on user intent (new layout, subgrid alignment, debugging overflow, flex wrapping), the assistant reads **only the specific relevant child file**.
3. This eliminates context clutter, demonstrated a 63.7% reduction in selected-document word count in fixture comparisons (without claiming live token savings), and ensures the assistant adheres strictly to Vaelis Core v0.3.0 specifications.

---

## 4. Installation by Platform

### Google Antigravity
- **Workspace Discovery:** Automatically active when placed at `skills/vaelis` in this workspace (verified through live invocation).
- **Project Discovery:** Place this folder at `.agents/skills/vaelis` in another project.
- **Global:** Copy this folder to `~/.gemini/config/skills/vaelis`.

### OpenAI Codex
- **Project Discovery:** Place this folder at `.agents/skills/vaelis` in your repository root.
- **User Global:** Place this folder at `~/.codex/skills/vaelis`.
- **ChatGPT / Custom GPTs:** Attach to assistant knowledge or inject `SKILL.md` into instructions.

### Claude Code
- **Project:** Place this folder at `.claude/skills/vaelis`.
- **Global:** Place this folder at `~/.claude/skills/vaelis`.

### Cursor
- **Project:** Place this folder at `.cursor/skills/vaelis` or `.agents/skills/vaelis`.
- **In Composer:** Reference `@SKILL.md` directly.

---

## 5. Key Boundaries & Verification

- **Authoritative Technical Reference:** See [API Contracts](./references/api-contracts.md) for all verified attributes, custom offsets (`vl-offset="custom"` + `--vl-offset`), full-bleed parent-relative containment, direct-child collapse scope, and debug visualizer behavior.
- **Native CSS First-Class Integration:** All Vaelis rules live in `@layer vl-grid`, so native CSS overrides and hybrid layouts (mixed fixed/fluid tracks, tablet `@media` bridges, pill strips) work cleanly without `!important`.
- **Optional Standalone Validator:** Consumers can run `vaelis-validate.mjs` (`node vaelis-validate.mjs <path>`) with zero npm dependencies to check static Vaelis markup contracts before browser verification.

---

## 6. License

MIT License. Copyright (c) 2026 Sourumeiji / Studio Eien.
