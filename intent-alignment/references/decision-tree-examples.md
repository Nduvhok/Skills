# Decision Tree Reference Examples

Pre-built decision trees for common task types. Use these as starting maps for Phase 1 decomposition — adapt based on what the user has already specified.

---

## Strategy Document

```
TRUNK: What strategic decision does this document need to support?
  BRANCH A: Audience
    LEAF A1: Internal (EXCO / board / team) or external (investor / regulator / partner)?
    LEAF A2: What does this audience already know? What must be explained?
    LEAF A3: What will they do with this document? (Decide / inform / approve / share)
  BRANCH B: Scope and depth
    LEAF B1: Single issue or multi-dimensional analysis?
    LEAF B2: Time horizon (tactical / 12-month / 3-year / horizon)?
    LEAF B3: Length and density (2-page memo vs 20-page paper vs board pack slide)?
  BRANCH C: Context and constraints
    LEAF C1: What frameworks or language is already in use (e.g. CMET, Wardley, OKR)?
    LEAF C2: Are there positions already taken that this must be consistent with?
    LEAF C3: What is politically or practically off the table?
  BRANCH D: Evidence and confidence requirements
    LEAF D1: Data-heavy or argument-heavy?
    LEAF D2: What sources are acceptable / expected?
    LEAF D3: What level of uncertainty is the audience comfortable with?
```

---

## Code Architecture / System Design

```
TRUNK: What problem does this system solve, and for whom?
  BRANCH A: Scale and performance
    LEAF A1: Expected load (now and at 10x)?
    LEAF A2: Latency requirements?
    LEAF A3: Availability requirements (99.9% vs 99.999%)?
  BRANCH B: Team and maintainability
    LEAF B1: Who will maintain this? What is their stack familiarity?
    LEAF B2: Solo project or team? Async or co-located?
    LEAF B3: How long does this need to last? (prototype / 1yr / 5yr+)
  BRANCH C: Integration constraints
    LEAF C1: What systems must this connect to?
    LEAF C2: What APIs, protocols, or formats are non-negotiable?
    LEAF C3: Auth and security model?
  BRANCH D: Build vs. buy decisions
    LEAF D1: What must be custom-built vs. off-shelf?
    LEAF D2: Open source vs. proprietary?
    LEAF D3: Budget / licensing constraints?
```

---

## Research Brief / Intelligence Report

```
TRUNK: What decision will this research inform?
  BRANCH A: Scope
    LEAF A1: Primary question (specific) vs landscape scan (broad)?
    LEAF A2: Time horizon for the question?
    LEAF A3: Geographic / market scope?
  BRANCH B: Output format
    LEAF B1: Reader (researcher / executive / board)?
    LEAF B2: Format (narrative / structured brief / slide / table)?
    LEAF B3: Length and citation requirements?
  BRANCH C: Source constraints
    LEAF C1: Primary sources only, or secondary acceptable?
    LEAF C2: Recency requirements?
    LEAF C3: Proprietary data available?
  BRANCH D: Analytical frame
    LEAF D1: Descriptive (what is) or analytical (why / so what)?
    LEAF D2: Framework to apply (CMET / CEIT / Wardley / Porter / etc.)?
    LEAF D3: Confidence and uncertainty communication style?
```

---

## Executive Presentation / Slide Deck

```
TRUNK: What must the audience believe, decide, or feel by the end?
  BRANCH A: Audience
    LEAF A1: Who is in the room? Level, function, disposition?
    LEAF A2: What do they already believe? What are they resistant to?
    LEAF A3: Who is the primary decision-maker?
  BRANCH B: Structure
    LEAF B1: Story arc (problem→solution / situation→complication→resolution / data→insight→action)?
    LEAF B2: Number of slides / time allocation?
    LEAF B3: Appendix needed?
  BRANCH C: Content
    LEAF C1: What data or evidence must be included?
    LEAF C2: What is the headline message (one sentence)?
    LEAF C3: What objections must be pre-empted?
  BRANCH D: Design and tone
    LEAF D1: Visual style (corporate / creative / data-forward)?
    LEAF D2: Brand constraints?
    LEAF D3: Speaking deck vs. leave-behind (density)?
```

---

## Analytical Model / Financial Model

```
TRUNK: What question must the model answer, and who will act on the output?
  BRANCH A: Model structure
    LEAF A1: Deterministic or probabilistic?
    LEAF A2: Time periods and granularity?
    LEAF A3: Scenarios required (base / bull / bear)?
  BRANCH B: Inputs and data
    LEAF B1: What data is available vs. must be estimated?
    LEAF B2: What assumptions are most sensitive?
    LEAF B3: Data sources and refresh frequency?
  BRANCH C: Output and presentation
    LEAF C1: KPIs / metrics to surface?
    LEAF C2: Audience for the output?
    LEAF C3: Format (Excel / dashboard / report / both)?
  BRANCH D: Governance
    LEAF D1: Who owns and updates this model?
    LEAF D2: Audit / documentation requirements?
    LEAF D3: Integration with other systems?
```

---

## Theoretical / Academic Framework Development

```
TRUNK: What gap in existing theory does this framework address?
  BRANCH A: Ontological and epistemological position
    LEAF A1: Realist / interpretivist / critical realist?
    LEAF A2: What level of reality is being theorised (mechanism / structure / event)?
    LEAF A3: What existing frameworks must this be positioned against?
  BRANCH B: Construct architecture
    LEAF B1: What are the core constructs and their relationships?
    LEAF B2: What are the formal cause claims (vs. efficient cause)?
    LEAF B3: What is the boundary of applicability?
  BRANCH C: Empirical operationalisation
    LEAF C1: What would constitute a test of this framework?
    LEAF C2: What measurement approach (SEM / case / simulation / ethnography)?
    LEAF C3: What are the construct-to-variable translations?
  BRANCH D: Contribution framing
    LEAF D1: Which journals / communities is this aimed at?
    LEAF D2: What reviewers must be anticipated and addressed?
    LEAF D3: What existing debates does this resolve or advance?
```
