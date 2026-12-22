---
title: Funnels and attribution
title_meta: "Attribution, funnels and segments"
description: "See which channel brought the people who bought or signed up: four ways to share out the credit, how a click gets its channel, and what funnels cannot do."
sidebar_position: 24
last_update:
  date: 2026-12-23
keywords: [attribution model, first touch, last touch, conversion attribution, marketing funnel, visitor segments]
---

Attribution answers one question: of the people who bought or signed up, which channel brought them? Trizlink takes each
conversion, looks at the short links that person followed before it, and shares the credit between them.

You find it under **Funnels & attribution** in the sidebar. The page has three tabs, and only one of them does its job
today:

- **Attribution** works as soon as your website carries the
  [conversion tag](./tracking-and-utm.md#beacon).
- **Funnels** can be made, but not pointed at your links, so every funnel stays at zero.
- **Segments** can be made, but not given their rule, so every segment stays empty.

## On this page

- [What you need first](#before)
- [The five models](#models)
- [How a click gets its channel](#channels)
- [Reading the result](#reading)
- [Funnels](#funnels)
- [Segments](#segments)
- [Limits](#limits)
- [FAQ](#faq)

## What you need first {#before}

A conversion is something that happens on your own website: an order, a sign-up, a message sent. Trizlink only knows about
it when your site says so. Copy the conversion tag from **Pixels & UTM** and put it on the page people reach afterwards,
such as your thank-you page.

Until the first conversion arrives there is nothing to share out, and the chart is empty.

## The five models {#models}

A **touch** is one click on one of your short links, before the conversion. A model is a rule for sharing one
conversion between its touches.

| Model | Who gets the credit | Use it to ask |
|---|---|---|
| **First touch** | The first link they followed | What makes people notice us? |
| **Last touch** | The last link before the conversion | What makes them decide? |
| **Linear** | Every link, in equal parts | What was there along the way? |
| **Time decay** | Every link, and half as much for each week further back | What helped lately? |
| **Custom** | Nobody. It needs weights of your own, and there is no place to set them | |

Somebody finds you through a post on a Monday, opens your newsletter on the Thursday and buys. First touch gives that sale
to social, last touch gives it to email, and linear gives each of them half.

Changing the model moves the same conversions to other channels. None of the four is the right one. When two of them
disagree about a channel, that channel does one job well and not the other.

## How a click gets its channel {#channels}

Trizlink looks at three things, in this order:

1. **A QR scan** counts as QR code.
2. **The `utm_medium` on the short address**, when the link was shared with one.
3. **The site they came from.** A search engine counts as organic search, a social network as social, and YouTube or Vimeo
   as video. A click without a referrer is direct, and anything else is a referral.

The second one is in your hands. Share `trizlink.com/spring?utm_medium=email` in your newsletter and its clicks count as
email, even from mail apps that hide where a click came from.

| `utm_medium` | Channel |
|---|---|
| `email`, `newsletter` | Email |
| `social`, `organic-social` | Social, organic |
| `paid-social`, `social-paid` | Social, paid |
| `cpc`, `ppc`, `paid`, `sem` | Paid search |
| `display`, `banner`, `cpm` | Display |
| `affiliate`, `partner` | Affiliate |
| `sms`, `text` | SMS |
| `push`, `notification` | Push |
| `video` | Video |
| `qr`, `qrcode` | QR code |
| `print`, `poster`, `flyer`, `offline` | Offline |

A tag on the short address is also passed on to your website. See
[which tag wins](./tracking-and-utm.md#precedence) when the link has one of its own.

## Reading the result {#reading}

The chart has one column for each channel. The table under it gives the share of the credit and the number of conversions
that comes to. Above them are the model, the conversions, how far back a click counts, and how many channels got any
credit at all.

Trizlink looks back **30 days**. A click older than that gets no credit, and one person counts as one conversion, however
often they bought in that time.

## Funnels {#funnels}

A funnel is a row of steps: **Saw it**, **Clicked it**, **Converted**. It is meant to show how many people reach each step,
and how many of them go on to the next.

You can make a funnel, add its steps, put them in order, switch it on and delete it. What the page cannot do is let you
choose the links the funnel follows. Without them it has nobody to count, and it reports that nobody has entered.

Until then, two pages answer most of the question. A [widget](./widgets.md#counting) shows how many people saw it and how
many clicked, and Attribution on this page shows how many converted.

## Segments {#segments}

A segment is a rule that groups visitors, such as everybody on a phone. You can make one, but the page has no place to
write its rule, so it counts nobody.

To split your traffic by country, device, browser or referrer, use the
[four breakdowns](./analytics.md#breakdowns).

## Limits {#limits}

- **A person is a browser on a network.** Somebody who clicks on their phone and buys on a laptop is two people here, and
  the sale gets no credit from the first click. Trizlink sets no cookie to join them up.
- **It only sees your short links.** An advert that goes straight to your site, or a friend's word, is not in it.
- **A blocker can stop the tag.** Then the conversion never arrives.
- **It is a way of looking at the figures, and not proof.** It cannot tell you what would have happened without a link.

## FAQ {#faq}

### Which model should I start with?

Last touch, because you can check it by hand. Then look at first touch, and ask about the channels that move.

### Why are there fewer conversions here than orders in my shop?

People who came without a short link are not counted, somebody who orders twice in the 30 days counts once, and some
browsers block the tag.

### Who can see this page?

Everybody who can see analytics in the workspace, so all four [roles](./workspaces-and-teams.md#roles).

### Is it on every plan?

Yes.

## Related

- [Tracking and UTM](./tracking-and-utm.md)
- [Analytics](./analytics.md)
- [Widgets](./widgets.md)
- [Reports](./reports.md)
