---
title: Going live
description: "The checklist before a MemberPress site takes its first real member: hosting, license, payments, access, emails, caching, legal pages and a real purchase."
covers: [launch, go-live, checklist, shipping]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Going live

Say a site is ready only when every line below is checked. If one is missing, say which, and who has to do it (the owner, their host, or you).

## Hosting

- [ ] A real domain with HTTPS. `http://localhost` or a staging address can't take members.
- [ ] The server can make outgoing connections (gateways, license activation, email).
- [ ] Email arrives at a real inbox ([emails.md](emails.md)).
- [ ] Backups run, and one has been taken.
- [ ] A real server cron runs WP-Cron, so reminders go out on time ([emails.md](emails.md#reminders-need-a-working-cron)).

A sentence the owner can send their host: "Please put my WordPress site on my domain with HTTPS, allow outgoing internet connections from the server, set up outgoing email, run WP-Cron from a real cron job and turn on daily backups."

## MemberPress

- [ ] The license is active ([install-and-license.md](install-and-license.md)), entered by the owner.
- [ ] Currency, business name and address are set.
- [ ] Each membership shows the right price, interval and trial on its sign-up page ([memberships-and-pricing.md](memberships-and-pricing.md)).
- [ ] Thank You, Account and Login pages work and no rule covers Thank You, Account or Login ([pages.md](pages.md)).
- [ ] Every rule tested as a visitor, a non-member, a member and an expired member ([access-rules.md](access-rules.md)).
- [ ] Search, feeds, the REST API and any `llms.txt` copies show no closed content.

## Payments

- [ ] A gateway is connected and the sign-up page takes a test payment: no "payments aren't available" ([checkout-and-payments.md](checkout-and-payments.md)).
- [ ] The full test purchase passed ([test-mode.md](test-mode.md)).
- [ ] The gateway is switched to live mode.
- [ ] One real purchase at the lowest price went through, then Refund & Cancel if the owner wants, so nothing renews.

## Emails, caching, canceling

- [ ] Renewal and card-expiry reminders exist ([emails.md](emails.md)).
- [ ] Member pages, checkout and `/mepr` are left out of every cache ([page-caching.md](page-caching.md)).
- [ ] Members can cancel from the Account page ([canceling-and-refunds.md](canceling-and-refunds.md)).

## Pages and words

- [ ] Join page says what members get, the price, how renewal works and how to cancel.
- [ ] Terms, privacy policy and refund policy are published, in the owner's words.
- [ ] Tax: the owner has asked their accountant or tax adviser, and set MemberPress's tax settings to match ([checkout-and-payments.md](checkout-and-payments.md#tax-and-invoices)).
- [ ] UK members: the setup in [uk-rules.md](uk-rules.md) is done.
- [ ] No sample pages, sample posts or placeholder text left.

## Hand-over

Tell the owner what you set up, what you tested and what you did not, and where to find members and payments in the admin. For running the site from a chat afterwards, see [membership-mcp.md](membership-mcp.md).
