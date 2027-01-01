---
title: Funnels and attribution
title_meta: "Attribution, funnels and segments"
description: "See which channel brought the people who bought or signed up, at which step the others stopped, and how many visitors have something in common."
sidebar_position: 24
last_update:
  date: 2027-01-01
keywords: [attribution model, first touch, last touch, conversion attribution, marketing funnel, visitor segments]
---

Attribution answers one question: of the people who bought or signed up, which channel brought them? Trizlink takes each
conversion, looks at the short links that person followed before it, and shares the credit between them.

You find it under **Funnels & attribution** in the sidebar. The page has three tabs:

- **Funnels** follow people from step to step and show where they stop.
- **Attribution** shares out the credit between channels.
- **Segments** count the people who have something in common, such as everybody on a phone.

All three read the visits you already have, so there is something to see at once.

## On this page {#on-this-page}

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

Until the first conversion arrives, Attribution counts everybody who followed one of your links instead, and says so. That
shows which channels bring people. Which ones bring customers it only knows from the tag.

## The five models {#models}

A **touch** is one click on one of your short links, before the conversion. A model is a rule for sharing one
conversion between its touches.

| Model | Who gets the credit | Use it to ask |
|---|---|---|
| **First touch** | The first link they followed | What makes people notice us? |
| **Last touch** | The last link before the conversion | What makes them decide? |
| **Linear** | Every link, in equal parts | What was there along the way? |
| **Time decay** | Every link, and half as much for each week further back | What helped lately? |
| **Custom** | The first and the last link get the shares you type, and the links in between share the rest | What if the first and the last count most? |

Somebody finds you through a post on a Monday, opens your newsletter on the Thursday and buys. First touch gives that sale
to social, last touch gives it to email, and linear gives each of them half.

**Custom** starts at 40% for the first and 40% for the last, which leaves 20% for the links in between.

Changing the model moves the same conversions to other channels. None of the five is the right one. When two of them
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
that comes to. Above them are the model, the conversions, how many days were counted, and how many channels got any credit
at all.

Trizlink counts the conversions of the last **30 days**, each with the links followed in the 30 days before it. An older
click gets no credit, and one person counts as one conversion, however often they bought in that time.

## Funnels {#funnels}

A funnel shows how many people reach each step, and how many of them go on to the next. There are three steps to choose
from:

| Step | When it counts somebody |
|---|---|
| **Saw it** | They opened one of your bio pages with a button that leads to one of the links, or a page with a [widget](./widgets.md) that showed one. Nobody can tell who saw a link in a post or an email |
| **Clicked it** | They followed one of the links |
| **Converted** | They reached the page with your [conversion tag](./tracking-and-utm.md#beacon) |

To make one:

1. Choose **New funnel**, and give it a name.
2. Keep the steps you want. You can rename them, move them and take them out.
3. Under **Which links**, choose **Every short link**, or **Only the ones I choose** and add up to fifty.
4. Choose **Create the funnel**.

The page shows how many people entered, how many finished, and two rates for each step. **Step rate** is out of the people
who reached that step. **Of everyone** is out of those who entered at the top.

Each person counts once, and only when the steps happened in that order in the last 30 days. If your links are
neither on a bio page nor in a widget, start the funnel with **Clicked it**, or nobody enters it.

**Edit** changes a funnel and counts it again. **Delete** has an **Undo** for eight seconds.

## Segments {#segments}

A segment is a rule, and it tells you how many people it fits. Choose **New segment**, and say what they have in common:

| Kind | The rule |
|---|---|
| **Activity** | At least so many clicks |
| **Recency / frequency** | At least so many clicks, and the last one newer or older than so many days |
| **Device** | A phone, a tablet or a computer |
| **Location** | One country |
| **Time pattern** | Between two hours of the day, in the time zone of whoever owns the workspace |
| **Feature usage** | On a bio page, on a QR code or in a widget |
| **Custom rule** | One country, device, browser, operating system, or site they came from |

It is counted when you save it and again every day, always over the last 30 days. The arrow beside it counts it now, and
**Pause** keeps the number as it is.

A segment is a number, and never a list of people. To see all your traffic split by country, device, browser or referrer,
use the [breakdowns](./analytics.md#breakdowns).

## Limits {#limits}

- **A workspace has room for fifty funnels and fifty segments.**
- **It goes no further back than your workspace keeps details.** If an owner or an admin set that to fewer than 30 days,
  the page says how many it counted.
- **A person is a browser on a network.** Somebody who clicks on their phone and buys on a laptop is two people here, and
  the sale gets no credit from the first click. Trizlink sets no cookie to join them up.
- **It only sees your short links.** An advert that goes straight to your site, or a friend’s word, is not in it.
- **A blocker can stop the tag.** Then the conversion never arrives.
- **It is a way of looking at the figures, and not proof.** It cannot tell you what would have happened without a link.

## FAQ {#faq}

### Which model should I start with? {#which-model-should-i-start-with}

Last touch, because you can check it by hand. Then look at first touch, and ask about the channels that move.

### Why has nobody entered my funnel? {#why-has-nobody-entered-my-funnel}

Look at its first step. **Saw it** only counts on your bio pages and in your widgets, so a funnel for links in posts or
emails has to start with **Clicked it**. If the links it followed were deleted, the funnel says so and lets you choose others.

### Why are there fewer conversions here than orders in my shop? {#why-are-there-fewer-conversions-here-than-orders-in-my-shop}

People who came without a short link are not counted, somebody who orders twice in the 30 days counts once, and some
browsers block the tag.

### Who can see this page? {#who-can-see-this-page}

Everybody who can see analytics in the workspace, so all four [roles](./workspaces-and-teams.md#roles).

### Is it on every plan? {#is-it-on-every-plan}

Yes.

## Related {#related}

- [Tracking and UTM](./tracking-and-utm.md)
- [Analytics](./analytics.md)
- [Widgets](./widgets.md)
- [Reports](./reports.md)
