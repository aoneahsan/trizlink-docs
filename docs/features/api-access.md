---
title: Public API
title_meta: "Link management API overview"
description: "What the Trizlink API is good for: links made in bulk, links made by another program and reports of your own. With a first request to copy, on every plan."
sidebar_position: 12
keywords: [trizlink api, rest api, api key, api scopes, rate limits, openapi, link management api]
---

The Trizlink API lets a script, a spreadsheet or another app work with one workspace: make a short link, change where
it goes, read its clicks. It is on every plan, Free included, at `https://api.trizlink.com/v1`. This page says what it is
good for and how to make a first call. The [Developers section](../developers/index.md) has everything else.

## What people use it for {#uses}

- **Links made in bulk.** A shop makes one short link per product when the product is published.
- **Links made somewhere else.** A form, a newsletter tool or an internal page asks for a link and gets one back.
- **Reports in your own format.** Read the clicks and put them beside your sales figures.
- **An assistant that does it for you.** [Connect Claude, ChatGPT, Claude Code or Cursor](../developers/mcp.md) and
  ask in words.

## Make a first call {#first-call}

1. Open **Settings → Other apps** and pick the workspace.
2. Choose **Make a key**, name it after the place it will live, and leave only *Read* ticked.
3. Copy the key. You see it in full now, and again only within ten minutes of signing in.
4. Ask for your five newest links:

```bash
curl -H "Authorization: Bearer $TRIZLINK_KEY" "https://api.trizlink.com/v1/links?limit=5"
```

An empty list means the key works and the workspace has no links yet. Anything else comes back with a `code` and a
sentence that names the problem, such as a permission the key doesn't have.

## What it won't do {#limits}

- A key reaches one workspace. Use a second key for a second workspace.
- A link made through the API counts towards your plan like one made in the app.
- Each key may make 120 requests a minute, and the account has a daily total that depends on its plan.
- It can put a date on a social post, and the post stays where it is: [sending is switched off](./social-media.md#not-live).

## Read next {#next}

- [Access keys, scopes and limits](../developers/authentication.md)
- [The API and its OpenAPI file](../developers/api.md)
- [Webhooks](../developers/webhooks.md), when you want to be told instead of asking
- [Calendar feeds](../developers/calendar-feed.md)

A key made before 20 November 2026 no longer works. The [developer changelog](../developers/changelog.md) says what moved.
