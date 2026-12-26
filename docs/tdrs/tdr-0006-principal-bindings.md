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
