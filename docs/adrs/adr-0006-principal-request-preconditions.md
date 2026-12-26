# ADR-0006: Principal-bound request preconditions

Status: released and independently qualified in1.2.0; host adoption remains separate.

Keep reusable request-integrity behavior in an optional headless auth entry.
Native SHA-256 over normalized whitelisted identity fields yields nonsecret
purpose-separated account and login scopes, never credentials or owner authority.
Account scope persists across login; session scope rotates. Hosts compare against
a freshly authenticated principal before outputs/effects. No profile fields,
raw IDs or private errors appear in outputs/logs.

Preserve captured headers across refresh and exact decoded CSRF bytes; remove raw
logout diagnostics. Reuse existing parser, root compatibility and refresh policy.
No runtime dependency, custom primitive or workflow/admission change. Native work
is bounded; cancelled/timed-out caller delivery never revives from late results.

Require tests-before-source, actual independent packed/browser consumers, all
changed runtime LCOV>=80%, unchanged gates, source/main CI and approved exact-main
production OIDC publication/registry verification before use. Consumer flag and
authorization controls are separate. Legacy unrelated rollout tasks are not
closed by this library change.

The relative hash deadline is checked against the monotonic platform clock before
native work starts and before results are delivered. Timer/abort callbacks also
stop delivery; delayed timer scheduling cannot extend the original duration.
The optional nowMs value remains the separate UTC principal-validation clock.

Release outcome: see the [qualified design record](../design/principal-request-bindings.md) and its source/CD/archive/registry/consumer evidence. No host rollout is implied.
