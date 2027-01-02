---
title: Changelog
title_meta: "Changelog: what changed in Trizlink"
description: "Every notable change to Trizlink and to these docs, newest first. Version 2.13.0 rebuilt the product on a new database and left the old data behind."
sidebar_position: 2
keywords:
  - trizlink changelog
  - trizlink 2.21.3
  - trizlink 2.21.2
  - trizlink 2.21.1
  - trizlink 2.21.0
  - trizlink 2.13.0
  - trizlink rebuild
  - data reset
  - release notes
---

What changed in Trizlink, newest first. Changes to the API and webhooks have [a list of their own](../developers/changelog.md).
Changes to this site are [at the end](#docs-2026-12).

## On this page

- [2.21.3, 2 January 2027](#v2-21-3)
- [2.21.2, 2 January 2027](#v2-21-2)
- [2.21.1, 2 January 2027](#v2-21-1)
- [2.21.0, 1 January 2027](#v2-21-0)
- [2.20.0, 22 December 2026](#v2-20-0)
- [2.19.1, 21 November 2026](#v2-19-1)
- [2.19.0, 19 November 2026](#v2-19-0)
- [2.18.0, 5 November 2026](#v2-18-0)
- [2.17.0, 31 October 2026](#v2-17-0)
- [2.14.1, 22 October 2026](#v2-14-1)
- [2.14.0, 5 October 2026](#v2-14-0)
- [2.13.0, the rebuild](#v2-13-0)
- [These docs](#docs-2026-12)

## 2.21.3, 2 January 2027 {#v2-21-3}

- **[Two-step sign-in](../developers/two-step-sign-in.md) switched off on one device** lets you in on the others at once.
  Until now every page there led back to the code page, for up to an hour.
- **The offline screen stays as long as the connection is gone.** It could go too early when the line dropped twice in a row.
- **Some sentences say one thing now:** who may delete a message a bio page took in, and that the six months of updates of a
  licence or a buyout count from the day you buy it.

## 2.21.2, 2 January 2027 {#v2-21-2}

- **[Bots are counted apart](../features/analytics.md#bots).** Crawlers, monitors and link previews that say what they are
  no longer add to your clicks, your views or your plan’s clicks for the month. Their number stands beside yours.
- **[A link that has ended can lead somewhere else](../features/short-links.md#expiry).** Give it a second address, and whoever
  comes later goes on to that one instead of a notice.
- **[iPhones to one place, Android phones to another](../features/short-links.md#targeting).** One short link for both app stores.
- **[A block for a while](../features/link-in-bio.md#for-a-while).** Say from when and until when a block of a bio page shows.
- **Short links and bio pages know each other.** [Put a link on several pages](../features/link-in-bio.md#put-on-pages) from its
  menu, or let a button follow a short link.
- **[Campaign tags for a whole bio page](../features/link-in-bio.md#page-tags)**, from a saved set.
- **[Hashtag groups](../features/social-media.md#composer)** in the composer, the same ones for everybody in the workspace.
- **Your [subscribers as a file](../features/link-in-bio.md#inbox).** Owners and admins download the confirmed addresses as CSV.
- **[Paste an address](../account/settings.md#preferences) anywhere in your workspace**, and the form for a new link opens with it.
- **On a page that belongs to another, the line above the title leads back** to it, on a phone too.
- **The first-visit notice no longer covers the button you came for** on a small phone.
- **Signed in, and your [two-step code](../developers/two-step-sign-in.md) not typed yet?** Public profiles and the blog open all the
  same. Follow and Block ask for the code first and bring you back.

## 2.21.1, 2 January 2027 {#v2-21-1}

- **[A summary by email](../account/settings.md#summary), if you want one.** Your clicks, your page views and your busiest links
  in one email, every 30 days or as often as you choose. You get none until you switch it on in **Settings**,
  **Notifications**.
- **Say an address to [Speak](../getting-started/the-dashboard.md#toolbar).** “Trizlink dot com slash offers” is written down as
  an address. Until now it stayed a sentence, and the link had nowhere to go.
- **Recent activity names a new link by its address.** It put the name you had given the link behind a slash, as if that were
  the address.

## 2.21.0, 1 January 2027 {#v2-21-0}

- **Speak is on every page.** Press it in [the bar at the foot](../getting-started/the-dashboard.md#toolbar) and say the
  link or the post you want.
- **[Many links at once](../features/link-organization.md#many).** Select everything a filter finds, then organise, copy, pause
  or delete it. One **Undo** brings back what you paused or deleted.
- **Long work goes on without you.** Leave the page while an export, an import, a report or an AI draft is made. The bell
  tells you when it is done, and [**Background tasks**](../features/link-organization.md#background) keeps it for seven days.
- **[An import](../features/link-organization.md#import) shows you everything first.** You see every link before it is made
  and every row that can’t come in. An import can be taken back too.
- **On Android, a link to trizlink.com opens in [the app](../getting-started/install-trizlink.md#android).** **Back** closes
  what is open first, notifications arrive, and you stay signed in until you sign out. The app goes from 2.18.0 straight to
  this version, so what 2.19.0 and 2.20.0 say about Android is in it as well.

### Links and bio pages

- **The Links list** has a small line for the last 14 days of each link, and says how many links stand behind each filter.
- **[The form](../features/short-links.md#the-form) shows what stops a save,** right at the field, and keeps what you typed.
- **[Collections](../features/link-organization.md#structures) can be filled.** Before, no link could be put into one.
- **[Rules for links](../features/workspaces-and-teams.md#link-rules).** A workspace can switch off passwords, end dates or
  codes of your own, and have an owner or an admin look at a link before it opens.
- **A link can’t lead back to itself.** The form, an import and the API refuse an address that would.
- **Pictures, videos and music show on [a bio page](../features/link-in-bio.md#blocks).** Until now a visitor saw an empty
  frame in their place. You upload the picture, and a player loads when somebody presses it.
- **The contact form and the email sign-up on a bio page take submissions.** What visitors send waits in the
  [Bio inbox](../features/link-in-bio.md#inbox), which is new too.
- **The X and the Instagram block** are cards that open your profile there. They never showed any posts.
- **A block that is not finished stays hidden from visitors,** and **Publish** takes you to what is missing.
- **A bio page you share shows its own title and description.** Until now it showed ours.
- **Your logo and colours** are on your bio pages, on the pages in front of a link and in the invitations you send.
- **A visit through a link with a password** keeps its campaign tags and the mark of a scanned QR code.
- **[A domain of your own](../features/custom-domains.md#verification) can be verified with the TXT record alone.** The check asked for
  the CNAME as well, which you should leave out for now, so it never passed.

### Posts

- **[A saved post](../features/social-media.md#posts) opens with everything it held:** the text for each network, the
  pictures, the link, the accounts and the time. The search and the calendar find the old ones.

### Figures

- **[Team can look at two years](../features/analytics.md#ranges).** The clicks were kept that long, and no page went back
  further than one.
- **[Funnels and segments](../features/funnels-and-attribution.md) count people.** Both stood at zero before. Who saw a link
  in a [widget](../features/widgets.md) counts too.
- **A [widget](../features/widgets.md#targets) on a collection** opens the list of its links, also as a button or a QR code.
- **Attribution** has a fifth model, in which you set the shares yourself.
- **[Dashboards](../features/custom-dashboards.md)** draw areas, bars and doughnuts, and you choose what each widget reads.
- **[Reports](../features/reports.md)** hold the sections you pick and go to the people you pick.
- **[Alerts](../features/traffic-alerts.md)** can watch a single link. Each tells you once when it starts.
- **Charts are whole on a phone.** Touch a day to read its figures.
- **A visit your link turned away is no longer counted as a click.**
- **[A workspace can keep less](../features/analytics.md#what-is-recorded)** about each visit, or keep it for fewer days.

### Your account and your team

- **[Notifications](../account/settings.md#notifications) do what their switches say.** Most of them did nothing before.
- **[Members & teams](../features/workspaces-and-teams.md#people)** has a search. An invitation can be sent again, and leaving
  or removing somebody can be undone.
- **[Export everything](../account/settings.md#export)** works again, and holds up to 50,000 records of a kind. It used to
  stop at 1,000.
- **[A public profile can be reported](../account/public-profile-and-achievements.md#reported),** as a link and a bio page
  already could. Whoever it belongs to is told what it was reported as, and never by whom.
- **What you have used of [your plan](../account/plans-and-payment.md#counting)** is the same figure on every page.
- **[Achievements](../account/public-profile-and-achievements.md#achievements)** say how far you are with each one.
- **[A month of Pro you earned](../features/referrals.md#cap-and-banking)** waits until your own plan is over, then starts.
- **[Two-step sign-in](../developers/two-step-sign-in.md)** remembers a browser for 30 days. It was seven.

### Everywhere

- **The sidebar says how many** links, labels, domains, bio pages, alerts and accounts a workspace has, and how many
  invitations are open.
- **What you delete is gone, also when you close the tab.** You have eight seconds for **Undo**, and then it happens.
- **The question before a deletion lists what goes with it.**
- **Back brings you to the place on the page you came from,** and a form asks before you leave it half filled.
- **If you have to sign in again in the middle of a new link,** an access key or a webhook address, what you filled in is
  still there.
- **What did not load says so,** with **Try again** under it.
- **A photo you upload leaves without the place it was taken at.**
- **The contact page says whether your copy was sent.**
- **Access rules were tightened:** the public can no longer read a profile you switched off, or the name you gave a bio page
  for yourself.
- **New Privacy Policy and Terms.** [What changed in them](https://trizlink.com/blog/privacy-policy-and-terms-changes-2027).
  From 1 February 2027 the lowest age for an account is 13. It was 16.

## 2.20.0, 22 December 2026 {#v2-20-0}

- **The Android app says when it cannot update itself**, and opens Google Play for you. A version that is too old to be safe
  asks for the update first. See [Updates](../features/app-updates.md).
- **A new version reaches an open page at once.** Before, it could take a quarter of an hour.
- **A link to a filtered list keeps its filters.** Some of them were lost when you sent the address to somebody.
- **The home page opens much faster** on a phone.
- **Session recording runs on our public pages only**, and never while you are signed in. See
  [Privacy and data](./privacy-and-data.md#third-parties).

## 2.19.1, 21 November 2026 {#v2-19-1}

- **The API, AI assistants, webhooks and calendar feeds are on every plan**, Free included. See
  [Developers](../developers/index.md).
- **[Two-step sign-in](../developers/two-step-sign-in.md).** After Google, Trizlink can ask for a code from an app on your
  phone.
- **Other apps**, in the settings, lists everything outside Trizlink that can reach your account.
- **[Get Trizlink](https://trizlink.com/apps)** has every place you can use it.

## 2.19.0, 19 November 2026 {#v2-19-0}

- **You can install Trizlink from the browser**, on a computer and on a phone. See
  [Install Trizlink](../getting-started/install-trizlink.md).
- **A screen tells you when the connection is gone.** Your page stays as it was behind it.
- **The Android app gets updates in the background.**

A few days earlier, on 13 November, [white-label licences](../white-label/index.md) became available.

## 2.18.0, 5 November 2026 {#v2-18-0}

- **Signing in with Google works on Android again.** You now choose from the accounts on your phone.

Two days later the comparison pages opened, on [trizlink.com](https://trizlink.com/compare) and [here](../compare/index.md).

## 2.17.0, 31 October 2026 {#v2-17-0}

- **On a phone, four tabs** sit at the bottom of the screen. See [Trizlink on your phone](../features/phone-app-view.md).
- **A short link can have its own title and picture** in a chat. See [Share a link](../features/sharing.md).
- **A notice tells you about a new version** that you should have.

## 2.14.1, 22 October 2026 {#v2-14-1}

- **AI has three levels**, Spark, Pulse and Surge, and your plan decides which. See
  [AI levels and voice](../features/ai-levels-and-voice.md).
- **You can say it instead of typing it,** on a post, a bio page or a new link.
- **Your own AI key is stored on our server, encrypted.** Before that it stayed in your browser.
- **The bell has an inbox** for messages about your account and your workspaces.
- **Page tours and a product walkthrough.** See [Page tours](../features/page-tours-and-walkthrough.md).
- **New Privacy Policy and Terms.** [What changed in them](https://trizlink.com/blog/privacy-policy-and-terms-changes-2026-10).

## 2.14.0, 5 October 2026 {#v2-14-0}

- **You can pay by card**, since 6 October. See [Plans and payment](../account/plans-and-payment.md#pay).
- **The dashboard compares** this month’s clicks with last month’s up to the same day.
- **The Android app got its own icon and opening screen.**

## 2.13.0, the rebuild {#v2-13-0}

18 August 2026. Trizlink was built anew from the first line. This site describes the new one.

### Your Trizlink data was reset

**The new Trizlink has a new database. Links, bio pages, figures and settings from the versions before it did not come along,
and signing in makes a new account.**

**Short links you had already shared stopped working.** That includes the ones on printed cards, in QR codes and in posts you
can no longer edit.

We decided this on purpose. To keep the old links alive we would have had to run a second database for good, for links whose
owners no longer have an account.

**What you can do.** The old addresses are free, unless somebody else has taken one since. Make the link again with the same
address, and what you printed works.

### New in it

- **A click count for each button on a bio page**, and not only for the page.
- **Pages for [reports](../features/reports.md), and for [funnels and segments](../features/funnels-and-attribution.md).** The
  second page says what they can count today.
- **One place for the whole appearance:** light and dark, text size and more. See [Appearance](../features/theme-customizer.md).
- **Everything works on a phone and with a keyboard.**
- **A Free plan** with 1,000 short links, 30 bio pages and 50,000 tracked clicks a month, and no card.

### What it does not have

This has not changed since:

- **No browser extension.** It is deferred, and it is not cancelled. See [Browser extension](../features/browser-extension.md).
- **Your own domain can be verified, and it does not serve links.** See
  [Custom domains](../features/custom-domains.md#not-live).
- **Posts are not sent to social networks.** You can write them and keep them as drafts. See
  [Social publishing](../features/social-media.md#not-live).

## These docs {#docs-2026-12}

**1 January 2027.** Every page was read against version 2.21.0 and corrected. The pages about links, importing, figures,
AI, posts and your account changed most.

**23 December 2026.** Every page was read against the app again and corrected. New pages: finding your way around,
installing Trizlink, settings, plans and payment, public profile and achievements, traffic alerts, funnels and attribution,
reports, and custom dashboards.

**4 September 2026.** Every page was written again for the new Trizlink.

**22 June 2026.** The site opened at `docs.trizlink.com`, with pages about the version before it.
