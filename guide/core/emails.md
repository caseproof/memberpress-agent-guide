---
title: Emails and reminders
description: "Which MemberPress emails send by themselves, which must be added (renewal and card-expiry reminders), and making sure email arrives."
covers: [emails, reminders, renewal, failed-payment, receipts, smtp]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Emails and reminders

## Tell the owner this unasked

**A new install has no reminders** (checked on a fresh MemberPress 1.14.5 site). Add the ones below before launch. Without them, nobody is told their subscription is about to renew or their card is about to expire.

## What sends by itself

- **Payment receipt**, to the member and the owner.
- **Failed payment notice**, to the member and the owner. There is no separate reminder type for failed payments; this notice covers it.
- **Welcome email**, once per member. Each membership can have its own welcome email as well.
- **Cart orders** send their own receipt, refund and cancellation emails. The general welcome email is not sent for cart orders.

Look through **MemberPress > Settings > Emails** with the owner: on a new install every email there starts on; each can be turned off and its text edited. An email switched on later is not sent for things that already happened.

Docs: [Emails](https://memberpress.com/docs/emails/), [PDF invoice](https://memberpress.com/docs/memberpress-pdf-invoice-add-on/), [Cart overview](https://memberpress.com/docs/memberpress-cart-overview/).

## Reminders to add

**MemberPress > Reminders > Add New.** The triggers are: after member signs up, after member abandons signup, before and after subscription expires, before and after subscription renews, before subscription trial ends, and before and after credit card expires. Add at least:

| Reminder | Why |
|---|---|
| Before subscription renews | Fewer surprise charges, fewer disputes and refunds |
| Before credit card expires | Fewer failed renewals |
| After subscription expires | Invite them back |

Write each reminder's text in the owner's voice, with the amount, the date and how to cancel or update the card. For members in the UK, see [uk-rules.md](uk-rules.md).

Docs: [Creating a reminder](https://memberpress.com/docs/creating-reminders/).

## Reminders need a working cron

Reminders are sent by WP-Cron, which runs only when someone visits the site, so on a quiet site they can go out late. Set up a real server cron that runs WP-Cron every few minutes (for example `wp cron event run --due-now`), or ask the host to.

## Make sure email arrives

WordPress sends email through the server by default, which often lands in spam or never leaves. Use an SMTP or email-delivery plugin with the owner's mail service, send a test, and check a real inbox. Set the admin email under **Settings > General** to an address the owner reads. Without working email, receipts and password resets fail silently.
