---
title: "Trizlink Calendar Feeds"
description: "See the days your Trizlink links expire in Google Calendar, Outlook or Apple Calendar. Each feed has one private address, reads only, and can be removed."
slug: /developers/calendar-feeds
sidebar_position: 6
keywords: [trizlink api, trizlink mcp, trizlink webhooks, access key]
---

# Calendar feeds

**The days your links expire, in the calendar you already use.**

1. Go to **Settings → Other apps → Calendar feed** and pick the workspace.
2. Tick what it shows: scheduled social posts, link expiry dates, or both.
3. **Make a feed** and copy its address.
4. Subscribe to that address: **From URL** in Google Calendar, **Subscribe from web** in Outlook, **New Calendar
   Subscription** in Apple Calendar.

No post can be scheduled today, because [sending posts is switched off](../features/social-media.md#not-live). With both
boxes ticked, the feed shows the expiry dates.

Your calendar decides how often it looks for changes. Google Calendar can take most of a day.

The address carries its own `tz_cal_` token, which only reads those dates and reaches nothing else. Whoever has the
address can read them, so treat it like a key. You can see it again within ten minutes of signing in. **Remove** stops
it at once, and the calendars using it stop updating.
