---
title: Publish a Trizlink release
description: "For Trizlink admins: choose the platform, channel, version and severity of a release, and decide when people are told to update and when they have to."
sidebar_position: 20
last_update:
  date: 2027-01-01
keywords: [Trizlink releases, publish a release, superadmin, app updates]
---

import Head from '@docusaurus/Head';

<Head>
  <script type="application/ld+json">
    {JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Publish a Trizlink release',
      description:
        'For Trizlink admins: choose the platform, channel, version and severity of a release, and decide when people are told to update and when they have to.',
      url: 'https://docs.trizlink.com/features/release-management/',
      inLanguage: 'en',
      author: { '@type': 'Organization', name: 'The Trizlink team', url: 'https://trizlink.com' },
      dateModified: '2027-01-01',
      about: { '@type': 'SoftwareApplication', name: 'Trizlink', url: 'https://trizlink.com' },
    })}
  </script>
</Head>

*By The Trizlink team*

This page is for whoever runs Trizlink: our own team, or the team of a company with a
[white-label licence](../white-label/index.md). If you saw a notice and want to know what it means, read
[Updates](./app-updates.md) instead.

A release tells the app which version people should have. It does not put that version anywhere. Bring the new version to the
web or to Google Play first, and publish the release after that. Otherwise people are asked for an update they cannot get.

## How do I publish a release? {#how-do-i-publish-a-release}

You need the superadmin role.

1. Open **Releases** in the admin area.
2. Choose the **Platform**, Web or Android.
3. Choose the **Channel**. **Production** is for everybody. **Test** reaches only test builds.
4. Enter the **Version** as three numbers, such as `2.21.0`.
5. Choose the **Severity**.
6. Write the **Reason people will see**, in up to 280 characters. It is on the screen that asks them to update.
7. Press **Publish a release**. Nothing goes out until the version and the reason are right: a field that isn’t says so.

The form starts on Web, **Test** and Normal, so look at the channel before you press it. A message then says which version
is published, for which platform and on which channel. The form is empty again after that, and keeps the platform and the
channel you chose.

The last 20 releases are listed below the form, the newest first. Each has its reason, the day and who published it.

## Should I choose Normal or Urgent? {#should-i-choose-normal-or-urgent}

| Severity | What people see |
|---|---|
| **Normal: required from the next start** | A bar they can close. The next time they open Trizlink, they have to update |
| **Urgent: blocks now** | A screen over the page, with your reason and the button **Update**. They cannot go on without it |

Urgent stops people in the middle of what they are doing. Keep it for a fault that does harm while the old version runs.

Whoever is signed in hears of a release at once. Everybody else does the next time they open Trizlink or come back to it.

## What is the minimum app version for? {#what-is-the-minimum-app-version-for}

It is there for Android only, and you can leave it empty. The Android app takes most changes by itself. When a release needs
a new app from Google Play, enter the oldest app version that can still run it. Anybody with an older one is sent to Google
Play.

## What does “not above the live build” mean? {#what-does-not-above-the-live-build-mean}

The number you typed is not higher than the version of the admin page you are looking at. It is a hint, and you can publish
anyway. The page knows only its own version, so for Android compare the number with the one on Google Play yourself.

## How do I correct a release? {#how-do-i-correct-a-release}

Publish another one for the same platform and channel. A release cannot be changed or deleted, and the app goes by the
newest. Somebody who has the old notice on the screen keeps it until they open Trizlink again.

## Related {#related}

- [Updates](./app-updates.md), as people see them
- [Changelog](../about/changelog.md)

**[Open Releases](https://trizlink.com/dashboard/admin/releases)**
