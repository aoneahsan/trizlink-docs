---
title: Browser extension
description: Trizlink does not offer a browser extension. Here is why, what to use instead to shorten a link quickly, and what would have to be true for one to ship.
sidebar_position: 14
keywords: [trizlink browser extension, chrome extension, shorten url quickly, no extension, public api alternative]
last_update:
  date: 2026-12-22
---

**Trizlink has no browser extension.** There is nothing to install for Chrome, Firefox, Edge or Safari. If you find an
extension that carries our name, it is not from us.

## On this page {#on-this-page}

- [What to use instead](#alternatives)
- [Why there is none](#why-not)
- [What an extension would see](#permissions)
- [What has to come first](#what-it-would-take)
- [FAQ](#faq)

## What to use instead {#alternatives}

| You want to | Do this |
|---|---|
| Open Trizlink without looking for the tab | [Install it](../getting-started/install-trizlink.md#computer) from Chrome or Edge. It gets a window and an icon of its own |
| Shorten one address quickly | Paste it into the box on [trizlink.com](https://trizlink.com). After you sign in, the form is open with the address in it |
| Make a link without opening Trizlink | Call the [API](./api-access.md) from a script, a launcher or a shortcut on your phone |
| Ask for a link in your own words | [Connect Claude, ChatGPT, Claude Code or Cursor](../developers/mcp.md), and ask there |
| Make many links at once | [Import a CSV file](./link-organization.md#import) |

The API and the assistants are on every plan. They also work outside the browser, which an extension could not.

## Why there is none {#why-not}

We chose to do the website and the Android app first, and to finish them before starting something else. An extension is one
more thing to build, check and look after, in every browser. It is deferred, and it is not cancelled.

## What an extension would see {#permissions}

To shorten the page you are on, an extension has to know its address. The easy way to build that asks for access to every
page you visit. We would not want to give that to somebody for the sake of a button, so we will not ask you for it.

It can be done with less: the extension sees only the tab in which you press its button.

## What has to come first {#what-it-would-take}

1. The website and the Android app are complete.
2. There is something an extension can do for you that installing Trizlink or using the API cannot.
3. It works with access to the open tab, and no more.

## FAQ {#faq}

### Is there a Trizlink extension for Chrome or Firefox? {#is-there-a-trizlink-extension-for-chrome-or-firefox}

No, and there is none for any other browser.

### Will there be one? {#will-there-be-one}

Perhaps. There is no date for it.

### Can I share a page to Trizlink from my phone? {#can-i-share-a-page-to-trizlink-from-my-phone}

No. Trizlink is not in the list when you share from another app. Copy the address and paste it into a new link.

### Where can I ask for one? {#where-can-i-ask-for-one}

On our [contact page](https://trizlink.com/contact). Tell us what you would do with it, because that helps us decide.

## Related {#related}

- [Install Trizlink](../getting-started/install-trizlink.md)
- [Short links](./short-links.md)
- [What the API is good for](./api-access.md)
