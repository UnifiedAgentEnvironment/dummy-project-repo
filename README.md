# Lane Five Bowling Scorecard

This repository is the code checkout for the [Unified Agent Environment v2 project example](https://github.com/UnifiedAgentEnvironment/dummy-project-config). It contains a small, framework-free bowling scorecard and a Playwright suite in separate top-level project paths.

## Project paths

- `frontend/` contains the responsive scorecard in HTML, CSS, and ES modules. Five players enter their pin count one roll at a time.
- `playwright/` contains browser tests for the gutter game (all zeroes), one pin on every roll, and five pins on each roll (spares).

The interface owns presentation and input. `frontend/game.js` owns turn progression and scoring. Strike bonuses are the next prepared OpenSpec change.

## Managed workspace

The separate configuration uses the `uae@v2` contract supported by AgentEnv 2.1.

Follow the [project configuration example](https://github.com/UnifiedAgentEnvironment/dummy-project-config#local-setup) to register this checkout. Apply projects the enabled instructions, skills, and native agent hook settings into this checkout. The profile and environment selections for `frontend/` and `playwright/` live in the separate configuration repository. With shell integration initialized, select this checkout through `agentenv workspace load` and press Enter to load it.

To run the application locally, serve this repository root (for example, `python3 -m http.server 4173`) and open `/frontend/`. To run browser tests, see `playwright/README.md`.

Shared project instructions are generated in `AGENTS.md` at each configured scope. Claude Code reads them directly. Project context is available under `docs/project` through the configured specification location.

The configuration repository's instruction and settings templates can use
`<AGENTENV_CONFIG_PATH>` for its canonical absolute path and
`<AGENTENV_CODE_PATH>` for this code checkout's canonical absolute path.
AgentEnv resolves both when it generates managed files. The placeholders
share a value in Single Repository. The templates live in the [project configuration](https://github.com/UnifiedAgentEnvironment/dummy-project-config),
and the [framework contract](https://github.com/UnifiedAgentEnvironment/framework/blob/main/docs/PROJECT-CONFIGURATION.md#repository-path-placeholders)
describes their use in Markdown, JSON and TOML.

Native plugin registrations and credentials live in the separate
configuration checkout's `.agenthome/`. The code checkout retains native
skill and Marketplace paths. Use `agentenv apply` to reconcile changes to
the selected plugins before starting an agent.
