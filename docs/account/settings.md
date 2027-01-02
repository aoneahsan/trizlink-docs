---
title: Settings
title_meta: "Account settings and your data"
description: "Every Trizlink account setting: profile, sign-in, notifications, security, appearance and AI. Plus how to export your data, leave a workspace or delete it all."
sidebar_position: 1
last_update:
  date: 2027-01-02
keywords: [account settings, export my data, delete my account, notifications, summary by email, time zone, signed in devices]
---

**Settings**, under Account in the sidebar, holds everything about you as a person. What belongs to a workspace, such as its
name and its members, is in the
[workspace’s own settings](../features/workspaces-and-teams.md#settings).

## On this page

- [Profile and public profile](#profile)
- [Account](#account)
- [Notifications](#notifications)
- [Security](#security)
- [Preferences](#preferences)
- [AI](#ai)
- [Other apps](#other-apps)
- [Take a copy of your data](#export)
- [Leave or hand over a workspace](#leave)
- [Delete your account](#delete)
- [FAQ](#faq)

## Profile and public profile {#profile}

**Profile** has your display name, your handle and a short bio. **Public profile** decides what other people see of them.
Both are explained on [their own page](./public-profile-and-achievements.md).

## Account {#account}

- **How you sign in.** With Google, and only with Google. Trizlink has no password of yours, so there is none to change or
  reset here. That happens in your Google account.
- **Region and language.** Dates and numbers follow the language and time zone you choose, and reminders come around eight
  in the morning there. The words of Trizlink are English only, for now. Analytics is the exception with its days: they run
  from midnight to midnight UTC.
- **Your data.** The [export](#export), and the way to [delete your account](#delete).

## Notifications {#notifications}

### A summary by email {#summary}

One email with what your links and pages did: clicks and page views, your busiest links, the busiest day and the country most
clicks came from, each only when there is something to say. It covers every workspace whose analytics you can see, and it
is off until you switch it on.

- **How often** starts at every 30 days. You can change it to 7, 14, 21 or 40 days, or to 2, 3, 4, 6 or 12 months.
- **The next one** is the morning after you switch it on. Pick another day if you like, up to a year ahead. It leaves from
  8 o’clock in the morning in your time zone.
- **What it counts** is the time since the summary before, in the same days [Analytics](../features/analytics.md#ranges) has.
  When there was nothing to count, none is sent.
- **Your plan’s history counts here too.** On a plan that keeps 90 days, a summary every six months covers the last 90. The
  email names the days that are in it, and compares with the time before only when all of it could be counted.
- **To stop it,** press the link in any of them, without signing in, or switch it off here.

### What we tell you about {#events}

Each row has two switches, and both are on until you switch them off. **In-app** is the inbox behind
[the bell](../getting-started/the-dashboard.md#top-bar). **Email** goes to the address of your Google account.

| What happens | When you hear about it |
|---|---|
| **A link is about to expire** | In the morning, up to three days before. Once for each link you made |
| **A link needs approval** | If you are an owner or an admin: one is waiting, with at most one email a day for each workspace. If you made it: the answer |
| **Someone accepts an invitation** | As soon as they join a workspace you own |
| **A traffic alert fires** | As soon as [an alert](../features/traffic-alerts.md#channels) you made fires. The email comes only if that alert sends one |
| **A report is ready** | Each time [a report](../features/reports.md#people) with you on its list has run, at most once an hour |
| **A scheduled post fails** | As soon as a post you made does not go out |
| **Your plan changes** | At once. Also up to three days before a plan ends that does not renew by itself |

A few things reach you whatever you choose here: work you started has finished, something of yours was taken down or put
back, an access key was made or is about to run out, or another app was connected to your account.

### News about Trizlink {#news}

- **Product updates by email** come about six times a year. The unsubscribe link in one of them turns off the same switch,
  and you don’t have to sign in for it.
- **Product news on this device** is the same news as a push notification. It is off until you switch it on, and every
  browser and phone has a switch of its own. On an iPhone or iPad, put Trizlink on the home screen first.

That is the only push we send. What happens in your workspaces comes in the app and by email.

## Security {#security}

- **Two-step sign-in.** A code from an app on your phone, asked for after Google. How to set it up, and what to do with a
  new phone: [Two-step sign-in](../developers/two-step-sign-in.md).
- **Where you are signed in.** Every browser and app with your account open, with its IP address and the time it was last
  seen. **End it** signs one out, and **Sign out everywhere else** leaves only the one you are using.

Look here first if you left yourself signed in on somebody else’s computer.

## Preferences {#preferences}

- **Appearance.** **Open appearance settings** shows the panel with light and dark, text size and the rest. See
  [Appearance](../features/theme-customizer.md).
- **This app on this device** installs Trizlink on your phone or computer. See
  [Install Trizlink](../getting-started/install-trizlink.md).
- **Defaults for new links.** A default expiry of 7, 30 or 90 days, or never. You can still change it on each link. The
  default domain is trizlink.com, because [serving links from your own domain](../features/custom-domains.md#not-live) is
  not switched on. Choose **Save defaults** when you are done.
- **Dense tables**, under **How you work**, puts more rows on the screen of a tablet or a computer.
- **Paste an address to start a link**, under **How you work**. Paste a web address anywhere in your workspace, outside a
  field, and the form for a new link opens with it. It is on until you switch it off.
- **Confirm before deleting a link**, also there. With this off, a deleted link goes at once and you have eight seconds for
  **Undo**. Deleting several at once always asks first.

## AI {#ai}

One switch, **AI suggestions**, turns every suggestion button off. The same page shows your AI level, holds
[your own key](../features/ai-features-byok.md#byok) if you use one, and lists your voice recordings, where you can delete
them. More about both: [AI levels and voice](../features/ai-levels-and-voice.md).

## Other apps {#other-apps}

Everything outside Trizlink that can reach your account: access keys, connected AI assistants, calendar feeds and webhook
addresses. You can end each one there. See the [developer pages](../developers/index.md).

## Take a copy of your data {#export}

**Export everything**, under Account and in the danger zone, makes one JSON file. It holds your profile and what is in every
workspace you are in, also the ones that are not yours:

- short links with their click counts, labels, folders and collections;
- bio pages with their blocks;
- posts, the social accounts they are for, and where each one went;
- pixels, UTM templates, widgets, domains and webhook addresses;
- what was said in your own voice recordings, and which AI keys of yours we store, by their last four characters.

It is made without you, so you can leave the page. The file waits under
[**Background tasks**](../features/link-organization.md#background) for seven days.

**What is not in it:** the single visits, your dashboards, funnels, segments, alerts and reports, and anything secret, such
as passwords and signing secrets. A file holds at most 50,000 records of a kind and 5,000 recordings. If you have more, it
says what was cut.

For a table that opens in a spreadsheet, use [**Export**](../features/link-organization.md#export) on the Links list.

## Leave or hand over a workspace {#leave}

**Danger zone**, under Settings in the sidebar, lists the workspaces you are in. Beside each one is a button that takes you to
the page where you do it:

- **Leave**, for a workspace that is not yours. You lose access at once, and what you made stays there.
- **Transfer**, for one that is yours and has other people in it. The person you choose becomes the owner, and you stay in it
  as an admin.

To delete a workspace, open [its own settings](../features/workspaces-and-teams.md#settings).

## Delete your account {#delete}

Also in the danger zone. Choose **Schedule deletion** and type `delete my account`. Trizlink sets a date **30 days** ahead.
Until then nothing is removed, you can go on working, and **Cancel the deletion** takes it back.

On that day your profile goes, and the workspaces you own go with everything in them:

- their short links stop working for everybody who has them, printed codes included;
- their bio pages come down;
- their click history and the images you uploaded there are deleted;
- the people in them lose access.

Your recordings, AI keys, access keys, webhook addresses and calendar feeds are deleted too.

What you made in somebody else’s workspace stays there, and its log keeps what you did, without your name. Posts already on a
social network stay there, because we cannot reach them. A record that an AI request was made is kept for up to 13 months,
also without your name. If a link or a bio page of yours was reported, the report stays, with what we decided.

If you pay by card, renewal stops when you set the date. It does not start again by itself if you cancel the deletion. You
switch it back on under [Your subscription](./plans-and-payment.md#subscription).

If other people rely on a workspace, transfer it before you start.

**You can’t sign in any more?** Write to [hello@trizlink.com](mailto:hello@trizlink.com) from the email address of the
account, with “Delete my account” as the subject. We check that the account is yours and delete it for you.

## FAQ {#faq}

### Can I change my email address?

It comes from the Google account you sign in with, and you cannot change it in Trizlink.

### Do my settings follow me to another device?

Yes, except the appearance and **Product news on this device**. Each device keeps its own.

### Can I get my account back after the 30 days?

No. After that there is nothing left to bring back, and we cannot recover it either.

## Related

- [Plans and payment](./plans-and-payment.md)
- [Privacy and data](../about/privacy-and-data.md)
- [Two-step sign-in](../developers/two-step-sign-in.md)
- [Workspaces and teams](../features/workspaces-and-teams.md)
