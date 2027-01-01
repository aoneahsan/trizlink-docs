---
title: Custom domains
description: "Add a domain you own to Trizlink and prove it is yours with a DNS record. That works today. Serving short links on your own domain is not switched on."
sidebar_position: 5
keywords: [custom domain, branded short link, dns verification, cname record, txt record, domain ownership]
last_update:
  date: 2026-12-31
---

A custom domain is a host you own, such as `links.example.com`, registered with Trizlink so that short links can
one day use it in place of `trizlink.com`. You can add it and prove it is yours today. Serving links from it is
not switched on, so read the next section before you plan anything around it.

## On this page {#on-this-page}

- [What is not switched on](#not-live)
- [Adding a domain](#adding)
- [The three DNS records](#records)
- [What the check tells you](#verification)
- [Settings for each domain](#settings)
- [Limits](#limits)
- [FAQ](#faq)

## What is not switched on {#not-live}

**Trizlink does not answer on your own domain.** Every short link and every bio page is on `trizlink.com`,
whatever you have set up here. Don’t print a branded address on anything.

**Add the TXT record now, and leave the CNAME until serving is switched on.** The TXT record proves the domain is
yours and is safe to add today. The CNAME sends your address to our servers, which do not answer for your
domain, so with it in place your own address would stop working for everyone.

The check needs only the TXT record. Once it is there, the domain is **Verified**, and the two CNAME rows on the page
say **For later**. The domains page will say so on the day serving starts, and what you have set up stays as it is.

The rest of this page describes the whole setup, so you know what comes next.

## Adding a domain {#adding}

Choose **Domains** in the sidebar, then **Add a domain**, and type the host: no `https://`, no path.

Two refusals surprise people:

- **It has to be a subdomain.** `links.example.com` works and `example.com` does not. The setup needs a CNAME, and
  a bare domain cannot carry one. It also keeps your main site out of harm’s way.
- **A domain belongs to one workspace.** One that is already registered in Trizlink cannot be added a second time.

Removing a domain has an **Undo** for eight seconds.

## The three DNS records {#records}

The page shows them with a copy button beside each value. You add them wherever you manage the DNS for that domain.

| Type | Name | Value | Needed |
|---|---|---|---|
| `TXT` | `_trizlink.links.example.com` | `trizlink-site-verification=` and 32 characters | Yes, now |
| `CNAME` | `links.example.com` | `edge.trizlink.com` | Yes, once serving is switched on |
| `CNAME` | `www.links.example.com` | `edge.trizlink.com` | Only if people type the `www` form |

The TTL is 3600, which is one hour. Leave every other record alone.

## What the check tells you {#verification}

**Check DNS now** looks the names up and marks each record as found, not visible yet or for later. The domain then
shows one of four states:

| State | Meaning |
|---|---|
| Waiting for DNS | Added, and not checked yet |
| Checking | A lookup is running |
| Not found yet | The TXT record was not there |
| Verified | The TXT record was found, so the domain is yours |

**Verified** does not mean that links work on the domain. Until serving is switched on, they don’t. A domain that was
verified once stays verified.

A new record can take a few minutes to spread, and sometimes longer. If the TXT stays missing, compare the value
letter by letter, the `trizlink-site-verification=` in front included.

## Settings for each domain {#settings}

They apply to visits arriving on that domain, so they do nothing until serving is switched on.

| Setting | What it will do |
|---|---|
| Redirect http to https | Sends anybody who types the address without a scheme to the secure one |
| Send www to the bare host | Makes both forms work, with one of them as the real address |
| Count clicks arriving here | Off means that the link still works and nothing is recorded |
| Make this the primary | New links start on this domain unless you choose another |

One domain in a workspace can be the primary, once serving is switched on.

## Limits {#limits}

- Domains: **1** on Free, **5** on Pro, **25** on Team, counted across every workspace you own.
- Trizlink does not sell domains and does not host your DNS. You add the records at your own provider.
- Bio pages stay on `trizlink.com`. Nothing on this page changes where they live.

## FAQ {#faq}

### Can I use my own domain for short links right now? {#can-i-use-my-own-domain-for-short-links-right-now}

No. You can add it and prove it is yours, and serving is not switched on. Every short link is on `trizlink.com`.

### Why does my domain say “Not found yet”? {#why-does-my-domain-say-not-found-yet}

Because the TXT record was not there when Trizlink looked. A new record can take a few minutes to spread, and
sometimes longer. If it stays missing, look at its name and its value again.

### Why was my bare domain refused? {#why-was-my-bare-domain-refused}

The setup needs a CNAME, and a bare domain such as `example.com` cannot carry one. Use a subdomain, such as
`links.example.com` or `go.example.com`.

### Can I delete the TXT record later? {#can-i-delete-the-txt-record-later}

Yes, once the domain is **Verified**. It proves ownership once.

### Can two workspaces share a domain? {#can-two-workspaces-share-a-domain}

No. A domain belongs to one workspace in the whole product.

### Does a custom domain cost extra? {#does-a-custom-domain-cost-extra}

No. The number you can add is part of your plan. Buying and renewing the domain is between you and your registrar.

## Related {#related}

- [Short links](./short-links.md)
- [Bio pages](./link-in-bio.md)
- [Workspaces and teams](./workspaces-and-teams.md)
