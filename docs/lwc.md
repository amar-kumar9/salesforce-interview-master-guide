# Lightning Web Components Interview Guide

## Why LWC?

Lightning Web Components (LWC) use standard browser technologies and integrate
with Salesforce's component model. They are the usual choice for new custom
Lightning UI; use Aura where a specific legacy capability or existing
architecture requires it.

## Component communication

- **Parent to child:** expose a public property or method with `@api`.
- **Child to parent:** dispatch a `CustomEvent`; the parent listens and handles
  the event.
- **Across a component hierarchy or supported UI technologies:** use Lightning
  Message Service (LMS) when its message-channel model fits.
- **Pub/sub utilities:** generally legacy approaches; prefer LMS for supported
  cross-component messaging.

## Lifecycle

The commonly discussed hooks are:

1. `constructor()` — initialize component state; call `super()` first.
2. `connectedCallback()` — the component is inserted into the DOM.
3. `renderedCallback()` — rendering has completed; guard state changes to avoid
   repeated render loops.
4. `disconnectedCallback()` — clean up listeners, timers, or subscriptions.

Use the hook whose timing matches the requirement. Record context and data
loading may arrive through public properties or wire adapters; do not assume all
context is available in the constructor.

## Wire service or imperative Apex?

- **Wire:** reactive provisioning, typically for read operations whose Apex
  method is `cacheable=true`.
- **Imperative call:** invoke on demand, such as after a user action, or when
  performing a mutation. Handle loading, success, and error states explicitly.

Refresh or invalidate cached data when a mutation changes what the UI displays.

## Performance and accessibility

- Use pagination or incremental loading for large result sets.
- Avoid unnecessary rerenders and repeated server requests; use caching where
  correct.
- Lazy-load expensive UI when it is not immediately needed.
- Keep DOM work within LWC's supported patterns; avoid manual DOM mutation when
  template binding is sufficient.
- Design keyboard interaction, labels, focus behavior, and error messages as
  part of the component, not as a final polish step.

## Practice questions

1. How do `@api`, custom events, and LMS differ?
2. What can cause an infinite render loop in `renderedCallback()`?
3. When would you use a wire adapter instead of imperative Apex?
4. How would you present a large result set without loading every row?
5. How do you handle and surface errors from an Apex call?
