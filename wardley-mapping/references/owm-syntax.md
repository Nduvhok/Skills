# OWM (OnlineWardleyMaps) DSL Syntax Reference

The OnlineWardleyMaps Domain Specific Language (OWM DSL) is the de facto
standard notation for Wardley Maps. Output in this format enables users to
import maps into VS Code, Obsidian, and onlinewardleymaps.com.

## Coordinate System

Positions are expressed as `[visibility, maturity]` where both values range
from 0 to 1:
- **Visibility** (Y-axis): 0 = bottom/invisible, 1 = top/visible
- **Maturity** (X-axis): 0 = genesis/left, 1 = commodity/right

## Core Elements

### Map Metadata

```
title My Strategic Map
style wardley
```

The `style wardley` directive is optional but ensures correct rendering in
OWM-compatible tools.

### Anchors (User Nodes)

Anchors represent the user or customer at the top of the value chain:

```
anchor Business [0.95, 0.63]
anchor Customer [0.97, 0.50]
```

### Components

Standard component with position:

```
component Cup of Tea [0.79, 0.61]
component Payment Processing [0.45, 0.90]
```

Component with inertia marker (resistance to evolution):

```
component Legacy CRM [0.65, 0.35] inertia
```

Component with label offset (for readability):

```
component Short Name [0.50, 0.50] label [12, -8]
```

### Dependencies (Links)

Connect components with dependency arrows using `->`:

```
Business->Cup of Tea
Cup of Tea->Hot Water
Cup of Tea->Tea
Hot Water->Kettle
```

### Evolution Arrows

Show predicted movement of a component to a new maturity position:

```
evolve Kettle 0.62
```

Evolution with rename (component evolves into something new):

```
evolve Kettle->Electric Kettle 0.62
```

### Pipelines

A pipeline represents a component that spans a range of evolution stages.
Child components sit within the pipeline at specific maturity positions:

```
pipeline Kettle [0.30, 0.65]

pipeline Platform {
  component On-Premise [0.25]
  component Cloud Hosted [0.55]
  component Serverless [0.78]
}
```

### Annotations

Numbered annotations provide strategic notes on the map:

```
annotation 1 [[0.38, 0.44]] Consider outsourcing
annotation 2 [[0.70, 0.20]] Key investment area
```

### Notes

Free-form notes placed on the map:

```
note Potential disruption zone [0.55, 0.15]
```

### PST Overlay (Pioneers, Settlers, Town Planners)

Coloured zones overlaying the map to show organizational mapping:

```
pioneers [0.60, 0.05] 0.35 0.35
settlers [0.58, 0.42] 0.35 0.28
townplanners [0.56, 0.72] 0.30 0.28
```

Format: `[y, x] width height` — positions the zone rectangle.

### Build Type Indicators

Mark whether a component should be built, bought, or outsourced:

```
build Cup of Tea
buy Power
outsource Payment Processing
```

### Market and Ecosystem Indicators

```
market Customer [0.97, 0.50]
ecosystem Platform [0.40, 0.60]
```

### Comments

Lines starting with `//` are ignored:

```
// This is a comment
component Visible [0.50, 0.50] // Inline comments also work
```

### Custom Axis Labels

Override the default Y-axis labels:

```
y-axis Value Chain -> Invisible
```

### Evolution Stage Label Customisation

Override the default X-axis stage labels:

```
evolution Novel -> Emerging -> Good -> Best
```

### Flow Links

Use `+>` for flow/data links (rendered differently from dependency arrows in
some tools):

```
Component A+>Component B
```

### Submaps

Reference a separate map as a component:

```
submap Payment Processing [0.45, 0.90]
url Payment Processing [https://onlinewardleymaps.com/#id=abc123]
```

Submaps enable hierarchical maps — a single component on the main map expands
to its own full Wardley Map.

## Complete Examples

For full worked examples with OWM source, JSON data, and strategic commentary:
- `references/examples/tea-shop.md` — Canonical reference (simplest)
- `references/examples/saas-platform.md` — Enterprise SaaS
- `references/examples/ai-startup.md` — AI-era compressed evolution

## Syntax Tips for LLM Output

- Keep component names short (2-3 words max) for readability.
- Place the anchor/user at visibility 0.93-0.97 (near top).
- Infrastructure components should have visibility 0.05-0.25 (near bottom).
- Leave reasonable spacing between components (0.08+ on both axes).
- Use inertia markers sparingly — only on components with demonstrated
  resistance to evolution.
- Evolution arrows should always target a higher maturity value.
- Order the OWM text logically: metadata, then anchors, then components
  (top to bottom by visibility), then links, then evolutions, then
  annotations.
