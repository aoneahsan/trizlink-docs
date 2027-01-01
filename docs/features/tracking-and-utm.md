---
title: Tracking and UTM
description: "Add your ad platforms’ pixels to short links, save UTM templates for campaign tags, and let your own site tell Trizlink when a visit led to something."
sidebar_position: 7
keywords: [tracking pixel, utm template, campaign tags, conversion tag, meta pixel, google analytics 4]
last_update:
  date: 2026-12-31
---

Tracking in Trizlink is three things you set up once: **pixels** fire your ad platforms’ own tags when somebody
follows a link, **UTM templates** save campaign tags you would otherwise retype, and the **conversion tag** goes
on your own site and tells Trizlink that a visit led to something.

You find all three under **Pixels & UTM** in the sidebar.

## On this page {#on-this-page}

- [Tracking pixels](#pixels)
- [What a pixel does to your link](#interstitial)
- [UTM templates](#utm)
- [Which campaign tag wins](#precedence)
- [The conversion tag](#beacon)
- [Webhooks](#webhooks)
- [Limits](#limits)
- [FAQ](#faq)

## Tracking pixels {#pixels}

A pixel is your advertising platform’s own tag. You register it once with the id the platform gave you, then tick
it in the **Pixels** section of each link that should carry it. Nothing is sent anywhere until somebody follows
one of those links.

Trizlink checks the shape of the id as you type, so a mistyped one is caught now and not three weeks later:

| Provider | The id looks like |
|---|---|
| Meta | 15 or 16 digits |
| Google Analytics 4 | `G-` and ten characters |
| Google Ads | `AW-` and nine to eleven digits |
| TikTok | Twenty characters |
| X | `o` and four or five characters |
| LinkedIn Insight | Six to eight digits |
| Pinterest | Thirteen digits |
| Snapchat | 36 characters with hyphens |

There is a ninth, **Custom**, for a tag of your own. **It is built and switched off** while we find a safe way to
run other people’s code next to a signed-in page. A custom tag you saved earlier stays saved and does not run.

You choose which events a pixel sends, at least one: page view, link click, bio view, conversion, sign-up,
purchase and custom. **Every event you tick is sent at the same moment**, when the page opens, because that is all
Trizlink can see. Tick **Purchase** and your ad platform hears of a purchase each time the link is followed. Most
people need page views and nothing more.

**Bio view** works differently. Ticking it puts the pixel on every bio page in the workspace, since a bio page
has no pixel settings of its own.

**Pause** stops a pixel and keeps its settings, which is what you want between two campaigns. Deleting one takes it off
its links, with an **Undo** for eight seconds. A second pixel with the same id is refused, because two of them would
report everything twice.

## What a pixel does to your link {#interstitial}

A link that carries an active pixel stops being a plain redirect. A tag needs a page to run on, so the visitor
gets a short one that moves them on by itself, in about half a second.

That is the price of the pixel. Put it on the links you are really measuring and leave it off the rest. The
different answers are side by side on the [short links page](./short-links.md#redirect-behaviour).

## UTM templates {#utm}

A template is a saved set of campaign tags. It has a name, a **source** and a **medium**, and if you want them a
**campaign**, a **term** and a **content**. In the **UTM** section of a link, pick one under **Start from a saved
set** and the fields fill in. Whatever you left blank is left off the link.

It is worth making the second time you type the same three words. `newsletter` and `Newsletter` are two different
sources to every analytics tool there is.

**A template is a shortcut for typing.** The link keeps the tags and not the template, so changing or deleting one
later does nothing to the links you already made. The number beside each template is how many links carry the same
source, medium and campaign, the ones you typed by hand included.

## Which campaign tag wins {#precedence}

The same tag can be set in three places. The first of these that has it wins:

1. **The destination.** If you wrote `?utm_source=paid` into it yourself, you meant it.
2. **The short address as it was followed.** An ad that adds its own tags to your short link has them passed on.
3. **The link’s own tags.** They fill in whatever is still missing.

The click in Trizlink records the tags from the second place. They say which ad sent this visitor.

## The conversion tag {#beacon}

A pixel tells your ad platform that something happened. This tag tells Trizlink.

It is an invisible image. Copy it from the foot of the **Pixels & UTM** page and paste it into the page people
reach after they do the thing you care about: a thank-you page, an order confirmation. When somebody opens that
page, Trizlink matches the visit to the last short link they followed in this workspace and records a conversion.
[Attribution](./funnels-and-attribution.md) then shows which channels brought the people who converted.

- **It sets no cookie and runs no script.** The match uses the same salted fingerprint as the click.
- **It works for thirty days, for the same browser on the same connection.** Somebody who clicks on a phone and buys on
  a laptop is not matched, and neither is somebody who clicks at home and buys on mobile data.
- **The image is the same whether there was a match or not**, so nobody can use it to find out who clicked what.

## Webhooks {#webhooks}

A webhook tells your own server when something happens in Trizlink: a link is made, a click arrives, somebody is
invited. You add an address under **Settings → Other apps**, on every plan.

The events, the signature and the retries are on the [webhooks page](../developers/webhooks.md) for developers.

## Limits {#limits}

- Pixels, templates and the conversion tag belong to one workspace. Owners, admins and members can change them.
- A workspace has room for fifty pixels and fifty UTM templates.
- An ad blocker stops a pixel here as it does anywhere else.
- A link with a pixel opens a short page first. See [above](#interstitial).

## FAQ {#faq}

### Where are the UTM templates? {#where-are-the-utm-templates}

On the **Pixels & UTM** page, under **UTM templates**.

### Does a pixel slow my links down? {#does-a-pixel-slow-my-links-down}

By about half a second, for the page it runs on. A link without one is a plain redirect.

### If I delete a UTM template, do my links lose their tags? {#if-i-delete-a-utm-template-do-my-links-lose-their-tags}

No. The tags are on the link. The template only typed them for you.

### Why is the count beside my template higher than I expected? {#why-is-the-count-beside-my-template-higher-than-i-expected}

It counts every link with the same source, medium and campaign, including the ones you tagged by hand.

### Can I run my own script on a link? {#can-i-run-my-own-script-on-a-link}

No. Custom tags are switched off, and a saved one does not run.

### Does the conversion tag set a cookie? {#does-the-conversion-tag-set-a-cookie}

No. It matches on the fingerprint the click already has. See
[how analytics treats visitors](./analytics.md#privacy).

## Related {#related}

- [Analytics](./analytics.md)
- [Funnels and attribution](./funnels-and-attribution.md)
- [Short links](./short-links.md)
- [Webhooks for developers](../developers/webhooks.md)
