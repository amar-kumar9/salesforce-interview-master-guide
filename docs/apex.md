# Apex Interview Guide

## Governor limits

Salesforce enforces transaction and org limits because the platform serves
multiple tenants on shared infrastructure. Limits protect availability and fair
resource use, so designs should account for them from the start.

Common synchronous transaction limits include:

- 100 SOQL queries
- 150 DML statements
- Trigger batches of up to 200 records

Limits vary by context and can change. Check the current Salesforce limits
documentation for the execution context you're discussing.

## Bulkification

Bulkified Apex handles collections of records in a transaction rather than
assuming only one record arrives. Collect IDs, query once outside loops, and
perform DML on collections.

```apex
Set<Id> accountIds = new Set<Id>();
for (Account accountRecord : Trigger.new) {
    accountIds.add(accountRecord.Id);
}

List<Contact> relatedContacts = [
    SELECT Id, AccountId
    FROM Contact
    WHERE AccountId IN :accountIds
];
```

Look for SOQL or DML inside loops, singleton assumptions, and code that fails
when many records are processed. Test with multiple records and with related
data at realistic volumes.

## Trigger architecture

A common convention is one trigger per object, kept thin and delegated to
handlers or domain logic. A larger codebase may separate responsibilities into
layers such as:

1. Trigger entry point and context routing
2. Handler or domain logic
3. Service layer for business operations
4. Selector/repository layer for data access

This separation supports reuse, testability, and consistent ordering. Add
recursion protection only for a demonstrated re-entry path; broad static flags
can unintentionally suppress valid work.

## Flow or Apex?

Prefer the simplest maintainable tool that meets the requirements:

- **Flow:** straightforward automation, field updates, notifications, and
  declarative orchestration.
- **Apex:** complex algorithms, reusable domain logic, precise transaction
  control, advanced integrations, or cases where code is easier to test and
  maintain.

Both need bulk-aware design, security consideration, and a clear ownership
model. "Flow first" is a useful starting heuristic, not a rule that overrides
scale or maintainability.

## Asynchronous Apex

| Tool | Good fit | Considerations |
| --- | --- | --- |
| Future method | Simple legacy asynchronous work | Limited parameter types and chaining |
| Queueable | Discrete background jobs, complex inputs, job chaining | Track job state and avoid unbounded chains |
| Batch Apex | Processing large record sets in scopes | Scope each transaction; handle partial failures and retries |

Use Queueable for most new discrete jobs; choose Batch Apex when the workload
needs chunked processing. Asynchronous work still has limits and needs
idempotency, monitoring, and failure handling.

## Queueable or Platform Events?

- **Queueable Apex:** run a background task managed within Salesforce, often
  with a result or job status to track.
- **Platform Events:** publish business events for loosely coupled,
  asynchronous subscribers, including external consumers.

Choose events when multiple consumers or decoupling are central requirements.
Choose Queueable when the work is a Salesforce-owned background operation.

## Integration APIs and patterns

Common options include REST for resource-oriented integrations, SOAP for
contract-driven clients, Bulk API for high-volume data movement, and
Platform Events or Streaming API for event/notification use cases. Select based
on transaction needs, volume, latency, replay, and consumer capabilities.

Typical patterns:

- **Request/reply:** Salesforce requests an answer, such as a credit check.
- **Fire-and-forget:** submit work to another system and process its response
  separately.
- **Batch synchronization:** move data on a schedule.
- **Event-driven:** publish an event such as an order-created notification.
- **Remote call-in:** an external system calls Salesforce APIs to update data.

For an ERP integration, first agree which system owns each data domain and
whether the use case is synchronous or asynchronous. Then choose a supported
middleware or direct API pattern, define retries and reconciliation, and
consider entities such as accounts, products, inventory, orders, and invoices.

### Designing and operating integrations

- Prefer standard REST, SOAP, composite, or bulk APIs before building a
  custom Apex REST contract. Use a custom endpoint when it encapsulates a
  business operation or contract that standard APIs do not provide.
- When another system needs to call Salesforce, define the API contract,
  authentication, authorization, versioning, and per-client capacity.
- When Apex must call an external service, use a Named Credential for endpoint
  and authentication management. External Services can expose supported,
  schema-described APIs as declarative actions.
- Do not perform network callouts directly in trigger execution. Enqueue
  suitable asynchronous work or publish an event, and design for eventual
  completion.
- Make requests safe to retry. Track correlation identifiers, persist useful
  error state, apply bounded backoff where appropriate, and provide a way to
  reconcile failed or ambiguous outcomes.
- Test successful responses, timeouts, non-success status codes, malformed
  payloads, duplicate delivery, and authorization failures.

## Security and data scale

- Enforce sharing and object/field permissions deliberately; use user-mode
  operations or explicit security checks where appropriate.
- For large data volumes, use selective filters and suitable indexes, inspect
  query plans, process asynchronously, and plan archival or retention.
- Consider Big Objects or other archival approaches only when their query and
  operational trade-offs fit the use case.
- Diagnose record-lock errors by examining parent updates, ownership skew,
  roll-up calculations, and concurrent transactions. Reduce contention or
  sequence work where possible.

## Senior developer practice questions

1. Describe your trigger framework and why its layers exist.
2. How do you prevent unwanted recursion without skipping valid updates?
3. How would you make a process safe for large data volumes?
4. Describe an integration, including retries, error handling, and ownership.
5. When would you choose Queueable, Batch Apex, or Platform Events?
6. How would you investigate and reduce record-lock contention?
7. How do you decide between Flow and Apex?
8. Describe your CI/CD, testing, and release strategy.
9. How would you modernize a legacy org safely?
