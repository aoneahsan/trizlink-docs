---
title: "The Trizlink API"
description: "Trizlink’s REST API: the base address, a first request, the OpenAPI 3.1 file, what each resource can do, workspace scoping and paging through results."
slug: /developers/api-reference
sidebar_position: 3
keywords: [trizlink api, trizlink mcp, trizlink webhooks, access key]
---

# The Trizlink API

**One REST API per workspace, described in full by an OpenAPI file built from the code it runs.**

```text
https://api.trizlink.com/v1
```

The reference is at [`/v1/openapi.json`](https://api.trizlink.com/v1/openapi.json), with a Markdown copy at
`/v1/openapi.md`. Neither needs a key.

## Read something {#read-something}

```bash
curl -H "Authorization: Bearer $TRIZLINK_KEY" "https://api.trizlink.com/v1/links?limit=5"
```

The answer is `{ "data": [ … ], "meta": { "next_cursor": "…", "limit": 5 } }`. One record has no `meta`.

## Make a link {#make-a-link}

```bash
curl -X POST "https://api.trizlink.com/v1/links" \
  -H "Authorization: Bearer $TRIZLINK_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: spring-sale-1" \
  -d '{ "target_url": "https://example.com/spring", "short_code": "spring-sale", "title": "Spring sale" }'
```

Only `target_url` is needed. Leave out `short_code` and Trizlink picks one.

**Send an `Idempotency-Key` with every create.** If the connection drops and you send the same request again within
24 hours, you get the first link back and not a second one.

`PATCH` changes the fields you send, and `DELETE` removes the record.

## Resources {#resources}

| Resource | Can |
|---|---|
| `links`, `bio_pages`, `bio_blocks`, `labels`, `folders`, `collections`, `social_posts` | list, get, and with the scopes create, update, delete |
| `domains` | list, get |
| `clicks`, `bio_views` | list, get |
| `members`, `invitations`, `workspace` | list, get |
| `post_schedule`, `link_expiry` | list, get |

A key reaches only its own workspace. A link created through the API counts towards your plan exactly like one
made in the app.

## Not in the API {#not-in-the-api}

These are set in the app:

- A link’s password, targeting, split test, UTM tags, social card, pixels and QR code. `has_password` tells you
  whether there is one.
- A bio page’s design, password and search settings, and blocks of your own HTML.
- Which links are in a collection.
- Approving a link, in a workspace that [looks at new links first](../features/workspaces-and-teams.md#link-rules).
  `approval` says whether it is `approved`, `pending` or `declined`; only an approved link opens.
- Which accounts a social post goes to. Social publishing is built and switched off, so a post you give a date stays
  a draft and is not sent.

A click has the time, the country, the device, the browser and the referring site. It never has anything that
identifies the visitor.

## Filters and order {#filters-and-order}

Each resource lists its own filters in the reference, written as `field.eq`, `field.gte` or `field.lt`:

```text
/v1/clicks?link_id.eq=…&occurred_at.gte=2026-12-01&sort=-occurred_at
```

## Pagination {#pagination}

20 rows a page, 50 at most; send `meta.next_cursor` back as `cursor`. Errors and limits are on
[Access keys](./authentication.md#rate-limits-and-errors).
