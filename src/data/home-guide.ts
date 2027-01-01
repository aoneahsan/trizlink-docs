/**
 * The docs home's added sections (2026-12-22, owner request in projects-finalization-record#4): setting up, the first
 * task, how the pieces fit, where things are, building on Trizlink, a troubleshooting map and a glossary.
 *
 * 🔴 WRITTEN FOR SOMEONE USING THE PRODUCT, not a copy of trizlink.com's home. Every statement comes from the feature
 * page it links to, and those pages are derived from `../trizlink/src`. The landing slots above these sections are
 * GATE-4 approved (2026-09-05) and are not touched here.
 */

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.trizlink.app';

/** A step, a topic or a map entry: a title, its text, and where to read more. */
export interface HomeItem {
  readonly title: string;
  readonly body: string;
  /** A docs path (`/features/…`) or an absolute URL. */
  readonly to?: string;
  /** A signed-in app path shown as code, never linked: a crawler following it would meet the sign-in wall. */
  readonly where?: string;
}

export const SETUP_LEDE =
  'Six things to do once, in this order. None of them costs anything, and the first two take a minute between them.';

export const SETUP: readonly HomeItem[] = [
  { title: 'Sign in with Google', to: '/getting-started/create-account', body: 'Open trizlink.com and press Continue with Google. Trizlink receives your name, email address and avatar from Google. There is no password to make, and the Free plan does not ask for a card.' },
  { title: 'Meet My Workspace', to: '/features/workspaces-and-teams', body: 'Trizlink creates My Workspace the moment your account exists. Rename it under Workspaces, then Workspace settings. If you work for more than one brand or client, make a workspace for each now, because a link belongs to one workspace and cannot be moved to another later.' },
  { title: 'Invite people with the lowest role that works', to: '/features/workspaces-and-teams', body: 'Owner, admin, member or viewer. A viewer reads links and analytics and can’t change a link: the server refuses it, whatever a page shows. An invitation is a link; whoever accepts it needs a Google account.' },
  { title: 'Turn on two-step sign-in', to: '/developers/two-step-sign-in', body: 'Settings, then Security. Scan the code with an authenticator app, type the six digits, and keep the ten recovery codes somewhere that is not your phone. Each one signs you in once.' },
  { title: 'Save a UTM template', to: '/features/tracking-and-utm', body: 'If you run campaigns, save your usual source, medium and campaign tags once, and pick the set when you make a link. A tag already written into a destination always wins over the template.' },
  { title: 'Add the Android app, if you want it', to: PLAY_URL, body: 'It is optional. It creates and checks links, shows the same numbers, and signs you in with a Google account your phone already has.' },
];

export const FIRST_TASK_LEDE =
  'A short link you can put on a poster is the smallest job that touches every part that matters: the code, the QR, the redirect and the row a visit writes.';

export const FIRST_TASK: readonly HomeItem[] = [
  { title: 'Paste the destination', to: '/features/short-links', body: 'Dashboard, Links, New link. The form has ten sections and only the first is required, so a destination alone makes a complete link.' },
  { title: 'Choose a code people can type', to: '/features/short-links', body: 'Leave it blank for six characters with 0, O, 1, l and I removed, or write your own. Codes are unique regardless of case, so a code someone reads aloud cannot be confused with a neighbour.' },
  { title: 'Pick the QR error-correction level', to: '/features/qr-codes', body: 'L, M, Q or H. M is the default. H survives more damage on a scuffed poster and makes the code denser. Download a PNG at 1,024 pixels for print, or an SVG for any size.' },
  { title: 'Decide whether scans count separately', to: '/features/qr-codes', body: 'Switch on Count scans separately before you download the code, and each visit from it is recorded as a scan. Traffic alerts, segments and attribution can tell those from other clicks.' },
  { title: 'Test it from a phone that is not signed in', to: '/features/short-links', body: 'Scan the code and follow it. You should land on the destination, or on the password page first if you set one. An expired link shows its expiry page, which is checked before the password.' },
  { title: 'Read the row your test wrote', to: '/features/analytics', body: 'Open the link’s analytics and reload. Your visit is in the breakdowns by country, device, referrer and browser. Analytics are read when the page opens, so nothing appears until you load it again.' },
];

