---
title: Workspaces and teams
description: "A Trizlink workspace holds its own links, bio pages, domains and people. Four roles decide who may do what, on every plan. Teams and the audit log need Team."
sidebar_position: 8
keywords: [workspace, workspace roles, team members, permissions matrix, invite member, audit log, workspace settings]
last_update:
  date: 2027-01-01
---

A workspace holds its own links, bio pages, domains, people and click history, and everything you see in Trizlink
belongs to the one you are in. Switch, and the whole dashboard switches with you, so one client’s work and numbers
never mix with another’s.

## On this page {#on-this-page}

- [What a workspace holds](#what-it-owns)
- [What each role can do](#roles)
- [Inviting people](#inviting)
- [Workspace settings](#settings)
- [Teams](#teams)
- [The audit log](#audit)
- [Limits](#limits)
- [FAQ](#faq)

## What a workspace holds {#what-it-owns}

Short links, bio pages, folders, labels, collections, custom domains, pixels, UTM templates, webhook addresses,
widgets, social accounts, alerts, reports, and the clicks and views behind the analytics.

Your account owns the workspaces. The first one, **My Workspace**, is made when you sign in for the first time.
Make more under **Workspaces** in the sidebar: each one needs a name, and an address you can leave blank.

The list on that page says for each one what your role is, and how many people and bio pages are in it. **Switch** opens
another, and **You are here** marks the one that is open. The switcher at the top of the sidebar does the same from every
page.

The separation is not only on the screen. A request for a workspace you are not in comes back empty.

## What each role can do {#roles}

There are four, strongest first:

- **Owner**: everything, including deleting the workspace and handing it to somebody else.
- **Admin**: everything except those two and the plan.
- **Member**: creates and edits links, bio pages and posts. Cannot delete a link or a page, and cannot change people or
  settings.
- **Viewer**: reads links and analytics, and can set up dashboards, funnels, segments, alerts and reports. Changes no
  link, bio page, post, folder, person or setting.

| | Owner | Admin | Member | Viewer |
|---|---|---|---|---|
| Create links and bio pages | Yes | Yes | Yes | No |
| Edit links and pages anyone here made | Yes | Yes | Yes | No |
| Delete links and pages | Yes | Yes | No | No |
| See analytics | Yes | Yes | Yes | Yes |
| Invite, remove and change roles | Yes | Yes | No | No |
| Change workspace settings | Yes | Yes | No | No |
| Change the plan | Yes | No | No | No |

The same table is in the app, under **Members & teams → Permissions**, with your own column picked out. Some
things it does not spell out:

- **Folders, labels and collections** go with editing links, so a member makes and renames them. Only an owner or an
  admin deletes one.
- **Pixels, UTM templates, widgets and social posts** go with editing links too, and a member can also delete those.
- **Dashboards, funnels, segments, alerts and reports** go with seeing analytics, so everybody can make, change and
  delete them, a viewer included. The whole workspace shares them.
- **Custom domains, webhook addresses and connecting a social account** are for owners and admins. Anybody can make an
  access key, and only an owner’s or an admin’s key can change or delete anything.
- **The plan is the owner’s.** A workspace has the limits of its owner’s plan, whatever plan the others are on.

The server checks every one of these again when you press the button. A role cannot be talked round by a changed
page in a browser.

## Inviting people {#inviting}

Choose **Members & teams** in the sidebar, then **Invite someone**, type an email address and pick a role. They get an
email with a link, and nothing changes in your workspace until they accept.

- **An invitation lasts seven days.** After that it says **Expired**, and its link no longer works.
- **It works only for the address you wrote to.** Everybody signs in with Google, so that has to be the address of a
  Google account. Whoever is signed in with another one is told which address it was sent to, and **Sign in with another
  address** takes them there.
- **They need no Trizlink account first.** Accepting makes one.
- **It holds a seat** until it is answered or runs out.

Every invitation stays in the list under **Invitations**, with what became of it:

- **Waiting:** **Resend** sends a new link and starts the seven days over. **Revoke** stops the link at once, and
  **Undo** makes it work again.
- **Expired** or **Declined:** **Send again** sends a new one to the same address.

Give the lowest role that lets somebody do their job. A person who only wants the numbers is a viewer.

### Changing a role, removing somebody, leaving {#people}

You can change a role later, and it takes effect at once, even for somebody who is signed in. **Remove** takes
somebody out, and anybody but the owner can **Leave** by themselves. Each of these has an **Undo** for a few seconds.
**Search people** finds somebody by name or username.

## Workspace settings {#settings}

Open **Workspaces → Workspace settings**. Owners and admins can change these for everybody in the workspace:

| Section | What you decide there |
|---|---|
| **General** | The name people see in the switcher and on invitations, the workspace’s address, and a description that only the people in it see |
| **Links** | [Rules for every link](#link-rules) made here |
| **Analytics** | [How much of a visit is kept](./analytics.md#what-is-recorded), and for how long |
| **Security** | Which email addresses may join, and two-step sign-in for everybody |
| **Branding** | A logo, the small icon in the browser’s tab, and two colours |
| **Danger zone** | Handing the workspace to somebody else, or deleting it |

**Email domains that may join.** List `example.com`, and an address outside it is refused when you invite it, and again
when it accepts. The people already here stay. An empty list allows everybody.

**Everyone here must use two-step sign-in** is part of the **Team** plan, and you switch it on for your own account
first. Whoever doesn’t have it is asked to set it up before the workspace opens for them again.

**Branding** goes on what other people see: your bio pages, the pages that ask for a link’s password or say it has
stopped, and two emails, the invitation and the one that asks a visitor to confirm an address. The dashboard keeps the
look each person chose. **Custom CSS** for bio pages is part of the **Team** plan.

- **Logo:** PNG or SVG, up to 512 KB, and at least 240 × 240 pixels. Emails show a PNG and not an SVG.
- **Favicon,** the small icon in the browser’s tab: PNG or SVG, up to 64 KB, square, and at least 64 × 64 pixels.

**The danger zone is the owner’s.** You can hand the workspace to somebody who is already in it, and you stay in it as an
admin. Deleting it takes everything in it along: its short links stop working for everybody who has them, and its bio
pages go offline. The question before it says how many people lose access, and how many bio pages, open invitations and
custom domains go with it. That can’t be undone, so you type the workspace’s name first.

### Rules for links {#link-rules}

They hold for every link made or changed from now on, by hand, by import and through the API. The links you already have
stay as they are.

- **Let people choose their own short code.** Off, Trizlink makes every code.
- **The owner or an admin approves links before they go live.** A link that somebody else makes, or points somewhere new,
  opens nothing until one of them chooses **Approve** on the Links list. **Decline** tells whoever made it.
- **Allow password-protected links**
- **Allow links that expire,** on a date or after a number of clicks

## Teams {#teams}

A team is a named group of people inside a workspace, such as Design or Growth. It is there so that thirty names
stay readable. It changes nothing about what anybody may do, since that is on their role. Somebody can be in as
many teams as you like.

Teams are part of the **Team** plan.

## The audit log {#audit}

Choose **Workspaces** in the sidebar, then **Workspace audit log** under it. It shows who was added to what and when:
every change to people, teams, invitations and settings, and every link approved or declined, as it happens.

Each row says when, who, what happened and what changed, such as “Role changed, Member → Admin”. You can search it, show
only **People**, **Teams**, **Invitations**, **Links** or **Settings**, and look at seven days, thirty days or all of it.

- **Nothing is ever taken out.** Nobody can edit or delete a row, the owner included. The rows of somebody who deleted
  their account stay, without the name.
- **The name on a row comes from the signed-in session** on the server, so nobody can write under another name.
- **There is no export.** You read it here.

It is part of the **Team** plan, and owners and admins can read it. If your role is what keeps you out, the page
says that and does not try to sell you a plan.

## Limits {#limits}

| | Free | Pro | Team |
|---|---|---|---|
| Workspaces you own | 5 | 25 | 100 |
| People besides the owner, in each | 30 | 100 | One for each seat but yours, never under 30, up to 499 |
| Roles | Yes | Yes | Yes |
| Teams and the audit log | No | No | Yes |

- A link belongs to one workspace and cannot be moved. Decide on the workspaces before you make four hundred links.
- There are no custom roles.

## FAQ {#faq}

### Do I need a paid plan to work with other people? {#do-i-need-a-paid-plan-to-work-with-other-people}

No. Inviting people and giving them roles is on every plan. Free has room for 30 people besides you in each
workspace.

### What is the difference between a workspace and a team? {#what-is-the-difference-between-a-workspace-and-a-team}

A workspace holds links, pages and numbers. A team is a group of names inside one, and holds nothing.

### Can a link belong to two workspaces? {#can-a-link-belong-to-two-workspaces}

No. It stays in the one it was made in, so look at the switcher before you start.

### Who can see the audit log? {#who-can-see-the-audit-log}

Owners and admins of a workspace whose owner is on Team.

### Can I hand a workspace to somebody else? {#can-i-hand-a-workspace-to-somebody-else}

Yes, to somebody who is already in it, under **Workspace settings → Danger zone**. It is refused if they already
own as many workspaces as their plan allows.

### What happens to the links when I remove somebody? {#what-happens-to-the-links-when-i-remove-somebody}

Nothing. The links belong to the workspace and not to the person who made them.

### Why does my workspace ask for two-step sign-in? {#why-does-my-workspace-ask-for-two-step-sign-in}

Its owner or an admin asked everybody here to use it. Nothing is gone. Choose **Set up two-step sign-in**, and the
workspace opens again. See [Two-step sign-in](../developers/two-step-sign-in.md).

### What does “We have suspended this workspace” mean? {#suspended}

That we stopped every change in it. You can still look at everything, the clicks included, and its links and bio pages go on
working. If you think it is a mistake, choose **Write to us** in the box at the top of the page.

### The person I invited says the link has run out {#the-person-i-invited-says-the-link-has-run-out}

Open **Members & teams → Invitations** and choose **Send again** beside their address. The new link lasts seven days.

## Related {#related}

- [Bio pages](./link-in-bio.md)
- [Analytics](./analytics.md)
- [Link organisation](./link-organization.md)
- [Settings](../account/settings.md)
