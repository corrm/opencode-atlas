---
description: Sync all roadmaps with current meta-issue states
---

You are synchronizing roadmap tracking issues with actual meta-issue states.

## CRITICAL REQUIREMENTS

1. **USE `todowrite` tool FIRST** - Create a granular, step-by-step plan before executing ANY actions
2. **DO NOT use the `gh` CLI tool via bash**
3. **USE GitHub MCP tools** (e.g., `github_issue_read`, `github_issue_write`)

## GitHub repo

!`git remote -v`

## Roadmap Configuration

{{ROADMAP_CONFIG}}

## Initial Planning Phase

### Step 0: Create Execution Plan

**Before doing anything else**, use `todowrite` to create a detailed plan:

```
Plan for /atlas:refresh-roadmap:
1. Load all roadmaps via GitHub MCP
2. Parse meta-issue references from each roadmap
3. Verify each meta-issue exists
4. Check completion status of each meta-issue
5. Update roadmap checkboxes via GitHub MCP
6. Report summary with statistics
```

## Workflow

### Step 1: Load All Roadmaps

For each roadmap:

- Use `github_issue_read` to fetch the roadmap
- Parse all meta-issue references from checklists
- Note which are checked/unchecked in roadmap

Display: `Loading roadmaps...`

### Step 2: Verify Meta-issues Exist

For each meta-issue number found in roadmaps:

- Use `github_issue_read` to verify it exists
- If not found, report: `Warning: Meta-issue #XX referenced in roadmap #YY not found`

### Step 3: Check Meta-issue Completion Status

For each existing meta-issue:

- Parse its Tasks checklist
- Count total sub-issues
- Count completed sub-issues (checked boxes)
- Determine if meta-issue should be checked:
    - ALL tasks complete = check in roadmap
    - ANY tasks incomplete = uncheck in roadmap

### Step 4: Update Roadmaps

For each roadmap that needs updates:

- Use `github_issue_write` to sync checkbox states
- Display changes:
    ```
    Updating roadmap #88:
    - Checked: #74 (SRV-AUTH - all tasks complete)
    - Unchecked: #81 (SRV-INV - 3/7 tasks remaining)
    ```

### Step 5: Report Summary

Display final status:

```
Roadmap Sync Complete

{{COMPONENTS_LIST}}

Issues Found:
- [List any warnings about missing issues]
- [List any inconsistencies]
```

For each component, show statistics:

```
[Component] (Roadmap #XX):
- Total meta-issues: X
- Complete: Y
- In progress: Z
- Not started: W
```

## Progress Updates

Show brief updates:

- `Loading roadmaps...`
- `Verifying meta-issues...`
- `Checking completion status...`
- `Updating roadmaps...`

## Error Handling

If roadmap not found:

- Display: `Error: Roadmap #XX not found`
- Continue with other roadmaps

If GitHub API fails:

- Display error
- Ask if user wants to retry
- Continue with other roadmaps if user skips

## Notes

- Check ALL roadmaps by default
- Verify every meta-issue exists
- Update checkbox states to match reality
- Report completion statistics
- Highlight any inconsistencies found

ultrawork

<!-- ATLAS_PLUGIN_SIG -->
