---
title: Widgets
title_meta: "Put a link or bio page on a site"
description: "Put a Trizlink short link or bio page on any website as a button, a list, a corner popup or a QR code. Copy one snippet, paste it, and count its clicks."
sidebar_position: 10
keywords: [embed widget, embed short link, embed bio page, iframe embed, popup widget, qr widget, embed snippet]
---

A widget puts one of your links or bio pages on a website: your own, a partner's, a help page. You choose what it
points at and what shape it has, copy a piece of code and paste it into that site. Its views and clicks are counted in
Trizlink.

## On this page

- [Make one](#make)
- [The four shapes](#shapes)
- [What it can point at](#targets)
- [The code you paste](#snippet)
- [What is counted](#counting)
- [Limits](#limits)
- [FAQ](#faq)

## Make one {#make}

1. Open **Widgets** in the sidebar and choose **New widget**.
2. Give it a name you will recognise. It is also the frame's title, which a screen reader reads out.
3. Pick a shape and what it points at, then press **Create the widget**.
4. Press **Copy the snippet** and paste it into the page, where the widget should appear.

A preview shows the widget on a plain page that is not yours, because that is where it will live. You need to be able
to edit links in the workspace; a viewer sees the widgets and their numbers.

## The four shapes {#shapes}

| Shape | What it is | Good for |
|---|---|---|
| **Inline** | A framed list in the flow of the page | A sidebar, a post, a help page |
| **Button** | A plain link, which takes the site's own style | A call to action in text that is already there |
| **Popup** | A small frame fixed to the bottom right corner | Something every page of a site should show |
| **QR** | A framed code | A screen or a slide people photograph |

You can change the shape later. Copy the snippet again when you do, because each shape has its own.

Options: the text on the button, a QR code inside the inline and popup shapes, and the small line *Powered by
Trizlink*, which you can turn off on every plan.

## What it can point at {#targets}

One thing: a **short link** or a **bio page**. The list holds your twelve newest active short links and twenty newest bio
pages. It also offers collections. Nothing puts a link into a collection today, so a widget on one would be empty.

What it points at is fixed when you make it. To send people somewhere else, change the destination of the short link, and
the widget follows. To show a different link or page, make a new widget.

If you pause or delete what a widget points at, the widget stays on the other site with nothing in it, and it is back
when the link is. If you delete the widget itself, it says it is no longer available.

## The code you paste {#snippet}

An inline widget looks like this:

```html
<!-- Trizlink widget -->
<iframe
  src="https://trizlink.com/widget/<id>?type=inline"
  width="100%"
  height="400"
  title="Your widget"
  loading="lazy"
  style="border: 0; border-radius: 8px;"
></iframe>
```

The button is an `<a>` tag, and the popup is one `<script>` tag from trizlink.com.

Every widget has a public address too, `trizlink.com/widget/<id>`. Search engines are asked to leave it out.

## What is counted {#counting}

- **A view** each time the widget loads.
- **A click** each time somebody follows what is in it.

The panel shows both for the last fourteen days, and the share of views that led to a click. A widget that has never
loaded shows zero. A **button** has clicks and no views: until somebody presses it, it is an ordinary link on a page
Trizlink cannot see.

A click also counts on the short link itself, marked as coming from a widget. In [Analytics](./analytics.md) it is one of
the link's clicks like any other, and in [attribution](./funnels-and-attribution.md) it counts as a referral.

## Limits {#limits}

- **A widget is public.** Anybody who has its address can open it. Do not point one at something private.
- **You cannot style the inside of a framed widget.** Use the button when it has to look like the site around it.
- **Some sites do not allow scripts.** The popup needs one. The other three do not.
- One widget points at one thing.

## FAQ {#faq}

### Do I have to paste the code again after a change?

Only when you change the shape or the text on a button. A new destination, a QR code or the line at the bottom reaches
the page by itself.

### Do people have to be signed in to use a widget?

No. It is made for strangers on somebody else's site.

### Is a widget view a click on my link?

No. A view is a view. When somebody follows the link, that is a click, and it counts on the link as well.

### Can I put a widget on a site I do not run?

Send them the code. Whether their site takes a frame or a script is up to them.

## Related

- [Short links](./short-links.md)
- [Bio pages](./link-in-bio.md)
- [QR codes](./qr-codes.md)
- [Funnels and attribution](./funnels-and-attribution.md)
