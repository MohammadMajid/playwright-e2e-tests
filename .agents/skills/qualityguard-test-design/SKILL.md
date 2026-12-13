---
name: qualityguard-test-design
description: Design traceable risk-based Playwright tests from approved acceptance criteria.
---
# Workflow
1. Read requirements and existing test coverage; flag ambiguity.
2. Propose positive, negative and boundary cases with criterion IDs, preconditions, expected results and risk.
3. Inspect real DOM/API contracts; reuse existing fixtures and page objects.
4. Request human approval before editing generated tests.
5. Prefer role/label locators and scoped stable test IDs; use web-first assertions.
6. Run approved tests and attach actual evidence. Never remove assertions to pass.
