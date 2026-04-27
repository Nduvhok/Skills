# Example: AI Coding Agent Startup

An AI startup building an autonomous coding agent, mapped to show the
compressed evolution patterns characteristic of the AI era.

## OWM Source
```
title AI Coding Agent
style wardley

anchor Developer [0.97, 0.55]
component Task Interface [0.88, 0.50]
component Context Engine [0.75, 0.18]
component Code Generation [0.68, 0.42]
component Tool Orchestration [0.60, 0.22]
component Code Review AI [0.55, 0.15]
component Foundation Model [0.45, 0.65]
component RAG Pipeline [0.50, 0.35] inertia
component Vector Database [0.35, 0.58]
component Git Integration [0.62, 0.78]
component Cloud Compute [0.10, 0.92]
component Auth & Billing [0.72, 0.85]

Developer->Task Interface
Task Interface->Context Engine
Task Interface->Code Generation
Task Interface->Auth & Billing
Code Generation->Foundation Model
Code Generation->Tool Orchestration
Context Engine->RAG Pipeline
Tool Orchestration->Git Integration
RAG Pipeline->Vector Database
RAG Pipeline->Foundation Model
Vector Database->Cloud Compute
Foundation Model->Cloud Compute
Code Generation->Code Review AI
Code Review AI->Foundation Model

evolve Context Engine 0.35
evolve RAG Pipeline 0.55
evolve Code Review AI 0.30

annotation 1 [[0.72, 0.15]] Genesis frontier — competitive moat
annotation 2 [[0.42, 0.60]] Rapid commoditisation underway
annotation 3 [[0.48, 0.40]] Inertia: custom RAG vs managed services
```

## AI-Era Evolution Analysis

This map demonstrates several AI-era patterns:

**Compression Effect**: Foundation Models moved from Genesis to Product in
roughly 3 years — far faster than typical technology evolution.
Vector databases similarly compressed from Genesis to early Product in under
2 years. The map captures this mid-transition.

**Value Migration Upward**: The true differentiator is NOT the foundation
model (commoditising rapidly) but the Context Engine and Tool Orchestration
above it. These Genesis-stage components represent the new competitive
frontier that emerged *because* the model layer commoditised.

**Inertia Paradox**: The RAG Pipeline was custom-built recently.
Managed RAG services (cloud-native retrieval, embedded model APIs) are now
entering the market at Product stage. The team resists migration because
they invested heavily in custom infrastructure — classic inertia despite
accelerated market evolution.

**The Shadow Build Pattern**: The Code Review AI component was built by an
individual engineer using AI tools, outside the normal product development
process. It works but has no test coverage or documentation. This is
typical of AI-era shadow builds.

## Build vs. Buy (AI-Era Adjusted)

| Component | Stage | AI-Era Assessment |
|---|---|---|
| Context Engine | Genesis | **Build** — This IS the product. No alternative exists. Pioneer team (3-5 people). |
| Tool Orchestration | Genesis | **Build** — Core differentiator. Tightly coupled to Context Engine. |
| Code Review AI | Genesis | **Build** — But formalize. Move from shadow build to proper Pioneer project. |
| Code Generation | Custom-Built | **Build on commodity** — Use foundation model APIs, add custom prompting/orchestration. |
| RAG Pipeline | Custom→Product | **Evaluate managed alternatives** — The custom pipeline's maintenance cost may now exceed managed service pricing. Prototype with a managed service. |
| Foundation Model | Product | **Buy** (API) — OpenAI, Anthropic, Google. Do not train custom foundation models. |
| Vector Database | Product | **Buy** — Pinecone, Weaviate, or cloud-native. Commoditizing fast. |
| Git Integration | Commodity | **Buy** — Standard APIs. No differentiation. |
| Cloud Compute | Commodity | **Buy** — AWS/GCP. Not negotiable. |
| Auth & Billing | Commodity | **Buy** — Clerk + Stripe. Zero custom development justified. |