export const CONCEPTS: readonly HomeItem[] = [
  { title: 'Account, workspace, team', to: '/features/workspaces-and-teams', body: 'Your account signs in and holds the plan. Workspaces hold the work: links, bio pages, domains, pixels, webhooks and the click rows behind every report. A team is a named group of members inside one workspace, on the Team plan, and it owns nothing of its own.' },
  { title: 'Short codes and slugs share one set of names', to: '/features/link-in-bio', body: 'trizlink.com/spring26 can be a short link or a bio page, never both. A name held by one is refused to the other, in both directions, because a bio page that quietly shadowed a live link would answer with the wrong page and no error.' },
  { title: 'Folders, labels and collections', to: '/features/link-organization', body: 'A folder holds a link: one folder per link, one level deep. A label cuts across folders, one per link. A collection is a set you put together by hand, and a link can be in as many as you like.' },
  { title: 'Tracked clicks and refused visits', to: '/features/analytics', body: 'A visit that redirects moves the link’s total. A visit stopped by a password, an expiry, a ceiling, a switched-off link or a sign-in still writes a row with that outcome. Past your monthly allowance nothing new is recorded, and every link keeps resolving.' },
  { title: 'Why a redirect is never cached', to: '/features/short-links', body: 'An ordinary short link answers with a 302 and tells the browser not to store it. You can change a destination at any time, and a stored permanent redirect would keep sending people to the old one.' },
  { title: 'What the browser is not trusted with', to: '/features/workspaces-and-teams', body: 'The buttons you see follow your role. Each change is checked once more on the server when you make it, and a click total is added up from the recorded clicks, so nobody can set one by hand, you included.' },
  { title: 'AI levels and your own key', to: '/features/ai-levels-and-voice', body: 'Spark, Pulse and Surge are levels, not model names. Each plan has a monthly allowance for AI requests and another for voice. Your own Anthropic or OpenAI key, added under Settings, lifts both on every plan, Free included.' },
];

export const APP_MAP: readonly HomeItem[] = [
  { title: 'Links', where: '/dashboard/links', body: 'Create, filter, change many at once and export as CSV. The importer at /dashboard/links/bulk-import takes up to 5,000 rows and 2 MB per file, and shows you every link before it makes one.' },
  { title: 'Bio pages', where: '/dashboard/bio', body: 'Drafts and published pages, each with a preview before you publish.' },
  { title: 'Analytics', where: '/dashboard/analytics', body: 'The overview with its four breakdowns, plus custom dashboards, funnels, reports and traffic alerts.' },
  { title: 'Social', where: '/dashboard/social', body: 'The composer, the queue, the calendar and connected accounts. Publishing is switched off.' },
  { title: 'Developers', where: '/dashboard/settings/other-apps', body: 'Access keys, assistants, webhooks and calendar feeds. Tracking pixels, widgets and tools are in the same group of the sidebar.' },
  { title: 'Workspaces', where: '/dashboard/workspaces', body: 'Each workspace’s settings and members, and its audit log on the Team plan.' },
  { title: 'Settings', where: '/dashboard/settings', body: 'Profile, Public profile, Account, Notifications, Security, Preferences and AI. Your plan and the Danger zone sit beside them.' },
  { title: 'Background tasks', where: '/dashboard/jobs', body: 'Imports, exports, reports and AI drafts that go on without you, with what they made, for seven days.' },
  { title: 'Referrals', where: '/dashboard/referrals', body: 'Your referral link, the points it has earned and any plan months, running or waiting.' },
];

export const BUILDING: readonly HomeItem[] = [
  { title: 'An access key and the API', to: '/developers/access-keys', body: 'Make a key inside a workspace and give it Read, Change or Delete. Owners and admins may grant all three; any other member may grant Read only, and the rule is checked again on every call.' },
  { title: 'An AI assistant over MCP', to: '/developers/assistants', body: 'Claude, ChatGPT, Claude Code or Cursor can work with a workspace after you approve the connection on a consent page. It carries the same Read, Change and Delete choices as a key.' },
  { title: 'Webhooks', to: '/developers/webhooks', body: 'Your server is told when something happens. Each delivery is signed under the Standard Webhooks scheme, so a forged one fails verification.' },
  { title: 'A calendar feed', to: '/developers/calendar-feeds', body: 'The days your links expire, in the calendar app you already use.' },
];

export const BUILDING_LIMITS =
  'The allowances per plan: Free has 5 access keys, 5,000 API requests a day, 3 webhook addresses, 3 assistant connections and 2 calendar feeds. Pro has 25, 50,000, 20, 10 and 10. Team has 50, 100,000, 40, 25 and 20.';

