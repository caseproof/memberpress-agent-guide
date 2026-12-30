---
title: Association with MemberPress
description: "A professional or trade association: yearly dues, member types, a members-only resource library, a directory, events, renewals and governance pages."
covers: [sites, association, professional, trade, dues, renewals, directory]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Association

A professional, trade or alumni association that collects yearly dues and gives members resources, a directory, events and a voice. Visitors want to know **why join, who can, what it costs, and what members get.** Members want to **renew without fuss** and find resources fast.

## Ask the person first

1. Who can join? Are there member types (full, student, retired, corporate) with different dues?
2. Yearly dues on a fixed date for everyone, or a year from each member's join date?
3. Do members need approval before they're active?
4. What's members-only: documents, a directory, recordings, discounts on events?
5. Do employers pay for several staff at once?
6. Are there existing members to bring over, and how do they pay today?

## Pages

| Page | Purpose | Closed? |
|---|---|---|
| Home | Mission, member benefits, Join and Renew buttons | Open |
| Join | Member types, dues, what's included | Open |
| Membership benefits | The case for joining | Open |
| Resources | Library of documents, guides, recordings | Members |
| Member directory | Find other members | Members, or open with members' consent |
| Events | Conferences, meetings, webinars | Open list; members' prices or links closed |
| News | Announcements | Open, some posts members-only |
| About and governance | Board, bylaws, minutes, annual meeting | Open; minutes often members-only |
| Account, Login, Thank You | MemberPress's pages | Never close with a rule |

## MemberPress setup

- **Memberships:** one per member type, each **Recurring, yearly** at its dues. A one-time yearly payment that expires suits associations that don't want automatic renewal; ask. [core/memberships-and-pricing.md](../core/memberships-and-pricing.md)
- **Corporate members:** the **Corporate Accounts** add-on gives a business a **parent account** with any number of **sub-accounts** for its staff. Check the owner's plan includes it. Docs: [Corporate accounts](https://memberpress.com/docs/corporate-accounts/).
- **Rules:** close the Resources category and directory with every member type as a condition of one rule each. [core/access-rules.md](../core/access-rules.md)
- **Renewal reminders:** before renewal, and after expiry to invite members back. [core/emails.md](../core/emails.md)
- **Offline payments** (invoice, check) if members pay that way: on Growth and Scale plans. [core/checkout-and-payments.md](../core/checkout-and-payments.md)
- **Bringing members over:** the Importer add-on, tested on one member first. [core/developers.md](../core/developers.md#importing-data)

## Common mistakes

- Dues renewing on a date nobody expects. Say on the Join page when renewal happens and that members are reminded first.
- A directory that shows members' details without their consent.
- Documents uploaded to a closed page but reachable by their direct address.
- No grace for members who renew a few days late: decide with the owner what an expired member sees.

## Launch checklist

- [ ] Join and renew each member type in test mode
- [ ] Renewal and expiry reminders written and scheduled
- [ ] Resources and directory tested as a visitor, a member and an expired member
- [ ] Everything in [core/going-live.md](../core/going-live.md)
