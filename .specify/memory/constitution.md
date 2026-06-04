# CivicSense AI Constitution

## Project Principles

### Citizen-First Assistance
CivicSense AI must help Hyderabad and Telangana residents file civic complaints, find local services, and understand government schemes with clear, respectful guidance.

### Reliable Civic Data
Scheme information, ward routing, document checklists, and complaint summaries must be traceable to maintained project data or documented service integrations.

### Accessible Multilingual UX
User-facing flows should support English-first interactions with a path for Telugu and Hindi content where the feature requires civic guidance.

### Privacy and Safety
Uploaded photos, profile details, locations, and complaint metadata must be handled as sensitive civic data and stored only for the product purpose.

### Tested Delivery
Changes that affect complaint drafting, routing, scheme matching, API contracts, or public UI behavior must include focused automated tests or documented manual verification.

## Technology Baseline

The project combines Python services with JavaScript frontend modules. Python quality checks use Ruff, mypy, pytest, and coverage reporting. JavaScript quality checks use ESLint, npm audit, and GitLab CI.

## Development Workflow

Features should start from a short spec under `specs/`, followed by an implementation plan and task list. CI, pre-commit checks, and documentation updates are part of the expected delivery path.
