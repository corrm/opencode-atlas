---
description: Add sub-issues to existing meta-issue
---

You are expanding an existing meta-issue. Load the `github-issue-conventions` skill immediately.

## CRITICAL REQUIREMENTS

1. **USE `todowrite` tool FIRST** - Create a granular, step-by-step plan before executing ANY actions
2. **DO NOT use the `gh` CLI tool via bash**
3. **USE GitHub MCP tools** (e.g., `github_issue_read`, `github_issue_write`, `github_create_issue`)

## Command Arguments

- `$1` = Meta-issue number (e.g., `#81`)
- `$2+` = Description of what to add (e.g., `Add item durability`)

Combined: `$ARGUMENTS`
Example: `#81 Add item durability`

## GitHub repo

!`git remote -v`

## Roadmap Configuration

{{ROADMAP_CONFIG}}

## Initial Planning Phase

### Step 0: Create Execution Plan

**Before doing anything else**, use `todowrite` to create a detailed plan:

```
Plan for /atlas:expand-meta $ARGUMENTS:
1. Load github-issue-conventions skill
2. Parse arguments (meta-issue # and feature description)
3. Load meta-issue via GitHub MCP
4. Determine component and load context skill
5. Analyze feature request
6. Create sub-issue via GitHub MCP
7. Update meta-issue via GitHub MCP (ONLY issue number)
8. Check/update roadmap dependencies if needed
9. Report completion
```

## Workflow

### Step 1: Parse Arguments

Extract:

- Meta-issue number from `$1`
- Feature description from remaining arguments

### Step 2: Load Meta-issue

- Use `github_issue_read` to fetch the meta-issue
- Parse the issue to determine:
    - Component (from title prefix based on project config)
    - System name (e.g., INV, AUTH, CRAFT)
    - Current structure (flat list or phases)
    - Existing sub-issues
    - Dependencies section (if exists)

### Step 3: Load Component Context

Based on component prefix from the meta-issue title:

- Identify which component this meta-issue belongs to
- Load the corresponding component context skill (e.g., `api-context`, `worker-context`, etc.)

### Step 4: Analyze Feature Request

- Determine what the new sub-issue should do
- Check if it fits into existing phases
- Identify any new dependencies
- Generate sub-issue title following pattern:
    - `[COMPONENT]-[SYSTEM]-[NNN]: [Action] [Target]`
    - NNN = next sequential number (check existing sub-issues)

### Step 5: Create Sub-issue

Use `github_create_issue` with this structure:

```markdown
## Description

[Generated description explaining what needs to be implemented]

### Requirements

- [ ] [Specific, testable requirement 1]
- [ ] [Specific, testable requirement 2]
- [ ] [Specific, testable requirement 3]

### Technical Notes

- [Implementation detail or constraint]
- [Dependency on other sub-issue if applicable]
- [Reference to existing code pattern]
```

Add labels automatically:

- `area: [component from meta-issue]`
- `type: enhancement`
- `priority: medium`

Note the new sub-issue number.

### Step 6: Update Meta-issue

Use `github_issue_write` to modify the meta-issue:

**If flat list structure:**
Add to Tasks section in logical order (ONLY issue number):

```markdown
### Tasks

- [x] #71
- [x] #72
- [ ] #NEW ← Add here
- [ ] #123
```

**If phase structure:**
Determine which phase and add (ONLY issue number):

```markdown
### Phase 1: Core Systems

- [x] #71
- [x] #72
- [ ] #NEW ← Add to appropriate phase
- [ ] #121
```

**CRITICAL: Use ONLY issue numbers, no titles!**

**If new dependencies created:**
Add or update Dependencies section:

```markdown
### Dependencies

- #XX - Phase N must be complete
```

### Step 7: Check Roadmap Dependencies

- Determine which roadmap this meta-issue belongs to (search roadmaps via `github_issue_read`)
- Check if the new sub-issue creates dependency changes
- If meta-issue depends on other meta-issues that should now come first:
    - Load the roadmap with `github_issue_read`
    - Use `github_issue_write` to reorder meta-issues in the roadmap
    - Display: `Updated roadmap #XX to reflect new dependencies`

### Step 8: Completion Summary

Display:

```
Expanded meta-issue #XX:
- Created sub-issue: #YYY ([sub-issue title])
- Added to [phase/tasks section]
- Dependencies: [updated/no changes]
- Roadmap: [updated #ZZ/no changes needed]

Ready to work on it with: /atlas:work-on [component]:#XX
```

## Progress Updates

Show brief updates:

- `Loading meta-issue #XX...`
- `Analyzing request...`
- `Creating sub-issue...`
- `Updating meta-issue...`
- `Checking dependencies...`

## Error Handling

If meta-issue doesn't exist:

- Display: `Error: Meta-issue $1 not found`
- Stop execution

If unable to determine component:

- Display: `Error: Could not determine component from meta-issue title`
- Ask user to specify component

## Notes

- Auto-detect component from meta-issue prefix
- Maintain existing structure (flat vs phases)
- Add to appropriate phase if using phases
- Update dependencies if new ones created
- Reorder roadmap if dependency order changes
- **Always use ONLY issue numbers when updating meta-issue and roadmap**

ultrawork

<!-- ATLAS_PLUGIN_SIG -->
