# AGENTS.md

This file gives coding agents and AI assistants the project-specific context they need when working in this repository.

## Project Summary

This repository contains a RAG chatbot built with Streamlit, Groq, and a local retrieval layer, plus a split static CivicSense AI frontend. The Python app entry point is `app.py`. Shared retrieval code lives under `utils/`, API-related code lives under `api/`, tests live under `tests/`, and browser assets live under `src/`.

## Working Guidelines

- Read the relevant source files before making changes.
- Keep changes small and scoped to the requested task.
- Preserve user changes in the working tree. Do not reset, discard, or overwrite unrelated edits.
- Prefer existing project patterns over new abstractions.
- Do not commit generated artifacts unless the task explicitly requires them.
- Never hard-code secrets or API keys. Use Streamlit secrets or environment variables.

## Python

- Target Python 3.11, matching `pyproject.toml` and CI.
- Use Ruff for linting and formatting.
- Keep type hints compatible with the current mypy configuration.
- Main quality commands:

```bash
ruff check .
ruff format .
mypy app.py api utils complaint_drafter.py
pytest
```

## JavaScript And Frontend

- Static frontend code is split under `src/` and loaded by `index.html`.
- Keep scripts compatible with classic browser script loading unless the HTML loading pattern is changed deliberately.
- Use the existing ESLint setup for JavaScript checks:

```bash
npx eslint src/**/*.js
```

## Configuration Files

- `.pre-commit-config.yaml` defines local pre-commit checks.
- `.gitlab-ci.yml` defines CI stages for validation, tests, security scans, and changelog generation.
- `pyproject.toml` configures Ruff, mypy, pytest, and coverage.
- `codecov.yml` configures Codecov thresholds and ignored paths.
- `.gitleaks.toml` configures secret scanning.
- `cliff.toml` configures changelog generation with git-cliff.

## Secrets

The app reads `GROQ_API_KEY` from Streamlit secrets. Keep real keys out of version control. If a real key is found in the repo, report it and recommend rotating it.

## Testing Expectations

- For Python behavior changes, run the focused tests first, then broader tests when practical.
- For lint or type-check changes, run the corresponding Ruff or mypy command.
- If a command cannot be run because dependencies or services are unavailable, state that clearly in the final response.

## Agent Behavior

- Explain important assumptions and verification steps.
- Include file references when describing code changes.
- Ask for clarification only when local context cannot resolve an important ambiguity.
- Treat `AGENTS.md` as operational guidance for repository work, not as product documentation.
