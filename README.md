# skills

Claude Code skills from [HumanLayer](https://humanlayer.dev).

## Installation

```bash
npx skills add humanlayer/skills --skill SKILLNAME
```

## Available Skills

### rpi

Researches a change, works through design choices with you, and implements it from local documents. Choose design discussion, PRD followed by TDD, technical design, or research followed by implementation. Each phase works in a fresh session by default.

```bash
npx skills add humanlayer/skills --skill rpi
```

Then invoke `/rpi` with your task, or request a step directly:

```text
/rpi research how the collections connect to the database
/rpi make a PRD
/rpi what's next .agents/artifacts/my-change
/rpi implement .agents/artifacts/my-change
```

In Codex, use `$rpi` instead of `/rpi`, for example `$rpi research how the collections connect to the database`. Its default sandbox can make `.agents` read-only; grant the session write access to `.agents/artifacts`, or pass a writable task directory such as `artifacts/my-change`. RPI asks before changing a blocked destination.

For Pi, run `pi install ./plugins/rpi` from a local checkout, then invoke `/skill:rpi`. Install `pi-subagents` with `pi install npm:pi-subagents` to use the bundled RPI subagents. For web research, configure web search and fetch tools available to the child session (for example, `pi-web-access`).

### show-me

Explains the current topic with concise diagrams, code-shape sketches, and focused HTML artifacts.

```bash
npx skills add humanlayer/skills --skill show-me
```

Then invoke:

```
/show-me
```

For Pi, run `pi install ./plugins/show-me` from a local checkout, then invoke `/skill:show-me` in your project.

### visual-pr

Creates or updates a pull request with a concise visual outline that helps reviewers understand the change.

```bash
npx skills add humanlayer/skills --skill visual-pr
```

Then invoke:

```
/visual-pr
```

For Pi, run `pi install ./plugins/visual-pr` from a local checkout, then invoke `/skill:visual-pr` in your project.

### improve-claude-md

Rewrites your `CLAUDE.md` (Claude Code) or `AGENTS.md` (Pi) using `<important if>` blocks to scope instructions to the tasks they apply to.

```bash
npx skills add humanlayer/skills --skill improve-claude-md
```

Then in your project:

```
/improve-claude-md
```

For Pi, run `pi install ./plugins/improve-claude-md` from a local checkout, then invoke `/skill:improve-claude-md` in your project.

### improve-agents-md

Rewrites an existing `AGENTS.md` for Pi or other coding agents that use the file. It keeps project context and commands, and uses `<important if>` blocks to show when task-specific rules apply.

```bash
npx skills add slurpyb/humanlayer --skill improve-agents-md
```

Then invoke the skill by name in your harness. For Pi, run `pi install ./plugins/improve-agents-md` from a local checkout, then invoke `/skill:improve-agents-md` in your project.

### narrow-react-prop-types

Narrows React component prop types to match live code paths instead of Storybook, test, or mock-only states.

```bash
npx skills add humanlayer/skills --skill narrow-react-prop-types
```

Then in your project:

```
/narrow-react-prop-types
```

For Pi, run `pi install ./plugins/narrow-react-prop-types` from a local checkout, then invoke `/skill:narrow-react-prop-types` in your project.

### build-iterated-agentic-loop

Builds a repo-local skill plus an iterated coding-agent GitHub Actions workflow, prompt, memory file, and reference templates.

```bash
npx skills add humanlayer/skills --skill build-iterated-agentic-loop
```

Then in your project:

```
/build-iterated-agentic-loop
```

For Pi, run `pi install ./plugins/build-iterated-agentic-loop` from a local checkout, then invoke `/skill:build-iterated-agentic-loop` in your project.

### design-control-loop

Interviews you to design an agentic control loop — sensor, controller, actuator, and disturbances — tailored to your codebase, then builds it as locally-runnable components plus a scheduled coding-agent workflow.

```bash
npx skills add humanlayer/skills --skill design-control-loop
```

Then in your project:

```
/design-control-loop
```

For Pi, run `pi install ./plugins/design-control-loop` from a local checkout, then invoke `/skill:design-control-loop` in your project.
