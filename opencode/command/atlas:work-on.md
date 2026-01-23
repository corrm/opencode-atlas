---
description: Work on GitHub meta-issues across components
---

You are working on GitHub issues for a game development project. Load the `github-issue-conventions` skill immediately.

## CRITICAL REQUIREMENTS

1. **USE `todowrite` tool FIRST** - Create a granular, step-by-step plan before executing ANY actions
2. **DO NOT use the `gh` CLI tool via bash**
3. **USE GitHub MCP tools** (e.g., `github_issue_read`, `github_issue_write`, `github_create_issue`)

## GitHub repo

!`git remote -v`

## Roadmap Configuration

{{ROADMAP_CONFIG}}

## Command Arguments

Parse the arguments `$ARGUMENTS` which follow this pattern:
{{COMPONENT_EXAMPLES}}

Multiple components can be specified: `{{MULTI_COMPONENT_EXAMPLE}}`

## Execution Order

ALWAYS work in this order:
{{EXECUTION_ORDER}}

## Initial Planning Phase

### Step 0: Create Execution Plan

**Before doing anything else**, use `todowrite` to create a detailed plan:

```
Plan for /atlas:work-on $ARGUMENTS:
1. Load github-issue-conventions skill
2. Parse arguments to identify TARGET components (e.g., "api:#1")
3. For each TARGET component:
   - Load ONLY the specific [component]-context skill (e.g., api-context)
   - Fetch meta-issue via GitHub MCP
   - Check for missing dependencies
   - [if dependencies missing: create dependency meta-issues]
   - Fetch all sub-issues
   - Work through sub-issues sequentially
4. [if multi-component: pass context between components]
5. Complete and report results
```

## Workflow for Each Component

### Step 1: Load Context & Check Dependencies

- **CRITICAL:** Load ONLY the specific `[component]-context` skill matching the current component you are working on.
- Do NOT load context skills for other components unless specifically researching a dependency.
- Use `github_issue_read` to fetch the meta-issue.
- Parse the meta-issue structure (phases, tasks, dependencies).

**CRITICAL: Dependency Detection**
Analyze the meta-issue content for missing cross-component dependencies:

**Detection Strategy:**

- Look for mentions of other components in the meta-issue description and sub-issue titles
- Check for keywords indicating cross-component requirements:
    - API/backend references: "API", "endpoint", "reducer", "database", "backend", "server"
    - UI/frontend references: "UI", "display", "frontend", "user interface", "client"
    - Admin/tools references: "admin command", "CLI tool", "admin panel", "management tool"
- Check if corresponding meta-issue exists in the referenced component's roadmap

**Detection Logic:**

```
1. Parse meta-issue description and sub-issue titles
2. Identify cross-component requirements by keyword matching
3. For each component mentioned, check if corresponding meta-issue exists in that component's roadmap
4. If missing meta-issue found, proceed to Step 1.5
```

### Step 1.5: Handle Missing Dependencies (If Detected)

If missing cross-component meta-issue detected:

Display:

```
Dependency Detection Warning

Working on: #XXX [CURRENT-COMPONENT]-[SYSTEM]: [Feature Name]
Missing [TARGET-COMPONENT] meta-issue detected.

Required in [TARGET-COMPONENT]:
- [Description of required functionality]
- [Description of required functionality]

[TARGET-COMPONENT] meta-issue "[PREFIX]-[SYSTEM]: [System Name] Tracking" does not exist.

Proposed Action:
Create [TARGET-COMPONENT] meta-issue with sub-issues:
- [PREFIX]-[SYSTEM]-001: [Task description]
- [PREFIX]-[SYSTEM]-002: [Task description]

This will be added to [TARGET-COMPONENT] roadmap.

Do you want to create the dependency meta-issue? (yes/no/describe changes)
```

**If user says "yes":**

1. Create sub-issues first (use `github_create_issue`)
2. Create meta-issue with **ONLY issue numbers** in checklist:

    ```markdown
    ### Tasks

    - [ ] #155
    - [ ] #156
    ```

    **CRITICAL: Do NOT include issue titles in the checklist - GitHub will auto-render them**

3. Update target component's roadmap (use `github_issue_write`) - **ONLY with issue number**:
    ```markdown
    - [ ] #157
    ```
4. Update original meta-issue Dependencies section
5. Ask: `Dependency meta-issue created as #XXX. Work on it first? (yes/no)`
    - If yes: Add `[component]:#XXX` to the beginning of work queue
    - If no: Continue with original plan (but warn it will fail)

**If user says "no":**

