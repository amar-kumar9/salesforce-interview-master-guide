# Agentforce Interview Guide

## What is Agentforce?

Agentforce is Salesforce's platform for configuring AI agents that can reason
over instructions and context, then use approved actions to help complete work.
Describe it in terms of the business task, permitted data, actions, and
human-oversight model rather than presenting it as an unrestricted autonomous
system.

## Core concepts

- **Agent:** the configured experience responsible for a goal or set of work.
- **Topics:** organize the kinds of work an agent can handle and help scope its
  behavior.
- **Actions:** approved operations, such as invoking a Flow, updating a
  record, or calling an integration.
- **Instructions and guardrails:** guide behavior and constrain what the agent
  should do.
- **Prompt templates:** reusable prompt assets for supported generative
  workflows.

## Agentforce and assistant-style experiences

For an interview, explain the distinction as an interaction pattern rather
than an absolute product boundary: an assistant commonly helps a user find
information or take a prompted step, while an agent can pursue a defined goal
through multiple approved actions. Product names and packaging evolve, so
confirm current Salesforce terminology for the release being discussed.

## Flow or Agentforce?

- **Flow:** a deterministic process with explicit branches and outcomes, such
  as routing a case by fixed criteria.
- **Agentforce:** useful when a request needs contextual interpretation or
  flexible selection among approved actions, such as understanding an issue,
  proposing a resolution, and handing off when needed.

Agents can invoke deterministic automation; they do not replace the need for
reliable business rules.

## Design and governance

Address these topics in an architecture answer:

- **Security:** respect user access, data permissions, and least privilege;
  limit accessible data and callable actions.
- **Prompt and action safety:** constrain inputs and outputs, validate
  consequential operations, and guard against unsafe instructions or data.
- **Human oversight:** define approval points, escalation paths, and an easy
  handoff to a person.
- **Reliability:** set confidence and fallback behavior, test realistic
  scenarios, and monitor failures and action outcomes.
- **Governance:** assign owners, review changes, log activity appropriately,
  and measure quality and business impact.
- **Cost and capacity:** forecast usage, enforce sensible limits, and monitor
  consumption.

## AI solution architecture

An AI architect should connect a real business outcome to a solution that can
be delivered, secured, measured, and operated:

1. **Discover and scope:** understand the user journey, success measures,
   constraints, data sensitivity, and failure impact with business and
   technical stakeholders.
2. **Choose the approach:** compare deterministic automation, search or
   retrieval-augmented generation (RAG), and an agent with tools. Use an agent
   only when flexible interpretation or action selection adds value.
3. **Design the solution:** define the agent's boundaries, approved actions,
   data sources, integrations, user experience, and human approval or handoff
   points.
4. **Prototype deliberately:** build a small proof of concept to test the
   highest-risk assumptions, then validate security, quality, latency, and cost
   before expanding scope.
5. **Prepare operations:** establish evaluation datasets, production
   monitoring, feedback loops, change control, incident ownership, and a
   rollback or disablement plan.

For retrieval-based solutions, identify authoritative sources, permissions,
freshness, indexing and retrieval quality, and how source context is provided
to the model. For external data platforms or models, assess the integration
contract, data movement, residency, retention, access controls, and operational
ownership.

Measure more than whether an answer sounds plausible. Evaluate task success,
grounding, factuality, policy compliance, action correctness, human escalation,
latency, and cost on representative and adversarial scenarios. Monitor
performance after release and review prompts, models, data sources, and
actions as versioned components.

## Architect communication and delivery

Technical leadership also means making decisions understandable and actionable:

- Translate business objectives into a target architecture, phased roadmap,
  and explicit assumptions.
- Present options and trade-offs in workshops and architecture reviews; explain
  risks, dependencies, and what must be validated in a prototype.
- Coordinate application, data, integration, security, and operations teams.
- Surface blockers early, document decisions, and incorporate feedback from
  users and stakeholders into the design.

## Practice questions

1. How would you decide whether a task belongs in Flow or Agentforce?
2. How do topics, instructions, and actions shape an agent's behavior?
3. How would you keep an agent within a user's data access?
4. Which actions require confirmation or human approval?
5. How would you test, monitor, and improve agent reliability?
6. How would you decide between deterministic automation, RAG, and an agent?
7. How would you evaluate an agent before and after production release?
8. How would you present an AI architecture and its trade-offs to executives?
