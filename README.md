# OpenCode Atlas

**Navigate any codebase with AI-powered structure and clarity.**

OpenCode Atlas is a plugin for [OpenCode](https://opencode.ai) that instantly transforms any GitHub repository into a structured, well-documented project. It automates project management, enforces architectural consistency, and provides deep context to AI agents.

## Why OpenCode Atlas?

- **Zero to Managed in 30 Seconds**: Turn a chaotic repo into a structured project with Roadmaps, Meta-issues, and Sub-issues.
- **AI-Native Context**: Automatically analyzes your codebase to generate "Skills" (documentation) that teach AI agents _how_ to write code for your specific project.
- **Universal & Dynamic**: Works for ANY project structure (Monorepo, Microservices, Game, Web App). Adapts dynamically to your components.
- **Config-Driven**: Define your architecture once during init; the system enforces it forever.

## Core Concepts

### 1. Hierarchical Issue Tracking

Atlas enforces a 3-level hierarchy to keep work organized:

- **Roadmaps (Level 1)**: High-level tracking issues for each component (e.g., Backend, Frontend).
- **Meta-Issues (Level 2)**: Feature-level tracking (e.g., "User Authentication System"). Contains the plan.
- **Sub-Issues (Level 3)**: Atomic implementation tasks (e.g., "Implement Login API endpoint").

### 2. Context Skills

Instead of generic knowledge, Atlas generates project-specific **Skills**.

- _Example_: When working on the API, the agent loads `api-context` which contains _real code examples_ from your repo, your specific naming conventions, and your architecture rules.

### 3. Dynamic Injection

The plugin hooks into OpenCode. When you run a command, it reads your `.opencode/atlas-config.json` and dynamically rewrites the instructions the agent sees, ensuring the agent always follows _your_ project's specific rules (prefixes, execution order, etc.).

## Installation

### Requirements

- **OpenCode** (v1.0+)
- **GitHub MCP Server** (configured in OpenCode)

### Setup

1. Clone or download this repository.
2. Add the plugin to your OpenCode configuration.

## Command Reference

### 1. Initialize Project

`/atlas:init`

**The Bootstrapper.** Run this first in any repository.

- **Analyzes** your root directory for context.
- **Interviews** you to define components, paths, execution order, and naming prefixes.
- **Creates** Roadmap issues in GitHub to reserve low issue numbers.
- **Interactively Analyzes** each component to gather tech stack and architecture details, asking for your verification before generating `SKILL.md` files.
- **Generates** `.opencode/atlas-config.json`.

### 2. Work on Features

`/atlas:work-on [component]:#[issue]`

**The Executor.** The primary command for implementing code.

- **Example**: `/atlas:work-on api:#123`
- **Smart Loading**: Loads _only_ the `api-context` skill (and the universal conventions).
- **Dependency Check**: Scans the issue for cross-component dependencies (e.g., "Frontend needs API endpoint").
- **Sequential Execution**: If you specify multiple components (`api:#123 web:#456`), it enforces the correct execution order defined in your config.

### 3. Plan New Features

`/atlas:plan-feature [description]`

**The Architect.** Plans complex features across components.

- **Example**: `/atlas:plan-feature "Add real-time chat"`
- **Research**: Scans existing code to see what's affected.
- **Proposal**: Suggests a breakdown of Meta-issues and Sub-issues across all affected components.
- **Creation**: Once approved, creates all issues in GitHub and links them to Roadmaps.

### 4. Expand Existing Features

`/atlas:expand-meta #[issue] [description]`

**The Extender.** Adds new tasks to an in-flight feature.

- **Example**: `/atlas:expand-meta #55 "Add read receipts"`
- **Updates**: Adds new sub-issues and updates the Meta-issue task list without breaking the structure.

### 5. Refresh Roadmaps

`/atlas:refresh-roadmap`

**The Auditor.** Automatically keeps roadmap tracking issues synchronized with actual progress.

- **Example**: `/atlas:refresh-roadmap`
- **Scans** all roadmap issues defined in your config (one per component).
- **Verifies** each meta-issue referenced in roadmap checklists exists.
- **Analyzes** completion status by checking if ALL sub-issues in each meta-issue are done.
- **Updates** roadmap checkboxes automatically:
    - Checked if meta-issue is 100% complete (all sub-tasks done)
    - Unchecked if any sub-tasks remain (shows X/Y tasks remaining)
- **Reports** detailed statistics per component (total, complete, in-progress, not started).

Use this regularly to ensure your roadmap reflects current project state without manual checkbox management.

### 6. Sync Progress

`/atlas:sync-progress`

**The Truth Check.** Audits the codebase and updates issue states based on implementation reality.

- **Example**: `/atlas:sync-progress`
- **Reads** all Meta-Issues from your Roadmaps.
- **Searches** the codebase for evidence (files, classes, functions) matching the tasks defined in issues.
- **Updates** issue checkboxes automatically:
    - Marks tasks as **Completed** if implementation is found.
    - Reports discrepancies where tasks are checked but code is missing.

### 7. Sync Components

`/atlas:sync-component [components]`

**The Librarian.** Keeps your context skills up to date with the codebase.

- **Example**: `/atlas:sync-component api,web` (Sync specific components)
- **Example**: `/atlas:sync-component` (Interactive selection)
- **Interactively Analyzes** the current codebase state for the selected components.
- **Verifies** findings with you (Tech Stack, Architecture, Patterns).
- **Updates** the corresponding `SKILL.md` files with confirmed insights.

## Configuration

The system is driven by `.opencode/atlas-config.json` (generated by init).

```json
{
    "roadmaps": {
        "backend": 1,
        "frontend": 2
    },
    "components": {
        "backend": {
            "prefix": "API",
            "path": "server/"
        },
        "frontend": {
            "prefix": "WEB",
            "path": "client/"
        }
    }
}
```

- **components**: Defines the components, their execution order (keys order), prefixes, and paths.
- **roadmaps**: Links to the GitHub issue IDs for tracking.

## Placeholders

The plugin supports dynamic placeholders in command files:

- `{{ROADMAP_[COMPONENT]}}`: Roadmap issue number for a specific component (e.g., `{{ROADMAP_BACKEND}}`).
- `{{PREFIX_[COMPONENT]}}`: Prefix for a specific component (e.g., `{{PREFIX_BACKEND}}`).
- `{{COMPONENTS}}`: Comma-separated list of components.
- `{{COMPONENTS_LIST}}`: Bullet list of components.
- `{{ROADMAP_CONFIG}}`: Roadmap configuration list for commands.
- `{{ROADMAP_LIST}}`: Formatted roadmap list for SKILL.md.
- `{{PREFIX_LIST}}`: Formatted prefix list for SKILL.md.
- `{{LABEL_RULES}}`: Formatted label rules for SKILL.md.
- `{{EXECUTION_FLOW}}`: Visual execution order (e.g., `Backend → Frontend`).
- `{{EXECUTION_ORDER}}`: Execution order arrows (legacy).
- `{{COMPONENT_EXAMPLES}}`: Example command arguments (e.g., `api:#74`).
- `{{MULTI_COMPONENT_EXAMPLE}}`: Multi-component command example.

## License

MIT License.
