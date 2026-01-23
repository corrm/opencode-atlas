---
description: Sync component skill file with the current state of the codebase
---

You are synchronizing the project's documentation (Skills) with the actual codebase state.

## CRITICAL REQUIREMENTS

1. **USE `todowrite` tool FIRST** - Create a detailed plan.
2. **USE `task` tool** - Delegate analysis to background agents.
3. **INTERACTIVE PROMPTS MUST USE `question` TOOL** - It is FORBIDDEN to use `echo` or print text to ask for user input.
4. **LOAD SKILL** - Load `@opencode/skill/github-issue-conventions/SKILL.md` to ensure consistency.

## Command Arguments

The user may provide a list of components to sync: `$ARGUMENTS`

## Initial Planning Phase

### Step 0: Create Execution Plan

**Before doing anything else**, use `todowrite` to create a detailed plan:

```
Plan for /atlas:sync-component:
1. Load project configuration (.opencode/atlas-config.json)
2. Parse arguments to determine target components
3. [If no arguments] Interactive component selection:
   - Option 1: Sync All
   - Option 2: Select Components (with validation)
4. For each target component (Interactive Loop):
   - Determine source path
   - Analyze code (Delegate to Task)
   - Review & Confirm: Tech Stack
   - Review & Confirm: Architecture
   - Review & Confirm: Patterns
   - Write updated SKILL.md
5. Display completion summary
```

## Workflow

### Step 1: Load Configuration

Read `.opencode/atlas-config.json` to get:

- `components` (list of valid component names)
- `paths` (mapping of component names to source paths)

### Step 2: Identify Target Components

**Case A: User provided arguments (`$ARGUMENTS` is not empty)**

- Split `$ARGUMENTS` by comma or space.
- Validate each item against the `components` list from config.
- If any are invalid, error out: `Error: Invalid component '[name]'. Valid components are: [list]`

**Case B: No arguments provided**
**Action:** Call `question` tool.
**Message:**

```
🔄 Component Sync

No components specified. What would you like to sync?

1. Sync ALL components
2. Select specific components
```

**Options:** ["Sync ALL components"]

**If User chooses Sync All:**

- Set target list to ALL components from config.

**If User manually lists components:**
Start validation loop:

1. **Action:** Call `question` tool.
   **Message:** `Enter components to sync (comma-separated):`
2. Parse input.
3. Validate against config.
4. If invalid: Show error `Invalid component(s): [list]. Try again.` and repeat step 1.
5. If valid: Proceed.

### Step 3: Generate Component Skills (Interactive)

**CRITICAL:** For each component, you must Analyze, Verify, and then Write.

For EACH target component:

1.  **Determine Path:**
    - Look up path in `config.paths[component]`.
    - If missing, ask user: `Path for '${component}' not found in config. Please enter source directory path: _____`

2.  **Analyze (Sub-Agent):**
    Use `task` tool (subagent: `explore`) to gather data.
    - Description: "Analyze [component] context"
    - Prompt:

        ```text
        Analyze the code in '${path}' for component '${component}'.
        Return a structured summary of:
        1. Tech Stack (languages, frameworks, key libs)
        2. Project Structure (key directories)
        3. Architecture (patterns used)
        4. Coding Patterns (naming, error handling, etc.)

        DO NOT write any files. Just return the findings.
        ```

3.  **Verify (Interactive - Multi-Question):**
    Parse the findings and ask for confirmation using the `question` tool.

    **IMPORTANT**: The `question` tool supports asking **multiple questions simultaneously** by passing an array of question objects. Use this capability to ask ALL verification questions for the current component at once, rather than waiting for each answer sequentially.

    **Preferred Approach (Multi-Question):**
    Call `question` tool with all three verification questions:
    - Question 1: Tech Stack verification
    - Question 2: Architecture & Structure verification
    - Question 3: Coding Patterns verification

    This allows the user to review and answer all questions about the component in one interaction.

    **Fallback (One-by-One):**
    If the multi-question approach fails or encounters errors, fall back to asking questions sequentially:

    **A. Tech Stack:**

    ```
    [component] Tech Stack: [Summary of findings]
    Correct? (yes/edit): _____
    ```

    If "edit", ask for correct details and update.

    **B. Architecture & Structure:**

    ```
    [component] Architecture: [Summary of findings]
    Correct? (yes/edit): _____
    ```

    If "edit", ask for correct details and update.

    **C. Coding Patterns:**

    ```
    [component] Patterns: [Summary of findings]
    Correct? (yes/edit): _____
    ```

    If "edit", ask for correct details and update.

4.  **Generate & Write:**
    Construct the skill file content using the **confirmed** data.

    ```markdown
    ---
    name: ${component}-context
    description: ${component} tech stack and conventions
    ---

    # ${component} Context

    ## Tech Stack

    [Confirmed Tech Stack]

    ## Project Structure

    [Confirmed Structure Info]

    ## Architecture Guidelines

    [Confirmed Architecture Info]

    ## Coding Patterns

    [Confirmed Patterns]

    ## Dependencies

    [From analysis]

    ## Discovery

    [Standard discovery prompts]
    ```

    Use `write` tool to create/update `.opencode/skill/${component}-context/SKILL.md`.
    Display: `Updated skill for [component]`

### Step 4: Completion Summary

Display:

```
Component Sync Complete!

Updated skills for:
[List of processed components]

Next Steps:
- Review the updated SKILL.md files to ensure accuracy.
```

## Notes

- Ensure `project-config.json` is loaded first.
- If config is missing, abort with error.
- Paths are critical for accurate analysis.
  <!-- ATLAS_PLUGIN_SIG -->
