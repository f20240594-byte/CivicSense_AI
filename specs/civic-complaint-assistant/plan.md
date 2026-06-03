# Implementation Plan: Civic Complaint Assistant

## Summary

The assistant combines Python complaint drafting utilities with frontend complaint form modules. The implementation focuses on predictable draft structure, safe handling of missing details, and integration with existing complaint UI flows.

## Dependencies

- Runtime dependencies: Python application modules and JavaScript complaint form modules.
- External services: Optional AI provider APIs configured through environment variables.
- Configuration: API keys, fallback model settings, and CI coverage settings.

## Implementation Steps

1. Keep complaint drafting logic isolated in Python service code.
2. Wire draft generation through the complaint form UI without blocking manual filing.
3. Add focused tests for generated complaint structure and missing-detail handling.
4. Run linting, type checks, pytest coverage, and JavaScript audit checks in CI.

## Verification

- Automated tests: `pytest --cov=. --cov-report=term-missing --cov-report=xml`
- Manual checks: Draft a complaint from the UI with complete and partial details.
- CI checks: GitLab lint/type/coverage/security jobs.

## Risks

- [RISK-001] Generated drafts could overstate facts if prompts or templates are too permissive.
- [RISK-002] Location or photo metadata could be mishandled if future integrations bypass validation.
