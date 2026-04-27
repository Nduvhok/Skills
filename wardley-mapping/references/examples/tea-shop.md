# Example: Tea Shop (Canonical)

Simon Wardley's original Tea Shop example. The simplest complete Wardley Map,
useful as a reference for structure and evolution assessment.

## Context
A tea shop business wants to understand its value chain and identify strategic
opportunities.

## OWM Source
```
title Tea Shop
style wardley

anchor Customer [0.97, 0.50]
component Cup of Tea [0.79, 0.61]
component Tea [0.63, 0.81]
component Hot Water [0.52, 0.52]
component Water [0.38, 0.82]
component Kettle [0.43, 0.35] inertia
component Power [0.10, 0.70]

Customer->Cup of Tea
Cup of Tea->Tea
Cup of Tea->Hot Water
Hot Water->Water
Hot Water->Kettle
Kettle->Power

evolve Kettle 0.62

annotation 1 [[0.38, 0.44]] Move to electric kettle (Product stage)
```

## Component Data (JSON format)
```json
{
  "title": "Tea Shop",
  "purpose": "Identify strategic opportunities in a tea shop value chain",
  "components": [
    {
      "id": "customer",
      "name": "Customer",
      "visibility": 0.97,
      "maturity": 0.50,
      "stage": "Product",
      "rationale": "The end customer whose need for a cup of tea drives the entire value chain.",
      "isAnchor": true
    },
    {
      "id": "cup-of-tea",
      "name": "Cup of Tea",
      "visibility": 0.79,
      "maturity": 0.61,
      "stage": "Product",
      "rationale": "Well-understood product. Standard preparation. Clear customer expectations. Multiple providers exist (cafes, restaurants)."
    },
    {
      "id": "tea",
      "name": "Tea",
      "visibility": 0.63,
      "maturity": 0.81,
      "stage": "Commodity",
      "rationale": "Globally traded commodity with standardised grading. Multiple suppliers. Price-driven purchasing."
    },
    {
      "id": "hot-water",
      "name": "Hot Water",
      "visibility": 0.52,
      "maturity": 0.52,
      "stage": "Product",
      "rationale": "Well-understood process. Standard equipment exists. No differentiation between providers."
    },
    {
      "id": "water",
      "name": "Water",
      "visibility": 0.38,
      "maturity": 0.82,
      "stage": "Commodity",
      "rationale": "Utility service. Ubiquitous, standardised, invisible to end customer."
    },
    {
      "id": "kettle",
      "name": "Kettle",
      "visibility": 0.43,
      "maturity": 0.35,
      "stage": "Custom-Built",
      "rationale": "Currently using a bespoke/manual heating method. Multiple product alternatives exist (electric kettles), creating evolution pressure.",
      "inertia": true
    },
    {
      "id": "power",
      "name": "Power",
      "visibility": 0.10,
      "maturity": 0.70,
      "stage": "Commodity",
      "rationale": "Utility service. Standardised. Pay-per-use. Invisible infrastructure."
    }
  ],
  "links": [
    { "from": "customer", "to": "cup-of-tea" },
    { "from": "cup-of-tea", "to": "tea" },
    { "from": "cup-of-tea", "to": "hot-water" },
    { "from": "hot-water", "to": "water" },
    { "from": "hot-water", "to": "kettle" },
    { "from": "kettle", "to": "power" }
  ],
  "evolutions": [
    { "componentId": "kettle", "toMaturity": 0.62 }
  ],
  "annotations": [
    { "id": 1, "text": "Move to electric kettle (Product stage)", "x": 0.44, "y": 0.38 }
  ]
}
```

## Strategic Commentary

**Key observation**: The Kettle is the only Custom-Built component, with
inertia resisting evolution. Multiple product alternatives (electric kettles)
exist, making this a clear candidate for evolution to Product stage. The rest
of the value chain is appropriately positioned.

**Doctrine check**: Methods should match evolution stages. If the team is
applying heavy process to Kettle management (a Custom-Built concern), that's
a method mismatch. The Commodity components (Tea, Water, Power) should be
purchased/outsourced with minimal management overhead.

**Recommended action**: Replace the Custom-Built kettle with a Product-stage
electric kettle. This reduces risk, improves reliability, and frees attention
for higher-value activities (the Cup of Tea experience itself).
