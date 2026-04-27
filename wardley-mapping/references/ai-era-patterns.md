# AI-Era Patterns: How AI Coding Tools Shift the Evolution Axis

When a Wardley Map involves software components or technology decisions, the
impact of AI-assisted development must be factored into evolution assessment
and build-vs-buy recommendations. This reference provides evidence-grounded
analysis — not marketing claims — to inform that assessment.

---

## The Productivity Picture

AI-assisted development — including agentic coding tools — has matured into a
highly effective approach for many software engineering tasks. Productivity
gains are real and substantial, particularly for:

- **Greenfield development and prototyping** — AI agents can scaffold entire
  applications, write boilerplate, and generate working MVPs rapidly.
- **Well-defined, structured tasks** — CRUD apps, API integrations, test
  generation, and documentation are now largely automatable.
- **Less experienced developers** — AI tools significantly amplify junior
  developers' output and code quality.

**Where human expertise still dominates:**
- Complex work on mature, large codebases with deep implicit knowledge.
- Architecture decisions requiring trade-off reasoning across systems.
- Domain-specific business logic encoding decades of institutional knowledge.
- Code quality oversight — AI-generated code still requires review for
  security, correctness, and maintainability.

**For Wardley Mapping, this means:** AI dramatically reduces the cost of
building many component types, but doesn't eliminate the need for strategic
judgment about *what* to build. Assess build-vs-buy case-by-case based on
the component's complexity, codebase maturity, and team experience.

---

## What's Migrating Rightward on the Evolution Axis

AI coding tools are compressing the time certain component types take to
traverse evolution stages:

| Component Type | Was | Becoming | Evidence |
|---|---|---|---|
| Simple web frontends | Custom-Built | Commodity | AI generates complete UIs from descriptions |
| Internal admin tools | Custom-Built | Product | Retool, AI-built CRUD apps replacing custom code |
| Workflow automations | Custom-Built/Product | Commodity | Zapier + AI; natural language automation |
| MVP / prototype development | Custom-Built | Product | Full MVPs in days, not months |
| Basic CRUD applications | Custom-Built | Commodity | AI generates complete data apps |
| API integrations | Custom-Built | Product | AI writes integration code from documentation |
| Unit test scaffolding | Custom-Built | Commodity | AI generates test suites from code |
| Documentation | Custom-Built | Commodity | AI generates and maintains docs |

**When mapping these component types, consider positioning them 0.05-0.15
further right (toward Commodity) than you would have two years ago.**

---

## What Remains Resistant to AI Commoditisation

Not everything is shifting. These components maintain their evolution stage:

- **Domain-specific business logic** — Millions of lines of embedded rules
  encoding decades of business knowledge. AI can't infer these from context.
- **System architecture decisions** — Trade-offs between consistency,
  availability, and partition tolerance remain human judgment calls.
- **Complex legacy integration** — Connecting to undocumented systems with
  implicit behavior requires deep institutional knowledge.
- **Compliance and governance frameworks** — Regulatory requirements need
  human interpretation and accountability.
- **Strategic product design** — What to build (not how) remains a human
  capability.
- **AI orchestration and context engineering** — The skill of effectively
  orchestrating AI agents and engineering context is maturing rapidly but
  remains at Custom-Built/early Product stage.

---

## Build vs. Buy in the AI Era

The traditional framework was simple: Genesis/Custom = build, Product/Commodity
= buy. AI has shifted this in a specific way:

### The New Framework

**The "build" option became dramatically cheaper for certain component types.**
This doesn't mean "always build" — it means the decision boundary has moved:

| Evolution Stage | Traditional Advice | AI-Era Advice |
|---|---|---|
| Genesis | Build | Build — AI accelerates prototyping |
| Custom-Built (simple) | Build, consider product | **Prototype first** — AI makes it cheap to test before committing to buy |
| Custom-Built (complex) | Build with specialists | Build — but AI augments, doesn't replace domain expertise |
| Product | Buy | **Re-evaluate** — If AI can replicate 80% of features in days, building custom may now beat buying |
| Commodity | Buy / outsource | Buy — AI doesn't change this. Commodities should be consumed, not rebuilt |

### The "Prototype First, Decide Second" Pattern

The most significant strategic shift: AI makes it cheap to build a working
proof-of-concept before committing to a vendor. This inverts the old process
of evaluating vendors first, then customizing.

Evidence: According to Retool's 2026 Build vs. Buy report (vendor survey of
817 builders), 35% of teams have already replaced at least one SaaS tool with
custom-built alternatives. 78% plan to build more. Case studies show companies
replacing $200K/year vendor contracts with AI-built custom tools in days.

### When to Flag This in Strategic Commentary

On any Wardley Map involving software components:

1. **Custom-Built components that are simple (admin tools, dashboards,
   integrations)**: Flag that AI may have shifted these toward Product/
   Commodity. Consider whether building custom is now cheaper than buying.

2. **Product-stage SaaS dependencies**: Flag the "prototype first" option.
   If the team is paying significant SaaS costs for something AI could
   replicate, it's worth testing.

3. **Genesis components**: Flag that AI accelerates prototyping but doesn't
   reduce the uncertainty. The risk of building the wrong thing remains.

4. **Commodity components**: Do NOT recommend building custom alternatives
   to true commodities. Cloud compute, payment processing, email delivery
   — these should still be bought regardless of AI capabilities.

---

## Five Emergent Strategic Patterns

### 1. The Compression Effect
What took computing 40 years (servers → cloud) may take AI-generated code
5-10 years. Components are traversing the evolution axis faster. Evolution
predictions should account for accelerated timelines.

### 2. The Value Migration Upward
As code-writing commoditises, strategic differentiators migrate up the value
chain: user understanding, domain expertise, data quality, and AI
orchestration capability. Maps should reflect this by showing where the new
Genesis frontier is emerging.

### 3. The Inertia Paradox
Large custom codebases create inertia (organisations resist replacing what
they spent years building), while competitors can replicate equivalent
functionality with AI in weeks. This creates a dangerous asymmetry. Flag
components where custom-built inertia meets accelerated competitive entry.

### 4. The Shadow Build Pattern
Teams are building tools outside IT oversight — according to Retool's 2026
Build vs. Buy report (vendor survey), 60% of builders now create outside IT
governance. This disrupts traditional evolution paths and
creates governance risk. Maps may need to account for "shadow" versions of
components that exist alongside official ones.

### 5. Practice Co-evolution
"Prototype with AI first" is replacing "hire developers to write" as the
standard practice for Custom-Built components. If an organisation's
development practices haven't evolved to incorporate AI tools, their
cost/speed assumptions for Custom-Built components are wrong.

---

## How to Reference in Strategic Commentary

When generating build-vs-buy analysis or evolution predictions:

- Cite the specific component migration table above for relevant components.
- Acknowledge AI's strong productivity gains while noting domain-specific limits.
- Flag the "prototype first" option for any Product-stage SaaS dependency
  costing significant budget.
- Note inertia paradox risks for organisations with large custom codebases.
- For infrastructure/commodity components, reinforce that AI doesn't change
  the "buy" recommendation.
