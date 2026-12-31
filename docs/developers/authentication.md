---
title: "Trizlink Access Keys: Scopes, Roles and Limits"
title_meta: "Access keys, scopes and limits"
description: "Make a Trizlink access key for one workspace, choose what it may read, change or delete, see it again after signing in, and stay inside the rate limits."
slug: /developers/access-keys
sidebar_position: 2
keywords: [trizlink api, trizlink mcp, trizlink webhooks, access key]
---

# Access keys

**An access key lets your script use one Trizlink workspace as you.** It starts `tz_pat_` and goes in the
`Authorization: Bearer` header.

## How do you make one? {#how-do-you-make-one}

1. **Settings → Other apps**, then pick the workspace.
2. **Make a key**, named after where it will live.
3. Tick what it may do. *Read* for short links is ticked to start with. *Change* and *Delete* are offered to owners and
   admins only.
4. Choose 30 days, 90 days or a year. A key that can only read may also never run out.
5. Copy it. Trizlink shows it in full this once.

If you signed in more than ten minutes ago, Trizlink asks you to sign in again before it makes the key.

## Can you see a key again? {#can-you-see-a-key-again}

Within **ten minutes of signing in**. After that Trizlink asks you to sign in again, and with two-step on, for a
code; then it takes you back to the same key.

## Scopes {#scopes}

| Scope | Covers |
|---|---|
| `links:read` · `links:write` · `links:delete` | Short links |
| `bio:read` · `bio:write` · `bio:delete` | Bio pages and their blocks |
| `organise:read` · `organise:write` · `organise:delete` | Labels, folders and collections |
| `social:read` · `social:write` · `social:delete` | Social posts and their schedule |
| `domains:read` | Custom domains and their state |
| `analytics:read` | Clicks and bio page views |
| `members:read` | The workspace, its members and invitations |

**A delete made with a key happens at once.** Nobody is asked first, so leave *Delete* off unless the script needs it.

`GET /v1/token` tells a script what the key it holds may do.

## Replace and remove {#replace-and-remove}

**Replace** gives a new key that may do the same, and keeps the old one working for 24 hours. The new one runs for 90
days, or without an end if the old one had none. **Remove** stops a key at once.

A week before a key runs out, Trizlink tells you in the bell and by email.

## Rate limits and errors {#rate-limits-and-errors}

120 requests a minute per key, plus the account’s daily total from its plan. `RateLimit-*` headers say where you
stand; past a limit you get `429` with `Retry-After`. Every error has one shape:

```json
{ "error": { "code": "scope_required", "message": "This credential needs the links:delete permission.", "details": { "scope": "links:delete" }, "correlation_id": "req_…" } }
```

| Status | `code` | What to do |
|---|---|---|
| `400` | `invalid_request` | Correct what `message` and `details.issues` name |
| `401` | `invalid_token` | The key is missing, mistyped, removed or has run out |
| `403` | `scope_required` | Make a key with the scope in `details` |
| `404` | `not_found` | Nothing with that id in this key’s workspace |
| `409` | `conflict` | A Trizlink rule said no, such as your plan’s link limit. The rule is in `message` |
| `413` | `payload_too_large` | Send less in one request |
| `429` | `rate_limited` | Wait for the seconds in `Retry-After` |
| `500` | `internal` | Something broke on our side. Try again, and write to us if it stays |
| `503` | `service_disabled` | We have switched the API off for a while. Your key is fine. Try again after `Retry-After` |

Send us the `correlation_id` when you ask for help.
