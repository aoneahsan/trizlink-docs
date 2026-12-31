---
title: Update Trizlink when a release is ready
description: "What to do when Trizlink says a new version is out: the normal notice you can put off, the urgent one that blocks the app, and what the Update button does."
last_update:
  date: 2026-12-31
keywords: [Trizlink updates, release notice, urgent release, update Trizlink on Android]
---

import Head from '@docusaurus/Head';

<Head>
  <script type="application/ld+json">
    {JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Update Trizlink when a release is ready',
      description:
        'What to do when Trizlink says a new version is out: the normal notice you can put off, the urgent one that blocks the app, and what the Update button does.',
      url: 'https://docs.trizlink.com/features/app-updates/',
      inLanguage: 'en',
      author: { '@type': 'Organization', name: 'The Trizlink team', url: 'https://trizlink.com' },
      dateModified: '2026-12-31',
      about: { '@type': 'SoftwareApplication', name: 'Trizlink', url: 'https://trizlink.com' },
    })}
  </script>
</Head>

*By The Trizlink team*

## Do I have to update Trizlink myself? {#do-i-have-to-update-trizlink-myself}

Mostly not. On the web you get the newest version each time you open or reload Trizlink. The Android app comes from
Google Play and also updates itself between Play releases. You press something only when a notice asks you to.

## What does the notice mean? {#what-does-the-notice-mean}

When we publish a release you should have, a bar says **“Trizlink 2.21.0 is out. You’ll need it the next time you open
Trizlink.”** with the version that is out.

- **Update now** gets it straight away.
- **Later** closes the bar, and you carry on with what you were doing. The next time you open Trizlink, it asks you to
  update before you go on.

Finish what you are typing first. Updating reloads the page.

## What if it blocks the page? {#what-if-it-blocks-the-page}

Then the version you have cannot be used any more, either because the release is urgent or because you chose *Later*
last time. The screen says **“This version of Trizlink needs an update”**, gives our reason in a sentence, and has one
button, **Update**.

Your links are not affected. They work whatever version you have, and whether you update or not.

## What does Update do on the web? {#what-does-update-do-on-the-web}

It fetches the new version and reloads the page. If that does not work, you see **“The update didn’t finish. Reload to
try again.”** Press **Reload**.

## What does Update do on Android? {#what-does-update-do-on-android}

If the release needs a new app from Google Play, Google Play’s own update screen opens, and Trizlink starts again when
it is done. If it does not, Trizlink downloads the change by itself and starts again with it.

If neither works, you see **“The update didn’t finish. You can get it from the store instead.”** Press **Open the
store** and update there.

## What if the app says it could not update itself? {#what-if-the-app-says-it-could-not-update-itself}

A phone can miss updates for a long time, for example when Google Play is switched off. The app can then say **“Trizlink
couldn’t update itself on this phone, so this version is missing recent fixes. Get the current one from Google Play.”**
You can still use it.

If the version is too old to be safe, you have three starts left to update it. The notice counts them down: **“this one will
open 2 more times”**, then once more, then **“this one won’t open again”**. After that the app asks for the update before
anything else.

**Update now** opens Google Play. If it does not, open Google Play yourself and search for Trizlink.

## When does Trizlink look for a new version? {#when-does-trizlink-look-for-a-new-version}

When you open it, when you come back to it after doing something else, and when your connection returns. While you are
signed in, a new release also reaches you the moment it is published.

If Trizlink cannot reach the release list, nothing blocks you because of it.

## Which version do I have? {#which-version-do-i-have}

The Android app shows its version at the foot of the public pages. Open the menu, choose **Home page** and go to the end of
it: **App** and the number are in the last line. On the web you always have the newest one after a reload.

If you publish the releases yourself, see [release management](./release-management.md). What changed in each version is
in the [changelog](../about/changelog.md).
