---
title: Traffic alerts
title_meta: "Traffic alerts for links and pages"
description: "Set a rule on clicks, bio page views or QR scans, and Trizlink tells you in the app, by email or at a webhook when the number jumps, drops or stops."
sidebar_position: 23
last_update:
  date: 2026-12-23
keywords: [traffic alerts, click alert, link monitoring, link stopped working, alert email, alert webhook]
---

A traffic alert is a rule that watches one number in your workspace while you do something else. When the number does
what the rule describes, Trizlink tells you: in the app, by email, or at a webhook. Alerts are on every plan.

A rule earns its place when the answer would change what you do. A promotion that goes quiet on a Saturday is one. A
printed code nobody scans any more is another.

## On this page

- [Make a rule](#make)
- [When it fires](#conditions)
- [How you hear about it](#channels)
- [Your rules](#rules)
- [The log](#log)
- [Who can use alerts](#who)
- [Limits](#limits)
- [FAQ](#faq)

## Make a rule {#make}

1. Open **Traffic alerts** under Analytics in the sidebar and choose **New rule**.
2. Give it a name. That is what you will read in the message, so *Spring sale went quiet* helps more than *Alert 1*.
3. Choose what has to happen under **When**, and the number to watch under **Watching**: clicks, unique clicks, bio page
   views, QR scans, the error rate or the conversion rate.
4. **Checked every** is the stretch of time the rule looks back over: a minute, five minutes, fifteen minutes, an hour
   or a day.
5. Fill in the number or the percentage, when the condition needs one.
6. **How loud** is a word for the message, from *Low — worth knowing* to *Critical — wake somebody*. It does not change
   where the message goes.
7. Tick how you want to be told, and choose **Create the rule**.

Under the form, the rule is written out as a sentence, for example *When clicks fall below 5 in an hour, across the
whole workspace*. Read it before you save. It is the quickest way to catch a rule that says the opposite of what you
meant.

## When it fires {#conditions}

| Condition | What has to happen |
|---|---|
| Goes above a number | More than your number in the stretch |
| Falls below a number | Less than your number in the stretch |
| It jumps suddenly | Up by at least your percentage, against the usual figure |
| It drops suddenly | Down by at least your percentage, against the usual figure |
| It stops entirely | Nothing at all in the stretch |

**The usual figure** is the average of the six stretches straight before this one. A rule over an hour compares the last
hour with the six hours before it, and a rule over a day compares with the six days before.

Pick a stretch your traffic can fill. If a link gets ten clicks on a good day, a rule over five minutes sees nothing most
of the time, and *it stops entirely* is true all night. Use a day for quiet links and an hour or less for busy ones.

## How you hear about it {#channels}

- **In the app.** Always on. The message is in the inbox behind the bell.
- **Email.** It goes to the address on your account.
- **Webhook.** Trizlink sends `alert.fired` to every active webhook address in **Settings → Other apps**. What arrives,
  and how to check that it is from us: [Webhooks](../developers/webhooks.md).

There is a **Push** box too. Your choice is saved, but Trizlink does not send alerts as push notifications.

## Your rules {#rules}

**What is watching** lists every rule as its sentence, with how often it has fired and when it last did. **Pause** stops a
rule and keeps it, and **Resume** starts it again. Deleting takes it away.

A rule cannot be edited. To change one, make a new rule and delete the old one.

## The log {#log}

**The log** keeps every alert, newest first. Each entry has the figure Trizlink saw, the usual figure where the rule
compares with one, and one line for each way of telling you: delivered, or failed with the reason. An email can arrive
while a webhook fails, and the entry shows both.

Choose **Acknowledge** when you have looked at one. **Waiting on you** counts the ones nobody has. You can filter the log
to those, or to the ones where a delivery failed.

The four tiles at the top of the page add it up: rules watching, alerts fired, waiting on you, and delivery failures. The
**Alerts** view on the [Analytics](./analytics.md) page is a short version of the same.

## Who can use alerts {#who}

Everybody who can see analytics in the workspace, and that is all four [roles](./workspaces-and-teams.md#roles), viewers
included. Rules belong to the workspace, so the others see yours.

## Limits {#limits}

- **A rule watches the whole workspace.** You cannot set one on a single link.
- **It is not instant.** Trizlink looks at the rules every few minutes.
- **It counts what analytics counts.** A bot or a link preview is a click here too. See
  [what these numbers are not](./analytics.md#limits).
- **Nothing is recorded past your plan's tracked clicks for the month.** A rule that waits for clicks to stop would then
  fire with every link working.

## FAQ {#faq}

### How do I find out when a link stops working?

Trizlink does not visit your destination, so it cannot see that a page is down. A rule on *it stops entirely* or *it
drops suddenly* tells you when people stop arriving at the link, which is often the first sign.

### Can I send an alert to Slack or Discord?

Not directly. Send it to a webhook address of your own, or to a tool that takes webhooks, and pass it on from there.

### Do alerts use my AI requests?

No. They are plain arithmetic on your own figures.

## Related

- [Analytics](./analytics.md)
- [Reports](./reports.md)
- [Webhooks](../developers/webhooks.md)
- [QR codes](./qr-codes.md)
