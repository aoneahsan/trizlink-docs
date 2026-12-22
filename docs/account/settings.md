---
title: Settings
title_meta: "Account settings and your data"
description: "Every Trizlink account setting: profile, sign-in, notifications, security, appearance and AI. Plus how to export your data, leave a workspace or delete it all."
sidebar_position: 1
last_update:
  date: 2026-12-23
keywords: [account settings, export my data, delete my account, notifications, time zone, signed in devices]
---

**Settings**, under Account in the sidebar, holds everything about you as a person. What belongs to a workspace, such as its
name and its members, is in the
[workspace's own settings](../features/workspaces-and-teams.md#settings).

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
- **Region and language.** Dates and numbers follow the language and time zone you choose. Analytics is the exception: its
  days run from midnight to midnight UTC.
- **Your data.** The [export](#export), and the way to [delete your account](#delete).

## Notifications {#notifications}

There is a row for each kind of event and a switch for each way to hear about it:

| Channel | To start with | Where it arrives |
|---|---|---|
| **Email** | On | The address of your Google account |
| **In-app** | On | The inbox behind the bell, at the top of the dashboard |
| **Push** | Off | The Android app, once you allow notifications there |

**Product updates by email** has a switch of its own under the table. They come about six times a year, and the
unsubscribe link in one of them turns off the same switch.

## Security {#security}

- **Two-step sign-in.** A code from an app on your phone, asked for after Google. How to set it up, and what to do with a
  new phone: [Two-step sign-in](../developers/two-step-sign-in.md).
- **Where you are signed in.** Every browser and app with your account open, with the time it was last seen. **End it** signs
  one out, and **Sign out everywhere else** leaves only the one you are using.

Look here first if you left yourself signed in on somebody else's computer.

## Preferences {#preferences}

- **Appearance** opens the panel with light and dark, text size and the rest. See
  [Appearance](../features/theme-customizer.md).
- **This app on this device** installs Trizlink on your phone or computer. See
  [Install Trizlink](../getting-started/install-trizlink.md).
- **Defaults for new links.** A default expiry, which you can still change on each link. The default domain is
  trizlink.com, because [serving links from your own domain](../features/custom-domains.md#not-live) is not switched on.
- **Dense tables** puts more rows on a screen.
- **Confirm before deleting a link.** With this off, a deleted link goes at once and you get an **Undo** instead of a
  question.

## AI {#ai}

One switch, **AI suggestions**, turns every suggestion button off. The same page shows your AI level, holds
[your own key](../features/ai-features-byok.md#byok) if you use one, and lists your voice recordings, where you can delete
them. More about both: [AI levels and voice](../features/ai-levels-and-voice.md).

## Other apps {#other-apps}

Everything outside Trizlink that can reach your account: access keys, connected AI assistants, calendar feeds and webhook
addresses. You can end each one there. See the [developer pages](../developers/index.md).

## Take a copy of your data {#export}

**Export everything**, under Account, makes one JSON file. It holds your profile and what is in every workspace you are in:

- short links, labels, folders and collections;
- bio pages with their blocks;
- pixels, UTM templates, widgets, domains and webhook addresses;
- post drafts, and what was said in your voice recordings.

It has no visits in it, and no passwords or secrets. There are at most 5,000 of each kind, and the file says so when one was
cut. Every link with its click count comes from the
[**Export**](../features/link-organization.md#export) button on the Links list instead.

## Leave or hand over a workspace {#leave}

**Danger zone**, at the end of the settings, lists the workspaces you are in.

- **Leave** a workspace that is not yours. You lose access at once, and what you made stays there.
- **Transfer** one that is yours to another member. They become the owner and you stay in it as an admin.

To delete a workspace, open its own settings.

## Delete your account {#delete}

Also in the danger zone. Type `delete my account`, and Trizlink sets a date **30 days** ahead. Until then nothing is
removed, you can go on working, and **Cancel the deletion** takes it back.

On that day:

- your short links stop working for everybody who has them, printed codes included;
- your bio pages come down;
- your click history and your uploaded images are deleted;
- the workspaces you own are deleted, and their members lose access.

What you made in somebody else's workspace stays there. Posts already on a social network stay there too, because we cannot
reach them. A record that an AI request was made is kept for up to 13 months, without your name on it.

If you pay by card, renewal stops when you set the date. It does not start again by itself if you cancel the deletion. You
switch it back on under [Your subscription](./plans-and-payment.md#subscription).

If other people rely on a workspace, transfer it before you start.

## FAQ {#faq}

### Can I change my email address?

It comes from the Google account you sign in with, and you cannot change it in Trizlink.

### Do my settings follow me to another device?

Everything on this page does, except the appearance, which is kept on each device.

### Can I get my account back after the 30 days?

No. After that there is nothing left to bring back, and we cannot recover it either.

## Related

- [Plans and payment](./plans-and-payment.md)
- [Privacy and data](../about/privacy-and-data.md)
- [Two-step sign-in](../developers/two-step-sign-in.md)
- [Workspaces and teams](../features/workspaces-and-teams.md)
