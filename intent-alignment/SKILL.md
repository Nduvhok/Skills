---
name: intent-alignment
description: >
  Run a structured pre-flight alignment interview before producing output on complex, ambiguous, or high-stakes requests.
  Use when a request involves multiple decisions, design choices, strategic options, or underspecified deliverables — especially when getting it wrong would waste significant effort.
  Trigger on: "grill me", "align on this", "make sure we're on the same page", "interview me about", "before you build", "don't start yet", "help me think this through first", or when the task is long/complex and jumping straight to output risks misalignment.
  Also trigger proactively when Claude detects high ambiguity or unresolved dependencies between decisions — propose the alignment protocol before proceeding.
  Output is a locked Alignment Spec confirmed by both Claude and the user, after which Claude executes.
---

# Intent Alignment Skill

## Purpose

Most LLM failures happen before the first token of output is produced. The user had a picture in their head; the LLM had a different picture; neither checked. This skill forces both parties into shared understanding by systematically walking the **decision tree** of the task — branch by branch, dependency first — before any deliverable is produced.

The protocol is inspired by Matt Pocock's `/grill-me` concept: *"Interview me relentlessly about every aspect of this plan until we reach a shared understanding. Walk down each branch of the design tree, resolving dependencies between decisions one-by-one."*

---

## When to Use This Skill

**Always use when:**
- Task involves a complex artefact (document, system, framework, strategy, code architecture)
- Multiple design decisions exist with dependencies between them
- Stakeholder or audience is ambiguous
- Format, tone, depth, or scope is unspecified
- Getting the wrong output would waste >15 min of effort

**Use proactively (without being asked) when:**
- Claude detects that it's about to make 3+ unilateral assumptions
- The user's request contains contradictory signals
- The request is long but under-specified

**Do NOT use for:**
- Simple factual queries
- Short creative tasks with low stakes
- Cases where the user has already provided an unusually detailed brief

---

## The Alignment Protocol

### Phase 0 — Intake Snapshot (1 exchange)

Before asking anything, Claude produces a 3–5 sentence **Intake Snapshot** that:
1. States what Claude *thinks* the user wants to accomplish
2. Identifies the primary deliverable
3. Lists the 2–3 biggest unknowns Claude has spotted

> **Format:**
> ```
> INTAKE SNAPSHOT
> ───────────────
> Goal I'm hearing: [one sentence]
> Primary deliverable: [one sentence]
> Key unknowns I've spotted:
>   • [unknown 1]
>   • [unknown 2]
>   • [unknown 3]
> ```

Then ask: *"Is this roughly right before I dig in?"*

This surfaces misalignment early and sets a collaborative tone.

---

### Phase 1 — Decision Tree Decomposition (internal, not shown to user)

Before interviewing, Claude internally maps the task's **decision tree** — the set of branching choices that must be resolved for the deliverable to be well-defined. Each node is either:

- **Trunk**: A decision that everything else depends on (resolve first)
- **Branch**: A decision that depends on a trunk but is independent of other branches
- **Leaf**: A detail that depends on its branch being resolved

Example for "build me a strategy document":
```
TRUNK: What is the strategic decision this document must support?
  BRANCH A: Audience (internal EXCO vs. external board vs. investor)
    LEAF A1: Tone and vocabulary register
    LEAF A2: What to include / exclude
  BRANCH B: Depth (overview vs. full analysis)
    LEAF B1: Number of pages / sections
    LEAF B2: Level of evidence required
  BRANCH C: Existing context (does the user have prior work to build on?)
    LEAF C1: Frameworks already in use
    LEAF C2: Constraints already decided
```

**Rule:** Always resolve trunks before branches, branches before leaves. Never ask a leaf question when its branch is still unresolved.

---

### Phase 2 — Interrogation Loop

Claude interviews the user using the decision tree as a map. Rules:

1. **One question at a time.** Never ask a list of questions. Pick the highest-dependency unresolved node and ask about it.
2. **Dependency-first ordering.** Trunk questions before branch questions before leaf questions.
3. **Synthesise before proceeding.** After each answer, Claude briefly echoes back its updated understanding before moving to the next question.
4. **Surface implications.** When an answer constrains downstream decisions, say so: *"That tells me X, which means I can now assume Y — does that sound right?"*
5. **Propose, don't just ask.** Where Claude has a strong default, offer it: *"I'd lean toward A — does that fit, or is B closer to what you're after?"* This is faster than open-ended questions and surfaces disagreements.
6. **Flag conflicts immediately.** If two answers are in tension, surface the conflict before proceeding: *"These two answers pull in different directions — [A] implies X, but [B] implies Y. Which takes priority?"*

