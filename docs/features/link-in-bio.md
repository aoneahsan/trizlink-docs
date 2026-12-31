---
title: Bio pages
title_meta: "Build a link-in-bio page"
description: "A Trizlink bio page holds all your links at one public address. Fifteen block types, three layouts, drafts, passwords and view counts, explained in order."
sidebar_position: 2
keywords: [bio page, link in bio page, landing page builder, page blocks, bio templates, custom slug, published pages]
---

A bio page is one public address that holds every link you would otherwise have to choose between: the single
address a social profile gives you room for. You build it from blocks and publish it at
`trizlink.com/<name>`. It counts its own views, and the presses on each button, the way a short link counts its
clicks.

## On this page

- [Layouts, not colour schemes](#layouts)
- [The fifteen blocks](#blocks)
- [Drafts, publishing and the address](#publishing)
- [Who can read it](#privacy)
- [Limits](#limits)
- [FAQ](#faq)

## Layouts, not colour schemes {#layouts}

There are three, and each arranges the page differently:

- **Minimal** is centred, with generous space and full-width buttons.
- **Portfolio** is left-aligned, with a wider column and boxed blocks. It reads well with images.
- **Spotlight** puts a tinted band behind the header and uses high-contrast buttons.

None of them has colours of its own. A page is dark, unless the person reading has chosen another appearance on
Trizlink. Your logo and two colours of yours come from the workspace, under
[**Branding**](./workspaces-and-teams.md#settings), and they are on all of its bio pages.

You can try a layout from the preview and change it whenever you like. No block is lost.

The header belongs to the page and not to a block, so it survives deleting every block on it. It holds the
display name, the tagline, a location, and a verified mark you can switch on. The mark is decoration: Trizlink
does not verify anybody.

Stuck on the tagline? **Suggest three** writes three lines of at most 160 characters from the name you typed,
and uses one of your [AI requests](./ai-features-byok.md). You can also
[say it out loud](./ai-levels-and-voice.md).

## The fifteen blocks {#blocks}

| Group | Blocks |
|---|---|
| Essentials | Link button, Heading, Text, Divider, Social row |
| Media | Image, Video, Spotify, YouTube |
| Collect | Contact form, Email capture |
| Attention | Countdown |
| Feeds | X feed, Instagram feed |
| Advanced | Custom HTML |

**The two Collect blocks are built and switched off.** You can place them on a page, and a visitor then reads
*“This form isn’t taking submissions yet.”* No message and no address is collected.

Each block has its own settings. A few that people ask about:

- **Link button:** the text, a second line, the destination, an emoji, a corner radius, a shadow, a hover
  effect, whether it opens in a new tab and whether its clicks are counted.
- **Countdown:** whose time it counts in. That is the visitor’s, yours or UTC.
- **Image:** needs alt text before the page can go live, because a screen reader reads it instead of the
  picture.
- **Custom HTML:** always runs in a closed frame that cannot reach the rest of the page. Scripts inside it are
  off until you allow them.

Drag a block to move it, or use the arrows beside it. A block can be hidden without being deleted, and it can
be duplicated.

## Drafts, publishing and the address {#publishing}

A page is a draft until you publish it. A draft’s address answers nobody, and drafts do not count against your
plan, so you can build several and publish the one that works.

**Publish** reads the page first and names what is missing: a display name, a button with no destination, an
image with no alt text, a countdown with no date, a feed with no handle, or a page where every block is hidden.

**Unpublish** turns the page back into a draft. Its address then leads to nothing, and the page no longer counts
against your plan.

**Preview** shows the page at desktop, tablet and phone width. The address is there to copy, with a QR code of
it below.

The address is 2 to 32 lower-case letters, numbers and hyphens. Leave it blank and Trizlink
builds one from the page’s name. Bio pages and short links share one set of addresses, so a name can be one or
the other, and a name already in use is refused.

Changing the address stops the old one at once, for everybody who has it. Settle it before you print it.

Duplicating a page makes a draft with all its blocks. If every address built from the name is taken, the copy
is refused and asks you to rename the page first.

## Who can read it {#privacy}

Anybody with the address, without an account. The page has no sign-in and none of the app around it. At the
foot it carries two quiet lines, **Made with Trizlink** and **Report this**.

You can put a **password** on it. The visitor is asked for it before the page shows anything, even its name, and
after ten tries in an hour they have to wait. Only a hash of the password is stored, and it is checked on the
server.

Views are counted one row at a time and added up by the database, so a browser cannot raise them. In the
editor, each button shows its clicks for the last 14 days.

### What people see when you share it {#sharing}

Paste the address into a chat, and it shows the page’s own title and text: the **Title** and **Description** you
typed under **Search and sharing**, or the display name and the tagline if you left those blank. There is no
picture with them, and a page with a password shows neither.

If you want a picture, share a short link that leads to the page and give that link its own
[social card](./short-links.md#social-card).

Search engines get the same title and text. The blocks are put together in the visitor’s browser, so a search
engine that runs no scripts does not see those.

## Limits {#limits}

- Published pages: **30** on Free, **100** on Pro, **500** on Team, counted across every workspace you own.
  Drafts are unlimited.
- Blocks: **200** on a page.
- Bio pages follow the same roles as links: owners, admins and members can create and edit them, and only
  owners and admins can delete them.
- Bio pages are always on `trizlink.com`.
  [Serving from your own domain is not switched on](./custom-domains.md#not-live).
- Blocks that show another service, such as Spotify, YouTube or a social feed, need that service to be
  reachable from the visitor’s network. Trizlink cannot make a blocked embed appear.

## FAQ {#faq}

### What is the difference between a bio page and a short link?

A short link is one address leading to one destination. A bio page is one address showing many of them.

### How many templates are there?

Three: Minimal, Portfolio and Spotlight. They arrange the page and do not choose its colours.

### Can I change the address after publishing?

Yes, on the **Page** tab of the editor. The old address stops working at once.

### Do drafts count against my plan?

No. The allowance counts published pages only.

### Can I password-protect a bio page?

Yes. The visitor is asked for it before anything on the page is shown.

### Can I collect email addresses or messages on it?

No. Both forms are built and switched off, and a visitor who finds one is told so.

### Does a bio page show up in search results?

It can, once it is published and has no password. A search engine gets its title and text at once, and its blocks
only if it runs scripts. Do not count on it as the only way to be found.

### Can I see which button a visitor pressed?

Yes. The editor shows each button’s clicks for the last 14 days. Turn off **Count clicks on this button** and
that button is left out of the count; nothing else about it changes.

## Related

- [Short links](./short-links.md)
- [Analytics](./analytics.md)
- [Widgets](./widgets.md)
- [Social publishing](./social-media.md)
