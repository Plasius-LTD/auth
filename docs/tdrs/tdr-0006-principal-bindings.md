# TDR-0006: Request-boundary functional qualification

Retain initial red tests: missing optional module; original cookie/privacy bugs;
caller header mutation across refresh. Test standard native SHA-256 outputs,
account/login/purpose/delegation changes, normalized timestamps and identity
snapshot before async work; malformed/future/overbudget data, unavailable crypto,
abort/timeout/late completion and absence of raw values. Keep old compatibility
checks and root APIs. Independent packed Node ESM/CJS/strict types compose the
actual root fetch after cookie-account change without moving the captured binding.
A disposable loopback Chromium fixture serves only the built optional module and
checks real secure-context native parity under restrictive CSP, with no external
module requests or security-disabling launch flags. Not Safari/mobile/audio proof.

No tests/gates/thresholds are removed. All changed runtime appears in combined
LCOV>=80%; lint/types/build/privacy/pack/audits and owning source/main CI/CD plus
exact registry/signatures/provenance and installed consumers gate consumption.

Two additional pre-release regressions fail the timer-only implementation: queued
work after the original monotonic deadline must not invoke crypto, and a native
completion at the cutoff must be unavailable even before its timer callback runs.
Control only the operation clock for these cases; retain normal native parity,
timer/abort tests and the separate UTC principal-validation fixture clock.

Always install into a fresh isolated consumer directory and compare installed
ESM/CJS/declaration bytes with the qualified build before exercising consumers.
Reusing a local file-tarball path/version can leave an old npm install intact.
Retained qualification additionally compares all installed files with the actual
archive. Reject a stale install rather than recording its successful tests as
qualification of new code; preserve the mismatch and rerun a clean installation.

The1.2.0 archive/registry/signature/provenance and independent ESM/CJS/types/native
browser checks now pass; see the [release record](../design/principal-request-bindings.md).
Physical phone, host adoption and product rollout remain host qualifications.
