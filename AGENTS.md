# AGENTS.md

## Build & Test Commands

- **Build**: `bun run build` (bundles `./src/index.ts` to `./dist`)
- **Test**: `bun run test` (runs all tests via Vitest)
- **Single Test**: `bun test src/atlas-workflow.test.ts` (runs specific test file)
- **Watch Mode**: `bun test --watch`
- **Lint**: `bun run lint` (runs ESLint)
- **Fix Lint**: `bunx eslint src --fix`
- **Format**: `bun run format` (runs Prettier)

## Code Style Guidelines

### Imports & Module System

- **Syntax**: Use ES6 `import`/`export` (module: "ESNext", type: "module").
- **Extensions**: ALWAYS use explicit file extensions (`.ts`) for internal imports (e.g., `import { Foo } from "./foo.ts"`).
- **Grouping**: Group imports: external libraries first, then internal modules.

### Formatting (Prettier)

- **Quotes**: Double quotes (`"`) preferred (`singleQuote: false`).
- **Indentation**: 4 spaces (`tabWidth: 4`).
- **Line Width**: 100 characters.
- **Trailing Commas**: ES5 (objects, arrays, etc.).
- **Semicolons**: Enabled (`semi: true`).
- **Arrow Parens**: Always (`(x) => x`).

### TypeScript & Naming

- **Strict Mode**: Enforced (`"strict": true` in `tsconfig.json`).
- **Classes**: PascalCase (e.g., `AtlasWorkflowPlugin`).
- **Variables/Functions**: camelCase.
- **Interfaces**: PascalCase.
- **Explicit Types**: Prefer explicit type annotations, but `explicit-function-return-type` is off.
- **No Any**: Avoid `any` type (`@typescript-eslint/no-explicit-any`: warn). Use unknown or specific types.

### Error Handling

- **Typed Errors**: Check error types before accessing properties.
    ```typescript
    try {
        // ...
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        // ...
    }
    ```
- **Logging**: Use `client.app.log` instead of `console.log` (`no-console` is error).
    ```typescript
    await client.app.log({
        body: {
            service: "atlas-workflow",
            level: "info", // "debug" | "info" | "warn" | "error"
            message: "Something happened",
        },
    });
    ```

### Linting Rules

- **Prettier**: formatting violations are errors.
- **Console**: `console.log` is forbidden; use the client logger.
- **Unused Vars**: Standard ESLint recommended rules apply.

## Testing

- **Framework**: Vitest.
- **Style**: BDD style with `describe` and `it`.
- **Assertions**: `expect()` (Vitest built-in).
- **Mocking**: Use Vitest mocking capabilities if needed.

## Project Context

- **Type**: OpenCode Plugin (Bun module).
- **Target**: Bun runtime.
- **Architecture**:
    - `src/index.ts`: Entry point.
    - `src/atlas.ts`: Main plugin logic.
    - `opencode/command/`: Command definitions (Markdown).

## Development Workflow

1.  **Refactor/Change**: Modify code in `src/`.
2.  **Verify**: Run `bun run lint` and `bun run test`.
3.  **Build**: Run `bun run build` to update `dist/`.
4.  **Test Plugin**: Use `opencode plugin add .` locally to test changes in the TUI.
