---
title: Traffic alerts
title_meta: "Traffic alerts for links and pages"
description: "Set a rule on clicks, bio page views or QR scans, and Trizlink tells you in the app, by email or at a webhook when the number jumps, drops or stops."
sidebar_position: 23
last_update:
  date: 2027-01-01
keywords: [traffic alerts, click alert, link monitoring, link stopped working, alert email, alert webhook]
---

A traffic alert is a rule that watches one number while you do something else, for the whole workspace or for one short
link. When the number does what the rule describes, Trizlink tells you: in the app, by email, or at a webhook. Alerts are
on every plan.

A rule earns its place when the answer would change what you do. A promotion that goes quiet on a Saturday is one. A
printed code nobody scans any more is another.

## On this page {#on-this-page}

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
3. Choose what has to happen under **When**. The line under it says exactly what counts.
4. Choose the number under **Watching**: clicks, unique clicks, bio page views, QR scans, the share of visits turned away
   or the share of clicks that convert. A rule about where visits come from has nothing to choose here.
5. **Counted over** is the stretch of time the rule looks back over: a minute, five minutes, fifteen minutes, an hour or
   a day.
6. Fill in the number or the percentage, when the rule asks for one.
7. **How loud** is a word for the message, from *Low — worth knowing* to *Critical — drop everything*. It does not change
   where the message goes.
8. **Where** is the whole workspace or one short link.
9. Tick how you want to be told, and choose **Create the rule**.

At the top of the form the rule is written out as a sentence, for example *When clicks fall below 5 in an hour, across
the whole workspace*. Read it before you save. It is the quickest way to catch a rule that says the opposite of what you
meant.

## When it fires {#conditions}

| When | What has to happen |
|---|---|
| It goes above a number | More than your number in the stretch |
| It falls below a number | Less than your number in the stretch |
| It stops entirely | Nothing at all in the stretch |
| It jumps suddenly | Up by at least your percentage against the usual, and at least five clicks, views or scans |
| It drops suddenly | Down by at least your percentage against the usual |
| It stops looking like itself | Three times the usual or a third of it, once one of the two reaches ten |
| Visits are being turned away | One visit in ten or more met a link that is paused, has ended or has reached its limit, and that is twice the usual share. It takes ten visits |
| Visits come from other countries | Half of the visits or more are not from where they usually come from. It takes twenty visits, and twenty before |
| Visits come from other places | The same, for the sites and apps they arrive from |
| The traffic looks automated | Half of the visits or more are one visitor ten times over, or a browser that does not say which one it is. It takes twenty visits |

**The usual** is the average of the six stretches straight before this one. A rule over an hour compares the last hour with
the six hours before it, and a rule over a day compares with the six days before.

**A rule tells you once, when it starts.** It stays quiet while the same thing goes on, and is ready again when it stops.
Until then the list says **Going on now**.

Pick a stretch your traffic can fill. If a link gets ten clicks on a good day, a rule over five minutes sees nothing most
of the time, and *it stops entirely* is true every night. Use a day for quiet links and an hour or less for busy ones.

## How you hear about it {#channels}

- **In the app.** It is always in the log on this page, and in the inbox behind the bell.
- **Email.** It goes to the address on your account.
- **Webhook.** Trizlink sends `alert.fired` to every active webhook address in **Settings → Other apps**. What arrives,
  and how to check that it is from us: [Webhooks](../developers/webhooks.md).

You can switch the bell or the emails off for all alerts at once under **Settings → Notifications**. The log still has
them.

**A rule tells the person who made it.** When they leave the workspace, it tells the workspace’s owner. Under somebody
else’s rule the list says whom it tells.

## Your rules {#rules}

**What is watching** lists every rule as its sentence, with how often it has fired and when it last did.

- **Edit** changes anything about a rule.
- **Pause** stops it and keeps it, and **Resume** starts it again.
- **Deleting** a rule takes its entries in the log with it. There is an **Undo** for eight seconds.

## The log {#log}

**The log** keeps every alert, newest first. Each entry has the figure Trizlink saw, the usual figure where the rule
compares with one, and one line for each way of telling you: delivered, on its way, or failed with the reason. An email
can arrive while a webhook fails, and the entry shows both.

Choose **Acknowledge** when you have looked at one. **Waiting on you** counts the ones nobody has. You can filter the log
to those, or to the ones where a delivery failed.

The four tiles at the top of the page add it up: rules watching, alerts fired, waiting on you, and delivery failures. The
**Alerts** view on the [Analytics](./analytics.md) page is a short version of the same.

## Who can use alerts {#who}

Everybody who can see analytics in the workspace, and that is all four [roles](./workspaces-and-teams.md#roles), viewers
included. Rules belong to the workspace, so the others see yours and can change them.

## Limits {#limits}

- **It is not instant.** A rule over a minute is looked at every minute, and the others every five.
- **Bio page views are counted for the whole workspace,** not for one page.
- **There is no push message for an alert.**
- **It counts what analytics counts.** A bot or a link preview is a click here too. See
  [what these numbers are not](./analytics.md#limits).
- **Nothing is recorded past your plan’s tracked clicks for the month.** A rule that waits for clicks to stop would then
  fire with every link working.

## FAQ {#faq}

### How do I find out when a link stops working? {#how-do-i-find-out-when-a-link-stops-working}

Trizlink does not visit your destination, so it cannot see that a page is down. A rule on *it stops entirely* or *it
drops suddenly* tells you when people stop arriving at the link, which is often the first sign.

### Can I send an alert to Slack or Discord? {#can-i-send-an-alert-to-slack-or-discord}

Not directly. Send it to a webhook address of your own, or to a tool that takes webhooks, and pass it on from there.

### Do alerts use my AI requests? {#do-alerts-use-my-ai-requests}

No. They are plain arithmetic on your own figures.

## Related {#related}

- [Analytics](./analytics.md)
- [Reports](./reports.md)
- [Webhooks](../developers/webhooks.md)
- [QR codes](./qr-codes.md)
