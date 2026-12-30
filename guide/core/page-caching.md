---
title: Page caching
description: "Which MemberPress addresses and cookies to leave out of page caching and host caches, so logins, checkout and members' pages keep working."
covers: [caching, performance, cdn, host-cache, checkout]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Page caching

## Tell the owner this unasked

A page cache saves one copy of a page and shows it to everyone. On a membership site that can show one member's page to a visitor, show a visitor's "please log in" page to a member, or **stop payments from being processed**. Set it up before launch, in the caching plugin **and** in the host's own cache or CDN.

## Leave these out of the cache

| Address | Why |
|---|---|
| `/thank-you` | After purchase |
| `/account` | The member's own details |
| `/login` | Login form |
| `/register` | Every membership's sign-up page (`/register/...`) |
| `/unauthorized` | The non-member message |
| `/mepr` | MemberPress's own addresses, including payment notifications |
| The Cart and Cart Checkout pages | If the cart is on. Checkout pages should not be cached; use the pages chosen under **Settings > Pages**, at whatever address they have, as the checkout's can differ from `/checkout` (for example `/checkout-3`) |
| `/coaching` | With CoachKit |
| `/mpdl` | With the Downloads add-on |

If a page was renamed, use its new address.

## Logged-in members

Don't serve cached pages to logged-in users. Most caching plugins have a setting for it.

## Cookie

With the **PayWall** on, also leave out visitors who carry the `mp3pi141592pw` cookie, the cookie the PayWall uses. The MemberPress caching docs name it in their LiteSpeed steps.

## Check it

After setting the cache, test as a logged-out visitor and a member in two different browsers, then make a test purchase ([test-mode.md](test-mode.md)). Clear the cache after changing any rule.

Docs: [Caching plugins with MemberPress](https://memberpress.com/docs/how-to-set-up-popular-caching-plugins-with-memberpress/), [Optimize your MemberPress site](https://memberpress.com/docs/how-to-optimize-your-memberpress-site/).
