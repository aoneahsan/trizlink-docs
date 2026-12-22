---
title: Link organisation
description: "Folders, labels and collections do three different jobs in Trizlink. When to use each one, and how to bring in up to 5,000 links at a time from a CSV file."
sidebar_position: 6
keywords: [link folders, link labels, link collections, csv import, bulk import links, export links csv, filter links]
---

Trizlink keeps a workspace's links findable with folders, labels and collections, which do three different jobs.
Search, filters, a CSV import and a CSV export work on top.

## On this page

- [Three ways to group links](#structures)
- [Search and filters](#search)
- [Importing a CSV](#import)
- [Exporting a CSV](#export)
- [Who can organise](#permissions)
- [Limits](#limits)
- [FAQ](#faq)

## Three ways to group links {#structures}

All three are under **Labels & folders** in the sidebar.

| | What it is for | How many a link can have |
|---|---|---|
| **Folder** | Where a link lives | One, or none |
| **Label** | What a link is | One, or none |
| **Collection** | A set you put together by hand | None today, see below |

- **A folder is the shelf.** Use it for the split that really divides your work: a client, a campaign, a year.
- **A label cuts across folders.** `newsletter` can be on links in six of them. A label has one of four colours,
  accent, green, amber or grey, so you can spot it in a long list.
- **A collection is a shortlist**: a launch, a conference, one newsletter issue. You can make, rename and delete
  one. **Nothing in Trizlink can put a link into it today**, so use a folder or a label for that.

A label and a collection can carry a short note, so the next person picks the right one. You choose a link's folder
and label on the link's own form.

Deleting any of the three never deletes a link. The links lose the folder or the label and keep working.

## Search and filters {#search}

The **Links** list shows 25 links at a time, or 50 if you prefer. Search looks at the short address, the title and
the destination. You can narrow the list by status (active, expires soon, paused, click budget spent, expired), by
label and by folder, and sort it by its columns.

Whatever you set is in the page's own address. Bookmark it, or send it to somebody in your workspace, and they see
the same list.

## Importing a CSV {#import}

Choose **Links → Bulk import**. It takes five steps, and only the last one writes anything, so you can try it with a
real file and go back.

**The file is parsed in your browser and never uploaded.** There is nothing for a server to hold: the rows
become links through the ordinary create path, under the same permissions and the same plan limit as a link
you make by hand. An upload endpoint would be a second write path with its own authorisation to get wrong.

Trizlink understands eight columns, and needs only the first:

| Column | What goes in it |
|---|---|
| `target_url` | Where the link goes. **Required** |
| `custom_code` | The end of the short address. Left out, you get six characters |
| `title` | The name you see in the list |
| `description` | A line about the link |
| `folder_id` | The name of a folder you already have |
| `label_ids` | The name of a label you already have. The first one counts |
| `expires_at` | The day it stops working, as `YYYY-MM-DD` |
| `password` | A password for the link |

- **Your columns can have other names.** The second step guesses which is which, and you correct it. A column we
  have no use for is ignored.
- **The first row has to name the columns.**
- **A folder or a label that does not exist yet is not made for you.** The link comes in without it, so make them
  first.
- **One file holds up to 5,000 rows and 2 MB.** Split a bigger one.
- **There has to be room on your plan for every row.** If there is not, nothing is imported.

**A refused row is never silently repaired.** The check step names every problem with its line number in the
file and the value it read, because an importer that guesses produces links nobody asked for, which then have
to be found and deleted. A bad import of 400 links is not fun to undo, and the preview step exists so that it
does not happen.

## Exporting a CSV {#export}

**Export**, above the Links list, gives you one file with every link your current filters match, not only the page
you are looking at. Everybody in the workspace can use it, on every plan.

It has the import's eight columns first, so the file goes back in as it came out, and then the full short address,
the total clicks, the day the link was made and its status. The password column is there and always empty: Trizlink
keeps passwords in a form it cannot read back. One file holds up to 50,000 links.

## Who can organise {#permissions}

Whoever can edit links can make and rename folders, labels and collections: owners, admins and members. Deleting one
is for owners and admins, like deleting a link. See [what each role can do](./workspaces-and-teams.md#roles).

## Limits {#limits}

- **One label for each link.** If you need to say two things about a link, use a folder for one of them.
- **No folders inside folders.**
- **No changing many links at once.** You can select several and delete them. A new destination, folder or label is
  set link by link, or through [the API](../developers/api.md).
- An imported link counts towards your plan like any other.

## FAQ {#faq}

### What is the difference between a folder and a label?

A folder is where a link lives. A label says what it is, whichever folder it is in. A link has one of each at most.

### Can a link have several labels?

No. One label for each link.

### If I delete a folder, do I lose its links?

No. They stay, without a folder. The same goes for a label.

### Why is my collection empty?

Because nothing in Trizlink can put a link into one today. Folders and labels do work.

### Is my CSV uploaded anywhere?

No. It is parsed in your browser, and the rows are created through the ordinary link path. The file itself
never leaves the machine.

### What happens to a row my file gets wrong?

It is refused and named, with the line number and the value that failed. Nothing is guessed and nothing is
half-imported.

### Can I import a file from another shortener?

Yes, if it is a CSV with a header row. You match its columns to ours on the second step.

### Can I import a file exported from the old version of Trizlink?

Yes. The column names are the same. The links of the old version were not carried over, so this is the way to bring
yours back.

### How big a file can I import?

5,000 rows and 2 MB.

## Related

- [Short links](./short-links.md)
- [Workspaces and teams](./workspaces-and-teams.md)
- [Analytics](./analytics.md)
- [The Trizlink API](../developers/api.md)
