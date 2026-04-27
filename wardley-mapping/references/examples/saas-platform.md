# Example: SaaS Analytics Platform

A mid-stage B2B SaaS company mapping their analytics platform to identify
strategic focus areas and build-vs-buy decisions.

## OWM Source
```
title SaaS Analytics Platform
style wardley

anchor Customer [0.97, 0.50]
component Dashboard UI [0.85, 0.48]
component Report Builder [0.78, 0.35]
component API Gateway [0.72, 0.68]
component Authentication [0.80, 0.75]
component Analytics Engine [0.60, 0.28]
component Data Connectors [0.50, 0.42] inertia
component ML Insights [0.55, 0.12]
component Data Warehouse [0.35, 0.72]
component Cloud Compute [0.12, 0.90]
component Billing [0.68, 0.82]
component Monitoring [0.20, 0.73]

Customer->Dashboard UI
Customer->Report Builder
Dashboard UI->API Gateway
Dashboard UI->Authentication
Report Builder->API Gateway
Report Builder->Analytics Engine
API Gateway->Authentication
API Gateway->Analytics Engine
Analytics Engine->Data Connectors
Analytics Engine->ML Insights
Data Connectors->Data Warehouse
ML Insights->Data Warehouse
Data Warehouse->Cloud Compute
Monitoring->Cloud Compute
Customer->Billing
Billing->Authentication

evolve Data Connectors 0.62
evolve ML Insights 0.30

annotation 1 [[0.55, 0.15]] Key differentiator — invest here
annotation 2 [[0.45, 0.48]] Evolution pressure from managed ETL services
annotation 3 [[0.70, 0.80]] Commodity — buy, don't build
```

## Key Strategic Observations

1. **ML Insights is the Genesis-stage differentiator.** This is where
   competitive advantage lives. Invest Pioneers here.

2. **Data Connectors show inertia.** Custom-built integrations are resisting
   evolution despite managed ETL/iPaaS products (Fivetran, Airbyte) entering
   the market. This is a doctrine violation — using Custom-Built methods for
   what's becoming a Product. The evolution arrow to 0.62 reflects this.

3. **Authentication and Billing are deep Commodity.** Building custom auth
   or billing is a misallocation of engineering effort. Buy (Auth0/Clerk,
   Stripe).

4. **The Analytics Engine sits at Custom-Built.** This is the core product
   IP. It should remain custom, but practices should be Settler-stage (Lean,
   user research) not Pioneer-stage (pure experimentation).

## Build vs. Buy Assessment (AI-Era)

| Component | Stage | Recommendation |
|---|---|---|
| Dashboard UI | Product | **Re-evaluate**: AI can generate custom dashboards rapidly. Consider building bespoke rather than using a generic dashboard framework. |
| Authentication | Commodity | **Buy**: Auth0, Clerk, or Firebase Auth. No differentiation value. |
| Data Connectors | Custom→Product | **Transition to buy**: Fivetran, Airbyte. Custom connectors are a maintenance burden that managed services now handle. |
| ML Insights | Genesis | **Build**: This is the differentiator. No off-the-shelf alternative matches the specific domain. |
| Billing | Commodity | **Buy**: Stripe, Paddle. Standardised, reliable, cheaper than custom. |
| Cloud Compute | Commodity | **Buy**: AWS/GCP/Azure. Not negotiable. |
