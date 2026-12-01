# Salesforce Architecture Interview Guide

## Enterprise architecture and org strategy

Org count should follow business process integration, standardization, data
ownership, and regulatory needs. A single org can simplify shared processes and
customer visibility, but it increases the need for disciplined governance.
Multiple orgs can isolate distinct operations, but increase integration,
licensing, release, and support overhead.

| Operating-model pattern | Typical org direction | Architectural considerations |
| --- | --- | --- |
| **Unification** — shared processes and strong standardization | Favor as few orgs as practical | A common org can reinforce common workflows and data; central governance is essential. |
| **Replication** — repeatable processes deployed across business units | Multiple orgs may be appropriate | A centrally maintained managed package can distribute common capabilities while allowing local administration. |
| **Coordination** — substantial cross-unit process/data integration, with some local differences | Prefer fewer orgs where feasible | If multiple orgs are necessary, use clear service contracts and web-service or event integrations; strong governance and service delivery help balance shared and local needs. |
| **Diversification** — business units have materially different processes and data models | Multiple orgs are often reasonable | Consolidation may force costly process changes; define boundaries and integration deliberately. |

These are decision patterns, not automatic rules. Evaluate the actual business
model, security boundaries, ownership, and cost before recommending an org
topology.

### Operating the org estate

- **Funding and alignment:** coordinate Salesforce investment across business
  units. A global Center of Excellence (CoE) can own roadmaps, standards, and a
  reference architecture for future expansion.
- **Governance:** establish an architecture review process and clear decision
  rights. Each org or major program needs accountable change governance; central
  standards should coexist with appropriately tiered local administration.
- **Single-org complexity:** multiple lines of business in one org need
  consistent naming, security, data models, release coordination, and
  experienced technical oversight.
- **Scaling LOBs:** additional business units increase requests, backlog, and
  stakeholder coordination. Use a CoE, roadmap prioritization, tiered support,
  and transparent cost-sharing to manage demand.
- **Compliance:** legal, residency, or regulatory requirements can justify
  separate orgs or stronger controls. Validate the requirement rather than
  assuming separation is mandatory.
- **Cost and maintenance:** account for licenses, integrations, environments,
  releases, support tiers, and identity management. SSO can improve the
  multi-org user experience but does not remove operational complexity.
- **Platform limits:** assess API consumption and other org limits in the
  context of actual workloads. Consult Salesforce about capacity options before
  splitting orgs solely to work around a limit.
- **Collaboration:** multi-org boundaries can make Chatter and other shared
  experiences less seamless. Treat this as one consideration, not the sole
  driver of org strategy.

### Integration for multiple orgs

Multi-org architectures need explicit data ownership, synchronization, and
failure handling. Consider:

- An **enterprise service bus (ESB)** or integration platform to decouple
  systems and mediate contracts.
- A **hub-and-spoke** approach where a central service coordinates shared
  master data and distributes it to consuming orgs.
- **Managed packages** to distribute governed capabilities or standard
  processes to multiple orgs.
- **Events or APIs** selected for the required latency, volume, replay,
  transaction, and consumer model.

Customer 360 and global case management are often simpler with shared data in a
single org. They can still be implemented across orgs, but require deliberate
identity resolution, data synchronization, access controls, and user
experience design.

For further reading on multi-org strategy, see Salesforce's
[Enterprise Architecture: Multi-Org Strategy](https://developer.salesforce.com/blogs/developer-relations/2014/10/enterprise-architecture-multi-org-strategy).

## Security and sharing model

Start with a restrictive baseline and grant access deliberately. Common
mechanisms include organization-wide defaults (OWD), role hierarchy, sharing
rules, teams/manual sharing, and Apex-managed sharing where appropriate. These
mechanisms are not simply a universal fixed sequence: evaluate how each
granting mechanism interacts with the object's sharing model.

Also design object and field permissions, record access, integration identity,
and data classification. The right answer explains both who can access data and
how access is reviewed and tested.

For a layer-by-layer model and implementation scenarios, see the
[Salesforce Security Models guide](./security.md).

## Integration architecture

For any integration, identify system-of-record ownership, direction of data
flow, volume, latency, availability, consistency expectations, and failure
recovery before choosing a technology.

- Use synchronous request/reply when the user needs an immediate answer and
  latency and dependency risks are acceptable.
- Use asynchronous delivery for resilient long-running work or when systems
  should remain loosely coupled.
- Use batch synchronization for scheduled high-volume movement.
- Use Platform Events or another event mechanism when consumers need
  decoupled notifications and an event contract.
- Use middleware when orchestration, transformation, routing, or centralized
  monitoring justify the additional platform.

An SAP integration might use MuleSoft, Boomi, SAP Integration Suite, direct
REST/SOAP APIs, or Salesforce events. The choice depends on existing standards
and requirements, not on a single universally correct connector. Define
idempotency, retries, dead-letter or exception handling, reconciliation, and
ownership for data such as products, inventory, orders, and invoices.

## Large data volumes and record locking

For large data volumes (LDV), use selective queries, query-plan analysis,
bounded transactions, and asynchronous or batch processing where appropriate.
Set archival and retention policies based on business and regulatory needs.
Consider platform-specific storage features only after checking their query,
automation, and operational constraints.

For record-lock contention, investigate shared parent updates, skewed ownership,
roll-up calculations, and parallel transactions. Reduce hot spots, sequence
work where necessary, and make retries safe.

## Customer 360 and service design

A single-org model can make shared customer data and global case handling
straightforward, but requires common data ownership and consistent access
policies. A multi-org model can preserve local autonomy, but needs identity
resolution, a coherent master-data strategy, integration monitoring, and a
unified agent experience.

## Architecture interview practice

1. How would you decide between one org and multiple orgs?
2. When is middleware preferable to direct APIs or Platform Events?
3. How would you migrate tens of millions of records?
4. How would you establish data ownership across Salesforce and ERP systems?
5. How would you design a secure sharing model for several lines of business?
6. How would you architect large-scale Service Cloud and global case handling?
7. How would you provide Customer 360 across separate orgs?
8. How would you govern integrations, releases, and Agentforce?
9. What trade-offs would you present for scale, resilience, and cost?

## Senior-role preparation focus

- **Senior developer:** Apex, bulkification, LWC, integrations, security,
  asynchronous processing, testing, and CI/CD.
- **Technical or solution architect:** enterprise integration, org strategy,
  security, data governance, high-volume design, Customer 360, and trade-offs.
- **Agentforce consultant or architect:** use-case selection, action design,
  data access, guardrails, human handoff, monitoring, and governance.

Structure answers around the requirement, options, trade-offs, failure modes,
security, and how you would validate the design. Use concrete experience where
possible rather than presenting a product list.
