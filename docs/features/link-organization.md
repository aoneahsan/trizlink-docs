---
title: Link organisation
description: "Folders, labels and collections do three different jobs in Trizlink. When to use each, how to change many links at once, and how to bring in 5,000 from a CSV."
sidebar_position: 6
keywords: [link folders, link labels, link collections, csv import, bulk import links, export links csv, filter links]
last_update:
  date: 2026-12-31
---

Trizlink keeps a workspace’s links findable with folders, labels and collections, which do three different jobs.
Search, filters, a CSV import and a CSV export work on top.

## On this page {#on-this-page}

- [Three ways to group links](#structures)
- [Search and filters](#search)
- [Changing many links at once](#many)
- [Importing a CSV](#import)
- [Exporting a CSV](#export)
- [Work that goes on without you](#background)
- [Who can organise](#permissions)
- [Limits](#limits)
- [FAQ](#faq)

## Three ways to group links {#structures}

All three are under **Labels & folders** in the sidebar.

| | What it is for | How many a link can have |
|---|---|---|
| **Folder** | Where a link lives | One, or none |
| **Label** | What a link is | One, or none |
| **Collection** | A set you put together by hand | As many as you like |

- **A folder is the shelf.** Use it for the split that really divides your work: a client, a campaign, a year.
- **A label cuts across folders.** `newsletter` can be on links in six of them. A label has one of four colours,
  accent, green, amber or grey, so you can spot it in a long list.
- **A collection is a shortlist**: a launch, a conference, one newsletter issue. A link in one stays in its folder.

A label and a collection can carry a short note, so the next person picks the right one.

**To put a link in its place,** choose **Organise** in its menu on the Links list. That sets the label and the folder,
and adds the link to a collection. The label and the folder are on the link’s own form too.

**To take a link out of a collection,** filter the list by that collection. The link’s menu then has **Take out of**
with the collection’s name.

Deleting any of the three never deletes a link. The links lose the folder or the label and keep working. A folder asks
you first. A label or a collection comes back with **Undo**, for eight seconds.

## Search and filters {#search}

The **Links** list shows 25 links at a time, or 50 if you prefer. Beside each link you see all its clicks so far, and a
small line with the last 14 days.

Search looks at the short address, the title and the destination. Four filters narrow the list, and each choice says how
many links it finds:

- **Status:** Active, Expires soon, Waiting for approval, Paused, Click budget spent, Expired, Declined, Taken down
- **Label,** or **No label**
- **Folder,** or **Not in a folder**
- **Collection**

Press a column’s heading to sort by it, and again to turn the order round. Hold Shift to sort by a second one.

Whatever you set is in the page’s own address. Bookmark it, or send it to somebody in your workspace, and they see
the same list.

## Changing many links at once {#many}

Tick the links, or tick the box in the heading for the whole page. **Select all** then takes everything your filters
find, up to the newest 1,000. A bar shows what you can do with them:

- **Organise:** one label, one folder or one collection for all of them. What you leave alone stays as it is.
- **Pause** and **Resume**
- **Duplicate,** up to 100 at once. A copy has the same settings and a code of its own.
- **Delete,** which asks first
- **Approve** and **Decline,** for an owner or an admin, when all of them wait for approval

One **Undo** takes back the whole change after a pause, a resume or a deletion. It stays for eight seconds. Closing the
tab doesn’t save what you deleted.

## Importing a CSV {#import}

Choose **Links → Bulk import** in the sidebar, or **Import a CSV** above the list. There are five steps, and only the last
one makes anything. Try it with a real file, and go back whenever you like.

1. **Choose a file.** No file yet? **Download the example** and put your own links in it.
2. **Map columns.** Trizlink guesses which of your columns is which, and you correct it.
3. **Check.** Every row that can’t come in is listed, with its number in your file and the reason.
4. **Preview.** You see the links, the new labels and the new folders before they exist.
5. **Import.** It runs by itself. You can leave the page.

**Until the last step your file stays in your browser.** Then its rows are sent, and a password is hashed before it
leaves your device.

Trizlink understands eight columns, and needs only the first:

| Column | What goes in it |
|---|---|
| `target_url` | Where the link goes, with `https://` in front. **Required** |
| `custom_code` | The end of the short address. Left out, you get six characters |
| `title` | The name you see in the list, up to 120 characters |
| `description` | A line about the link, up to 300 characters |
| `folder_id` | The name of a folder |
| `label_ids` | The name of a label. If there are several, the first one counts |
| `expires_at` | Its last day, as `YYYY-MM-DD` |
| `password` | A password for the link |

- **The first row has to name the columns.** The names can be your own. A column we have no use for is ignored.
- **Commas, semicolons and tabs all work.** Save the file as UTF-8, or letters such as é arrive wrong.
- **A folder or a label that doesn’t exist yet is made for you,** as long as the workspace has room for it.
- **A row we can’t import is left out,** and the rest come in. We never guess what a wrong row should have said.
- **A link that is here already stays as it is.** That is a row with the same code and the same destination.
- **One file holds up to 5,000 rows and 2 MB.** Split a bigger one.
- **There has to be room on your plan for every row.** If there is not, nothing is imported.

### After the import {#import-result}

You find it under [**Background tasks**](#background) for seven days, with the number of links it made and every row it
left out.

- **Download the result** gives you your file back, with the short address of each link and the reason beside each row
  that failed. Correct those rows and import the same file again. Passwords are not in it, so type one again for any row
  that says so.
- **Undo this import** deletes the links it made, except those somebody has followed since. The labels and folders
  stay. This can’t be taken back.

## Exporting a CSV {#export}

**Export**, above the Links list, gives you one file with every link your current filters match, not only the page
you are looking at. Everybody in the workspace can use it, on every plan. The file is made in the background and
downloads when it is ready.

It has the import’s eight columns first, so the file goes back in as it came out, and then the full short address,
the total clicks, the day the link was made and its status. The password column is there and always empty: Trizlink
keeps passwords in a form it cannot read back. One file holds up to 50,000 links.

## Work that goes on without you {#background}

An import, an export, a report and an AI draft keep going when you leave the page. Follow them under **Background
tasks**: it is below **Settings** in the sidebar, and in the menu behind your picture.

You can stop one there, try a failed one again, and download what it made for seven days. Five can run at the same time,
and you can start 60 in an hour.

## Who can organise {#permissions}

Whoever can edit links can make and rename folders, labels and collections, and import: owners, admins and members.
Deleting one is for owners and admins, like deleting a link. A viewer can search, filter and export. See
[what each role can do](./workspaces-and-teams.md#roles).

## Limits {#limits}

- **One label for each link.** If you need to say two things about a link, use a folder for one of them.
- **No folders inside folders.**
- **40 labels, 40 folders and 40 collections** in one workspace, on every plan. With more than that, you search the
  labels instead of the links.
- **A new destination is set link by link,** or through [the API](../developers/api.md).
- An imported link counts towards your plan like any other.

## FAQ {#faq}

### What is the difference between a folder and a label? {#what-is-the-difference-between-a-folder-and-a-label}

A folder is where a link lives. A label says what it is, whichever folder it is in. A link has one of each at most.

### Can a link have several labels? {#can-a-link-have-several-labels}

No. One label for each link.

### If I delete a folder, do I lose its links? {#if-i-delete-a-folder-do-i-lose-its-links}

No. They stay, without a folder. The same goes for a label.

### How do I put a link into a collection? {#how-do-i-put-a-link-into-a-collection}

Choose **Organise** in the link’s menu and pick the collection. For many links, tick them first and choose **Organise** in
the bar.

### Is my CSV uploaded anywhere? {#is-my-csv-uploaded-anywhere}

Not until the last step. Trizlink reads it in your browser, and sends the rows when you choose to import them. Passwords are
hashed before that.

### What happens to a row my file gets wrong? {#what-happens-to-a-row-my-file-gets-wrong}

It is left out, and the others come in. You see its number, and the reason, before you import and in the result afterwards.

### Can I undo an import? {#can-i-undo-an-import}

Yes, for seven days, under **Background tasks**. Links that somebody has followed since stay.

### I closed the page during an import. Is it lost? {#i-closed-the-page-during-an-import-is-it-lost}

No. It goes on by itself. Look under **Background tasks**.

### Can I import a file from another shortener? {#can-i-import-a-file-from-another-shortener}

Yes, if it is a CSV with a header row. You match its columns to ours on the second step.

### Can I import a file exported from the old version of Trizlink? {#can-i-import-a-file-exported-from-the-old-version-of-trizlink}

Yes. The column names are the same. The links of the old version were not carried over, so this is the way to bring
yours back.

### How big a file can I import? {#how-big-a-file-can-i-import}

5,000 rows and 2 MB.

## Related {#related}

- [Short links](./short-links.md)
- [Workspaces and teams](./workspaces-and-teams.md)
- [Analytics](./analytics.md)
- [The Trizlink API](../developers/api.md)
