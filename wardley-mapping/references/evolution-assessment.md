# Evolution Assessment Framework

The most common mistake in Wardley Mapping is placing components by gut feel
rather than systematic assessment. This reference provides the complete
characteristics framework for rigorous, defensible evolution positioning.

## The Four Evolution Stages

Evolution is driven by **supply-and-demand competition**, not time. A
component can sit at Genesis for decades if no competitive pressure exists, or
race from Custom-Built to Commodity in months if market forces align.

### Stage I: Genesis (Maturity 0.05–0.17)

The component is **novel, uncertain, and constantly changing**.

| Dimension | Characteristic |
|---|---|
| **Ubiquity** | Rare. Very few examples exist. |
| **Certainty** | Poorly understood. No agreed definition or approach. |
| **Publication** | Describe-type papers ("we tried X"). No how-to guides. |
| **Market** | Undefined. No clear buyers or sellers. |
| **Knowledge management** | Tacit, embodied in individuals. |
| **User perception** | Source of wonder, excitement, or confusion. |
| **Failure tolerance** | Expected and tolerated. "Experiments fail." |
| **Focus** | Exploration, research, invention. |
| **Methods** | Agile experimentation, rapid prototyping. |
| **Cost** | High per unit, VC-like investment. |

**Examples**: Quantum error correction (2025), brain-computer interfaces,
novel protein folding approaches, experimental fusion reactor designs.

**Signals you're looking at Genesis**: No clear competitor does this. The
team inventing it can't fully explain it. Frequent pivots. "We're the only
ones doing this."

### Stage II: Custom-Built (Maturity 0.18–0.39)

The component is **increasingly understood but still bespoke**.

| Dimension | Characteristic |
|---|---|
| **Ubiquity** | Uncommon. A few organizations have built versions. |
| **Certainty** | Increasing understanding. Patterns emerging. |
| **Publication** | Build-type papers ("here's how we built X"). |
| **Market** | Emerging. Early buyers. |
| **Knowledge management** | Learning, starting to be documented. |
| **User perception** | Improving, promising, "we're getting there." |
| **Failure tolerance** | Disappointing but tolerable. |
| **Focus** | Learning, differentiation, competitive advantage. |
| **Methods** | Agile, lean. |
| **Cost** | High, bespoke development. |

**Examples**: Custom internal ML pipelines, bespoke CRM systems, proprietary
trading algorithms, in-house identity verification systems.

**Signals you're looking at Custom-Built**: "We built our own." Multiple
companies have done similar things independently. No dominant off-the-shelf
solution, but the need is recognized. Requires specialist expertise to build.

### Stage III: Product (+Rental) (Maturity 0.40–0.69)

The component is **well-defined with multiple competing providers**.

| Dimension | Characteristic |
|---|---|
| **Ubiquity** | Common. Many organizations use it. |
| **Certainty** | Well understood. Clear requirements. |
| **Publication** | Operate/maintain guides. Certifications exist. |
| **Market** | Competitive. Multiple vendors. |
| **Knowledge management** | Explicit, documented, trainable. |
| **User perception** | Expected, reliable. "Of course we have one." |
| **Failure tolerance** | Not tolerated. Users expect it to work. |
| **Focus** | Feature competition, optimization, profit. |
| **Methods** | Lean, Six Sigma. |
| **Cost** | Moderate, declining. Volume discounts. |

**Examples**: CRM (Salesforce, HubSpot), CI/CD (GitHub Actions, CircleCI),
cloud databases (Aurora, Cloud SQL), email marketing platforms, ERP systems.

**Signals you're looking at Product**: You can name 3+ competing vendors.
There's a Gartner Magic Quadrant for it. Users evaluate and compare features.
Switching is possible but has costs.

### Stage IV: Commodity (+Utility) (Maturity 0.70–0.95)

The component is **ubiquitous, standardised, and invisible**.

| Dimension | Characteristic |
|---|---|
| **Ubiquity** | Widespread to universal. Everyone uses it. |
| **Certainty** | Completely understood and defined. |
| **Publication** | Operations manuals. Utility pricing guides. |
| **Market** | Stabilised. Commoditised or utility-priced. |
| **Knowledge management** | Codified. Standard operating procedures. |
| **User perception** | Invisible. Taken for granted. |
| **Failure tolerance** | Catastrophic. "It must never go down." |
| **Focus** | Cost efficiency, volume, operational excellence. |
| **Methods** | Six Sigma, ITIL. |
| **Cost** | Low, pay-per-use, marginal cost approaches zero. |

**Examples**: Cloud compute (AWS EC2, GCP), electricity, internet
connectivity, DNS, payment processing (Stripe, PayPal), object storage (S3).

**Signals you're looking at Commodity**: You don't think about it until it
breaks. API is standardised across providers. Pricing is transparent and
competitive. Switching costs are low or zero.

---

## Evolution Types

Components evolve differently depending on their nature:

| Type | Genesis → Commodity progression |
|---|---|
| **Activities** | Genesis → Custom-Built → Product → Commodity |
| **Practices** | Novel → Emerging → Good Practice → Best Practice |
| **Data** | Unmodelled → Divergent → Convergent → Modelled |
| **Knowledge** | Concept → Hypothesis → Theory → Accepted |

When assessing, first identify the component type, then apply the appropriate
progression. A "machine learning model" is an Activity; "MLOps" is a Practice;
"customer behavior data" is Data; "transformer architecture theory" is
Knowledge. Each follows its own evolution path.

---

## Assessment Process

For each component:

1. **Score across all dimensions.** Don't just pick one — the aggregate
   matters. A component might be common (Product) in ubiquity but poorly
   understood (Custom-Built) in certainty. Weight toward the majority signal.

2. **Check market evidence.** How many competing providers exist? Are there
   published comparisons, reviews, or Gartner/Forrester reports? Market
   evidence is the strongest signal.

3. **Check user perception.** Ask: "If this disappeared tomorrow, would
   anyone be surprised it existed, or would they be outraged it was gone?"
   Surprise = Genesis/Custom. Outrage = Product/Commodity.

4. **Check failure tolerance.** What happens when this breaks? Shrugs =
   Genesis. Incident reports = Product. Front-page news = Commodity.

5. **Document the rationale.** Write 1-2 sentences citing the specific
   evidence. "Three competing SaaS providers exist (Vendor A, B, C) with
   standardised APIs and published pricing" is good. "It feels like a
   product" is not.

---

## Common Assessment Mistakes

- **Confusing novel-to-you with novel-to-market.** Your team may be building
  something for the first time, but if 50 vendors already sell it, it's not
  Genesis — it's Product, and you should be buying.

- **Anchoring on age.** Old ≠ Commodity. A 30-year-old custom COBOL system
  is still Custom-Built if no product market exists for it.

- **Confusing complexity with novelty.** Complex ≠ Genesis. Enterprise ERP
  is extremely complex but firmly in the Product stage.

- **Ignoring the evolution of practices alongside activities.** If you
  deploy a Commodity activity using Novel practices, you have a mismatch
  that creates risk and cost.

- **Placing components where you wish they were.** The map shows where
  things are, not where you want them to be. Evolution arrows show movement.
