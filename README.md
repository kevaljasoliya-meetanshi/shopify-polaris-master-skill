# Shopify Polaris Web Components — AI Context Pack & MCP Server

A complete AI knowledge base and MCP server for generating production-ready Shopify App Home interfaces using Polaris Web Components.

## What's Inside

```
shopify-polaris-master/
├── docs/
│   ├── components/    → 49 component docs (from shopify.dev)
│   ├── patterns/      → 15 UI pattern templates
│   └── references/    → Accessibility & layout guides
├── output/
│   ├── shopify-polaris-master.md      → Full verbatim reference (823KB)
│   ├── shopify-polaris-master-v2.md   → Condensed AI-optimized (73KB)
│   └── shopify-polaris-skill.md       → Skill file for AI tools
├── mcp-server/
│   ├── index.js       → MCP Server
│   ├── package.json
│   └── README.md
├── prompt.md          → Generation instructions
└── README.md          → This file
```

## Quick Start

### Option 1: Use as a Context File (simplest)

Upload `output/shopify-polaris-master-v2.md` or `output/shopify-polaris-skill.md` to your AI tool:

- **Claude** — Attach as file in conversation
- **ChatGPT** — Upload as attachment or add to Project Knowledge
- **Cursor** — Drop into `.cursor/` folder or reference in Rules
- **Antigravity** — Upload as Custom Instructions
- **Kiro** — Place in `.kiro/steering/`
- **Windsurf** — Reference with `@file`

### Option 2: Use the MCP Server

The MCP server gives AI tools on-demand access to component docs without loading the full file.

#### Install

```bash
git clone https://github.com/YOUR_USERNAME/shopify-polaris-master.git
cd shopify-polaris-master/mcp-server
npm install
```

#### Configure your MCP client

Add to your tool's MCP config (e.g., `mcp.json`, `settings.json`):

```json
{
  "mcpServers": {
    "shopify-polaris": {
      "command": "node",
      "args": ["/path/to/shopify-polaris-master/mcp-server/index.js"],
      "disabled": false,
      "autoApprove": [
        "get_component",
        "get_pattern",
        "list_components",
        "list_patterns",
        "get_component_by_category",
        "get_full_reference",
        "get_design_tokens",
        "which_component"
      ]
    }
  }
}
```

Replace `/path/to/` with where you cloned the repo.

## MCP Server Tools

| Tool | Description |
|------|-------------|
| `get_component(name)` | Full docs for a component (e.g., `button`, `modal`, `table`) |
| `get_pattern(name)` | UI pattern with HTML example (e.g., `homepage`, `settings`) |
| `list_components` | All 49 components grouped by category |
| `list_patterns` | All 15 available patterns |
| `get_component_by_category(category)` | All components in a category |
| `get_full_reference` | Complete condensed reference |
| `get_design_tokens` | Spacing, color, border, size tokens |
| `which_component(need)` | Describe a need, get component recommendation |

## Components Covered (49)

**Actions**: Button, Button Group, Clickable, Clickable Chip, Link, Menu

**Feedback**: Badge, Banner, Spinner

**Forms**: Checkbox, Choice List, Color Field, Color Picker, Date Field, Date Picker, Drop Zone, Email Field, Money Field, Number Field, Password Field, Search Field, Select, Switch, Text Area, Text Field, URL Field

**Layout**: Box, Divider, Grid, Grid Item, Ordered List, Unordered List, Page, Query Container, Section, Stack, Table

**Overlays**: Modal, Popover

**Media**: Avatar, Icon, Image, Thumbnail

**Typography**: Chip, Heading, Paragraph, Text, Tooltip

## Patterns Covered (15)

Account Connection, App Card, Callout Card, Details, Empty State, Footer Help, Homepage, Index Table, Interstitial Nav, Media Card, Metrics Card, Resource Index, Resource List, Settings, Setup Guide

## Source

All documentation sourced from [shopify.dev/docs/api/app-home](https://shopify.dev/docs/api/app-home/web-components).

## License

Documentation content is from Shopify's public developer docs. This repo packages it for AI consumption. Use responsibly.
