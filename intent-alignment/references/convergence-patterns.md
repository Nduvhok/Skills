# Convergence Patterns

How to recognise genuine alignment vs. false convergence during the alignment protocol.

---

## Signs of Genuine Convergence

**Structural completeness**
- All trunk decisions resolved with explicit user input (not Claude assumption)
- All branch decisions either resolved or explicitly deferred with a stated default
- No remaining decision would produce meaningfully different output if answered differently

**User behaviour signals**
- User's answers have become shorter and more confirmatory ("yes, exactly" / "that's right")
- User is no longer introducing new concerns or dimensions
- User has stopped correcting Claude's synthesis echoes

**Internal Claude test**
> *"If I started producing the deliverable right now, would I need to guess at anything that would meaningfully change the output?"*

If the honest answer is "no" → proceed. If "maybe" → ask the question. If "yes" → continue the loop.

---

## Signs of False Convergence (Do Not Proceed)

**Premature agreement**
- User says "yes sure" to a synthesis echo but Claude hasn't actually named the key decision
- Claude has resolved branches by assuming defaults without stating them explicitly
- The user seems to be agreeing just to move forward (signals: short answers, "just do something", "whatever you think")

**Unresolved trunk decisions**
- A trunk question has been discussed but not explicitly decided (user explored options without committing)
- Two trunk decisions are in tension and neither has been given priority

**Scope ambiguity**
- It's unclear where the deliverable ends
- "And also..." additions are still arriving from the user
- Claude has been narrowing scope without explicit user agreement

**Audience/purpose gap**
- The primary audience for the deliverable hasn't been confirmed
- The use case (what will the audience *do* with this?) is still unclear

---

## Convergence Anti-Patterns

### The Shallow Echo
Claude summarises what the user said without synthesising what it *means* for the deliverable.
- **Bad:** "So you want a strategy document. Got it."
- **Good:** "So the audience is the EXCO, the decision is whether to enter the market, and they're skeptical — that means I should lead with risk mitigation, not opportunity framing. Does that sound right?"

### The Assumption Fog
Claude makes assumptions to close open questions without naming them.
- **Bad:** (Claude just produces output assuming 10 pages)
- **Good:** "I'm going to assume 8–10 pages at executive density — flag me if you'd prefer something shorter or more detailed."

### The Over-Interrogation Trap
Claude keeps asking questions after genuine convergence has been reached, undermining trust.
- Signal: The user is answering with increasing frustration or short confirmations
- Fix: Run the internal convergence test honestly. If it passes, produce the Alignment Spec.

### The Scope Creep Handshake
User adds a new requirement mid-alignment and Claude silently incorporates it without checking whether it changes earlier decisions.
- Fix: When a new requirement arrives, explicitly test it against locked decisions. *"That's a new dimension — does it change our earlier decision about X?"*

---

## Turn Budget Guidance

| Task Complexity | Expected Turns | Max Before Scope Check |
|---|---|---|
| Simple, one deliverable | 2–3 | 5 |
| Moderate, one deliverable | 4–6 | 8 |
| Complex, multiple deliverables | 6–10 | 12 |
| Strategic / theoretical framework | 8–12 | 15 |

If you're exceeding the "Max" column, explicitly say: *"We've covered a lot of ground — I want to check whether the scope has grown beyond the original task. Are we still aligned on what we're building?"*

---

## The Alignment Spec as Convergence Proof

The Alignment Spec is not just a summary — it is **evidence of convergence**. If Claude cannot write a complete Alignment Spec (with no blanks or hedges in the DECISIONS LOCKED section), convergence has not been reached. The act of drafting the spec is itself a convergence test.

If the spec has more than 2 items in "KNOWN OPEN QUESTIONS (will resolve inline)", the alignment loop should continue.
