---
title: Analytics
title_meta: "Click analytics without visitor IPs"
description: "Trizlink records one row per click with country, device, referrer and browser. It stores no visitor IP address, and refused visits get a row of their own."
sidebar_position: 4
keywords: [click analytics, link analytics, referrer breakdown, country breakdown, unique clicks, analytics privacy]
---

Analytics shows how often your short links are opened, when, and from where: the country, the device, the browser and the
site people came from. The views of your bio pages stand beside them. We count each visit on our side as it happens, so
nobody can type in a number, and that includes you.

## On this page

- [Where to read it](#where)
- [What is recorded](#what-is-recorded)
- [The privacy model, and why it is built this way](#privacy)
- [The four breakdowns](#breakdowns)
- [Ranges and history](#ranges)
- [Refused visits are data too](#outcomes)
- [Bots are counted apart](#bots)
- [The other analytics pages](#other-surfaces)
- [What these numbers are not](#limits)
- [FAQ](#faq)

## Where to read it {#where}

**One link.** Choose **Open analytics** in its menu on the Links list. You get its clicks, its busiest day, a
daily average and its age, then a chart and the four breakdowns. The table under the chart has a column for
unique clicks. The page also counts the visits the link [turned away](#outcomes), and shows how it is set up.

**The whole workspace.** Choose **Analytics** in the sidebar. It has four views:

- **Overview** compares short links and bio pages with the same length of time before, draws them on one chart,
  and lists the busiest links. Social posts have a line there too, which stays at zero while
  [publishing is switched off](./social-media.md#not-live).
- **Breakdowns** splits the clicks by country, device, referrer or browser.
- **Insights** has AI read the same figures and write down what stands out, naming the figure behind each point.
  It uses one of your [AI requests](./ai-features-byok.md) the first time you open a range, and one more each
  time you press **Look again**. In between you see the saved answer. You can leave the page while it reads. It can be
  wrong, so check it against the numbers.
- **Alerts** sums up your [traffic alerts](./traffic-alerts.md).

Touch a day on a chart, or point at it, to read its figures. The arrow keys work too.

The view and the range are part of the page’s address, so you can bookmark one or send it to somebody in the
workspace. All four [workspace roles](./workspaces-and-teams.md#roles) can read analytics.

## What is recorded {#what-is-recorded}

One row per visit, carrying:

| Field | Notes |
|---|---|
| Time | When the visit happened |
| Country | Two-letter code, or empty |
| Device | `mobile`, `tablet` or `desktop` |
| Operating system and browser | Read from what the browser says about itself |
| Referrer host | The host only, never the full address |
| Variant | Which side of an A/B split the visitor was sent to |
| Visitor hash | A salted hash that answers “same person again?”, never an address |
| Unique | Whether this visitor was new to this link |
| Outcome | Redirected, sent on after the end, a bot, or the reason it was refused |
| Source | Direct, a QR scan or a widget |
| Campaign tags | The `utm_*` values on the short address as it was followed |
| Domain | Which host the visitor arrived on |

A visit to a bio page is kept in a log of its own, and so is a press on one of its buttons.

**A workspace can keep less.** An owner or an admin sets it under **Workspace settings**, in **Analytics**:

- With **Keep device, referrer and location detail** off, new visits are counted without their country, device,
  system, browser and referrer. What was noted before stays.
- **How long the detail is kept** takes a number of days. Once a day, detail older than that is removed for good. The
  click counts and the unique visitors stay.

## The privacy model, and why it is built this way {#privacy}

**No visitor’s IP address is stored anywhere.** What is stored is a SHA-256 hash of the address, the browser’s
description of itself and a **secret salt**. The salt lives with the server and never in the database.

That last detail is the whole design. There are only about four billion IPv4 addresses, few enough for an
ordinary computer to hash every one of them, so an unsalted hash is an address with extra steps. Without the
salt, nobody holding the table can work backwards. If the salt were ever missing, Trizlink would store no hash
at all and count every click as non-unique, which is a worse number and not a privacy problem.

**The country comes from the network the visitor is on,** so a VPN or a company network gets it wrong. When it cannot be
told, it stays empty, and a country rule on the link does not match. Making one up would send real people to the wrong page.

**Of the page somebody came from, only the site’s name is kept,** such as `instagram.com`. The full address can hold private
details, and the name is enough to see where a visit came from.

## The four breakdowns {#breakdowns}

Country, device, referrer and browser. Each comes with a table that holds every row, so you can read the exact
figures and not only the picture. Each is unreliable in its own way:

- **Country** is an estimate from the network address, which a VPN or a corporate proxy gets wrong.
- **Device** is what the browser says it is, and browsers misreport.
- **Referrer** is missing from most visits. That is what **Direct** means.
- **Browser** comes from the same description as the device.

The operating system is recorded too. No page draws it, but a
[segment](./funnels-and-attribution.md#segments) can go by it.

One link’s page names the eight largest in each list and adds up the rest.

## Ranges and history {#ranges}

- **For the workspace:** today, 7, 14, 30, 90, 365 or 730 days. It opens on 14.
- **For one link:** 7, 30, 90, 365 or 730 days. It opens on 30.

The comparison beside a workspace figure is with the same number of days straight before, so you can check it
yourself. Days run from midnight to midnight UTC, whatever time zone your account is in.

How far back you can look depends on the plan of the workspace’s owner:

| Plan | Longest range |
|---|---|
| Free | 90 days |
| Pro | 365 days |
| Team | 730 days |

For the workspace, a range past that is there and refuses, with the reason. One link’s page lets you choose it, shows
the days the plan keeps, and says so. Typing a longer range into the address does not get round either.

Older days are hidden and not deleted. Move to a plan that keeps more, and you see them again.

### The same numbers by email {#by-email}

Don’t want to come here for them? [A summary by email](../account/settings.md#summary) brings them every 30 days, or as often as you
choose. The line at the end of the overview leads to its switch, and is gone once it is on.

## Refused visits are data too {#outcomes}

A visit that did not reach the destination is kept as well, with the reason:

| Outcome | Meaning |
|---|---|
| `redirected` | The visitor reached the destination |
| `sent_on` | The link had ended, and they went on to the [address you chose for that](./short-links.md#expiry) |
| `password` | They were asked for a password |
| `expired` | The link’s date had passed |
| `capped` | The link’s click limit was reached |
| `inactive` | The link was paused, waited for approval, or had been declined or taken down |
| `sign_in` | The link required a Trizlink account |
| `bot` | Whoever came says that it is a program, see [below](#bots) |

Only `redirected` counts as a click. The others tell you how many people came to your password page, or to a link that
had stopped.

You find them on the link’s own page, under its figures: how many came after the end date, past the click limit or
while the link was switched off, how many went on to your other address, and how often the password or the sign-in screen
came up. The pages for the whole workspace leave them out.

## Bots are counted apart {#bots}

Search engines, uptime monitors and the previews a chat draws of a pasted link all follow short links. Most of them say
so in the name they give themselves. Trizlink sends them where the link leads, writes the visit down as `bot`, and leaves
it out of everything that counts people: clicks, unique clicks, charts, the [four breakdowns](#breakdowns), click limits,
your plan’s clicks for the month and the `link.clicked` webhook. A bio page and a widget don’t count them either.

Their number stands beside the clicks, under the figures of the overview and of each link.

Three things to know:

- **A bot that passes for a person is counted as one.** It gives the name of an ordinary browser, and nothing tells the
  two apart for certain.
- **A mail scanner can look like a click.** Some companies open every link in an email before it is delivered.
- **Clicks from before 2.21.2 stay as they are.** Nothing was noted about them that would show which were bots.

## The other analytics pages {#other-surfaces}

- [Traffic alerts](./traffic-alerts.md) tell you when a number moves while you are not looking.
- [Funnels and attribution](./funnels-and-attribution.md) follow people from seeing a link to doing something.
- [Reports](./reports.md) put the figures in a file, once or on a schedule.
- [Custom dashboards](./custom-dashboards.md) arrange the figures the way you read them.

## What these numbers are not {#limits}

- **Not live.** Figures are read when you open the page, change the range or reload. Nothing moves while you
  watch.
- **Not audited.** Click counts are best-effort here and everywhere: a bot that passes for a person adds one, a mail
  scanner adds one, a privacy blocker takes away one you really got. They are good enough to choose a morning over an
  evening, and not to choose 09:00 over 10:00.
- **Not unlimited.** Tracked clicks per month are **50,000** on Free, **500,000** on Pro and **2,000,000** on
  Team, counted from the first of the month. Past the allowance nothing new is recorded and every link keeps
  working, because a limit on storage must not break somebody’s live links.
- **Not about a person.** There is no visitor profile, nothing that follows somebody from site to site, and no
  way to ask who somebody was.

## FAQ {#faq}

### Do you store my visitors’ IP addresses?

No. A salted hash is stored so that repeat visits can be recognised. The salt stays on the server and is never
in the database, so the hash cannot be turned back into an address.

### How is the country worked out?

From the network the visitor is on, so a VPN can make it wrong. When it cannot be told, it is left empty.

### Why do so many clicks say “Direct”?

Because most of them arrive without a referrer. It does not mean that somebody typed the address.

### What is a unique click?

A click from a visitor this link had not seen before. It goes by the visitor hash, so the same person on a second
device, or on another network, counts again.

### Do QR scans appear here?

Yes, as clicks. See [QR codes](./qr-codes.md#counting-scans).

### Why did my numbers stop rising?

Check your plan’s tracked clicks for the month. Past the allowance clicks stop being recorded, while the links
keep working. Counting starts again on the first of the month.

### Can I export the raw click rows?

No. A [report](./reports.md) gives you the totals as PDF, CSV or JSON, and
[**Export**](./link-organization.md#export) on the Links list gives you every link with its click count.

## Related

- [Short links](./short-links.md)
- [Tracking and UTM](./tracking-and-utm.md)
- [QR codes](./qr-codes.md)
- [Traffic alerts](./traffic-alerts.md)
