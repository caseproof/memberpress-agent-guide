---
title: Canceling and refunds
description: "How members cancel their own subscriptions, what happens to their access, gateways that can't cancel from the site, and how refunds work."
covers: [cancel, cancellation, refunds, account-page, subscriptions]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Canceling and refunds

## Members cancel themselves

- The member clicks **Cancel** on the **Account** page, **Subscriptions** tab.
- Access stays until the end of the period they paid for, then ends.
- The setting is **Allow Members to Cancel their own subscriptions** under **MemberPress > Settings > Account**. It is on by default. Keep it on unless the owner decides otherwise.
- Some gateways can't cancel from the site; then the Cancel link is hidden and the member cancels with the gateway. PayPal Standard needs its Advanced Mode set up first.

Docs: [Account tab](https://memberpress.com/docs/account/), [Canceling subscriptions](https://memberpress.com/docs/canceling-subscriptions/).

## The owner cancels for a member

**MemberPress > Subscriptions**, find the subscription, and click **Cancel**. That stops future payments; it does not refund past ones. **Never use Delete to stop a subscription:** it removes the record and the member's access, but the payment service can go on charging. Cancel first.

## Refunds

- A refund is made from the payment under **MemberPress > Transactions**, or from **MemberPress > Subscriptions > View Txns**, for gateways that support it; otherwise in the gateway's own dashboard. A refund can't be undone. The buttons are **Refund**, and **Refund & Cancel**, which also cancels the subscription.
- MemberPress refunds whole payments. A partial refund is made by hand at the gateway. Cart orders are refunded item by item under **Orders**.
- **A refund ends the member's access at once.** It does not stop the subscription: use **Refund & Cancel**, or cancel the subscription too, or the next payment is still taken.
- Write the refund policy on the Join page and in the terms, in the owner's words. Don't invent a policy.

## Test it

In test mode, buy, cancel from the Account page, and check: no further payment is scheduled, access lasts to the end of the period, and the cancellation email arrives. Then refund a test payment and check the member's access and the refund email.

For members in the UK, see [uk-rules.md](uk-rules.md).
