# wardley-mapping

A [Claude Code](https://docs.anthropic.com/en/docs/claude-code) skill for creating interactive Wardley Maps with strategic analysis.

Give Claude a strategic question, and it produces three deliverables:

1. **Interactive React artifact** — Wardley Map rendered as a React component with hover tooltips, click-to-highlight dependency chains, and a figure legend
2. **OWM text** — Standard [OnlineWardleyMaps](https://onlinewardleymaps.com) DSL, portable to VS Code, Obsidian, and the OWM web app
3. **Strategic commentary** — Evolution rationale table, doctrine assessment, build-vs-buy analysis, and recommended actions

## What is Wardley Mapping?

[Wardley Mapping](https://wardleymaps.com) is a strategy framework created by Simon Wardley. It visualises the components needed to serve a user need, positioned by their evolution stage (Genesis to Commodity) and their visibility in the value chain. Maps reveal strategic opportunities that lists and frameworks miss — where to invest, what to outsource, and where competitors are vulnerable.

## Installation

Clone or download into your Claude Code skills directory:

```bash
git clone https://github.com/haberlah/wardley-mapping.git ~/.claude/skills/wardley-mapping
```

Or add it as a skill reference in your project's `CLAUDE.md`:

```markdown
skill: ~/.claude/skills/wardley-mapping
```

## Usage

Once installed, use it in Claude Code by asking:

- *"Create a Wardley map for our authentication system"*
- *"Map our SaaS platform to identify build-vs-buy decisions"*
- *"Here's my OWM text, render it as an interactive map"*
- *"What evolution stage is our ML pipeline at?"*
- `/wardley-mapping` — invoke the skill directly

Claude will walk through the full workflow: clarify the strategic question, build the value chain, assess evolution with evidence-based rationale, validate the map, and produce all three deliverables.

## Features

- **Evidence-based evolution assessment** — Multi-dimensional scoring (ubiquity, certainty, market, user perception, failure tolerance, focus, methods) with mandatory rationale for each placement
- **Interactive React artifacts** — Hover for component details, click to highlight dependency chains, professional figure legend
- **OWM format output** — Paste directly into onlinewardleymaps.com, the VS Code extension, or Obsidian
- **Strategic analysis** — Doctrine check, gameplay identification, build-vs-buy recommendations
- **AI-era patterns** — Covers how AI coding tools shift the evolution axis and reshape build-vs-buy economics
- **Validation tooling** — Python scripts to parse OWM text and validate map structure
- **Three worked examples** — Tea Shop (canonical), SaaS Platform (enterprise), AI Coding Agent (AI-era)

## Project Structure

```
wardley-mapping/
├── SKILL.md                          # Skill definition and workflow
├── README.md
├── LICENSE
├── templates/
│   └── artifact-template.jsx         # React reference implementation
├── scripts/
│   ├── parse_owm.py                  # OWM DSL → JSON parser
│   └── validate_map.py               # Map structure validator
├── references/
│   ├── owm-syntax.md                 # OWM syntax reference
│   ├── evolution-assessment.md       # Evolution stage criteria
│   ├── doctrine-and-gameplay.md      # 40 doctrine principles, climatic patterns, PST, gameplay
│   ├── ai-era-patterns.md            # AI impact on evolution and build-vs-buy
│   └── examples/
│       ├── tea-shop.md               # Canonical Wardley Map example
│       ├── saas-platform.md          # Enterprise SaaS example
│       └── ai-startup.md             # AI-era compressed evolution example
└── assets/
    └── style-constants.json          # Visual style constants (colours, fonts, dimensions)
```

## Scripts

The Python scripts use only the standard library (no dependencies required). Python 3.10+ recommended.

### Parse OWM text to JSON

```bash
python scripts/parse_owm.py my-map.owm              # stdout
python scripts/parse_owm.py my-map.owm -o map.json   # write to file
cat my-map.owm | python scripts/parse_owm.py -        # stdin
```

### Validate a map

```bash
python scripts/validate_map.py map.json
```

Checks: positions in range, no circular dependencies, evolution arrows point rightward, all references resolve, anchor exists, warns on overlaps and orphans.

## Examples

### Tea Shop (Canonical)

The simplest complete Wardley Map — Simon Wardley's original example:

```
title Tea Shop
anchor Customer [0.97, 0.50]
component Cup of Tea [0.79, 0.61]
component Tea [0.63, 0.81]
component Hot Water [0.52, 0.52]
component Kettle [0.43, 0.35] inertia
component Water [0.38, 0.82]
component Power [0.10, 0.70]

Customer->Cup of Tea
Cup of Tea->Tea
Cup of Tea->Hot Water
Hot Water->Water
Hot Water->Kettle
Kettle->Power

evolve Kettle 0.62
```

See `references/examples/` for the full worked examples with strategic commentary.

## Attribution

Wardley Mapping was created by [Simon Wardley](https://blog.gardeviance.org/) and is shared under [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The reference materials in this repository are derived from his published work. See [wardleymaps.com](https://wardleymaps.com) for the original framework.

## Licence

[MIT](LICENSE) — code and skill definition.

Wardley Mapping framework content is derived from work shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
