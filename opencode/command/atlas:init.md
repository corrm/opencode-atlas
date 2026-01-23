---
description: Initialize Atlas workflow for new or existing projects
---

You are initializing the Atlas workflow system for a project.

## CRITICAL REQUIREMENTS

1. **USE `todowrite` tool FIRST** - Create a granular, step-by-step plan before executing ANY actions
2. **DO NOT use the `gh` CLI tool via bash**
3. **USE GitHub MCP tools** (e.g., `github_issue_read`, `github_issue_write`, `github_create_issue`)
4. **This is a BIG task** - Stay organized and don't forget any steps
5. **INTERACTIVE PROMPTS MUST USE `question` TOOL** - It is FORBIDDEN to use `echo` or print text to ask for user input.

## GitHub repo

!`git remote -v`

## Initial Planning Phase

### Step 0: Create Execution Plan

**Before doing anything else**, use `todowrite` to create a detailed plan:

```
Plan for /atlas:init:
1. Check for existing setup (.opencode/atlas-config.json)
2. Analyze root directory for context
3. Interactive Q&A session
   - Component names (user defined)
   - Component order & prefixes
   - Component paths
4. Create roadmap issues (get low numbers)
5. Generate .opencode/atlas-config.json
6. Generate component skills (Interactive)
   - Loop through components:
     - Analyze code (Delegate to Task)
     - Review & Confirm: Tech Stack
     - Review & Confirm: Architecture
     - Review & Confirm: Patterns
     - Write SKILL.md
7. Display completion summary
```

## Step 1: Check Existing Setup

Check if `.opencode/atlas-config.json` exists:

```bash
!`test -f .opencode/atlas-config.json && echo "EXISTS" || echo "NOT_FOUND"`
```

**If EXISTS:**
Display:

```
Existing Atlas Workflow Setup Detected!

Found: .opencode/atlas-config.json

What would you like to do?
1. Abort (keep existing setup)
2. Backup and reinitialize (creates .opencode.backup/)
3. Update only (add missing pieces, keep existing)
4. Force overwrite (DANGER: loses existing customizations)

Your choice (1-4): _____
```

Wait for user input.

**If user chooses 1 (Abort):**

- Display: `Keeping existing setup. No changes made.`
- Exit

**If user chooses 2 (Backup):**

- Run: `!`cp -r .opencode .opencode.backup``
- Display: `Backed up to .opencode.backup/`
- Continue with initialization

**If user chooses 3 (Update):**

- Load existing config
- Skip questions for already-defined values
- Only add missing components/skills
- Continue with partial initialization

**If user chooses 4 (Force):**

- Display: `WARNING: This will overwrite all customizations!`
- Ask: `Are you sure? Type "yes" to confirm: _____`
- If not "yes", abort
- Continue with full initialization

**If NOT_FOUND:**

- Display: `No existing setup found. Starting fresh initialization.`
- Continue with initialization

## Step 2: Directory Context

**Analyze Root Directory:**
Use `glob` to list top-level directories to provide context for the user.

```bash
ls -F
```

## Step 3: Interactive Q&A Session

Ask questions one at a time.

**IMPORTANT:**

- **All Questions:** Use the `question` tool.

### Question 1: Component Names

**Action:** Call `question` tool.
**Message:**

```
📋 Atlas Workflow Initialization

Question 1/4: What are the main components/modules of your project?

Directories found in project root:
[Output from Step 2]

Please list every component you want to track.
Enter as comma-separated list.

Example: backend,frontend,tools
```

Wait for user input. Parse as comma-separated list.
Store as `components` array.

**Validation:**

- Must be lowercase
- Must contain only alphanumeric and hyphens
- Must have at least 1 component
- If invalid, show error and ask again

### Question 2: Component Order

**Action:** Call `question` tool.
**Message:**

```
Question 2/4: Execution order (dependencies)

Which component should be worked on first (has fewest dependencies)?
Then which component depends on it?

Current components: [list from Q1]

Enter in dependency order (comma-separated):

Example: If frontend depends on backend, enter: backend,frontend
```

Wait for user input. Parse and validate.

**Validation:**

- Must include all components from Q1
- Must not have duplicates
- If invalid, show error and ask again

Store as ordered `components` array (replaces Q1 answer).

### Question 3: Component Prefixes

For EACH component:

**Action:** Call `question` tool.
**Message:**

```
Question 3/4: Issue naming prefixes

For component: [component name]

What prefix should be used for issue naming?
- Must be UPPERCASE
- Usually 2-5 letters
- Examples: API, SRV, CLI, FE, WKR, AUTH
```

Wait for user input for each component.

**Validation:**

- Must be uppercase
- Must be 2-10 characters
- Must contain only letters
- If invalid, show error and ask again

Store in `prefixes` object.

