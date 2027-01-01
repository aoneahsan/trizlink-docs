---
title: Frequently asked questions
description: "Short answers about Trizlink: what Free includes, signing in, custom domains, the missing browser extension, AI limits, the API and where old links went."
sidebar_position: 1
keywords:
  - trizlink faq
  - trizlink pricing
  - is trizlink free
  - trizlink google sign in
  - trizlink browser extension
  - trizlink data reset
last_update:
  date: 2027-01-01
---

Short answers, each with the page that has the rest. Several of them are *no*, and those are worth reading before you plan
something around Trizlink. If you are new here, start with the [Introduction](../intro.md).

## On this page {#on-this-page}

- [Plans and accounts](#plans)
- [My old links stopped working](#the-reset)
- [Links and bio pages](#links)
- [Custom domains](#domains)
- [Organising and teams](#teams)
- [Figures and privacy](#analytics)
- [AI, the API and social](#developers)
- [Things Trizlink does not have](#not-there)

## Plans and accounts {#plans}

### Is Trizlink free? {#is-trizlink-free}

There is a Free plan. It costs nothing, needs no card and is not a trial. It has 1,000 short links, 30 published bio pages,
50,000 tracked clicks a month and 90 days of history. **Pro is $9.99 a month and Team is $8.99 a seat a month, from three
seats.** [Plans and payment](../account/plans-and-payment.md) has every limit side by side.

### Can I cancel? {#can-i-cancel}

Yes, at any time, under **Your subscription** on the Plans page. Your plan runs to the end of the period you paid for. After
that you are on Free, and nothing is deleted.

### How do I sign in? {#how-do-i-sign-in}

With Google, and only with Google. There is no password to choose or forget. See
[Create your account](../getting-started/create-account.md).

### Can I protect my account with a second step? {#can-i-protect-my-account-with-a-second-step}

Yes, on every plan. After Google, Trizlink asks for a code from an app on your phone. See
[Two-step sign-in](../developers/two-step-sign-in.md).

### Why does it say that my account is suspended? {#why-does-it-say-that-my-account-is-suspended}

We have suspended it, so nobody can sign in to it. Its links and bio pages go on working. If you think it is a mistake, choose
**Write to us** under the message. A suspended workspace is another matter: you can
[still look at everything in it](../features/workspaces-and-teams.md#suspended).

### Can I use Trizlink on my phone? {#can-i-use-trizlink-on-my-phone}

Yes. There is an [Android app](https://play.google.com/store/apps/details?id=com.trizlink.app), and on an iPhone you add
Trizlink to the home screen from Safari. See [Install Trizlink](../getting-started/install-trizlink.md).

### What is a workspace? {#what-is-a-workspace}

The place that holds a set of links, bio pages and figures, and the people who work on them. You can have several, for
example one for each client. See [Workspaces and teams](../features/workspaces-and-teams.md).

## My old links stopped working {#the-reset}

### Why do my old short links no longer work? {#why-do-my-old-short-links-no-longer-work}

Because Trizlink was built anew in August 2026, on a new database. Links, bio pages, figures and settings from the versions
before that did not come along, and signing in makes a new account. The [changelog](../about/changelog.md#v2-13-0) says
more.

### Can I get a printed link working again? {#can-i-get-a-printed-link-working-again}

Usually, yes. The old addresses are free unless somebody else has taken one since. Make the link again with the same
address, and what you printed works.

## Links and bio pages {#links}

### What does a short link look like? {#what-does-a-short-link-look-like}

`trizlink.com/` and a code, such as `trizlink.com/spring`. You choose the code, or you get one of six characters. See
[Short links](../features/short-links.md).

### Can I change where a link leads after I shared it? {#can-i-change-where-a-link-leads-after-i-shared-it}

Yes. The short address stays the same.

### What happens when a link expires? {#what-happens-when-a-link-expires}

Whoever follows it reads that it has ended, with a sentence of yours if you wrote one. The link is not deleted, and it works
again when you move the date.

### Can I put a password on a link? {#can-i-put-a-password-on-a-link}

Yes. You can also let in only people who are signed in to Trizlink. See
[the two gates](../features/short-links.md#gates).

### Can I download a link’s QR code? {#can-i-download-a-links-qr-code}

Yes, as a PNG or as an SVG for any size. See [QR codes](../features/qr-codes.md#download).

### How many bio page layouts are there? {#how-many-bio-page-layouts-are-there}

Three: Minimal, Portfolio and Spotlight. They arrange the page and do not choose its colours. See
[Bio pages](../features/link-in-bio.md).

### Something of mine was “taken down”. What now? {#taken-down}

Somebody reported your link, your bio page or your [public profile](../account/public-profile-and-achievements.md#reported),
and a person on our team found that it breaks the [Terms of Service](https://trizlink.com/terms). Nobody can open it now.
Everything else on your account goes on as before.

The email you got says what it was reported as, and never by whom. If it is a mistake, or if you have put it right, reply to
that email. A person reads it. What we put back is at the same address, with its settings and its numbers.

### It says that no answer came back. Was it saved? {#no-answer}

Maybe. The connection broke off before Trizlink could tell you. Check it first, then look whether the change is there, and
only then try again. Otherwise you can end up with two of the same link.

### Can visitors leave me a message on a bio page? {#can-visitors-leave-me-a-message-on-a-bio-page}

Yes. Add a **Contact form** block, and what they write waits in your [Bio inbox](../features/link-in-bio.md#inbox). With an
**Email capture** block they can join a list, once they have confirmed their address.

## Custom domains {#domains}

### Can I use my own domain for short links? {#can-i-use-my-own-domain-for-short-links}

**No.** You can add a domain and prove that it is yours, and serving links from it is not switched on. Every short link is on
`trizlink.com`. See [Custom domains](../features/custom-domains.md#not-live).

### Why was my domain refused? {#why-was-my-domain-refused}

Most likely because it was a bare domain, such as `example.com`. The setup needs a kind of record that a bare domain cannot
have. Use a subdomain, such as `links.example.com`.

## Organising and teams {#teams}

### Are there folders, or only labels? {#are-there-folders-or-only-labels}

Both. A link can be in one folder and have one label. See [Link organisation](../features/link-organization.md).

### What roles can I give somebody? {#what-roles-can-i-give-somebody}

Admin, member or viewer, on every plan. The owner is one person, and can hand the workspace to somebody else. A member
makes and edits links. A viewer reads the figures and can’t change a link. See
[the table of roles](../features/workspaces-and-teams.md#roles).

### Do I need a paid plan to work with other people? {#do-i-need-a-paid-plan-to-work-with-other-people}

No. On Free, a workspace has room for 30 people besides you. Team adds teams and the audit log.

### Can I import links from a spreadsheet? {#can-i-import-links-from-a-spreadsheet}

Yes, from a CSV file with up to 5,000 rows. You see every link before it is made, and every row that can’t come in is
listed with the reason. See [Importing a CSV](../features/link-organization.md#import).

### I deleted a link by mistake. Can I get it back? {#i-deleted-a-link-by-mistake-can-i-get-it-back}

For eight seconds, with **Undo**. After that it is gone, with its clicks. The address is free then, so you can make a
link with the same one.

## Figures and privacy {#analytics}

### What can I see about my clicks? {#what-can-i-see-about-my-clicks}

How many there were and when, and the country, the device, the browser and the site they came from. See
[Analytics](../features/analytics.md).

### Are the numbers live? {#are-the-numbers-live}

No. They are read when you open the page, and again when you reload it. A [traffic alert](../features/traffic-alerts.md) can
tell you when something changes while you are not looking.

### Are click counts exact? {#are-click-counts-exact}

No, and nobody’s are. A bot adds a click, and a privacy tool hides one. They are good enough to choose between two channels,
and not to be audited.

### Do you store my visitors’ IP addresses? {#do-you-store-my-visitors-ip-addresses}

**No.** The address is used to work out the country and a scrambled value that tells two visitors apart, and then it is gone.
See [Privacy and data](../about/privacy-and-data.md#no-ip).

### Do you sell my links or my figures? {#do-you-sell-my-links-or-my-figures}

No. [Privacy and data](../about/privacy-and-data.md#third-parties) names the companies that see anything at all, and what
they see.

### How do I delete my account? {#how-do-i-delete-my-account}

Under **Settings → Danger zone**. It is deleted 30 days later, and you can call it off until then. See
[Settings](../account/settings.md#delete).

## AI, the API and social {#developers}

### Do I need my own AI key? {#do-i-need-my-own-ai-key}

No. AI runs on our credit, with 50 requests a month on Free. **A key of your own lifts that limit on every plan, Free
included.** See [AI features](../features/ai-features-byok.md).

### What can the AI do? {#what-can-the-ai-do}

It suggests a tagline for a bio page, drafts a post, tells you what stands out in your figures, and turns something you say
into a post, a tagline or a link. You check all of it before it is used.

### Is there an API? {#is-there-an-api}

Yes, on every plan, Free included. There are webhooks and calendar feeds as well, and you can connect Claude, ChatGPT and
other assistants. See [Developers](../developers/index.md).

### I can change links with my access key. Why can I not delete one? {#i-can-change-links-with-my-access-key-why-can-i-not-delete-one}

Because deleting is a permission of its own. A key that may change links needs `links:delete` as well, and only an owner or
an admin of the workspace can give it. See [Access keys](../developers/authentication.md#scopes).

### Can I publish posts to my social accounts? {#can-i-publish-posts-to-my-social-accounts}

**No.** You can write them, see how seven networks would show them, and keep them as drafts. Sending them is built and
switched off. See [Social publishing](../features/social-media.md#not-live).

## Things Trizlink does not have {#not-there}

### Is there a browser extension? {#is-there-a-browser-extension}

**No.** One was built and never published. It is deferred, and it is not cancelled. The
[browser extension page](../features/browser-extension.md) has quicker ways to shorten a link.

### Is there an app for iPhone, Windows or Mac? {#is-there-an-app-for-iphone-windows-or-mac}

No. You can install Trizlink from the browser on all three, and it then has an icon and a window of its own. See
[Install Trizlink](../getting-started/install-trizlink.md).

### Can I share a short link to X or WhatsApp from inside Trizlink? {#can-i-share-a-short-link-to-x-or-whatsapp-from-inside-trizlink}

No. Copy it and paste it there. You decide what people see in the chat, under
[Social card](../features/sharing.md) on the link’s form.

### Are the utility tools part of Trizlink? {#are-the-utility-tools-part-of-trizlink}

No. That page is a list of 48 tools on ZTools, another product of ours. See [Utility tools](../features/utility-tools.md).

### Do my colours and text size follow me to another device? {#do-my-colours-and-text-size-follow-me-to-another-device}

No. They are kept on the device you set them on.

## Something else? {#something-else}

Write to us through the [contact page](https://trizlink.com/contact), or to
[support@trizlink.com](mailto:support@trizlink.com).
