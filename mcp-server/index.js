import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { readFileSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const docsPath = join(__dirname, "..", "docs");
const outputPath = join(__dirname, "..", "output");

function getComponentContent(name) {
  const filePath = join(docsPath, "components", `${name}.md`);
  try {
    const content = readFileSync(filePath, "utf-8");
    if (content.startsWith("---")) {
      const endIdx = content.indexOf("---", 3);
      if (endIdx > 0) return content.slice(endIdx + 3).trim();
    }
    return content;
  } catch {
    return null;
  }
}

function getPatternContent(name) {
  const filePath = join(docsPath, "patterns", `${name}.md`);
  try {
    const content = readFileSync(filePath, "utf-8");
    if (content.startsWith("---")) {
      const endIdx = content.indexOf("---", 3);
      if (endIdx > 0) return content.slice(endIdx + 3).trim();
    }
    return content;
  } catch {
    return null;
  }
}

function getFullReference() {
  try {
    return readFileSync(join(outputPath, "shopify-polaris-master-v2.md"), "utf-8");
  } catch {
    return "Reference file not found.";
  }
}

const COMPONENTS = readdirSync(join(docsPath, "components"))
  .filter(f => f.endsWith(".md") && f !== ".gitkeep")
  .map(f => f.replace(".md", ""));

const PATTERNS = readdirSync(join(docsPath, "patterns"))
  .filter(f => f.endsWith(".md") && f !== ".gitkeep")
  .map(f => f.replace(".md", ""));

// Component categories
const CATEGORIES = {
  actions: ["button", "button-group", "clickable", "clickable-chip", "link", "menu"],
  feedback: ["badge", "banner", "spinner"],
  forms: ["checkbox", "choice-list", "choice", "color-field", "color-picker", "date-field", "date-picker", "drop-zone", "email-field", "money-field", "number-field", "password-field", "search-field", "select", "switch", "text-area", "text-field", "url-field"],
  layout: ["box", "divider", "grid", "grid-item", "ordered-list", "unordered-list", "page", "query-container", "section", "stack", "table"],
  overlays: ["modal", "popover"],
  media: ["avatar", "icon", "image", "thumbnail"],
  typography: ["chip", "heading", "paragraph", "text", "tooltip"],
};

// Create MCP server
const server = new Server(
  {
    name: "shopify-polaris-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Define tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "get_component",
        description:
          "Get full documentation for a specific Shopify Polaris Web Component including properties, events, slots, examples, and best practices.",
        inputSchema: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: `Component name (kebab-case). Available: ${COMPONENTS.join(", ")}`,
            },
          },
          required: ["name"],
        },
      },
      {
        name: "get_pattern",
        description:
          "Get a reusable UI pattern with full HTML code example for common Shopify app pages.",
        inputSchema: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: `Pattern name (kebab-case). Available: ${PATTERNS.join(", ")}`,
            },
          },
          required: ["name"],
        },
      },
      {
        name: "list_components",
        description:
          "List all available Shopify Polaris Web Components grouped by category.",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "list_patterns",
        description:
          "List all available UI patterns for Shopify app development.",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "get_component_by_category",
        description:
          "Get all components in a specific category (actions, feedback, forms, layout, overlays, media, typography).",
        inputSchema: {
          type: "object",
          properties: {
            category: {
              type: "string",
              enum: Object.keys(CATEGORIES),
              description: "Component category",
            },
          },
          required: ["category"],
        },
      },
      {
        name: "get_full_reference",
        description:
          "Get the complete Shopify Polaris Web Components reference including all components, patterns, design tokens, decision trees, and AI rules. Use this when you need comprehensive context for building a full page.",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "get_design_tokens",
        description:
          "Get all Shopify Polaris design tokens (spacing, colors, sizes, borders, tones).",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "which_component",
        description:
          "Recommend which Polaris component to use based on what you're trying to build. Describe the UI need and get the right component recommendation.",
        inputSchema: {
          type: "object",
          properties: {
            need: {
              type: "string",
              description:
                "Describe what you need (e.g., 'dropdown to select an option', 'show loading state', 'file upload area', 'status label')",
            },
          },
          required: ["need"],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "get_component": {
      const content = getComponentContent(args.name);
      if (!content) {
        return {
          content: [
            {
              type: "text",
              text: `Component "${args.name}" not found. Available components: ${COMPONENTS.join(", ")}`,
            },
          ],
        };
      }
      return {
        content: [{ type: "text", text: content }],
      };
    }

    case "get_pattern": {
      const content = getPatternContent(args.name);
      if (!content) {
        return {
          content: [
            {
              type: "text",
              text: `Pattern "${args.name}" not found. Available patterns: ${PATTERNS.join(", ")}`,
            },
          ],
        };
      }
      return {
        content: [{ type: "text", text: content }],
      };
    }

    case "list_components": {
      let result = "# Shopify Polaris Web Components\n\n";
      for (const [category, components] of Object.entries(CATEGORIES)) {
        result += `## ${category.charAt(0).toUpperCase() + category.slice(1)}\n`;
        for (const comp of components) {
          result += `- \`<s-${comp}>\` — ${comp}\n`;
        }
        result += "\n";
      }
      return { content: [{ type: "text", text: result }] };
    }

    case "list_patterns": {
      let result = "# Available UI Patterns\n\n";
      for (const p of PATTERNS) {
        result += `- **${p}** — \`get_pattern("${p}")\`\n`;
      }
      return { content: [{ type: "text", text: result }] };
    }

    case "get_component_by_category": {
      const category = args.category;
      const components = CATEGORIES[category];
      if (!components) {
        return {
          content: [
            {
              type: "text",
              text: `Category "${category}" not found. Available: ${Object.keys(CATEGORIES).join(", ")}`,
            },
          ],
        };
      }
      let result = `# ${category.charAt(0).toUpperCase() + category.slice(1)} Components\n\n`;
      for (const comp of components) {
        const content = getComponentContent(comp);
        if (content) {
          result += `---\n\n## ${comp}\n\n${content}\n\n`;
        }
      }
      return { content: [{ type: "text", text: result }] };
    }

    case "get_full_reference": {
      const ref = getFullReference();
      return { content: [{ type: "text", text: ref }] };
    }

    case "get_design_tokens": {
      const tokens = `# Shopify Polaris Design Tokens

## SizeKeyword Scale
small-500 < small-400 < small-300 < small-200 < small-100 < small < base < large < large-100 < large-200 < large-300 < large-400 < large-500

## SpacingKeyword
Same as SizeKeyword + \`none\`

## PaddingKeyword
Same as SizeKeyword + \`none\` + \`auto\`

## ColorKeyword
| Token | Use |
|-------|-----|
| subdued | Secondary text, deemphasized |
| base | Primary text, standard UI |
| strong | Headings, emphasis, interactive |

## BackgroundColorKeyword
transparent | subdued | base | strong

## Tone Values
| Tone | Use |
|------|-----|
| auto | Context-determined |
| info | Informational (blue) |
| success | Positive (green) |
| caution | Advisory (yellow) |
| warning | Potential issues (orange) |
| critical | Urgent/destructive (red) |
| neutral | General (gray) |

## Border
- BorderSizeKeyword: SizeKeyword | none
- BorderStyleKeyword: none | solid | dashed | dotted | auto
- BorderShorthand: {size} | {size} {color} | {size} {color} {style}
- BoxBorderRadii: none | small-200 | small-100 | small | base | large | large-100 | large-200

## Responsive Values
Format: @container (inline-size > {breakpoint}) {value}, {fallback}
Wrap parent with <s-query-container> to enable.
`;
      return { content: [{ type: "text", text: tokens }] };
    }

    case "which_component": {
      const need = args.need.toLowerCase();
      let recommendation = "";

      if (need.includes("button") || need.includes("action") || need.includes("submit") || need.includes("save")) {
        recommendation = "Use `<s-button>`. Variants: primary (main action), secondary (supporting), tertiary (low emphasis). Use `tone=\"critical\"` for destructive actions. Use `loading` for async operations.";
      } else if (need.includes("dropdown") || need.includes("select") || need.includes("pick one")) {
        recommendation = "Use `<s-select>` for 4+ options as a dropdown. Use `<s-choice-list>` for 2-3 visible radio/checkbox options.";
      } else if (need.includes("text input") || need.includes("text field") || need.includes("single line")) {
        recommendation = "Use `<s-text-field>` for single-line text input.";
      } else if (need.includes("textarea") || need.includes("multi-line") || need.includes("description")) {
        recommendation = "Use `<s-text-area>` for multi-line text input.";
      } else if (need.includes("email")) {
        recommendation = "Use `<s-email-field>` — optimized keyboard on mobile.";
      } else if (need.includes("password")) {
        recommendation = "Use `<s-password-field>` — masked input with show/hide toggle.";
      } else if (need.includes("url") || need.includes("website")) {
        recommendation = "Use `<s-url-field>` — URL-specific validation.";
      } else if (need.includes("number") || need.includes("quantity")) {
        recommendation = "Use `<s-number-field>` — numeric with step controls, min/max.";
      } else if (need.includes("money") || need.includes("price") || need.includes("currency")) {
        recommendation = "Use `<s-money-field>` — currency formatting and validation.";
      } else if (need.includes("date")) {
        recommendation = "Use `<s-date-field>` for text entry with calendar, or `<s-date-picker>` for calendar-only UI.";
      } else if (need.includes("color")) {
        recommendation = "Use `<s-color-field>` for text+picker combo, or `<s-color-picker>` for visual palette only.";
      } else if (need.includes("file") || need.includes("upload") || need.includes("drag")) {
        recommendation = "Use `<s-drop-zone>` — drag-and-drop file upload.";
      } else if (need.includes("toggle") || need.includes("switch") || need.includes("on/off")) {
        recommendation = "Use `<s-switch>` for immediate-effect toggles. Use `<s-checkbox>` for form selections saved on submit.";
      } else if (need.includes("search")) {
        recommendation = "Use `<s-search-field>` — search-optimized with icon.";
      } else if (need.includes("status") || need.includes("badge") || need.includes("tag")) {
        recommendation = "Use `<s-badge>` for system status (Active, Draft, Error). Use `<s-chip>` for static labels. Use `<s-clickable-chip>` for removable/interactive tags.";
      } else if (need.includes("message") || need.includes("alert") || need.includes("banner") || need.includes("notification")) {
        recommendation = "Use `<s-banner>` — page-level messages with optional actions. Tones: info, success, warning, critical.";
      } else if (need.includes("loading") || need.includes("spinner")) {
        recommendation = "Use `<s-spinner>` for section loading. Use `<s-button loading>` for button loading state.";
      } else if (need.includes("modal") || need.includes("dialog") || need.includes("confirm")) {
        recommendation = "Use `<s-modal>` — triggered with `commandFor`/`command=\"--show\"`. Has primary-action and secondary-actions slots.";
      } else if (need.includes("popover") || need.includes("dropdown menu") || need.includes("context menu")) {
        recommendation = "Use `<s-popover>` — contextual overlay triggered by button with `commandFor`.";
      } else if (need.includes("tooltip") || need.includes("hover info")) {
        recommendation = "Use `<s-tooltip>` — connected via `interestFor` on the trigger element.";
      } else if (need.includes("table") || need.includes("data grid") || need.includes("list of items")) {
        recommendation = "Use `<s-table>` with `<s-table-header-row>`, `<s-table-body>`, `<s-table-row>`, `<s-table-cell>`.";
      } else if (need.includes("layout") || need.includes("columns") || need.includes("grid")) {
        recommendation = "Use `<s-grid>` for multi-column 2D layouts. Use `<s-stack>` for simple vertical/horizontal arrangements.";
      } else if (need.includes("image") || need.includes("photo")) {
        recommendation = "Use `<s-image>` for full images. Use `<s-thumbnail>` for small previews in lists. Use `<s-avatar>` for profile pics.";
      } else if (need.includes("link") || need.includes("navigate")) {
        recommendation = "Use `<s-link>` for inline text navigation. Use `<s-button href>` for button-styled navigation.";
      } else if (need.includes("heading") || need.includes("title")) {
        recommendation = "Use `<s-heading>` inside `<s-section>` — heading levels auto-increment with nesting.";
      } else if (need.includes("menu") || need.includes("action list")) {
        recommendation = "Use `<s-menu>` — dropdown list of actions triggered by a button. Organize with `<s-section heading>` inside.";
      } else {
        recommendation = `For "${args.need}", check the full component list with list_components or get_full_reference for complete guidance.`;
      }

      return { content: [{ type: "text", text: recommendation }] };
    }

    default:
      return {
        content: [{ type: "text", text: `Unknown tool: ${name}` }],
      };
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Shopify Polaris MCP Server running on stdio");
}

main().catch(console.error);