export const TROUBLE_LEDE =
  'Each line names what you see, the usual reason, and the page that explains it in full.';

export const TROUBLE: readonly HomeItem[] = [
  { title: 'A new link’s analytics page is empty', to: '/features/analytics', body: 'It has no history yet, and the page says so rather than drawing a row of zeroes. Reload after the first visit.' },
  { title: 'The numbers stopped rising', to: '/features/analytics', body: 'Check the month’s tracked-click allowance on your plan. Past it, new clicks are not recorded and every link keeps working.' },
  { title: 'Most referrers say Direct', to: '/features/analytics', body: 'Most clients send no referrer. Direct means none arrived, not that people typed the address.' },
  { title: 'The 365-day range is refused', to: '/features/analytics', body: 'Free keeps 90 days of history, Pro 365 and Team 730. Editing the address does not get round it.' },
  { title: 'A slug or a code is refused', to: '/features/link-in-bio', body: 'Short links and bio pages share one set of names, and a few words are kept for pages of our own. Pick another, or free the one you want first.' },
  { title: 'A new link opens nothing', to: '/features/workspaces-and-teams', body: 'Its workspace asks for approval, and an owner or an admin has not looked at it yet.' },
  { title: 'Visitors see an expiry page', to: '/features/short-links', body: 'The date passed or the click ceiling was reached. The link still exists; extend it or remove the ceiling.' },
  { title: 'Something of yours says Taken down', to: '/guides/faq#taken-down', body: 'Somebody reported it, and a person on our team found that it breaks the Terms of Service. You can answer the email about it, and we can put it back.' },
  { title: 'It says that no answer came back', to: '/guides/faq#no-answer', body: 'The connection broke off, so nobody knows yet whether it worked. Look whether the change is there before you try again.' },
  { title: 'A post did not go out', to: '/features/social-media', body: 'Publishing is built and switched off, so nothing goes out yet. What you wrote stays as a draft.' },
  { title: 'Your own domain answers nothing', to: '/features/custom-domains', body: 'Adding and verifying a domain works. Serving links from it is not switched on.' },
  { title: 'An address is missing from the list', to: '/features/link-in-bio#inbox', body: 'An email signup joins the list once the visitor has confirmed it. The link in their email works for seven days.' },
  { title: 'The audit log is locked', to: '/features/workspaces-and-teams', body: 'It needs the Team plan and a role that may change settings. The message says which of the two is missing.' },
  { title: 'An invitation does not let you in', to: '/features/workspaces-and-teams#inviting', body: 'It works for seven days, and only for the address it was sent to. The page says which of the two it is, and has a button to sign in with the other address.' },
  { title: 'AI says it is resting', to: '/features/ai-levels-and-voice', body: 'Our AI credit ran low for a while, and nothing is counted while it rests. A paid plan falls back to a paid key and carries on; Free waits for the time shown.' },
  { title: 'An import row was refused', to: '/features/link-organization', body: 'The check step names the line and the reason. Nothing is repaired by guessing, so correct the row in your file and choose the file again.' },
  { title: 'The Android app asks which Google account to use', to: '/getting-started/create-account', body: 'That is the sign-in. Choose the account you use on the web. A different one opens a Trizlink of its own, with nothing in it.' },
  { title: 'Your server rejects a webhook', to: '/developers/webhooks', body: 'Verify the signature against the raw body exactly as it arrived, and check your server’s clock: a delivery with an old timestamp fails verification.' },
];

