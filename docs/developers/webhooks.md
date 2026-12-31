---
title: "Trizlink Webhooks: Events, Signatures and Retries"
title_meta: "Webhooks: events and signatures"
description: "Trizlink posts to your server when links, bio pages, domains and members change. Each call is signed, tried for a day, and stopped after five failing days."
slug: /developers/webhooks
sidebar_position: 5
keywords: [trizlink api, trizlink mcp, trizlink webhooks, access key]
---

# Webhooks

**Trizlink tells your server when something happens in a workspace, signed so you can check it came from us.**

An owner or an admin presses **Add an address** under **Settings → Other apps → Webhooks** and says where to send, what it
is for, and which events. Copy the signing secret it shows you, then press **Send a test event**.

## Events {#events}

| Event | Sent when |
|---|---|
| `link.created` · `link.updated` · `link.deleted` | A short link is made, changed or deleted |
| `link.clicked` | Someone clicks a short link |
| `bio.created` · `bio.updated` · `bio.viewed` | A bio page is made, changed or viewed |
| `domain.verified` | A custom domain passes verification |
| `member.invited` | Someone is invited to the workspace |
| `workspace.created` | You make another workspace |
| `alert.fired` | A [traffic alert](../features/traffic-alerts.md) with its **Webhook** box ticked fires |
| `webhook.test` | You press **Send a test event** |

You choose from the first ten. `alert.fired` goes to every active address in the workspace, whichever events it chose,
because the alert’s own box is what switches it on.

Clicks and views are sent one by one. A click that only moves a link’s counter does not send `link.updated`.

## What each request carries {#what-each-request-carries}

```json
{
  "type": "link.clicked",
  "timestamp": "2026-12-23T09:14:07.000Z",
  "data": {
    "id": "…",
    "workspace_id": "…",
    "link_id": "…",
    "occurred_at": "2026-12-23T09:14:06.812Z",
    "country": "PK",
    "device": "mobile",
    "os": "Android",
    "browser": "Chrome",
    "referrer_host": "instagram.com",
    "source": "direct",
    "variant": null,
    "is_unique": true,
    "domain": "trizlink.com"
  }
}
```

`data` has exactly the fields the [API](./api.md) gives for that record, so a `link.created` carries a whole link. It
never has a visitor’s hash, a link’s notes or a password hash.

## Addresses {#addresses}

`https://` only, on 443 or 8443. Private, local and cloud metadata addresses are refused, and so are Trizlink’s own
domains. One workspace can use an address once.

Addresses count against the workspace owner’s plan, over all the workspaces they own. One that is paused or turned off
still counts, because one press starts it again. **Remove** makes room.

An address belongs to the person who added it, and only they can test, pause or remove it and see its secret. Everybody
else in the workspace sees where it sends, its events and its log. If that person stops being an owner or an admin of the
workspace, it stops receiving at once.

**Pause** stops an address until you press **Resume**. What happens in between is not sent later. To choose other events,
remove the address and add it again.

## Checking a request {#checking-a-request}

[Standard Webhooks](https://www.standardwebhooks.com/): `webhook-id`, `webhook-timestamp` and `webhook-signature`
(`v1,` + base64 HMAC-SHA256). The secret starts `whsec_`. Give the library the raw body, before anything parses it.

Node:

```js
import { Webhook } from 'standardwebhooks';
const wh = new Webhook(process.env.TRIZLINK_WEBHOOK_SECRET);
const event = wh.verify(rawBody, headers); // throws on a bad signature or an old timestamp
```

Python:

```python
from standardwebhooks.webhooks import Webhook
wh = Webhook(os.environ["TRIZLINK_WEBHOOK_SECRET"])
event = wh.verify(raw_body, headers)  # raises on a bad signature or an old timestamp
```

PHP:

```php
$wh = new \StandardWebhooks\Webhook(getenv('TRIZLINK_WEBHOOK_SECRET'));
$event = $wh->verify($rawBody, $headers); // throws on a bad signature or an old timestamp
```

**Keep each `webhook-id` you have handled.** The same event can arrive twice, always with the same id.

## Retries {#retries}

Any `2xx` within ten seconds is delivered. Anything else is tried seven more times: after 5 seconds, 5 minutes, 30
minutes, 2, 5, 10 and 10 hours. An address is turned off only by `410 Gone` or after five days of failing, and the
owners and admins get an email. **Turn back on** starts it again.

The **Delivery log** beside each address shows the last eight deliveries: the event, when, which try it was, what your
server answered and how fast. **Send again** sends one more time with the same id.

Was your server down for an evening? Above the log stands how many deliveries have failed, and **Send all … again** puts
them back in the queue, the oldest first and up to 1,000 at once. Deliveries are kept for 30 days.

## Changing the secret {#changing-the-secret}

**Show the signing secret** works within ten minutes of signing in, like an [access key](./authentication.md).
**Replace the secret** gives you a new one, and both sign every request for 24 hours, so nothing is lost while you
change your server.

## Moving from the old webhooks {#moving-from-the-old-webhooks}

Addresses you added before 20 November 2026 were moved over with a **new signing secret** and arrive **paused**.
Read the new secret under **Settings → Other apps → Webhooks**, put it in your receiver, then press **Resume**.
