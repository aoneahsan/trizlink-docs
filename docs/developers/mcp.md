---
title: "Connect Claude, ChatGPT, Claude Code or Cursor to Trizlink"
title_meta: "Connect Claude, ChatGPT or Cursor"
description: "Connect an AI assistant to a Trizlink workspace through MCP: the address, the steps per assistant, what the approval page asks, and how deletes wait for you."
slug: /developers/assistants
sidebar_position: 4
keywords: [trizlink api, trizlink mcp, trizlink webhooks, access key]
---

# Connect an AI assistant (MCP)

**Ask Claude to shorten twenty links, or ChatGPT which bio page got the most views this week.** An assistant
sends you to Trizlink first, where you choose the workspace and what it may do.

```text
https://xmzckrjqhjnydhgrtqgd.supabase.co/functions/v1/mcp
```

The address is also under **Settings → Other apps**, with a copy button. You never paste a key into an assistant.

- **Claude:** Settings → Connectors → Add custom connector, name it Trizlink, paste the address, Connect.
- **ChatGPT:** Settings → Apps and connectors, developer mode on under Advanced, Create, name it Trizlink, paste the
  address, pick OAuth, Create.
- **Claude Code:** `claude mcp add --transport http trizlink https://xmzckrjqhjnydhgrtqgd.supabase.co/functions/v1/mcp`,
  then `/mcp`, choose trizlink, Authenticate.
- **Cursor:** Settings → Tools and MCP → Add a custom MCP server, which opens `~/.cursor/mcp.json`. Add
  `{ "mcpServers": { "trizlink": { "url": "https://xmzckrjqhjnydhgrtqgd.supabase.co/functions/v1/mcp" } } }`, save, then
  Connect.

## What the approval page asks {#what-the-approval-page-asks}

The app, the address it returns to (shown large), the workspace, and what it may do, in the same groups as an
[access key](./authentication.md#scopes). *Read* is ticked to start with. Members can only approve *Read*. If the
address is not where you started, choose **Deny**. A request runs out after ten minutes.

An assistant always works inside a workspace. If you have none, the page says so and offers **Create your first
workspace**. Connect the assistant again after that.

## What an assistant can do {#what-an-assistant-can-do}

It sees only the tools your approval allows. Each kind of record has the same set:

| Tool | Does | On |
|---|---|---|
| `list_…` · `get_…` | Reads | Everything the [API](./api.md#resources) has |
| `create_…` · `update_…` | Makes or changes one record | `links`, `bio_pages`, `bio_blocks`, `labels`, `folders`, `collections`, `social_posts` |
| `prepare_delete_…` | Asks you to delete one record | The same seven |

So `list_links` finds links, `create_links` makes one and `list_clicks` reads clicks. An assistant cannot write a
block of your own HTML on a bio page.

What it reads goes to the company that runs the assistant, under your agreement with them.

## Deletes wait for you {#deletes-wait-for-you}

An assistant never deletes in one step. It gets a link to a Trizlink page showing exactly what would go; you remove
it there, or leave it and the request runs out on its own after ten minutes. Requests that are waiting are also
listed under **Settings → Other apps**.

## Rename and disconnect {#rename-and-disconnect}

**Rename** gives a connection a name you will recognise. **Remove** under Connected assistants cuts it off at once,
even in the middle of a conversation.
