---
title: Short links
title_meta: "Short links you can edit later"
description: "A Trizlink short link keeps its address while you change where it goes. Passwords, expiry dates, click limits, country and device rules and A/B splits."
sidebar_position: 1
keywords: [short links, url shortener, custom short code, password protected link, link expiry, link targeting, ab split, link preview]
---

A Trizlink short link is a short address at `https://trizlink.com/<code>` that sends people to a destination
you control and can change later without reprinting anything. Every link records its own clicks. It can be
locked behind a password or a sign-in, it can stop on a date or after a number of clicks, and it can send
different visitors to different places by country, by phone or in an A/B split.

## On this page

- [The address](#the-address)
- [What the form offers](#the-form)
- [Two gates, not one](#gates)
- [Expiry and click limits](#expiry)
- [Targeting, then the split](#targeting)
- [Campaign tags](#utm)
- [How it looks in a chat app](#social-card)
- [What a visitor gets back](#redirect-behaviour)
- [Limits](#limits)
- [FAQ](#faq)

## The address {#the-address}

The address Trizlink hands you, draws into a QR code and writes into exports is `https://trizlink.com/<code>`.
The longer form `https://trizlink.com/l/<code>` works as well and always will, but it is not the one you share.

A code has 3 to 64 characters: letters, numbers, hyphens and underscores, starting with a letter or a number.
Leave it blank and Trizlink makes one of six characters, from an alphabet of 32 with `0`, `O`, `1`, `l` and `I`
left out, because a code that needs a particular font to read gets mistyped off a poster.

Capital letters make no difference. `Spring26` and `spring26` are the same code, since nobody could tell them
apart out loud. A code belongs to one link across the whole product, and a few words the product needs for its
own pages are reserved.

## What the form offers {#the-form}

`/dashboard/links/new` is one page in ten sections. Only the destination is required.

| Section | Holds |
|---|---|
| Destination | The address people end up at, plus a title, a label, a folder and a private note |
| Short code | Your own code, or blank for a generated one, and the domain |
| Security | A password, and a switch that lets in only people signed in to Trizlink |
| Expiry | A date, a number of clicks, and where people go after that: to another address, or to a sentence of yours |
| Targeting | Destinations by country, and separate ones for iPhones, Android phones and tablets |
| A/B split | Two or more destinations, with weights that add up to 100 |
| UTM | The five campaign tags, typed in or filled from a saved set |
| QR | The code itself, its error correction, and whether scans are counted apart |
| Pixels | Which of the workspace’s tracking pixels fire on this link |
| Social card | The title, description and image a chat app or a social network shows |

The private note is for the people in the workspace, and a visitor never sees it. The title is for them as well,
but a social card with no title of its own uses the link’s, and so does a [widget](./widgets.md) that shows it.

Good to know while you fill it in:

- **A domain is enough.** Type `example.com/menu`, and Trizlink puts `https://` in front.
- **Your own code is checked as you type.** **Generate** makes one up for you.
- **A missing label or folder can be made right there.** **+ New label…** and **+ New folder…** are the last
  choice in their lists.
- **Trizlink tells you when a link to that address is there already.** Choose **Open the one you have**, or
  **Create a second one** if you want to count the two apart.
- **An end date you didn’t type** comes from **Default expiry** in your preferences. **Take the date off** clears
  it for this link.
- **A link can’t lead back to itself.** If the address is a short link that comes back to this one, the form says so when you
  save, and nothing is saved.
- **When something is in the way of saving,** the form lists it and marks the field. What you typed stays.

**Your workspace may have rules of its own.** An owner or an admin can switch off passwords, end dates or codes you
choose yourself, and can ask to [approve each new link](./workspaces-and-teams.md#link-rules) first. The form says so
where it matters. A link that waits for approval opens nothing yet.

To stop a link for a while, choose **Pause** in its row’s menu on the Links list, and **Resume** when you want
it back.

## Two gates, not one {#gates}

A **password** and a **required sign-in** look alike and protect against different things, so they are separate
switches.

- **A password** protects against the link being passed on. The visitor sees a page that asks for it, on every
  visit, and has ten tries an hour. Trizlink keeps a hash of the password and checks it on the server, so the
  page itself never holds the answer.
- **Require a Trizlink account** keeps out anybody who is not signed in to Trizlink. They are sent to sign in
  and come straight back.

With both on, the sign-in comes first. Neither one hides the destination for good: whoever gets through lands
on an ordinary public address.

What the visit came with goes along. A scan is still counted as a scan, and the campaign tags on the short address
are still there, after the password or the sign-in.

## Expiry and click limits {#expiry}

A link can stop on a date, after a number of clicks, or on whichever of the two comes first. You say what happens then:

- **With an address under “Where people go then”**, people go straight on to it. The sale is over, and the old link
  leads to the shop. Your campaign tags go along, and nobody is asked for the password or a sign-in, because those
  belong to what the link led to before.
- **Without one**, they see a page that says **This link has expired** or **This link has been used up**, with your
  sentence on it if you wrote one.

A link you paused says **This link is switched off**, whatever stands there.

Neither deletes the link. It goes on like this until you move the date, raise the number or delete the link yourself.
Visits after the end are [counted by themselves](./analytics.md#outcomes), not as clicks.

Both are checked **before** the gates, because asking somebody for the password to a link that has stopped is a
worse answer than telling them it stopped. The click limit is approximate, the way every click count is.

## Targeting, then the split {#targeting}

Rules are checked in order and the first match wins: country rules, then the phone and tablet destinations,
then the A/B split. Whoever matches nothing goes to the destination in the first section.

**iPhones and Android phones can each have an address of their own,** which is how one link leads to two app stores.
**Mobile goes to** is for any phone that has none there. Which phone it is comes from what the browser says about itself.

A country rule says where *this visitor* should go. A split chooses between destinations that would both do.
Splitting first would send part of the traffic away from the country it was meant for.

There is no rule for “every other country”. It would catch everybody the country rules left over, and a split
on the same link would never run.

The country is worked out from the visitor’s network address, so a VPN, a company network or a mobile carrier
gets it wrong sometimes. Don’t rest anything important on it.

In a split, a visitor stays on one side: following the same link twice leads to the same destination. Trizlink
tells a visitor by network and browser, so the same person on another network can land on the other side. The
weights have to add up to 100 before the link can be saved.

## Campaign tags {#utm}

A link can carry `utm_source`, `utm_medium`, `utm_campaign`, `utm_term` and `utm_content`, added to the
destination when somebody follows it. The same tag can be set in three places, and the first of these that has
it wins:

1. **The destination.** A tag already written into it is left alone.
2. **The short address as it was followed.** An ad that adds its own `?utm_source=` to your short link has it
   passed on.
3. **The link’s own tags.** They fill in whatever is still missing.

The click records the tags from the second place, because those say which ad sent this visitor.

More: [Tracking and UTM](./tracking-and-utm.md).

## How it looks in a chat app {#social-card}

Paste a short link into a chat and the app follows it, so the preview it draws is normally the destination’s
own. Fill in the **Social card** section and the short link carries its own title, description and image
instead. X can have different ones, or show a player or a store listing. The form suggests an image of
1200 × 630, and draws the card as you type. Leave the whole section blank and nothing is added.

Two things to know before you rely on it:

- **Platforms keep the first card they read.** Changing the fields does not change a card that is already out
  there. The platform reads it again when it chooses to, which can take days, and Trizlink cannot force it.
- **A link with a card answers with a short page first.** The page moves the visitor on by itself, in about
  half a second.

## What a visitor gets back {#redirect-behaviour}

| Situation | Answer | Why |
|---|---|---|
| An ordinary link | **302**, never stored | You can change where the link goes, so a browser has to ask again each time |
| A password, an expiry or a sign-in stands in the way | **302** to the page that says so | The answer changes the moment somebody types the password or you move the date |
| The link carries an active pixel or a social card | **200**, a short page that moves the visitor on | A pixel needs a page to run on, and a chat app reads the card from one |

A permanent redirect would be wrong for the first two. A browser that had stored one would keep going to the
old destination after you changed it, or to the password page after you removed the password.

Every one of those outcomes is recorded, the refused visits included. See [Analytics](./analytics.md).

## Limits {#limits}

- Short links: **1,000** on Free, **50,000** on Pro, fair use on Team, counted across every workspace you own.
- Tracked clicks per month: **50,000**, **500,000**, **2,000,000**. Over the allowance nothing new is recorded
  and every link keeps working.
- An address you send people to has room for 8,192 characters, in a country rule or a split as well. Through the API it is
  2,048.
- A link stays in the workspace it was made in. It cannot be moved to another one.
- There is no bulk edit of destinations. Change them one link at a time, or through
  the [API](./api-access.md).
- Deleting a link deletes its recorded clicks with it, and a QR code printed from it stops working. **Undo** brings
  it back for eight seconds. After that, or once you close the tab, it is gone for good.

## FAQ {#faq}

### What does a short link look like?

`https://trizlink.com/<code>`, where the code is one you chose or one Trizlink made.

### Can I change the destination after sharing the link?

Yes, and the short address stays the same for everybody who already has it. That is the main reason to use one.

### Can I change the code later?

Yes, but anything you already shared with the old code stops working.

### Can I reuse a code somebody deleted?

Yes, if nobody has taken it since.

### What happens when a link expires?

Visitors go on to the address you chose for that, or see a page that says so, with your sentence on it if you wrote one.
The link is not deleted, and the visit is still recorded, but not as a click.

### Does a password stop the click being counted?

No. The click is counted when the visitor gets through. Somebody who stops at the password page is recorded as a
refused visit.

### Can two links share a code?

No. A code belongs to one link across the whole product, whatever the capital letters.

### Does Trizlink remember that somebody typed the password?

No. It asks on every visit, on the same phone too.

### Why does my link say “Taken down”?

Somebody reported it, and a person on our team found that it breaks the [Terms of Service](https://trizlink.com/terms). It
opens for nobody. Here is [what you can do](../guides/faq.md#taken-down).

### Can I turn counting off for one link?

No. Every visit to a short link is recorded, including the ones it refused.

## Related

- [QR codes](./qr-codes.md)
- [Analytics](./analytics.md)
- [Custom domains](./custom-domains.md)
- [Link organisation](./link-organization.md): finding, grouping, importing and exporting them
