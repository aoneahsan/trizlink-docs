---
title: Privacy and data
description: What Trizlink stores, what it deliberately does not store, and why no visitor IP address exists in the database. A plain summary alongside the legal text.
sidebar_position: 1
keywords:
  - trizlink privacy
  - visitor privacy
  - salted hash
  - no ip stored
  - account deletion
  - session recording
last_update:
  date: 2027-01-01
---

import Counted from '@site/src/components/Counted';

This page says in plain words what Trizlink keeps and what it does not. The legal text is the
[Privacy Policy](https://trizlink.com/privacy-policy), with the [Terms](https://trizlink.com/terms),
[Cookie Policy](https://trizlink.com/cookie-policy), [Data Security](https://trizlink.com/data-security) and
[Data Deletion](https://trizlink.com/data-deletion) pages beside it. If this page and the policy ever disagree, the policy
counts.

Two groups of people come up here. **You** have an account and agreed to something. **Your visitors** only followed a link,
so we keep as little about them as we can.

## On this page {#on-this-page}

- [What is stored about you](#about-you)
- [What is stored about your visitors](#about-visitors)
- [Why there is no IP address](#no-ip)
- [Who else sees anything](#third-parties)
- [The Android app’s permissions](#permissions)
- [Deleting your account](#deletion)
- [What these docs count](#these-docs)
- [What this page does not claim](#limits)
- [FAQ](#faq)

## What is stored about you {#about-you}

| What | Detail |
|---|---|
| Profile | Your name, email address and picture from Google, the handle and short bio you add, whom you follow and whom you have blocked |
| What you make | Short links, folders, labels and collections, bio pages, posts, the images you upload, UTM templates, pixels, widgets, dashboards, funnels, segments, alerts and reports |
| Voice recordings | What you said, as text, and the proposal made from it. The sound is deleted within 24 hours |
| Your own AI key | Only if you add one. It is encrypted on our server, and all you see of it later is the last four characters |
| AI requests | When, for which feature and how much it used, for 13 months. The last reading of **Insights** stays with its workspace |
| Background tasks | Exports, reports, imports, drafts and taglines, with what came of them, for seven days. A draft is listed under the first words of what you typed. The result of an import is your file again, without the passwords |
| Settings | Notifications, defaults for new links, language and time zone |
| Where you are signed in | Each browser and app, with its IP address, so that you can end one. There is also a log of your sign-ins |
| Two-step sign-in | Only if you [turn it on](../developers/two-step-sign-in.md): its secret, your recovery codes in a form nobody can read back, and the browsers you asked us to remember. Turning it off deletes all of it |
| Keys, assistants and webhooks | Your [access keys](../developers/authentication.md) and calendar feed addresses, encrypted, and when a key was last used. Which [assistants](../developers/mcp.md) you connected and what they may do. What a [webhook](../developers/webhooks.md) sent is deleted after 30 days |
| Messages and reports | What you write on our contact page, with your name and email address. What you report, with the reason and your note. We never say who sent a report |
| Plan | Which one, how many seats and until when. Card details stay with Polar, our payment partner |

There is **no password**, because you sign in with Google.

**A photo is sent without its place and time.** What the camera wrote into it is taken out in your browser first.

[Appearance](../features/theme-customizer.md) is not in this list. It is kept on the device you set it on.

The terms allow us to use what is made on a **free** account to improve and train Trizlink’s features. Recordings, their
transcripts and the text of AI requests are never part of that, and you can object at any time by writing to us. What is
made on a paid plan is not used that way without your consent.

## What is stored about your visitors {#about-visitors}

When somebody follows one of your short links, one record is written:

| Field | Detail |
|---|---|
| Time | When it happened |
| Country | Two letters, or nothing |
| Device | Phone, tablet or computer, with the operating system and the browser |
| The site they came from | Its name only, such as `instagram.com`, and never the full address |
| Destination | Which one they were sent to, if the link is split between several |
| Outcome | Sent on, or the reason why not |
| Source | Direct, a QR code or a widget |
| Campaign tags | The `utm_` tags in the address they followed |
| Visitor hash | A scrambled value. It shows that the same visitor came back, and not who it is |

A visit to a bio page leaves less: the time, the country, the site they came from and the visitor hash. A press on one of
its buttons leaves the same without the country, and nothing at all if you switched counting off for that button.

**The country comes from the network the visitor is on,** so a VPN or a company network gets it wrong. When it cannot be told,
the field stays empty.

**Only the name of the site is kept,** because a full address can hold private details.

A visit leaves no city, no coordinates and no name, and no profile that follows a visitor to other websites.

**What a visitor sends through a form on a bio page is kept as it was sent:** the fields they filled in, the page and the time.
An address for a list waits up to seven days for its confirmation, and is kept once it is confirmed. Both stay in that
workspace’s [Bio inbox](../features/link-in-bio.md#inbox) until somebody there deletes them.

**A try at a password is counted,** by the same kind of hash, so that nobody can go on guessing. The count is gone after a week.

**You can keep less.** An owner or an admin of a workspace can have visits counted without their details, or have the
details removed after a number of days. See [Analytics](../features/analytics.md#what-is-recorded).

**A pixel is another matter.** If you put an advertising company’s [pixel](../features/tracking-and-utm.md#pixels) on a link
or a bio page, that company sees your visitors as well, under its own rules. That is your choice, and it is for you to tell
your visitors.

## Why there is no IP address {#no-ip}

**We do not store a visitor’s IP address.** It is used at the moment of the visit to work out two things, the country and a
hash, and then it is gone.

The hash is how Trizlink knows a second visit from a first. Without it, unique clicks would mean nothing, and an A/B split
could show the same person two different pages. It is a `SHA-256` of the address, the browser’s description of itself and a
**secret salt**.

The salt is what makes it safe. There are only about four billion IPv4 addresses, few enough for an ordinary computer to try
every one. Without the salt, nobody who got hold of the table could work their way back to an address, and the salt is not
kept in the database.

If it were ever missing, Trizlink would store no hash at all and count no click as unique. That is a worse number, and not a
privacy problem.

## Who else sees anything {#third-parties}

Trizlink runs on other companies’ services. Most of them do one job for us and nothing else: hosting, the database, sign-in,
file storage, email, push notifications, error reports and payments.

These are worth knowing by name:

- **Microsoft Clarity** records how our own public pages are used: the pointer, the clicks, the scrolling. It starts with your
  first click, tap, key press or turn of the mouse wheel. What is typed is masked. It does not run while you are signed in, nor
  on anybody’s bio page or short link. Microsoft may use the recordings for its own purposes, which makes this the one real
  case of sharing.
- **Google Analytics** and **Amplitude** count which pages and features are used, in the app and on trizlink.com. Bio pages
  are on trizlink.com, so visits to them are counted there too.
- **Anthropic**, and in some cases **OpenAI**, answer your AI requests. They get what a request needs, and never your email
  address or payment details. Nothing is sent until you press an AI button or open **Insights** under Analytics. See
  [AI features](../features/ai-features-byok.md).
- **Groq** turns your voice recordings into text. In some browsers you see your words while you speak. That is the browser’s
  own doing, and it may send the sound to the company that makes it.
- **YouTube**, **Vimeo** and **Spotify** play the videos and the music on somebody’s [bio page](../features/link-in-bio.md).
  They learn of a visit when the visitor presses play, or at once where the page’s owner lets a video start by itself. From
  then on their own rules apply.

We do not sell your links or your figures. The promotions you see in Trizlink are for our own other products, and what you
do is not used to choose them.

## The Android app’s permissions {#permissions}

The app asks you for two things, each at the moment you use the part that needs it:

- **Notifications**, when you switch on [**Product news on this device**](../account/settings.md#news).
- **The microphone**, when you press **Speak** and then **Start recording**.

You can refuse both and use everything else. The app never asks for your camera, location, contacts, photos, files, messages
or calls. The country in your figures comes from the visitor’s network, not from anybody’s phone.

Google Play also lists the small permissions that apps get without asking, such as internet access and vibration, and an
advertising identifier that nothing in the app reads.

## Deleting your account {#deletion}

You do it yourself, under **Settings → Danger zone**. It happens **30 days** later, and you can call it off until then. The
page shows what will go, counted from your own account.

On that day your profile and your recordings are deleted, and so are the workspaces you own, with their links, bio pages,
images and click history. Four things stay:

- what you made in somebody else’s workspace, without your name on it
- the record that an AI request was made, for up to 13 months and no longer linked to you
- the report, if a link or a bio page of yours was reported, with what we decided
- Polar’s own record of your payments

[Settings](../account/settings.md#delete) has the steps, and how to [take a copy](../account/settings.md#export) first. If
you can no longer sign in, write to [hello@trizlink.com](mailto:hello@trizlink.com) from the email address of the account,
with “Delete my account” as the subject.

## What these docs count {#these-docs}

This part is about docs.trizlink.com, the site you are reading, and not about the app.

<Counted by="nothing">

**Nothing.** No visit to these pages is counted, and the site sets no cookie.

</Counted>
<Counted by="anything">

Which pages are read, so we know which ones to fix. The site has no sign-in, no search box and no form, so it never
learns your name or anything you type. No counting starts before the page has loaded.

</Counted>
<Counted by="ga4">

**Google Analytics** starts at your first scroll, tap, click or key press. It gets the page’s address and title, the
site you came from, and your browser, screen size, language and rough location.

</Counted>
<Counted by="amplitude">

**Amplitude** gets the page’s address, your browser and language, and a random number kept in a cookie, so that the
pages of one visit are counted together. No IP address is kept with them.

</Counted>
<Counted by="clarity">

**Microsoft Clarity** starts at your first scroll, tap, click or key press and records how a page was used: the
scrolling, the clicks and the path of the pointer. We watch it as a recording, and Microsoft may use it for its own
purposes.

</Counted>
<Counted by="anything">

A press on a link to one of our apps, or to another product from Zaions, is counted as well. The address of a page is
counted without anything after `?` or `#`. An address this site does not have is counted as “not found”, without what
was typed.

</Counted>

GitHub serves these pages, and it logs the IP address of every visitor for security, with or without a GitHub account.

## What this page does not claim {#limits}

- **It is a summary.** It does not name every company we use or every period. The Privacy Policy says more.
- **It does not say that nothing leaves your device.** Your links live on a server, or nobody could follow them.
- **A short link is public.** Anybody who has the address can try it. A password keeps people out, and it does not encrypt
  what is behind it.

## FAQ {#faq}

### Who do I ask about my data? {#who-do-i-ask-about-my-data}

Write to [hello@trizlink.com](mailto:hello@trizlink.com). You can ask what we have, have it corrected or have it deleted, and
we answer within 30 days.

### Can the people in my workspace see my account? {#can-the-people-in-my-workspace-see-my-account}

They see your name, handle, picture and role, and what you make in that workspace. They do not see your other workspaces,
your settings or your recordings.

### Does Trizlink set cookies? {#does-trizlink-set-cookies}

One of its own, and only if you tick **Remember this browser for 30 days** at
[two-step sign-in](../developers/two-step-sign-in.md). Google Analytics, Amplitude and Microsoft Clarity set theirs. The
[Cookie Policy](https://trizlink.com/cookie-policy) names each one and how long it stays.

### Is Trizlink for children? {#is-trizlink-for-children}

No. You have to be at least 16 to have an account, and from 1 February 2027 at least 13. If the law where you live asks for
a parent’s agreement at your age, you need it before you sign up.

## Related {#related}

- [Analytics](../features/analytics.md)
- [Settings](../account/settings.md)
- [AI features and your own key](../features/ai-features-byok.md)
- [FAQ](../guides/faq.md)
