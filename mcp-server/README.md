# Shopify Polaris MCP Server

MCP server that gives AI tools on-demand access to Shopify Polaris Web Components documentation.

## Install

```bash
cd mcp-server
npm install
```

## Configure

Add to your MCP client configuration:

```json
{
  "mcpServers": {
    "shopify-polaris": {
      "command": "node",
      "args": ["/absolute/path/to/shopify-polaris-master/mcp-server/index.js"],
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

## Tools

| Tool | Input | Description |
|------|-------|-------------|
| `get_component` | `{name: "button"}` | Full docs for a component |
| `get_pattern` | `{name: "settings"}` | UI pattern with HTML |
| `list_components` | none | All 49 components by category |
| `list_patterns` | none | All 15 patterns |
| `get_component_by_category` | `{category: "forms"}` | All components in category |
| `get_full_reference` | none | Complete v2 reference |
| `get_design_tokens` | none | Spacing, color, border tokens |
| `which_component` | `{need: "file upload"}` | Get recommendation |

## Test

```bash
node index.js
# Server starts on stdio - connect via MCP client
```
