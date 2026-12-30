---
title: Club with MemberPress
description: "A sports, hobby or social club: yearly or seasonal membership, family memberships, members' news and documents, events, and renewal reminders."
covers: [sites, club, sports-club, hobby, family, season, events]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Club

A sports, hobby or social club: members pay a yearly or seasonal fee, get news, a calendar, documents and sometimes bookings. Visitors want to know **what the club does, when and where, and how to join.** Members want the **calendar and news** first.

## Ask the person first

1. Yearly, seasonal, or monthly fees? Different rates (adult, junior, family, social)?
2. Does everyone renew on the same date (the season start)?
3. Family memberships: one payment covering several people with their own logins?
4. What's members-only: fixtures, documents, photos, a forum, booking?
5. Who updates the site, and how comfortable are they with WordPress?
6. Volunteers run most clubs: who will answer members' questions about payments?

## Pages

| Page | Purpose | Closed? |
|---|---|---|
| Home | What the club does, next events, Join button | Open |
| Join | Membership types and fees, what's included | Open |
| Events or Fixtures | Calendar | Open, or members' details closed |
| News | Updates | Open, some members-only |
| Members' area | Documents, minutes, photos, contacts | Members |
| Committee | Who runs the club, how to contact | Open |
| Code of conduct, safeguarding | Rules and who to contact | Open |
| Account, Login, Thank You | MemberPress's pages | Never close with a rule |

## MemberPress setup

- **Memberships:** one per membership type. For a season with a fixed start, a one-time payment whose access expires at the season's end is often simpler than a recurring plan that renews on each member's join date; ask which the owner wants. [core/memberships-and-pricing.md](../core/memberships-and-pricing.md)
- **Family memberships:** the **Corporate Accounts** add-on gives one payer a **parent account** with **sub-accounts** for each family member; check the owner's plan includes it. Otherwise sell a family membership to one login.
- **Rules:** one rule for the members' area with every membership type as a condition. [core/access-rules.md](../core/access-rules.md)
- **Reminders:** before the season renews, and after expiry. [core/emails.md](../core/emails.md)
- **Events:** an events plugin for the calendar; MemberPress rules can close event pages or links for members.

## Common mistakes

- Juniors' details on open pages. Keep children's names and photos in the members' area, with the parents' consent.
- Fees on the Join page that don't match the memberships' prices.
- Nobody at the club knows how to find a member's payment: show the committee **MemberPress > Members** and **Transactions** at hand-over.

## Launch checklist

- [ ] Join each membership type in test mode
- [ ] Members' area tested as a visitor, a member and an expired member
- [ ] Season renewal and reminder dates agreed and set
- [ ] Everything in [core/going-live.md](../core/going-live.md)
