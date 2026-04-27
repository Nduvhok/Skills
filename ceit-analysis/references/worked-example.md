# CEIT Worked Example — TelecomCo

This worked example serves as a calibration anchor. Reference it to maintain quality and structural consistency across analyses.

---

## Input

```json
{
  "engagement": {
    "company": "TelecomCo",
    "business_unit": "Enterprise and Digital",
    "sector": "Telecommunications",
    "geography": "South Africa",
    "time_horizon": "24 months"
  },
  "executive_question": {
    "primary": "Where are the most valuable AI-enabled business opportunities across the enterprise customer business, and which boundaries should be activated or protected?"
  },
  "materials": [
    {
      "type": "document",
      "title": "AI transformation roadmap",
      "content": "The company wants to use AI in customer support, sales, network operations, and finance..."
    },
    {
      "type": "interview",
      "title": "Risk and compliance leader interview",
      "content": "Data residency, explainability, and auditability are non-negotiable..."
    },
    {
      "type": "document",
      "title": "Sales operating model",
      "content": "Enterprise account teams work by industry vertical, while digital products are centralised..."
    }
  ],
  "constraints_or_context": {
    "known_non_negotiables": [
      "regulated customer data handling",
      "auditability of automated decisions"
    ],
    "legal_or_regulatory_boundaries": [
      "privacy law",
      "regulated customer data segregation"
    ],
    "strategic_priorities": [
      "new revenue growth",
      "cost efficiency",
      "enterprise customer retention"
    ]
  },
  "output_preference": {
    "detail_level": "standard",
    "tone": "executive",
    "include_tables": true,
    "include_next_steps": true,
    "include_evidence_flags": true
  }
}
```

---

## Expected Output

### Executive Takeaway

The highest-value AI opportunities are not inside any single function. They sit at the boundary between enterprise customer problem knowledge, digital product capability, and governed data/compliance architecture. The priority is not blanket integration. It is selective activation of specific ecotones with controlled permeability.

### Capability Assessment

TelecomCo operates at L1 with emerging L2 conditions in select areas. The enterprise sales function optimises within its existing closure (account-level relationship management) while digital product operates a separate closure with its own logic. Evidence of cross-functional initiatives exists but they have not yet produced genuine closure reconfiguration. The key capability gap: achieving transgressive AI-enabled offers requires L2 capability (modular reconfiguration of how sales, product, and compliance closures interact), which is not yet demonstrated.

### CEIT Diagnosis

**Closure Nodes (Ω)**
- **Ω₁: Enterprise Account Teams** — Structural: decentralised client ownership by industry vertical. Cognitive: relationship-led selling, deep customer problem knowledge. Regulatory: customer data protections, contractual obligations. Procedural: quarterly pipeline cadence, long sales cycles.
- **Ω₂: Central Digital Product Team** — Structural: centralised product build, platform-oriented. Cognitive: platform-led standardisation, scalability thinking. Regulatory: product compliance, data handling standards. Procedural: agile release cadence, sprint-based delivery.
- **Ω₃: Risk and Compliance Function** — Structural: centralised governance, policy infrastructure. Cognitive: risk-first decision frame, regulatory interpretation. Regulatory: privacy law compliance, auditability requirements, explainability mandates. Procedural: long sign-off cycles, policy review cadence.
- **Ω₄: Core Data and Platform Team** — Structural: shared data infrastructure, API layer. Cognitive: engineering-first, infrastructure reliability focus. Regulatory: data residency controls, access governance. Procedural: platform release management, SLA-driven operations.

**Key Discontinuities (Δ)**
- Ω₁↔Ω₂ — Structural: decentralised vs centralised. Cognitive: relationship-led vs platform-led. Profile: cognitive-structural dominant.
- Ω₂↔Ω₃ — Regulatory: product agility vs compliance rigour. Procedural: sprint cadence vs sign-off cycles. Profile: regulatory-procedural dominant.
- Ω₂↔Ω₄ — Structural: product build vs platform infrastructure. Cognitive: feature focus vs reliability focus. Profile: structural-cognitive dominant.
- Ω₁↔Ω₃ — Customer data obligations (partially constitutive): regulatory dimension protected where customer data segregation is legally required.

### Ecotone Assessment

| Ecotone | Adjacent Closures | Dε | Pε | τ | G∇ | Gε | State | Business Implication |
|---|---|---|---|---|---|---|---|---|
| ε₁₂: Sales × Product | Enterprise Sales / Digital Product | High | Medium | Medium | High | **High** | Active | This is where customer-specific pain can be turned into scalable AI-enabled offers |
| ε₂₃: Product × Compliance | Digital Product / Risk & Compliance | Medium | Low | High | High | **Medium** | Dormant | Strong need exists, but friction is blocking safe innovation at pace |
| ε₂₄: Product × Data Platform | Digital Product / Data Platform | High | Medium | Medium | High | **High** | Active | This boundary can enable reusable AI capability layers |

### Opportunity Architecture

**Core Optimisation Opportunities**
- Better sales insight tooling within the enterprise sales closure
- Faster compliance review workflows within the risk function
- Reusable AI service components within the platform team

**Adjacent Opportunities**
- Industry-specific AI bundles combining enterprise customer knowledge (Ω₁) with digital product capability (Ω₂)
- Explainability-by-design release governance bridging product (Ω₂) and compliance (Ω₃)
- Shared customer issue intelligence feeding product design across ε₁₂

