import type { Plugin } from "@opencode-ai/plugin";
import { readFileSync, existsSync, readdirSync } from "fs";
import { join, basename, extname } from "path";

interface ComponentConfig {
    prefix: string;
    path: string;
}

interface ProjectConfig {
    roadmaps: Record<string, number>;
    components: Record<string, ComponentConfig>;
}

// Helper to replace placeholders in text
function replacePlaceholders(config: ProjectConfig, text: string): string {
    const componentNames: string[] = Object.keys(config.components);

    // 1. Dynamic Per-Component Replacements
    // These must be handled first as they are specific to each component iteration
    Object.entries(config.roadmaps).forEach(([component, issueNumber]) => {
        const placeholder = new RegExp(`\\{\\{ROADMAP_${component.toUpperCase()}\\}\\}`, "g");
        text = text.replace(placeholder, `#${issueNumber}`);
    });

    Object.entries(config.components).forEach(([component, details]) => {
        const placeholder = new RegExp(`\\{\\{PREFIX_${component.toUpperCase()}\\}\\}`, "g");
        text = text.replace(placeholder, details.prefix);
    });

    // 2. Global List Replacements
    const replacements = [
        {
            pattern: /\{\{COMPONENTS\}\}/g,
            value: componentNames.join(", "),
            description: "Comma-separated list of components",
        },
        {
            pattern: /\{\{COMPONENTS_LIST\}\}/g,
            value: componentNames.map((c) => `- ${c}`).join("\n"),
            description: "Bullet list of components",
        },
        {
            pattern: /\{\{ROADMAP_CONFIG\}\}/g,
            value: componentNames.map((c) => `- ${c} roadmap: #${config!.roadmaps[c]}`).join("\n"),
            description: "Roadmap configuration list for commands",
        },
        {
            pattern: /\{\{ROADMAP_LIST\}\}/g,
            value: componentNames
                .map(
                    (c) =>
                        `- **#${config.roadmaps[c]}** - ${c.charAt(0).toUpperCase() + c.slice(1)} Development Roadmap`
                )
                .join("\n"),
            description: "Formatted roadmap list for SKILL.md",
        },
        {
            pattern: /\{\{PREFIX_LIST\}\}/g,
            value: componentNames
                .map(
                    (c) =>
                        `- \`${config.components[c].prefix}-\` = ${c.charAt(0).toUpperCase() + c.slice(1)}`
                )
                .join("\n"),
            description: "Formatted prefix list for SKILL.md",
        },
        {
            pattern: /\{\{LABEL_RULES\}\}/g,
            value: componentNames
                .map((c) => `- \`area: ${c}\` - ${c.charAt(0).toUpperCase() + c.slice(1)} work`)
                .join("\n"),
            description: "Formatted label rules for SKILL.md",
        },
        {
            pattern: /\{\{EXECUTION_ORDER\}\}/g,
            value: componentNames.join(" → "),
            description: "Execution order arrows (legacy)",
        },
        {
            pattern: /\{\{EXECUTION_FLOW\}\}/g,
            value: componentNames.join(" → "),
            description: "Execution order arrows (new)",
        },
        {
            pattern: /\{\{COMPONENT_EXAMPLES\}\}/g,
            value: componentNames
                .map((c) => `- \`${c}:#74\` = work on ${c} meta-issue #74`)
                .join("\n"),
            description: "Example command arguments",
        },
        {
            pattern: /\{\{MULTI_COMPONENT_EXAMPLE\}\}/g,
            value: componentNames.map((c) => `${c}:#XX`).join(" "),
            description: "Multi-component command example",
        },
    ];

    // Execute all global replacements
    return replacements.reduce(
        (content, { pattern, value }) => content.replace(pattern, value),
        text
    );
}

export const AtlasPlugin: Plugin = async ({ directory, worktree, client }) => {
    let config: ProjectConfig | null = null;
    return {
        event: async (input) => {
            if (input.event.type !== "session.created") {
                return;
            }

            // Load and validate config
            const configPath: string = join(worktree || directory, ".opencode/atlas-config.json");
            if (existsSync(configPath)) {
                try {
                    config = JSON.parse(readFileSync(configPath, "utf-8"));
                } catch (err) {
                    await client.app.log({
                        body: {
                            service: "atlas",
                            level: "error",
                            message: `Failed to load project-config.json: ${err}`,
                        },
                    });

                    return;
                }
            }

            if (config) {
                if (!config.roadmaps || !config.components) {
                    await client.app.log({
                        body: {
                            service: "atlas",
                            level: "error",
                            message: "Invalid project-config.json: missing roadmaps or components",
                        },
                    });
                    return;
                }

                await client.app.log({
                    body: {
                        service: "atlas",
                        level: "info",
                        message: "Loaded project configuration",
                        extra: { components: Object.keys(config.components) },
                    },
                });
            }
        },
        "config": async (input) => {
            return;

            // Initialize input.command if it doesn't exist
            if (!input.command) {
                input.command = {};
            }

            // Dynamic Command Loading
            const commandsDir: string = join(directory, "opencode", "command");
            if (existsSync(commandsDir)) {
                const files: string[] = readdirSync(commandsDir);

                for (const file of files) {
                    if (extname(file) === ".md") {
                        // Maps file "atlas_init_command.md" to command "atlas_init_command"
                        const commandName: string = basename(file, ".md");
                        const content: string = readFileSync(join(commandsDir, file), "utf-8");

                        let description: string = `Loaded from ${file}`;
                        const frontmatterMatch = content.match(/^---\s+([\s\S]+?)\s+---/);
                        if (frontmatterMatch) {
                            const frontmatter = frontmatterMatch[1];
                            const descMatch = frontmatter.match(/^description:\s*(.+)$/m);
                            if (descMatch) {
                                description = descMatch[1].trim();
                            }
                        }

                        input.command[commandName] = {
                            template: content,
                            description: description,
                        };
                    }
                }
            }
        },

        "experimental.chat.messages.transform": async (input, output) => {
            for (const message of output.messages) {
                for (const part of message.parts) {
                    if (part.type !== "text") {
                        continue;
                    }

                    if (part.text.includes("<!-- ATLAS_PLUGIN_SIG -->")) {
                        if (!config) {
                            await client.app.log({
                                body: {
                                    service: "atlas",
                                    level: "error",
                                    message: "atlas config(project-config.json) are not loaded.",
                                },
                            });
                            return;
                        }

                        await client.app.log({
                            body: {
                                service: "atlas",
                                level: "info",
                                message: "Processing Atlas command signature",
                            },
                        });

                        part.text = part.text.replace("<!-- ATLAS_PLUGIN_SIG -->", "");
                        part.text = replacePlaceholders(config, part.text);
                    }
                }
            }
        },

        "tool.execute.after": async (input, output) => {
            if (config && input.tool === "skill" && output.output) {
                output.output = replacePlaceholders(config, output.output);
            }
        },
    };
};
