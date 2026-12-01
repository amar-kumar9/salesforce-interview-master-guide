# Service Cloud Interview Guide

## Service Cloud Voice

Service Cloud Voice brings telephony into the Salesforce service workspace so
agents can handle voice alongside customer and case context. Depending on the
chosen telephony architecture, it can connect Salesforce with Amazon Connect
or a supported partner solution. Capabilities and setup differ by integration,
edition, and configuration.

### Architecture and capabilities

- **Voice calls:** Salesforce records call interactions in Voice Call records.
- **Contact center:** represents the configured telephony integration and its
  connection to Salesforce.
- **Omni-Channel:** routes work according to configured queues, skills,
  capacity, and presence.
- **Agent workspace:** gives agents call controls and relevant customer or case
  context in Salesforce.
- **Automation and analytics:** Flows and reporting can support follow-up and
  operational insight; validate which events and fields the selected voice
  integration exposes.
- **Transcription and routing:** may be available depending on product
  configuration and integration. Do not assume every voice implementation
  includes the same capabilities.

### Implementation approach

1. Confirm telephony, region, licensing, compliance, and business requirements.
2. Set up the selected contact-center/telephony integration and its connection
   to Salesforce.
3. Configure the required users, permissions, service console, and Omni-Channel
   routing and presence.
4. Build and connect contact flows or equivalent routing logic for the chosen
   provider.
5. Configure case creation, screen-pop/context behavior, and post-call
   automation where required.
6. Test inbound and outbound scenarios, transfers, queue overflow, failures,
   permissions, reporting, and agent experience before rollout.

### Interview questions

1. How does Service Cloud Voice fit into the agent's service console?
2. What is handled by Salesforce, Omni-Channel, and the telephony provider?
3. How would you design routing, screen pops, and case association?
4. What would you test for transfers, provider outages, and queue overflow?
5. How do you protect call data and meet retention or compliance requirements?

## Entitlements, milestones, and service contracts

These features connect a customer's service agreement to measurable support
commitments.

- **Entitlement:** represents the support level or service coverage available
  to a customer, often associated with an account, contact, asset, or case.
- **Entitlement process:** defines the sequence of service steps and milestones
  used to track a case against its commitments.
- **Milestone:** a time-based target such as first response or resolution.
  Milestone instances on cases track progress and whether the target was met.
- **Service contract:** records an agreement for services, including its
  coverage and term. Its relationship to entitlements depends on the
  organization's configuration.

### Design and troubleshooting

- Define business hours, pause criteria, entry criteria, success criteria, and
  escalation behavior for each milestone.
- Test cases created, updated, reopened, and transferred across queues; verify
  that timers start, pause, complete, or are recalculated as intended.
- Confirm that entitlements are selected and associated consistently when
  cases are created through the UI, automation, and integrations.
- Treat statuses as object- and configuration-specific. Verify the actual
  status fields and lifecycle in the target org instead of assuming labels
  such as "In Review" or "Missed" are standard values.
- Monitor missed targets and tune process design; automation should make
  commitments visible rather than silently changing the underlying SLA.

### Interview questions

1. How do entitlements, entitlement processes, milestones, and service
   contracts relate?
2. How would you prevent a case from receiving the wrong entitlement?
3. How do business hours and pause conditions affect milestone timing?
4. How would you investigate a milestone that did not start or complete?

## Salesforce Knowledge and data categories

Salesforce Knowledge provides managed articles for agents and, where
configured, customer self-service. Article versions and publication workflows
help teams review and maintain content. Search, feedback, and usage reporting
can help improve article quality and findability.

### Structure and discovery

- **Article structure:** use fields and record types to organize content
  formats. Older Salesforce Knowledge implementations may use the term
  "article types."
- **Data categories:** define a hierarchical taxonomy for classifying and
  filtering articles, such as by product, topic, or audience.
- **Category visibility:** controls which categories users can access; it is
  separate from article approval and publication state.
- **Case support:** agents can search for and associate relevant articles with
  cases. Self-service channels can expose suitable published content.

Article structure and data categories solve different problems: record types
help shape how content is authored, while categories help classify and
discover it.

### Implementation and governance

1. Define article ownership, target audiences, and a manageable category
   taxonomy before creating content.
2. Configure Knowledge access and category visibility for the intended
   internal users and external audiences.
3. Establish article authoring, review, approval, publication, and retirement
   processes.
4. Create concise articles with clear titles, actionable steps, and suitable
   categorization.
5. Connect Knowledge to agent workflows and approved self-service channels.
6. Review search terms, feedback, article usage, and case outcomes to identify
   gaps and stale content.

Avoid overly deep or overlapping category trees. Regularly review category
access and content ownership so a published article is visible to the right
audience and stays accurate.

### Interview questions

1. How do Knowledge article structure and data categories differ?
2. How would you control article visibility for internal and external users?
3. What lifecycle would you use to keep articles accurate?
4. How would you measure whether Knowledge improves case resolution or
   self-service?
