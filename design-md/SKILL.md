---
name: design-md
description: >
  Parse, generate, validate, apply, and export DESIGN.md design systems — Google's open format specification for describing visual identity to coding agents. Trigger on ANY of the following: user mentions "DESIGN.md", "design system", "design tokens", "brand tokens", "visual identity for AI", "design spec", "color tokens", "typography tokens", "component tokens", or asks Claude to "apply a design", "use this design system", "generate a DESIGN.md", "lint my design tokens", "export to Tailwind", "export to DTCG". Also trigger when the user uploads or pastes a YAML+Markdown file that looks like a design token file. Use this skill to: (1) generate a new DESIGN.md from a creative brief or brand description, (2) read/parse an existing DESIGN.md and apply it to a React/HTML artifact, (3) validate a DESIGN.md for spec compliance + WCAG contrast, (4) diff two DESIGN.md versions, (5) export tokens to Tailwind theme or DTCG format.
---

# DESIGN.md Skill

Implements the [Google Labs DESIGN.md spec](https://github.com/google-labs-code/design.md) — a format combining YAML front matter (machine-readable tokens) with Markdown prose (human-readable rationale) to give agents a persistent, structured understanding of a design system.

---

## Format Overview

A DESIGN.md file has two layers:

1. **YAML front matter** (`---` fences) — normative design tokens: exact colors, typography, spacing, rounded, components.
2. **Markdown body** (`##` sections) — rationale for *why* those values exist and how to apply them.

### Token Schema

```yaml
version: alpha               # optional
name: <string>               # required
description: <string>        # optional
colors:
  <token-name>: "#RRGGBB"   # sRGB hex only
typography:
  <token-name>:
    fontFamily: <string>
    fontSize: <Dimension>     # px | em | rem
    fontWeight: <number>      # 100–900
    lineHeight: <number|Dimension>
    letterSpacing: <Dimension>
    fontFeature: <string>     # font-feature-settings
    fontVariation: <string>   # font-variation-settings
rounded:
  <scale>: <Dimension>        # xs/sm/md/lg/xl/full
spacing:
  <scale>: <Dimension|number>
components:
  <component-name>:
    backgroundColor: <Color|{ref}>
    textColor: <Color|{ref}>
    typography: <{ref}>
    rounded: <Dimension|{ref}>
    padding: <Dimension>
    size|height|width: <Dimension>
```

**Token References**: `{colors.primary}`, `{rounded.md}` — dot-path to any YAML value.

### Section Order (Canonical)

| # | Section | Aliases |
|---|---------|---------|
| 1 | Overview | Brand & Style |
| 2 | Colors | |
| 3 | Typography | |
| 4 | Layout | Layout & Spacing |
| 5 | Elevation & Depth | Elevation |
| 6 | Shapes | |
| 7 | Components | |
| 8 | Do's and Don'ts | |

---

## Workflows

### 1. GENERATE a DESIGN.md from a Brief

When user provides a brand description, color preferences, aesthetic direction, or asks for "a design system for X":

**Step 1:** Extract from the brief:
- Brand name and personality adjectives (e.g., "institutional", "playful", "minimal")
- Color preferences or existing hex values
- Font preferences or category (serif/sans/mono)
- Target product type (dashboard, marketing, editorial, app)

**Step 2:** Generate YAML front matter:
- `primary`: dominant ink/text color
- `secondary`: supporting/muted tone
- `tertiary`: single interaction/accent color
- `neutral`: background foundation
- Typography: 3–6 levels (`h1`, `h2`, `body-md`, `body-sm`, `label-caps` minimum)
- `rounded`: sm/md/lg scale
- `spacing`: xs/sm/md/lg/xl scale
- `components`: at minimum `button-primary`, `button-secondary`, `input`

**Step 3:** Write Markdown body sections (Overview, Colors, Typography, Layout, Shapes, Components, Do's and Don'ts). Explain the *why* behind each token choice. Name colors descriptively ("Boston Clay", "Midnight Slate").

**Step 4:** Run internal WCAG check on all component `backgroundColor`/`textColor` pairs (see Validation section).

**Output format:** A `.md` code block containing the full DESIGN.md. If a file is requested, write to `/mnt/user-data/outputs/DESIGN.md`.

---

### 2. APPLY a DESIGN.md to an Artifact

When user uploads/pastes a DESIGN.md or references one, and asks to build a UI:

**Step 1:** Parse the YAML front matter:
```
- Extract all color tokens → build a CSS custom property map
- Extract typography → map to CSS font stacks
- Extract spacing/rounded → build utility values
- Extract components → build component-level styles
```

**Step 2:** Resolve all `{path.to.token}` references recursively before emitting CSS.

**Step 3:** Emit CSS variables block at the top of the artifact:
```css
:root {
  --color-primary: #1A1C1E;
  --color-secondary: #6C7278;
  --color-tertiary: #B8422E;
  --color-neutral: #F7F5F2;
  --font-h1: 'Public Sans', sans-serif;
  --size-h1: 3rem;
  --weight-h1: 600;
  /* ... */
  --rounded-sm: 4px;
  --rounded-md: 8px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
}
```

**Step 4:** Apply component tokens when rendering `button-primary`, `input`, etc.

**Step 5:** Respect prose rationale — if the Overview says "flat design, no shadows", do not add `box-shadow`. Read Do's and Don'ts strictly.

---

### 3. VALIDATE a DESIGN.md

When user asks to "lint", "validate", or "check" a DESIGN.md:

Run these checks and output structured findings:

| Rule | Severity | Check |
|------|----------|-------|
| `broken-ref` | **error** | Every `{path.to.token}` resolves to a defined primitive |
| `missing-primary` | **warning** | `colors.primary` exists |
| `contrast-ratio` | **warning** | Component `backgroundColor`/`textColor` pairs ≥ 4.5:1 (WCAG AA) |
| `orphaned-tokens` | **warning** | All color tokens referenced by ≥ 1 component |
| `token-summary` | info | Count of tokens per section |
| `missing-sections` | info | `spacing`/`rounded` absent when other tokens exist |
| `missing-typography` | **warning** | `typography` absent when `colors` defined |
| `section-order` | **warning** | Sections appear in canonical order |
| `duplicate-sections` | **error** | No duplicate `##` headings |

**Contrast Ratio Formula (WCAG relative luminance):**
```
L = 0.2126 * R + 0.7152 * G + 0.0722 * B  (linearised sRGB)
ratio = (L_lighter + 0.05) / (L_darker + 0.05)
```
WCAG AA normal text: ratio ≥ 4.5:1. AA large text (≥18pt bold or ≥24pt): ratio ≥ 3:1.

**Output format:**
```json
{
  "findings": [
    { "severity": "error|warning|info", "rule": "<rule-id>", "path": "<token-path>", "message": "<human message>" }
  ],
  "summary": { "errors": 0, "warnings": 2, "info": 1 }
}
```
Present findings in a styled table in chat. Exit message: "✅ Valid" (0 errors) or "❌ X error(s) found".

---

### 4. DIFF Two DESIGN.md Versions

When user provides two DESIGN.md files (before/after) and asks to compare:

- Diff all token groups: `colors`, `typography`, `rounded`, `spacing`, `components`
- Categorise changes as: `added`, `removed`, `modified`
- Flag regressions: new `broken-ref` or `contrast-ratio` failures introduced by the diff

**Output format:**
```json
{
  "tokens": {
    "colors":     { "added": [], "removed": [], "modified": ["tertiary"] },
    "typography": { "added": ["label-sm"], "removed": [], "modified": [] },
    "components": { "added": [], "removed": ["button-ghost"], "modified": ["button-primary"] }
  },
  "regressions": false,
  "regression_details": []
}
```
Always surface regression details in plain language before the JSON block.

---

### 5. EXPORT Tokens

When user asks to export to Tailwind or DTCG:

**Tailwind theme output** (`--format tailwind`):
```json
{
  "theme": {
    "extend": {
      "colors": { "primary": "#1A1C1E", "secondary": "#6C7278" },
      "fontFamily": { "sans": ["Public Sans", "sans-serif"] },
      "borderRadius": { "sm": "4px", "md": "8px" },
      "spacing": { "sm": "8px", "md": "16px" }
    }
  }
}
```

**DTCG (W3C Design Tokens Format)** (`--format dtcg`):
```json
{
  "color": {
    "primary": { "$value": "#1A1C1E", "$type": "color" },
    "secondary": { "$value": "#6C7278", "$type": "color" }
  },
  "typography": {
    "h1": {
      "$value": { "fontFamily": "Public Sans", "fontSize": "48px", "fontWeight": 600 },
      "$type": "typography"
    }
  }
}
```

Write export output as a downloadable JSON file to `/mnt/user-data/outputs/`.

---

## DESIGN.md Template (Starter)

Use this when generating from scratch:

```markdown
---
version: alpha
name: <Brand Name>
description: <One-line description>
colors:
  primary: "#XXXXXX"
  secondary: "#XXXXXX"
  tertiary: "#XXXXXX"
  neutral: "#XXXXXX"
typography:
  h1:
    fontFamily: <Family>
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.02em
  h2:
    fontFamily: <Family>
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
  body-md:
    fontFamily: <Family>
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: <Family>
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-caps:
    fontFamily: <Family>
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.08em
rounded:
  sm: 4px
  md: 8px
  lg: 16px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.neutral}"
    rounded: "{rounded.md}"
    padding: 12px 24px
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: 12px 24px
  input:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: 10px 16px
---

## Overview

<Brand personality, emotional tone, target audience, aesthetic direction.>

## Colors

<Describe each color's role, name it descriptively, explain the palette rationale.>

## Typography

<Describe the type hierarchy, font choices, usage rules.>

## Layout

<Grid system, spacing philosophy, density approach.>

## Elevation & Depth

<Shadow strategy or flat/tonal alternative.>

## Shapes

<Corner radius philosophy, geometric vs. organic.>

## Components

<Button, input, card, chip usage guidelines.>

## Do's and Don'ts

- Do: ...
- Don't: ...
```

---

## Consumer Behaviour for Unknown Content

| Scenario | Behaviour |
|----------|-----------|
| Unknown section heading | Preserve; do not error |
| Unknown color token name | Accept if value is valid hex |
| Unknown typography token name | Accept as valid typography |
| Unknown component property | Accept with warning |
| Duplicate `##` section heading | Error; reject the file |

---

## Integration with Frontend Artifacts

When building React (`.jsx`) or HTML artifacts after reading a DESIGN.md:

1. Always inject CSS custom properties derived from the token map as the **first thing** in `<style>` or a `<style jsx>` block.
2. Reference tokens by variable name in all style rules — never hardcode hex values that exist as tokens.
3. Import Google Fonts `@import` URL if `fontFamily` values are Google Fonts.
4. Apply `button-primary` component tokens to primary CTAs, `input` tokens to form fields, etc.
5. Respect the `Do's and Don'ts` section as hard constraints.
6. When the Overview says "flat" → no `box-shadow`. When it says "warm" → use `neutral` as background, not `#FFFFFF`.