export const GLOSSARY: readonly HomeItem[] = [
  { title: 'Account', body: 'You, signed in with Google. The plan belongs to the account, not to a workspace.' },
  { title: 'Workspace', body: 'A tenant that owns links, bio pages, domains, pixels, webhooks and click rows. Rows from one never appear in another.' },
  { title: 'Role', body: 'Owner, admin, member or viewer, set per workspace. Roles are on every plan.' },
  { title: 'Capability', body: 'One of seven permissions the server checks, such as canEditLinks or canManageBilling. A role is a bundle of them.' },
  { title: 'Team', body: 'A named group of members inside a workspace. Part of the Team plan.' },
  { title: 'Seat', body: 'One person on the Team plan, the owner included. Team starts at three.' },
  { title: 'Short code', body: 'The part of a short link after trizlink.com/, generated or chosen.' },
  { title: 'Destination', body: 'Where a short link sends people. Editable at any time without changing the link.' },
  { title: 'Slug', body: 'The name in a bio page’s address, from the same pool of names as short codes.' },
  { title: 'Layout', body: 'Minimal, Portfolio or Spotlight: the arrangement of a bio page, not its colours.' },
  { title: 'Block', body: 'One of fifteen kinds of piece a bio page is built from.' },
  { title: 'Folder, label, collection', body: 'Where a link lives, the tag that cuts across folders, and a set you put together by hand.' },
  { title: 'UTM template', body: 'A saved set of campaign tags that fills in a link for you.' },
  { title: 'Pixel', body: 'A built-in provider’s tracking tag, attached per link. A link with one answers with a brief page so the tag can load.' },
  { title: 'Tracked click', body: 'A visit Trizlink records and reports on. Your plan sets how many a month.' },
  { title: 'Outcome', body: 'What happened to a visit: redirected, or stopped by a password, an expiry, a ceiling, a switched-off link or a sign-in.' },
  { title: 'Variant', body: 'One destination in an A/B split. A returning visitor keeps the one they got.' },
  { title: 'Widget', body: 'An inline block, button, popup or QR code you paste into a site you own.' },
  { title: 'Access key', body: 'The credential a script of yours uses to call api.trizlink.com/v1.' },
  { title: 'AI level', body: 'Spark, Pulse or Surge: how much thinking one AI request gets.' },
];

export const MOVING_LEDE =
  'Most people arrive with links that already live somewhere else. The importer takes the ones that still matter; the ones already printed stay where they are.';

export const MOVING: readonly HomeItem[] = [
  { title: 'Export from the old tool first', to: '/compare', body: 'Check whether your current plan there can export at all. Some only allow it on a higher tier. Without an export, copy out by hand the links that still get clicked and let the dead ones go.' },
  { title: 'Match your columns to ours', to: '/features/link-organization', body: 'The importer guesses which of your columns is which, and you correct it. It reads eight in all, and only the one with the long address is required. Split anything over 5,000 rows or 2 MB into several files.' },
  { title: 'Expect a few codes to bounce', to: '/features/link-organization', body: 'Codes are unique across all of Trizlink and compared without case, so a code somebody else already holds cannot be yours. The check step lists every refused row by its line number before anything is written.' },
  { title: 'Leave printed codes where they point', to: '/features/qr-codes', body: 'A QR code on a box or a card still points at the old shortener, and nothing on this side can redirect it. Use Trizlink codes for whatever you print next.' },
];

export const DATA_LEDE =
  'What leaves with you, what never existed to leave, and how deletion runs.';

export const DATA: readonly HomeItem[] = [
  { title: 'Links as a CSV, any time', to: '/features/link-organization', body: 'The Links list exports whatever your current filters match, in the importer’s own columns, so a file goes back in exactly as it came out. This works on every plan, Free included.' },
  { title: 'Everything on the account', to: '/about/privacy-and-data', body: 'Settings, then Danger zone, exports what your account holds, including the transcripts and proposals from voice recordings. Visits are not in the file.' },
  { title: 'No visitor IP addresses to hand over', to: '/features/analytics', body: 'A click row keeps a salted hash to tell a returning visitor from a new one, and the salt is a server secret. There is no address column to export, leak or reverse.' },
  { title: 'Deletion is scheduled, with 30 days to change your mind', to: '/getting-started/create-account', body: 'Request it under Danger zone. Nothing is removed during the 30 days, and the page shows what deletion will take, counted from your own data, before you confirm.' },
];

export const PRINTED_LEDE =
  'A printed code cannot be edited once it is on paper, so the link behind it carries the weight. Three habits keep it working.';

export const PRINTED: readonly HomeItem[] = [
  { title: 'Change the destination, never the link', to: '/features/short-links', body: 'When the page a poster points at moves, edit the link’s destination. The code on the poster stays right, because the redirect is asked fresh on every scan.' },
  { title: 'End a campaign with an expiry message', to: '/features/short-links', body: 'Set an expiry date and write the message people see after it: the sale is over, and here is where to go instead. An expired link is kept, so you can extend it if the poster stays up longer than planned.' },
  { title: 'Do not delete a link that is still on paper', to: '/features/qr-codes', body: 'A deleted link leaves every printed copy pointing at nothing. Pause it instead. Whoever scans the code then reads that the link is switched off, and Resume brings it back.' },
];
