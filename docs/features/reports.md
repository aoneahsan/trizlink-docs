---
title: Reports
title_meta: "Click reports as PDF, CSV or JSON"
description: "Put a workspace's clicks and bio page views in a PDF, CSV or JSON file, once or on a schedule. Every file stays as it was made, and you can download it later."
sidebar_position: 25
last_update:
  date: 2026-12-23
keywords: [click report, link report, scheduled report, export analytics, csv report, pdf report]
---

A report puts your workspace's figures in a file. It is for the moment when somebody who does not use Trizlink needs the
numbers, or when you want this month's to be readable next year. Reports are on every plan.

## On this page

- [Make a report](#make)
- [What goes in](#sections)
- [Look before you run it](#preview)
- [Run it](#run)
- [The files](#files)
- [Limits](#limits)
- [FAQ](#faq)

## Make a report {#make}

Open **Reports** under Analytics in the sidebar and choose **New report**. The form asks for four things:

| Field | Choices |
|---|---|
| **Name** | Up to 60 characters |
| **File** | PDF for reading, CSV for a spreadsheet, JSON for another program |
| **How often** | Only when you ask, every day, every week, every two weeks, every month or every quarter |
| **Covering** | The last 7, 30 or 90 days, or the previous calendar month |

Choose **Create it**. The report starts as a **draft**, because there is nothing in it yet.

## What goes in {#sections}

A report is made of sections.

- **Add a headline section** puts in the clicks and the bio page views, day by day.
- **Add a section** after that puts in the referrers, which is where the clicks came from.

As soon as it has one section, a report with a schedule goes from **Draft** to **Scheduled**. Take the last section out and
it is a draft again. You cannot choose other figures for a section. For those, use the
[breakdowns](./analytics.md#breakdowns) or a [custom dashboard](./custom-dashboards.md).

## Look before you run it {#preview}

**What this run would say** shows the headline figures for the period you chose, beside the same figures for the period
before, with the change in percent. They are the figures of the [Analytics](./analytics.md) page, so the two agree.

## Run it {#run}

**Run it now** makes a file straight away, whatever the schedule says.

With a schedule, Trizlink makes the next file by itself, counted from the one before: a weekly report comes a week later.
You choose how often, and not the day or the hour.

## The files {#files}

Every run leaves a file, with the days it covers, its size and a **Download** button. You find the files of one report at
the foot of its page, and everybody's together under **Outputs**, newest first.

**A file never changes.** If you edit the report, the next file is different and the ones you have stay as they were. A
number you sent to somebody in March still says the same in June.

A run can fail. Then it is listed with the reason and a **Try again** button, and **Outputs** has a filter for those.

Deleting a report deletes its files too, so download what you want to keep first.

## Limits {#limits}

- **A report covers a whole workspace.** For one link, open its own analytics.
- **It goes back as far as your plan does.** A report over 90 days fits every plan. See
  [ranges and history](./analytics.md#ranges).
- **It holds totals, and never single visits.** Nobody can read a visitor out of it.
- **Name, file, schedule and period are fixed** once the report exists. To change one, make a new report.

## FAQ {#faq}

### Which file should I choose?

PDF for a person, CSV when you want to add the numbers up yourself, JSON when a program reads them.

### Who can make reports?

Everybody who can see analytics in the workspace, viewers included. See
[the four roles](./workspaces-and-teams.md#roles).

### Can I get every link with its clicks in one file?

Yes, from the Links list. [**Export**](./link-organization.md#export) gives you a CSV with one line for each link.

## Related

- [Analytics](./analytics.md)
- [Traffic alerts](./traffic-alerts.md)
- [Custom dashboards](./custom-dashboards.md)
- [Funnels and attribution](./funnels-and-attribution.md)
