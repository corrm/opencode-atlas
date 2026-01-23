---
description: Research and create new feature meta-issue with sub-issues
---

You are planning a new feature for a game development project. Load the `github-issue-conventions` skill immediately.

## CRITICAL REQUIREMENTS

1. **USE `todowrite` tool FIRST** - Create a granular, step-by-step plan before executing ANY actions
2. **DO NOT use the `gh` CLI tool via bash**
3. **USE GitHub MCP tools** (e.g., `github_issue_read`, `github_issue_write`, `github_create_issue`)

## GitHub repo

!`git remote -v`

## Roadmap Configuration

{{ROADMAP_CONFIG}}

## Feature Request

The user wants to add: `$ARGUMENTS`

## Initial Planning Phase

### Step 0: Create Execution Plan

**Before doing anything else**, use `todowrite` to create a detailed plan:

```
Plan for /atlas:plan-feature $ARGUMENTS:
1. Load github-issue-conventions skill
2. Analyze feature scope (which components affected)
3. For each component:
   - Load component context skill
   - Research existing code
   - Identify dependencies
4. Present research summary
5. [wait for user "continue"]
6. Design issue structure (meta + sub-issues)
7. Present proposed structure
8. [wait for user approval]
9. Create sub-issues via GitHub MCP
10. Create meta-issues via GitHub MCP
11. Update roadmaps via GitHub MCP
12. Report completion
```

## Research Phase

### Step 1: Analyze Feature Scope

Determine which components are affected:
{{COMPONENTS_LIST}}

### Step 2: Research Existing Code

For EACH affected component:

- Load the appropriate component context skill (e.g., `api-context`, `backend-context`, etc.)
- Search codebase for related existing implementations
- Identify files that will need changes
- Note any existing patterns to follow

### Step 3: Research Dependencies

- Use `github_issue_read` to load the appropriate roadmap issue
- Identify related meta-issues
- Check which meta-issues are complete vs in-progress
- Determine if this feature depends on incomplete work

### Step 4: Present Research Summary

Display findings to user:

```
Research Summary for: [feature name]

Components Affected:
{{COMPONENTS_LIST}}

Dependencies Found:
- #XX ([Meta-issue name]) - Status: [complete/in-progress/not started] - Phase [N if applicable]
- #YY ([Meta-issue name]) - Status: [complete/in-progress/not started]

Related Code:
- [file paths that will need changes]

Recommended Approach:
[1-2 sentences on implementation strategy]
```

Wait for user to type "continue" before proceeding.

## Planning Phase

### Step 5: Design Issue Structure

For EACH affected component, plan:

**Meta-issue title:** `[COMPONENT]-[SYSTEM]: [System Name] Tracking`

- Example: `SRV-CRAFT: Crafting System Tracking`

**Sub-issues (3-10 recommended):**
Break feature into logical sub-tasks following this pattern:

- `[COMPONENT]-[SYSTEM]-001: [Action] [Target]`
- Example: `SRV-CRAFT-001: Design Crafting Recipe Data Structure`

Organize sub-issues into phases if 5+ sub-issues:

- Phase 1: Core/Foundation (data structures, basic logic)
- Phase 2: Advanced/Integration (complex features, UI)
- Phase 3: Polish/Optional (optimizations, edge cases)

### Step 6: Present Proposed Structure

For EACH component, show:

```
Proposed Meta-issue: #??? [PREFIX]-[SYSTEM]: [System Name] Tracking

Dependencies:
- #XX ([Other Meta-issue]) - Phase N must be complete

Phase 1: Core Foundation
- [PREFIX]-[SYSTEM]-001: [Task description]
- [PREFIX]-[SYSTEM]-002: [Task description]
- [PREFIX]-[SYSTEM]-003: [Task description]

Phase 2: Advanced Mechanics
- [PREFIX]-[SYSTEM]-004: [Task description]
- [PREFIX]-[SYSTEM]-005: [Task description]
```

Ask: `Does this structure look good? Type "yes" to create, "revise" to modify, or describe changes.`

## Creation Phase

### Step 7: Create Issues (Only After Approval)

For EACH affected component:

**Create sub-issues first:**

- Use `github_create_issue` for each sub-issue
- Use this template:

    ```markdown
    ## Description

    [Generated description based on sub-issue title and context]

    ### Requirements

    - [ ] [Requirement 1 - specific and testable]
    - [ ] [Requirement 2 - specific and testable]
    - [ ] [Requirement 3 - specific and testable]

    ### Technical Notes

    - [Implementation constraint or dependency]
    - [Reference to related code/pattern]
    ```

- Add labels: `area: [component]`, `type: enhancement`, `priority: medium`
- Collect the issue numbers

**Create meta-issue:**

- Use `github_create_issue` with the planned structure
- Include Dependencies section if applicable
- Include Tasks checklist with sub-issue numbers (**ONLY numbers, no titles**)
- If 2-3 sub-issues: use flat Tasks list
- If 5+ sub-issues: group into Phases
- Add labels: `area: [component]`, `type: feature`, `priority: high`
- Note the meta-issue number

**Update roadmap:**

- Use `github_issue_read` to load the roadmap
- Determine correct phase/position based on dependencies
- Use `github_issue_write` to add meta-issue to checklist (**ONLY number, no title**)
- If dependencies changed, reorder as needed

### Step 8: Completion Summary

Display for EACH component:

```
Created for [component]:
- Meta-issue: #XXX (SRV-CRAFT: Crafting System Tracking)
- Sub-issues: #YYY, #ZZZ, #AAA
- Updated roadmap: #XX

Ready to work on it with: /atlas:work-on server:#XXX
```

## Progress Updates

Show brief updates:

- `Analyzing feature scope...`
- `Researching existing code...`
- `Checking dependencies...`
- `Designing issue structure...`
- `Creating issues...`

## Notes

- Always research before creating
- Get user approval before creating issues
- Add correct labels automatically
- Update roadmaps automatically
- Create sub-issues before meta-issue (to get issue numbers)
- **Always use ONLY issue numbers in checklists and roadmaps**

ultrawork

<!-- ATLAS_PLUGIN_SIG -->
