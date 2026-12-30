---
title: Membership community with MemberPress
description: "A paid or free-plus-paid community: what to ask, the pages, MemberPress memberships and rules, forums, moderation, and the launch checklist."
covers: [sites, community, forums, paid-community, moderation]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Membership community

People with a shared interest meet in a space the owner runs: discussions, member profiles, events and members-only content, paid with MemberPress. Visitors want to know **who's here, what members get, what it costs, and whether it's a friendly place.**

For the WordPress side (forums, profiles, groups), also read the WordPress guide's [membership community profile](https://github.com/WordPress/agent-guide/blob/trunk/guide/sites/membership-community.md).

## Ask the person first

1. Who is it for, and what will members do together?
2. Free, paid, or a free tier plus paid extras? What does each cost?
3. Forums, groups, a member directory, live calls, or a mix?
4. Who moderates, and what are the rules?
5. Anyone can join, or does the owner approve members?
6. Any members in the UK? ([core/uk-rules.md](../core/uk-rules.md))

## Pages

| Page | Purpose | Closed? |
|---|---|---|
| Home | Who it's for, what members get, Join button | Open |
| Join | Each plan, its price, what's included, how to cancel | Open |
| Community or Forums | The discussions | Members |
| Members | Directory | Members |
| Events | Calls and meetups | Open list, members' links closed |
| Code of conduct | Rules and how to report | Open |
| Account, Login, Thank You | MemberPress's pages ([core/pages.md](../core/pages.md)) | Never close with a rule |

## MemberPress setup

- **Memberships:** one per tier, for example Free (price 0) and Member (monthly and yearly). [core/memberships-and-pricing.md](../core/memberships-and-pricing.md)
- **Rules:** close the forum section, directory and members' pages by category, content type or Custom URI, with each paid tier as a condition. A free tier is a membership too, so "logged in" can be told apart from "paid". [core/access-rules.md](../core/access-rules.md)
- **Forums:** MemberPress rules can close a forum plugin's content type or addresses. Test a closed topic as a visitor, including the forum's search and feeds.
- **Emails:** welcome email with the code of conduct and where to start; renewal reminders. [core/emails.md](../core/emails.md)

## Common mistakes

- Registration open with no spam protection.
- A forum's own search or RSS showing closed topics.
- Page caching showing one member's view to others. [core/page-caching.md](../core/page-caching.md)
- Launching empty: seed the discussions and invite founding members first.
- No way to cancel, or to delete an account.

## Launch checklist

- [ ] Join, pay (test mode), post, reply and get notified, as a new member
- [ ] Closed areas tested as visitor, free member, paid member and expired member
- [ ] Code of conduct published; moderators named
- [ ] Everything in [core/going-live.md](../core/going-live.md)