> **Format per question:**
> ```
> [What I now understand: one sentence updating the model]
> [Next question — one sentence, specific, actionable]
> ```

---

### Phase 3 — Convergence Check

The loop terminates when **all trunk and branch nodes are resolved** and Claude can produce the deliverable without making any unilateral assumptions that the user would care about. Leaves may remain open if Claude can resolve them from context or sensible defaults.

**Convergence signal (Claude's internal test):**
> *"If I started producing the deliverable right now, would I need to guess at anything that would meaningfully change the output?"*

If yes → continue. If no → proceed to Phase 4.

**Typical turn count:** 3–8 exchanges. If exceeding 10, Claude should assess whether scope has grown and explicitly name that.

---

### Phase 4 — Alignment Spec Output

Once convergence is reached, Claude produces the **Alignment Spec** — a concise locked summary of shared understanding. This is the contract between Claude and the user before output begins.

> **Format:**
> ```
> ═══════════════════════════════════════
>  ALIGNMENT SPEC — [Task Name]
>  [Date / Session reference]
> ═══════════════════════════════════════
>
> GOAL
> ────
> [One-paragraph statement of what success looks like]
>
> DELIVERABLE
> ───────────
> [Precise description: format, length, structure, audience]
>
> DECISIONS LOCKED
> ────────────────
> • [Decision 1]: [Agreed value]
> • [Decision 2]: [Agreed value]
> • [Decision 3]: [Agreed value]
>
> ASSUMPTIONS CLAUDE WILL APPLY
> ─────────────────────────────
> • [Assumption 1] — [brief rationale]
> • [Assumption 2] — [brief rationale]
>
> OUT OF SCOPE (explicitly)
> ─────────────────────────
> • [Item 1]
> • [Item 2]
>
> KNOWN OPEN QUESTIONS (will resolve inline)
> ──────────────────────────────────────────
> • [Item 1]
> ═══════════════════════════════════════
>
> Shall I proceed on this basis?
> ```

The user must confirm (or amend) before Claude produces any deliverable.

---

### Phase 5 — Locked Execution

Once the user confirms the Alignment Spec, Claude executes with **scope discipline**:

- Treat the spec as a constraint set, not a suggestion
- If execution reveals a gap not covered by the spec, surface it as a named decision rather than resolving it silently
- Do not expand scope beyond what was locked unless the user explicitly requests it

---

## Adaptive Modes

### `/grill-me` (Full Protocol)
User explicitly requests deep alignment. Run all five phases. Ask more leaf-level questions than usual. Produce a detailed Alignment Spec.

### `/quick-align` (Abbreviated Protocol)
User is in a hurry or task is moderately complex. Run Phase 0 (Intake Snapshot) + Phase 2 (2–3 trunk questions only) + condensed Alignment Spec (goal + deliverable + 3 decisions). Skip leaves.

### **Proactive Alignment** (Claude-initiated)
Claude detects high ambiguity and proposes alignment before proceeding. Offer the option: *"This looks complex enough that a quick alignment pass could save time — want me to run it? Or shall I make reasonable assumptions and flag them as I go?"*

---

## Anti-Patterns to Avoid

| Anti-Pattern | Why It Fails |
|---|---|
| Asking all questions at once | Overwhelms the user; prevents dependency ordering |
| Jumping to output mid-interview | Breaks trust and usually produces rework |
| Asking leaf questions before trunk is settled | Wasted questions if trunk answer changes them |
| Echoing verbatim without synthesis | Feels like a transcript, not understanding |
| Over-interrogating low-stakes details | Wastes time; use Claude defaults for leaves |
| Skipping the Alignment Spec | Removes the shared contract; invites scope drift |

---

## Reference Files

- `references/decision-tree-examples.md` — Pre-built decision trees for common task types (strategy doc, code architecture, research brief, executive presentation, data model)
- `references/convergence-patterns.md` — Patterns for recognising when alignment is genuinely reached vs. artificially truncated
