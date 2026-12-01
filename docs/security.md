# Salesforce Security Models

Salesforce security is layered. A user's effective access depends on identity
and session controls, object permissions, field-level security (FLS), and
record-level sharing. Configure the layers together and grant only the access
required for the user's job.

## The access layers

| Layer | Main question | Common controls |
| --- | --- | --- |
| Organization and session | Who can authenticate, and under what conditions? | MFA, SSO, login policies, session settings, network/IP controls |
| Object | Can the user create, read, edit, or delete records of this type? | Profiles, permission sets, permission set groups |
| Field | Which fields can the user read or edit? | Field-level security and appropriate page/API enforcement |
| Record | Which individual records can the user access? | Organization-wide defaults, role hierarchy, sharing rules, teams, manual or Apex-managed sharing |

These controls complement one another. Access to an object does not
automatically grant access to every record, and access to a record does not
override missing object or field permissions.

## Organization and session security

- Require multi-factor authentication (MFA) for user access and choose
  verification methods that meet organizational security policy.
- Use single sign-on (SSO) where appropriate to centralize identity lifecycle
  and authentication policy. SSO does not remove the need for Salesforce MFA
  and session controls.
- Configure session settings, login hours, and network restrictions according
  to user needs and risk.
- Understand the difference between trusted IP ranges and profile login IP
  ranges: trusted ranges can affect identity verification, while profile
  restrictions can restrict logins outside configured ranges. Test the actual
  policy for remote users, VPNs, and integrations before rollout.
- Use dedicated, least-privilege integration identities and protect their
  credentials and tokens.

### SSO and OAuth

Choose the authentication mechanism based on who is acting and how access is
used:

- **Human browser access to the CRM:** use the organization's identity
  provider and SSO where appropriate. SSO simplifies sign-in but does not
  itself define authorization to records or APIs.
- **A native or public client acting for a user:** use a supported OAuth
  authorization-code flow with PKCE. Keep tokens out of URLs and protect token
  storage on the client.
- **A confidential web application:** use an authorization-code flow with a
  server-side token exchange and securely managed client credentials.
- **A service-to-service integration:** use a supported machine-to-machine
  flow with a dedicated, least-privilege integration identity. Where a
  certificate-based assertion is required, securely rotate and protect the
  private key.
- **An external process acting in a specific user's context:** select a
  supported delegated or assertion-based flow only when that user context is
  required and can be governed.

Grant types and setup vary by application and platform configuration. Prefer
current, supported flows; avoid legacy username/password and implicit flows for
new integrations. Use managed credential features rather than placing client
secrets, private keys, or refresh tokens in source code.

## Object permissions

Object permissions determine whether a user can create, read, edit, or delete
records of an object. They do not determine which individual records are
visible.

Use profiles for the user's baseline access and permission sets or permission
set groups to grant additional access by job function. Permission grants
generally accumulate; do not treat a permission set as a way to deny access
granted elsewhere. Review assignments regularly, remove obsolete access, and
use a consistent naming and ownership convention.

When objects have relationships, evaluate access on both sides of the
relationship. For example, the ability to access a custom child object and its
records does not automatically settle whether a user should also have access to
the related Account.

## Field-level security

FLS controls whether a user can read or edit a field, including sensitive data
such as salary or financial details. A page layout can control presentation,
but it is not a security boundary: enforce FLS for all relevant user
experiences and API access.

For sensitive fields:

1. Grant access only to roles with a clear business need.
2. Check both read and edit access; masking or hiding a value in the UI alone
   does not secure it.
3. Review access consistently across pages, reports, exports, integrations,
   Apex, and custom components.
4. Test with representative users and permission combinations.

## Record-level access and sharing

Record sharing determines which records a user can access after object and
field permissions are considered. Start with the object's organization-wide
defaults (OWD) as the baseline, then grant broader access only where needed.

Common mechanisms include:

- **Role hierarchy:** can grant users higher in the hierarchy access to
  subordinate users' records where the object and configuration support it.
- **Sharing rules:** grant access to groups of users based on ownership or
  record criteria; they are used to open access beyond the baseline.
- **Teams and manual sharing:** provide collaboration or record-specific
  grants where supported. Manual shares are not a general-purpose deny or
  temporary-access policy; validate who can create them and how they behave
  when ownership changes.
- **Apex-managed sharing:** supports custom sharing requirements for
  applicable custom objects. Implement and test recalculation, ownership
  changes, and removal of obsolete shares.

Sharing mechanisms do not all behave as a simple additive ladder in every
configuration. Check the object's sharing model, hierarchy behavior, special
object rules, and any restriction rules that apply. Salesforce administrators
and other privileged permissions may also provide broader access than the
ordinary sharing model.

For highly sensitive records, use the narrowest suitable baseline and explicit
grants. Test positive and negative cases, including users who should not see a
record, users whose role changes, and records whose owner or key criteria
change.

## Apex, APIs, and custom interfaces

The platform's record-sharing model does not replace object and field
permission checks. For Apex and custom interfaces:

- Prefer user-mode data operations when the use case should honor the running
  user's access.
- Where system-mode execution is intentional, explicitly enforce the required
  sharing, object, and field permissions and document why elevated access is
  necessary.
- Do not assume that `with sharing` alone enforces object permissions or FLS.
- Validate access in custom UI, services, and integrations rather than relying
  only on page layouts or hidden controls.
- Test behavior as users with different profiles, permission sets, roles, and
  sharing access.

## Common security scenarios

### A user needs an object but not its sensitive fields

Grant only the needed object permission, then restrict the sensitive fields
with FLS. Verify that the values are also protected in APIs, reports,
components, and Apex paths.

### A user can access too many records

Inspect the effective access path: OWD, hierarchy, sharing rules, teams,
manual shares, Apex-managed shares, and elevated permissions. Correct the
granting source rather than hiding records in the UI. Re-test using a user who
should and should not have access.

### A user needs temporary access to one record

Use an approved, auditable sharing mechanism supported for that object, with a
clear owner, expiry or review process, and revocation path. Do not rely on
manual sharing as an automatic time-limited permission.

### A field is hidden on one page but exposed elsewhere

Review FLS and every access channel, not only page layout assignments. A hidden
field on a page can still be available through an API or custom code if the
underlying permissions are too broad.

## Governance and compliance

Classify data, assign security owners, document access decisions, review
permission assignments, and audit changes. Use sandbox testing and a controlled
release process for security changes. Regulatory frameworks such as GDPR or
HIPAA require organization-specific controls and processes; using Salesforce
features alone does not establish compliance.

## Interview practice

1. Explain the difference between object, field, and record access.
2. How do profiles, permission sets, and permission set groups fit together?
3. How would you make a sensitive field unavailable through APIs as well as
   the UI?
4. A user can see a record unexpectedly. How would you trace the grant?
5. When would you use sharing rules, teams, or Apex-managed sharing?
6. Why does `with sharing` not by itself enforce CRUD and FLS?
7. How would you review and test a least-privilege access model?
