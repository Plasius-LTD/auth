# Changelog

All notable changes to this project will be documented in this file.

The format is based on **[Keep a Changelog](https://keepachangelog.com/en/1.1.0/)**, and this project adheres to **[Semantic Versioning](https://semver.org/spec/v2.0.0.html)**.

## [Unreleased]

- Document the verified1.2.0 public release, signed source provenance, exact archive/registry bytes and independent ESM/CJS/type/native-browser qualification.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.2.0] - 2026-12-26

### Added

- Optional headless principal account/session request preconditions using native
  SHA-256, explicit purpose/deadline, cancellation and fixed private-data-free errors.
- Independent packed ESM/CJS/types and secure-context Chromium consumer fixtures.

### Fixed

- Fence native principal hashing before dispatch and final delivery against one
  monotonic deadline, including when timeout callbacks are delayed.

- Preserve Request-owned and captured caller headers across authentication refresh;
  retain exact decoded CSRF cookie padding/equals while rejecting malformed/ambiguous values.
- Keep raw logout failure bodies and exception details out of browser logs.

## [1.1.11] - 2026-12-13

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-13). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.10] - 2026-12-06

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-12-06). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.9] - 2026-11-22

- Consume the verified upstream security releases from the weekly dependency rollout; retain existing runtime contracts.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.8] - 2026-11-22

- Refresh supported npm dependency and security tooling baselines; preserve runtime API contracts (weekly maintenance, 2026-11-22).

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-25). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.7] - 2026-10-18

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-18). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.6] - 2026-10-11

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-11). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.5] - 2026-10-04

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-10-04). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.4] - 2026-09-28

