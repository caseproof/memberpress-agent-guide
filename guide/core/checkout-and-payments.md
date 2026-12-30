---
title: Checkout and payments
description: "Connect a payment gateway, which gateways each plan includes, the cart trap that leaves a sign-up page unable to take money, and PayPal Standard ending in January 2027."
covers: [payments, gateways, stripe, paypal, square, authorize-net, offline, cart, checkout]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Checkout and payments

MemberPress takes payments through a gateway the owner connects: **MemberPress > Settings > Payments**. The owner needs their own account with the gateway, which asks for their identity and bank details. They connect it themselves; never ask for keys.

## Which gateways, on which plan

| Gateway | MemberPress plans |
|---|---|
| Stripe | All. On Launch, MemberPress takes an extra fee per transaction. |
| PayPal Complete Payments | Launch, Growth, Scale |
| PayPal Standard, Square | Growth, Scale |
| Offline (pay by check or transfer) | Growth, Scale |
| Authorize.net | Scale |

Docs: [Choosing your gateways](https://memberpress.com/docs/choosing-your-gateways/), [Payments](https://memberpress.com/docs/memberpress-payments/), [Getting started](https://memberpress.com/docs/getting-started-with-memberpress/). Plans and prices change: check the live pages.

**PayPal Standard stops taking new payments in January 2027.** For new members, add PayPal Complete Payments. Keep PayPal Standard active but hidden from registration forms, so existing subscriptions keep renewing; don't delete it. Docs: [PayPal Standard](https://memberpress.com/docs/paypal-standard/), [Connect PayPal Complete Payments](https://memberpress.com/docs/connect-paypal-complete-payments-to-memberpress/).

## The cart trap: a sign-up page that can't take money

On a new install the **cart is on**, and a new membership **sells through the cart** by default. Checkout through the cart offers only gateways with **Enable for cart** ticked, and that box is **off by default**. Only Stripe and Offline can be used in the cart. Until one is ticked, the buyer sees that payments aren't available, and nobody can join.

Fix it one of two ways:

1. **Keep the cart:** open the gateway under **Settings > Payments** and tick **Enable for cart**.
2. **No cart:** on the membership, tick **Standalone registration page**, so it sells on its own `/register/<slug>/` page. PayPal, Square and Authorize.net work only there.

Then prove it with a test purchase ([test-mode.md](test-mode.md)). A membership that exists is not a membership that can be bought.

Docs: [Payments tab](https://memberpress.com/docs/payments/), [Cart overview](https://memberpress.com/docs/memberpress-cart-overview/), [Getting started](https://memberpress.com/docs/getting-started-with-memberpress/).

## What the server needs

- **HTTPS.** Stripe's live mode can't be turned on without SSL.
- **Outgoing internet access**, to reach the gateway (for example `api.stripe.com`). Some local and locked-down servers have none; then no gateway works.
- **Working email** for receipts ([emails.md](emails.md)).

If any of these is missing, say so plainly and give the owner a sentence to send their host.

## Tax and invoices

Tell the owner unasked: whether to charge tax, and how much, depends on where they and their members are. **Don't state any tax rule yourself.** Point the owner to their own accountant or tax adviser, and to the MemberPress docs for the settings:

- [Taxes in MemberPress](https://memberpress.com/docs/taxes/)
- [Setting up VAT](https://memberpress.com/docs/setting-up-vat-taxes/)
- [Using Stripe Tax with MemberPress](https://memberpress.com/docs/using-stripe-tax-with-memberpress/)
- [Using TaxJar with MemberPress](https://memberpress.com/docs/using-taxjar-with-memberpress/)

The business address under **Settings > Info** is used for tax rates. A PDF invoice add-on adds invoices to receipts.