**Transgressive Opportunities**
- **Governed AI offer factory:** A new capability combining customer problem patterns (Ω₁), reusable AI models (Ω₂/Ω₄), and compliance controls (Ω₃) into a B2B service architecture that none of these closures could produce independently. This requires L2 capability — modular reconfiguration of how these closures interact, not just information exchange.

**No-Go Spaces**
- Directly bypassing compliance review for AI model deployment (constitutive boundary — audit independence)
- Full merger of sales discovery and model release governance (would collapse ε₁₂ and destroy the productive tension that generates industry-specific innovation)
- Open customer-data sharing across all teams without selective controls (regulatory boundary — privacy law)

### Strategic Direction Options

**Option 1: Build a governed AI interface layer**
- Target: ε₂₃ (Product × Compliance) and ε₂₄ (Product × Data Platform)
- Intervention: Increase permeability at ε₂₃ by inserting modular compliance artefacts into the product release process. Not full integration — selective interface design.
- Upside: Faster AI innovation with governance intact
- Risk: Design complexity; under-investment in the interface layer
- Organisational implication: Requires shared standards and interface governance owned jointly
- Time horizon: 6–12 months
- Capability: Achievable at current L1 with targeted L2 elements

**Option 2: Create ecotone pilots by industry vertical**
- Target: ε₁₂ (Sales × Product)
- Intervention: Activate the highest-G∇ segments of this ecotone with co-located pilot teams combining account knowledge and product build
- Upside: Near-term revenue discovery, demonstrates L2 capability
- Risk: Fragmentation if not standardised; pilot teams may not generalise
- Organisational implication: Needs product-sales translation roles (adsorbed elements)
- Time horizon: 3–6 months
- Capability: Achievable at L1 for adjacent opportunities; transgressive outcomes require emerging L2

**Option 3: Establish compliance-as-design capability**
- Target: ε₂₃ (Product × Compliance)
- Intervention: Reduce destructive tension by embedding policy artefacts into the design process rather than applying them as post-hoc review gates
- Upside: Turns a blocking boundary into a productive one; moves ε₂₃ from Dormant to Active
- Risk: May be under-resourced; requires genuine compliance team engagement
- Organisational implication: Compliance must shift from gate-keeper to co-designer
- Time horizon: 6–18 months
- Capability: Requires emerging L2 (the compliance closure itself must reconfigure)

### Integration Warnings

Any initiative that fully merges enterprise sales and digital product under a single operating model risks collapsing ε₁₂. The productive tension between relationship-led customer knowledge and platform-led standardisation is what generates the industry-specific AI offer opportunity. Maintaining distinct closures with controlled permeability is more valuable than organisational integration.

### Activation Levers
- Shared problem taxonomy between sales and product (reduces cognitive τ at ε₁₂)
- Standard model risk templates (reduces regulatory τ at ε₂₃)
- Selective access architecture for customer data (increases Pε at ε₁₂ without violating protected boundaries)
- Boundary-spanning product translators embedded in sales teams (adsorbed elements at ε₁₂)
- Pilot governance with explicit entry and exit criteria (constructs the ecotone niche)

### Downward Causation Outlook

If governed AI offers succeed at ε₁₂:
- Product teams (Ω₂) will need more modular release processes to accommodate industry-specific variations
- Compliance (Ω₃) will shift toward design-time controls rather than post-hoc review
- Sales (Ω₁) will move from bespoke solutioning toward repeatable solution configuration
- Data Platform (Ω₄) will face demand for governed, reusable AI capability layers

These parent closure reconfigurations expand the adjacent possible at all three ecotones, creating compounding returns (Law 5).

### Recommended Next Moves

1. Map the three priority ecotones in operational detail with stakeholder input.
2. Launch two tightly governed pilots at ε₁₂ in the highest-G∇ industry verticals.
3. Build a lightweight compliance-by-design artefact set for ε₂₃ activation.
4. Define and document protected boundaries that must not be bridged.
5. Establish a 6-month review point: is τ at each ecotone moving toward or away from τ*?

### Evidence / Inference / Uncertainty

**Evidence:**
- Enterprise sales operates by industry vertical with decentralised account ownership (materials)
- Digital products are centralised (materials)
- Data residency, explainability, and auditability are non-negotiable (compliance interview)
- Regulated customer data handling required (stated constraint)

**Inference:**
- ε₁₂ is Active based on implied cross-functional interaction potential and strong G∇
- ε₂₃ is Dormant because high regulatory τ combined with low Pε blocks interaction despite strong G∇
- The governed AI offer factory is transgressive — it requires constraint recombination across three closures

**Uncertainty:**
- Actual Pε at ε₂₃ — how much room for compliance process redesign exists within regulatory constraints?
- Whether the organisation has demonstrated any L2 capability in practice
- Customer willingness to pay for AI-enabled enterprise services (external G∇ validation needed)
- Whether the data platform team has the capacity to support cross-boundary AI capability layers

---

## Calibration Notes

This example demonstrates:
- Four closure nodes identified by constraint architecture, not org chart
- Discontinuities characterised across all four dimensions with profile shapes
- Three ecotones with full diagnostic scoring
- All four opportunity classes populated including explicit no-go spaces
- Protected boundaries identified and respected
- CMET capability assessment integrated throughout
- Counter-intuitive integration warning included
- Downward causation traced through parent closure impacts
- Evidence/inference/uncertainty clearly separated
