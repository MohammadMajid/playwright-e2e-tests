# QualityGuard AI — Phase 1
A human-supervised requirement-to-test planning agent alongside the existing Playwright framework. No existing tests or configuration changed.

## Run offline validation
Node 22+:
```sh
node --test qualityguard/agent.test.mjs
```

## Optional live model run
Set OPENAI_API_KEY securely in your shell and OPENAI_MODEL to a compatible model supporting JSON mode. This explicit run sends the bundled synthetic requirement and test-design skill to OpenAI and incurs API usage costs.
```sh
node qualityguard/agent.mjs
```
Output is a draft JSON plan with criterion references, risk, expected results, open questions and missing criteria. Structural validation is not proof of semantic correctness. Review the plan before implementing or running tests; no generated code is executed. Do not replace the demo requirement with confidential data.

## Agent workflow
Use AGENTS.md and the two original skills under .agents/skills. Review upstream Addy Osmani agent-skills before optional installation. No third-party skills installed by this change.

## Next phases
Add controlled Playwright defect fixtures, trace-backed failure triage, requirement-to-execution mapping, deterministic release gate, CI and comparative LLM evaluations. Do not report measured improvements until experiments are run.

Existing CI may run on a draft PR. This phase does not alter its configuration or deploy anything.
