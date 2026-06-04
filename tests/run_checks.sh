#!/bin/bash
echo "=== Running Ruff Linter ==="
ruff check . || exit 1

echo "=== Running Ruff Formatter ==="
ruff format --check . || exit 1

echo "=== Running Mypy Type Checker ==="
mypy app.py api utils complaint_drafter.py || exit 1

echo "=== Running Pytest ==="
pytest --cov=. --cov-report=term || exit 1

echo "All local checks passed successfully!"