- Refresh npm dependency lockfile to current supported stable versions (weekly maintenance, 2026-09-28). Refresh published Plasius package baselines after upstream releases.

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed compatible @plasius/* lockfile resolutions to the latest published releases.
 - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - Refreshed the lockfile to remove vulnerable ESLint, minimatch, brace-expansion, and glob transitive dependencies.
  - (placeholder)

## [1.1.3] - 2026-08-31

- **Added**
  - (placeholder)

- **Changed**
  - Routed reviewed CI through the organisation's quarantined public runner group while retaining explicit platform labels.
  - Bound npm publication to the exact prepared `main` commit after successful push-triggered CI.
  - Enabled exact-head manual CI dispatch for reviewed release validation.

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.1.2] - 2026-08-24

- **Added**
  - (placeholder)
  - Parse a distinct provider-asserted adult account signal on `18+` self
    principals for ordinary age-shaped content.

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)
  - Reject provider-asserted signals for minor age bands and delegated child
    principals, leaving verified-only authorization policies unchanged.

## [1.1.1] - 2026-08-23

- **Added**
  - (placeholder)

- **Changed**
  - Run CI and release workflows with Node-24-native GitHub actions, bounded
    job timeouts, and package-manager caching disabled for self-hosted or
    privileged workflows.

- **Fixed**
  - Preserve caller headers supplied to `createAuthorizedFetch()` as a
    `Headers` instance, tuple array, or plain object, while cloning the
    initializer before applying the cookie-derived CSRF token.

- **Security**
  - Clarified that CLA acceptance records remain in access-controlled storage
    outside source control and public release artifacts.
  - Removed the npm write-token path, added a fail-closed npm 11.5.1-or-newer OIDC guard, and denied fork PR code access to self-hosted CI.

## [1.1.0] - 2026-07-26

- **Added**
  - Add public actor/subject principal, age-band, and age-assurance contracts to
    `AuthContext`, including optional read-only `actor`, `subject`, and
    `principal` state.
  - Expose principal provenance and the exact version-2
    `legacy-storage-owner` compatibility markers for phased account adoption.
  - Add `ResolvedAuthSessionIdentity` for helper results whose phased metadata
    is normalized and always present.

- **Changed**
  - Bind ordinary `userId` to the active principal subject, including managed
    children, while preserving a self account's backwards-compatible storage
    identifier only through the explicit version-2 alias contract.
  - Accept canonical `/oauth/me.principal`, a constrained plural migration
    alias, and legacy `{ userId }` self-principal responses.
  - Keep all new principal and phased-authority properties optional and
    read-only on the broad `AuthContextType`, and keep phased metadata optional
    and read-only on `AuthSessionIdentity`, so 1.0.x structural mocks remain
    source-compatible with the 1.1 minor release.

- **Fixed**
  - Route release preparation through the same configurable trusted self-hosted
    runner policy as package publication while retaining fork-deny workflow
    guards for task #26.

- **Security**
  - Added fail-closed source and npm-package admission for the administrative contributor registry and pinned the CI/CD runtime to Node.js 24.18.0 LTS.
  - Fail closed on malformed, ambiguous, future-dated, expired, or
    subject-mismatched principals; require positive delegated authorization
    versions; strip unknown role, raw-age, and provider data;
    and remove raw account-ID session logging.
  - Mark legacy response synthesis and local `setUserId` state as non-authority;
    canonical Token/family consumers can require a server-issued principal.
  - Reject version-2 compatibility markers unless they accompany an explicit
    self principal with a genuine legacy `userId`/canonical-subject mismatch.
  - Add an enforced public-type compatibility check for pre-phased context and
    session mock shapes.

## [1.0.20] - 2026-07-12

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - Encode login return paths as UTF-8 RFC 4648 base64url and parse RFC 9110
    `Retry-After` values strictly with a five-minute operational cap.

- **Security**
  - (placeholder)

## [1.0.19] - 2026-06-28

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed the published `@plasius/entity-manager` dependency to `1.0.21`.
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.18] - 2026-06-22

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.17] - 2026-06-22

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.14] - 2026-06-01

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.13] - 2026-05-13

- **Added**
  - (placeholder)

- **Changed**
  - Refreshed dependencies to the latest stable published versions.
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.12] - 2026-05-13

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.11] - 2026-04-21

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.10] - 2026-04-02

- **Added**
  - Added regression coverage to verify refresh-token requests carry the CSRF header during automatic session renewal.

- **Changed**
  - (placeholder)

- **Fixed**
  - Reused the standard authenticated fetch path for `/oauth/refresh-token` so automatic session refresh includes the CSRF header and credentials consistently.

- **Security**
  - (placeholder)

## [1.0.9] - 2026-03-04

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.5] - 2026-03-01

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.4] - 2026-02-28

- **Added**
  - (placeholder)

- **Changed**
  - (placeholder)

- **Fixed**
  - (placeholder)

- **Security**
  - (placeholder)

## [1.0.3] - 2026-02-28

### Changed

- Rewrote `README.md` with complete API reference, endpoint expectations, and development workflow details.
- Normalized changelog history by removing duplicate sections and replacing placeholder-only release notes with concrete entries.
- Expanded README with a detailed server integration contract: required auth endpoints, request/response behavior, CSRF/cookie expectations, and cross-origin deployment notes.
- Added an OAuth 2.0 standards-alignment section in README with direct RFC links and a backend compliance checklist.
- Hardened `createAuthorizedFetch()` to prevent auth-endpoint retry storms by limiting refresh retry loops and introducing cooldown logic after refresh failure or repeated `401`.
- Added randomized logarithmic backoff for refresh outage responses (`429`/`5xx`) so repeated failures progressively reduce auth-endpoint request pressure.

## [1.0.2] - 2026-02-22

### Changed

- Updated internal dependency `@plasius/entity-manager` from `^1.0.4` to `^1.0.5`.

## [1.0.1] - 2026-02-22

### Changed

- Upgraded core dev tooling (`vitest`, `@vitest/coverage-v8`, `eslint`, and `@typescript-eslint/*`) and refreshed lockfile state.
- Hardened CI coverage and Codecov handling across workflow edge cases.
- Added governance and package baseline docs (`docs/adrs/*`, `CONTRIBUTING.md`, `legal/*`) and a demo scaffold.

### Security

- Added a dependency override for `minimatch` (`^10.2.1`) to address transitive audit findings.

## [1.0.0] - 2026-02-10

### Added

- Initial standalone public release of `@plasius/auth`.
- React auth context provider and auth helpers (`useLogin`, `useLogout`, `useAuthorizedFetch`).
- Dual ESM/CJS bundles with TypeScript declarations.
- CI/CD workflows for testing, coverage, and npm publishing.

## Release Process (Maintainers)

1. Update `CHANGELOG.md` under **Unreleased** with user-visible changes.
2. Bump version in `package.json` following SemVer (major/minor/patch).
3. Move entries from **Unreleased** to a new version section with the current date.
4. Tag the release in Git (`vX.Y.Z`) and push tags.
5. Publish to npm via GitHub CD workflow.

> Tip: Use Conventional Commits in PR titles/bodies to make changelog updates easier.

[Unreleased]: https://github.com/Plasius-LTD/auth/compare/v1.2.0...HEAD
[1.0.2]: https://github.com/Plasius-LTD/auth/compare/858d03c...fdf8d70
[1.0.1]: https://github.com/Plasius-LTD/auth/compare/v1.0.0...858d03c
[1.0.0]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.0
[1.0.3]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.3
[1.0.4]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.4
[1.0.5]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.5
[1.0.9]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.9
[1.0.10]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.10
[1.0.11]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.11
[1.0.12]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.12
[1.0.13]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.13
[1.0.14]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.14
[1.0.17]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.17
[1.0.18]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.18
[1.0.19]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.19
[1.0.20]: https://github.com/Plasius-LTD/auth/releases/tag/v1.0.20
[1.1.0]: https://github.com/Plasius-LTD/auth/releases/tag/v1.1.0
[1.1.1]: https://github.com/Plasius-LTD/auth/releases/tag/v1.1.1
[1.1.2]: https://github.com/Plasius-LTD/auth/releases/tag/v1.1.2
[1.1.3]: https://github.com/Plasius-LTD/auth/releases/tag/v1.1.3
[1.1.4]: https://github.com/Plasius-LTD/auth/releases/tag/v1.1.4
[1.1.5]: https://github.com/Plasius-LTD/auth/releases/tag/v1.1.5
[1.1.6]: https://github.com/Plasius-LTD/auth/releases/tag/v1.1.6
[1.1.7]: https://github.com/Plasius-LTD/auth/releases/tag/v1.1.7
[1.1.8]: https://github.com/Plasius-LTD/auth/releases/tag/v1.1.8
[1.1.9]: https://github.com/Plasius-LTD/auth/releases/tag/v1.1.9
[1.1.10]: https://github.com/Plasius-LTD/auth/releases/tag/v1.1.10
[1.1.11]: https://github.com/Plasius-LTD/auth/releases/tag/v1.1.11
[1.2.0]: https://github.com/Plasius-LTD/auth/releases/tag/v1.2.0
