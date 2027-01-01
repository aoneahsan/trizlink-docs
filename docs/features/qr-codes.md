---
title: QR codes
title_meta: "QR codes for your short links"
description: "Every Trizlink short link has a QR code you can download as PNG or SVG. How to pick an error-correction level, test a print and count scans on their own."
sidebar_position: 3
keywords: [qr code, short link qr, error correction level, scan tracking, printed qr code]
last_update:
  date: 2026-12-31
---

A Trizlink QR code is a scannable image of a short link, drawn from the address itself every time you open it.
No image is stored, because a stored one would go stale the moment you changed the code. What you print is the
short address, so you can change where it leads after the poster is on the wall.

## On this page {#on-this-page}

- [How it is produced](#how-it-works)
- [Error correction](#error-correction)
- [Counting scans](#counting-scans)
- [Downloading it](#download)
- [What this does not include](#not-included)
- [Printing advice](#printing)
- [FAQ](#faq)

## How it is produced {#how-it-works}

Choose **QR code** in a link’s menu on the Links list, or open the **QR** section of the link form. The code
holds `https://trizlink.com/<code>`, exactly as you would share it, and any phone camera reads it.

It is drawn from the link and not saved beside it, so the two can never disagree. A code you printed last year
keeps working for as long as the short link does.

## Error correction {#error-correction}

Four levels, selectable beside the code:

| Level | Character |
|---|---|
| **L** | Smallest |
| **M** | Default |
| **Q** | Tolerant |
| **H** | Most tolerant |

Higher correction survives more damage and makes the code denser. Pick **H** for anything printed on a curved
surface, laminated, or stuck where it can be scuffed. **L** or **M** is fine on a screen.

## Counting scans {#counting-scans}

A scan is counted like any other click. Trizlink cannot tell the two apart by itself, because the address is
the same either way.

The link form has a **Count scans separately** switch. It adds `?qr=1` to the address **inside the code**, so
each scan is recorded as a scan. Left off, the code holds exactly the address you share.

Two things to know before you print:

- **Take the file from the form.** Only the code in the form’s **QR** section carries the marker. The one in the
  list’s menu always holds the plain address.
- **A printed code cannot be changed.** Decide about the switch first.

On the [analytics](./analytics.md) pages a scan is a click among the others. The totals and the four breakdowns
do not show scans on their own.

To read how many people scanned your codes, make a [segment](./funnels-and-attribution.md#segments): choose
**Feature usage**, and then **On a QR code**. It covers the last 30 days, and every code in the workspace that carries
the marker. A [traffic alert](./traffic-alerts.md) can watch the scans of a single link, and
[attribution](./funnels-and-attribution.md#channels) counts QR codes as a channel of their own.

## Downloading it {#download}

Two buttons under the code draw the file in your browser. Nothing is uploaded and nothing is kept. In the Android app
your phone asks where the file should go.

- **PNG** is 1,024 pixels square. Its margin is painted white, because a transparent one on a dark background is
  a code no scanner will read, and you would only find that out after printing.
- **SVG** scales to any size without softening. Use it if a designer is placing the code, or for anything larger
  than a page.

The file is named after the link and the error-correction level, so two codes for the same link do not
overwrite each other in your downloads folder. It is the code you were looking at, saved as it stands.

## What this does not include {#not-included}

- **There is no styling.** No colours, no logo in the middle, no rounded corners. Error correction is the only
  control over how the code looks.
- **There is no batch export.** One link, one code.
- **There is no code for an address outside Trizlink.** Short links have one, and so does a
  [bio page](./link-in-bio.md#publishing), in its preview. For anything else the
  [tools directory](./utility-tools.md) points at a generator on a separate site.

## Printing advice {#printing}

- For anything big, print from the SVG.
- Leave the white margin alone. It is part of the code, and a scanner needs it.
- Keep the contrast high and do not invert it. Some scanners cope; enough do not.
- Test the actual printed piece with a phone before you order a thousand of them.

## FAQ {#faq}

### Does every short link have a QR code? {#does-every-short-link-have-a-qr-code}

Yes. It is drawn from the address, so every link has one whether you have looked at it or not.

### Can I download the QR code as a PNG or SVG file? {#can-i-download-the-qr-code-as-a-png-or-svg-file}

Yes, both. PNG is 1,024 pixels square with a white margin, and SVG scales to any size. See
[Downloading it](#download).

### Can I change its colours or add my logo? {#can-i-change-its-colours-or-add-my-logo}

No. The only control is the error-correction level.

### Do scans appear in my analytics? {#do-scans-appear-in-my-analytics}

Yes, as clicks, and the analytics pages do not split them out. With **Count scans separately** on, there are
[other places](#counting-scans) that do.

### Will I see who scanned it? {#will-i-see-who-scanned-it}

No. You see what you see for any click: country, device, referrer and browser, and never a person. No visitor’s
IP address is stored. See [Analytics](./analytics.md#privacy).

### The code stopped scanning after I reprinted it smaller. Why? {#the-code-stopped-scanning-after-i-reprinted-it-smaller-why}

The squares got too small for the camera. Print it larger, or pick a lower error-correction level, which draws
fewer squares. Test the printed piece and not the screen.

## Related {#related}

- [Short links](./short-links.md)
- [Analytics](./analytics.md)
- [Utility tools](./utility-tools.md)