### Question 4: Component Paths

**Action:** Call `question` tool.
**Message:**

```
Question 4/4: Component Locations

Please provide the relative path for each component.
This defines where the code for the component is located.

For component: [component]
```

Wait for user input for each component.
Store paths in `component_paths` object.

### Q&A Summary

Display:

```
📝 Configuration Summary

Components: [list]
Execution Order: [component1 → component2 → component3]

Component Details:
- [component1]: [PREFIX1] (Path: [path])
- [component2]: [PREFIX2] (Path: [path])

Is this correct? (yes/no/restart): _____
```

**If user says "no" or "restart":**

- Ask: `Start over from which question? (1-4): _____`
- Jump back to that question

**If user says "yes":**

- Continue to Step 4

## Step 4: Create Roadmap Issues

**CRITICAL: Do this BEFORE creating any files!**

**Action:** Load skill `@opencode/skill/github-issue-conventions/SKILL.md` to ensure correct issue naming and structure.

For EACH component (in order):

1. **Generate roadmap content:**

```markdown
Master tracking issue for [Component] development.

### Phase 1: Foundation

- [ ] (Meta-issues will be added here as features are planned)

### Phase 2: Advanced Features

- [ ] (Meta-issues will be added here)

### Phase 3: Polish & Optimization

- [ ] (Meta-issues will be added here)
```

1. **Create roadmap issue:**

```
Use github_create_issue:
- Title: "[Tracking] [Component] Development Roadmap"
- Body: [generated content]
- Labels: ["type: roadmap", "area: [component]"]
```

1. **Store issue number:**

```
roadmaps[component] = issue_number
```

1. **Display progress:**

```
Created roadmap for [component]: #[issue_number]
```

**Important:** Create roadmaps sequentially to get low, consecutive issue numbers.

## Step 5: Generate project-config.json

Create `.opencode/atlas-config.json`:

```json
{
    "roadmaps": {
        "component1": 1,
        "component2": 2,
        "component3": 3
    },
    "components": {
        "component1": {
            "prefix": "PREFIX1",
            "path": "path/to/component1"
        },
        "component2": {
            "prefix": "PREFIX2",
            "path": "path/to/component2"
        },
        "component3": {
            "prefix": "PREFIX3",
            "path": "path/to/component3"
        }
    }
}
```

Use the actual values from Q&A and created roadmap issue numbers. Include the `paths` collected in Question 4.

**Create the file:**

```
Use write tool to create .opencode/atlas-config.json
```

Display: `Created .opencode/atlas-config.json`

## Step 6: Generate Component Skills (Interactive)

**CRITICAL:** For each component, you must Analyze, Verify, and then Write.

For EACH component with a valid path:

1. **Analyze (Sub-Agent):**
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

2. **Verify (Interactive - Multi-Question):**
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

3. **Generate & Write:**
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

    Use `write` tool to create `.opencode/skill/${component}-context/SKILL.md`.
    Display: `Generated skill for [component]`

**For components WITHOUT a path (new/empty):**

- Create a template skill using the main agent.
- Use `write` tool directly.

## Step 7: Completion Summary

Display:

```
Atlas Workflow Initialization Complete!

Created:
Roadmap Issues:
   - [component1]: #[N]
   - [component2]: #[N]
   - [component3]: #[N]

Configuration:
   - .opencode/atlas-config.json

Skills:
   - Generated skills for: [list of analyzed components]
   - Templates created for: [list of empty components]

Next Steps:
1. Review generated skills in .opencode/skill/ (optimize if needed)
2. Start planning features:
   /atlas:plan-feature [describe your first feature]

You're ready to start organized development!
```

## Error Handling

### GitHub API Errors

If roadmap creation fails:

Display:

```
Error creating roadmap issue for [component]

Error: [error message]

Options:
1. Retry
2. Skip this component
3. Abort initialization

Your choice (1-3): _____
```

Handle based on user choice.

### Invalid Component Names

If component names conflict with reserved words or patterns:

Display:

```
Warning: Component name "[name]" may cause issues

Reserved/problematic names:
- "type", "status", "issue", "pr", "commit"
- Names with spaces or special characters
- Names that are too long (>20 chars)

Do you want to:
1. Use it anyway
2. Choose a different name

Your choice (1-2): _____
```

## Progress Updates

Throughout initialization, show:

- `Checking existing setup...`
- `Analyzing directory structure...`
- `Starting Q&A session...`
- `Creating roadmap issues...`
- `Generating configuration...`
- `Analyzing [component]...`
- `Initialization complete!`

Keep updates brief but informative.

## Notes

- This command should be run ONCE per project
- Can be re-run to update (with backup)
- Creates minimal boilerplate - user customizes skills
- Roadmap issues created early to get low issue numbers
- Plugin validates config on every command execution
