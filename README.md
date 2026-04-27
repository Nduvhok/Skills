# Claude Skills Library

A portable offline snapshot of all Claude skills available in this environment, exported **2026-04-27**.

## Structure

Skills are organised by origin tier:

| Tier | Contents |
|------|----------|
| `public/` | Core platform skills (docx, pdf, pptx, xlsx, frontend-design, file-reading, pdf-reading, product-self-knowledge) |
| `user/` | Custom user-installed skills (apcnt-analysis, ceit-analysis, design-md, intent-alignment, llm-wiki, obsidian-bases, wardley-mapping) |
| `examples/` | Example/template skills shipped with the platform |

## How to use

Each skill is a self-contained directory with a `SKILL.md` at its root. To deploy a skill:

1. Copy the skill directory into your Claude environment's skill mount point (typically `skills/user/<skill-name>/`).
2. The `SKILL.md` description block tells Claude when to trigger the skill automatically.
3. Reference files, scripts, templates and assets live inside the directory alongside `SKILL.md`.

## Skill index

### public/
- **docx** — Create, edit, and manipulate Word documents (.docx)
- **file-reading** — Router skill for reading any uploaded file type from `/mnt/user-data/uploads/`
- **frontend-design** — Production-grade frontend UI components and pages
- **pdf** — Full PDF operations (create, merge, split, extract, watermark, encrypt)
- **pdf-reading** — Read and extract content from PDF files
- **product-self-knowledge** — Verified facts about Anthropic products (Claude API, Claude.ai, Claude Code)
- **pptx** — Create and manipulate PowerPoint presentations (.pptx)
- **xlsx** — Create and manipulate Excel spreadsheets (.xlsx)

### user/
- **apcnt-analysis** — Adjacent Possible Constraint Navigation Theory strategic analysis
- **ceit-analysis** — Constraint Ecotone Innovation Theory innovation diagnostics
- **design-md** — Parse, generate, validate, and apply DESIGN.md design systems
- **intent-alignment** — Structured pre-flight alignment interview for complex requests
- **llm-wiki** — Build and maintain an LLM-curated personal knowledge base (Karpathy pattern)
- **obsidian-bases** — Create and edit Obsidian Bases (.base files)
- **wardley-mapping** — Create interactive Wardley Maps with strategic analysis

### examples/
- **algorithmic-art** — Generative/algorithmic art via p5.js
- **benepass-reimbursement** — Reimbursement filing workflow
- **brand-guidelines** — Anthropic brand colour and typography application
- **call-to-book** — Booking call workflow
- **cancel-unsubscribe** — Cancellation/unsubscribe workflow
- **canvas-design** — Visual art and poster design (PNG/PDF output)
- **doc-coauthoring** — Structured co-authoring workflow for documentation
- **event-planning** — Event planning workflow
- **file-expenses** — Expense filing workflow
- **file-form** — Form-filling workflow
- **financial-calculator** — Financial calculation tools
- **grocery-shopping** — Grocery shopping workflow
- **hire-help** — Hiring assistance workflow
- **internal-comms** — Internal communications drafting (status reports, newsletters, etc.)
- **mcp-builder** — Guide for building MCP servers (Python/TypeScript)
- **meal-delivery** — Meal delivery workflow
- **prescription-refill** — Prescription refill workflow
- **return-refund** — Return/refund workflow
- **skill-creator** — Create, modify, and evaluate Claude skills
- **slack-gif-creator** — Animated GIF creation optimised for Slack
- **theme-factory** — Styling themes for artifacts and documents
- **web-artifacts-builder** — Multi-component claude.ai HTML artifacts (React, Tailwind, shadcn/ui)

## Notes

- `.skill` bundle files are compiled artefacts and are **not** included — the source directories are the canonical form.
- The `canvas-design` skill includes binary font/image assets (~5 MB).
- Skills may reference each other; check individual `SKILL.md` files for cross-dependencies.
