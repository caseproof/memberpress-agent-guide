---
title: Paid content and newsletters with MemberPress
description: "A paid publication or newsletter: free and paid posts, a metered paywall, monthly and yearly plans, and email."
covers: [sites, paid-content, newsletter, publication, paywall, subscriptions]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Paid content and newsletters

A writer, publication or expert sells access to articles, videos or a newsletter. Visitors want to **read enough to trust it, then see what paying gets them.** Subscribers want the **newest pieces** and an easy way to read them.

## Ask the person first

1. What's free and what's paid? Every post paid, or some?
2. Should visitors get a few free articles first (a metered paywall)?
3. Monthly, yearly, or both? A cheaper yearly price?
4. Is the newsletter sent by email, and with which email service?
5. Is there an archive of existing posts to put behind the paywall?

## Pages

| Page | Purpose | Closed? |
|---|---|---|
| Home | Latest pieces, what subscribers get, Subscribe button | Open |
| Subscribe | Plans and prices | Open |
| Articles | Posts | Free or paid by category |
| Archive | Past issues | Paid |
| About | The writer | Open |
| Account, Login, Thank You | MemberPress's pages | Never close with a rule |

## MemberPress setup

- **Memberships:** a monthly and a yearly membership. [core/memberships-and-pricing.md](../core/memberships-and-pricing.md)
- **Rules:** close a "Paid" category, with both memberships as conditions on one rule, so each new paid post is closed by putting it in the category. Show an excerpt to visitors so they see what they're missing. [core/access-rules.md](../core/access-rules.md)
- **PayWall:** **Settings > General > Enable PayWall** lets visitors read a set number of closed pieces free. It is off by default and not on the Launch plan. With it on, leave the `mp3pi141592pw` cookie out of page caching. [core/page-caching.md](../core/page-caching.md)
- **Newsletter:** send through an email service, and keep its subscriber list in step with paying members (an integration add-on or the service's own connection). Check what the owner's plan includes.
- **Feeds:** check that the site's RSS feed doesn't carry the full text of paid posts. [core/access-rules.md](../core/access-rules.md#leaks-to-check)

## Common mistakes

- Paid posts published without the Paid category, and so open to everyone.
- Full paid text in the RSS feed or a newsletter archive page.
- The yearly plan's saving not shown on the Subscribe page.

## Launch checklist

- [ ] Subscribe monthly and yearly in test mode
- [ ] A paid post tested as a visitor, a subscriber and a lapsed subscriber, and in the feed
- [ ] The newsletter reaches a new subscriber and stops for a canceled one
- [ ] Everything in [core/going-live.md](../core/going-live.md)
