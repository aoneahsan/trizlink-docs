---
title: "Trizlink Developer Changelog"
description: "What changed for developers, newest first: Trizlink’s API, the MCP connection, webhooks, calendar feeds and two-step sign-in, each with its own date."
slug: /developers/changelog
sidebar_position: 8
keywords: [trizlink api, trizlink mcp, trizlink webhooks, access key]
---

# Developer changelog

## 2 January 2027

- **Links** carry `after_url`: where people go once the link has ended. Without one they read a notice.
- **Bio page blocks** carry `show_from` and `show_until`, the time in which visitors see them. Either can be left out.
- **`clicks`, `bio_views` and the `link.clicked` webhook** leave out bots that say what they are. Before this date a crawler
  or a link preview was a click like any other.
- **The click totals of a link** don’t count visits that were sent on after the link had ended.

## 1 January 2027

- **Webhooks:** the [delivery log](./webhooks.md#retries) says how many deliveries have failed and sends all of them again
  with one press. An address on one of Trizlink’s own domains is refused. A paused or turned-off address counts against the
  plan.
- **Links** carry `approval`, with a filter for it: whether an owner or an admin has said yes to the link, in a workspace
  that asks for that.
- **Links** whose address leads back to the link itself are refused, with `409` and the rule in `message`.
- **Custom domains:** `domain.verified` is sent as soon as the TXT record is found. The check waited for the CNAME record as
  well, so it never came.
- **Access keys:** Trizlink tells you a week before one runs out.
- **Two-step sign-in:** a remembered browser lasts 30 days, since 29 December. It was seven.

## 26 November 2026

- A create sent with an `Idempotency-Key` can be sent again within 24 hours. You get the first record back, and no second
  one is made. How to send it: [Trizlink API](./api.md).

## 20 November 2026

- The API, keys and webhooks move to Trizlink’s new open platform. The address stays `https://api.trizlink.com/v1`.
- New: the MCP connection for AI assistants, calendar feeds and two-step sign-in.
- The API is now on every plan, Free included. Owners and admins may give change and delete; members give read only.
- Keys made before today were already revoked. Webhook addresses moved over with a new secret and arrive paused.