- Warn: `Proceeding without dependency. Implementation may be incomplete.`
- Continue with original meta-issue

**Mirrored Component Names:**
When creating dependency meta-issue, mirror the naming pattern:

- Use same SYSTEM abbreviation across components
- Use appropriate component prefix based on target component
- Example: If working on `API-AUTH`, create `WORKER-AUTH` if worker needs auth support

### Step 2: Check Existing Dependencies

If the meta-issue has a Dependencies section:

- Check each dependency meta-issue status
- If ANY dependency has incomplete tasks, WARN the user:
    ```
    Warning: Meta-issue #XX depends on #YY which is not complete.
    Do you want to continue anyway? (yes/no)
    ```
- Wait for user confirmation before proceeding

### Step 3: Find Next Task

- Identify the first unchecked sub-issue in the Tasks checklist
- Load that sub-issue with `github_issue_read`
- Display: `Working on: [sub-issue title]`

### Step 4: Execute Task

- Read the sub-issue Description, Requirements, and Technical Notes
- Implement ALL requirements in the checklist
- Test the implementation
- Do NOT check any boxes until ALL requirements are complete

### Step 5: Mark Complete

Once all requirements are implemented:

**CRITICAL - Follow this exact order:**

1. **Check ALL boxes in the sub-issue's Requirements checklist**
    - Use `github_issue_write` to update the sub-issue body
    - Change `- [ ]` to `- [x]` for EVERY requirement
    - This step is MANDATORY - do NOT skip even if you just created this sub-issue
    - Display: `All requirements complete for [sub-issue title]`

2. **Ask about refactoring**
    - Ask: `Do you want to refactor anything before closing this issue? (yes/no/describe changes)`
    - If yes or user describes changes, make the changes

3. **Close the sub-issue**
    - Use `github_issue_write` to set issue state to closed
    - Display: `Sub-issue #XX closed`

4. **Check the box in meta-issue Tasks checklist**
    - Use `github_issue_write` to update the meta-issue body
    - Change `- [ ] #XX` to `- [x] #XX` in the Tasks section
    - This step is MANDATORY and must happen for EVERY sub-issue completion
    - Do not skip this even if the meta-issue was just created in Step 1.5

### Step 6: Continue or Finish

- If more unchecked sub-issues exist in the meta-issue, go to Step 3
- If all sub-issues complete, display: `Meta-issue #XX complete!`
- If this is NOT the last component, continue to next component

### Step 7: Component Handoff (Multi-component only)

When moving from one component to the next:

- Create a summary of completed work:
    ```
    [COMPONENT] Changes Summary:
    - Files modified: [list]
    - New APIs/endpoints: [list]
    - Database changes: [list]
    - Key implementation details: [brief description]
    ```
- Include this summary when loading the next component context
- Explicitly reference previous component changes when implementing dependent features

## Progress Updates

Provide brief progress updates:

- `Loading meta-issue #XX...`
- `Checking dependencies...`
- `Working on: [sub-issue title]`
- `Implementing: [current requirement]`
- `Requirement complete: [requirement]`
- `Sub-issue #XX closed`

Do NOT provide detailed explanations unless asked.

## Error Handling

If any GitHub API call fails:

- Display the error clearly
- Ask user if they want to retry or skip
- Do not continue without resolution

## Issue Reference Format

**CRITICAL: When referencing issues anywhere (roadmaps, meta-issues, sub-issues):**

- **ALWAYS use ONLY the issue number:** `#123`
- **NEVER include the issue title:** ~~`#123 SRV-AUTH-001: Title`~~
-   - GitHub automatically renders issue titles when you reference by number
- This applies to:
    - Roadmap checklists
    - Meta-issue Tasks checklists
    - Meta-issue Dependencies sections
    - Any issue cross-references

**Correct Format:**

```markdown
### Tasks

- [ ] #155
- [ ] #156

### Dependencies

- #74 - Phase 1 must be complete
```

**Incorrect Format:**

```markdown
### Tasks

- [ ] #155 SRV-ACC-001: Implement Change Password Reducer
- [ ] #156 SRV-ACC-002: Implement Admin Delete Account Reducer
```

## Notes

- Never check boxes until ALL requirements complete
- **CRITICAL: Always check ALL boxes in sub-issue Requirements checklist BEFORE closing**
- Always check the sub-issue box in meta-issue Tasks checklist AFTER closing sub-issue
- Always ask about refactoring before closing
- Always work in the execution order specified in project config
- Pass context between components explicitly
- **Always use ONLY issue numbers when referencing issues**

ultrawork

<!-- ATLAS_PLUGIN_SIG -->
