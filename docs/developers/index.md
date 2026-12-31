---
title: "Trizlink for developers"
description: "Use Trizlink from a script, an AI assistant, another app or your calendar: an API, an MCP connection, signed webhooks and two-step sign-in, on every plan."
slug: /developers
sidebar_position: 1
keywords: [trizlink api, trizlink mcp, trizlink webhooks, access key]
---

# Trizlink for developers

**Your links, bio pages and posts can be worked on from outside Trizlink.** A script can create short links in
bulk, Claude can tell you which links got clicks this week, and your server can hear the moment a link is clicked.
It works on every plan, Free included, and each connection reaches one workspace only.

Everything is set up in one place, **Settings → Other apps**, and can be stopped there.

## Which one do you need? {#which-one-do-you-need}

| You want | Use |
|---|---|
| A script or app of yours to read or change a workspace | An [access key](./authentication.md) and the [API](./api.md) |
| Claude, ChatGPT, Claude Code or Cursor to work with a workspace | The [MCP connection](./mcp.md) |
| Your server told when something happens | [Webhooks](./webhooks.md) |
| The days your links expire, in your own calendar | A [calendar feed](./calendar-feed.md) |
| Your account protected while any of this is on | [Two-step sign-in](./two-step-sign-in.md) |

## Who may change what {#who-may-change-what}

Everything belongs to a **workspace**. Its **owners and admins** may give a key or an assistant *Read*, *Change*
and *Delete*. Every other **member** can only give *Read*. The rule is checked when the key is made and again on
every call, so a member whose role changes loses writes at once, and someone who leaves loses everything.

In a workspace that [asks everybody for two-step sign-in](../features/workspaces-and-teams.md#settings), a key or an
assistant reaches nothing while its person has not set it up.

## What nothing outside Trizlink can do {#what-nothing-outside-trizlink-can-do}

- See or change your plan, payments or invoices.
- Change how you sign in, or your two-step sign-in.
- See another member’s email address or keys.
- Invite, remove or promote people.
- Reach a workspace you did not choose for it.
- Delete something an assistant asked to delete, until you say so on Trizlink yourself.

Trizlink emails you when a key is made or replaced, when a calendar feed is made and when an assistant is connected.
A new webhook address is emailed to every owner and admin of the workspace. If one of those was not you, remove it
under **Other apps**.

## Limits {#limits}

| Limit | Free | Pro | Team |
|---|---|---|---|
| Access keys | 5 | 25 | 50 |
| API requests a day | 5,000 | 50,000 | 100,000 |
| Webhook addresses | 3 | 20 | 40 |
| Assistant connections | 3 | 10 | 25 |
| Calendar feeds | 2 | 10 | 20 |

Every key may also send 120 requests a minute. The daily number is one total for all your keys and assistants, and
starts again at midnight UTC. Webhook addresses count against the workspace owner’s plan, the paused ones too. What you
have used is at the foot of **Other apps**.
