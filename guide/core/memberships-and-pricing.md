---
title: Memberships and pricing
description: "Create a membership plan: price, recurring or one-time billing, interval, trial, payment limits, and how several plans fit together."
covers: [memberships, products, pricing, recurring, one-time, trial, groups, upgrades]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Memberships and pricing

A membership is what a member buys. MemberPress's menu calls them **Products** (older versions said Memberships).

## Ask the person first

1. What do members get, and is there more than one level?
2. What does each cost, in which currency?
3. Recurring (monthly, yearly) or one payment?
4. A free trial or a cheaper first period?
5. Should access end after a set number of payments, or run until canceled?
6. Can members move between levels (upgrade, downgrade)?

## Create one

**MemberPress > Products > Add New Product.** A title is required. Then the **Membership Terms** box. A new product starts at **One-Time**: switch Billing Type to Recurring for a plan that renews.

| Field | Choices |
|---|---|
| Price | The amount per payment |
| Billing Type | Recurring or One-Time |
| Interval | Weekly, monthly, every 3 or 6 months, yearly, or custom |
| Trial Period | Number of days and the trial amount; one trial per member |
| Limit Payment Cycles | Stop after a set number of payments |

How long access lasts: a **One-Time** membership has an **Access** setting: **Lifetime**, **Expire** (after a number of days, weeks, months or years) or **Fixed Expire** (a set date, whoever joined when). A **Recurring** membership can't have a fixed end date; with a payment limit, it can keep access after the last payment or let it expire.

Tick **Standalone registration page**, whatever the gateway, so the membership has its own working sign-up page at `/register/<slug>/`. Without it, a new install sells the membership through the cart, which takes payments only once a gateway has **Enable for cart** ticked ([checkout-and-payments.md](checkout-and-payments.md#the-cart-trap-a-sign-up-page-that-cant-take-money)). Then publish it.

Docs: [Creating memberships](https://memberpress.com/docs/creating-memberships/), [Membership terms](https://memberpress.com/docs/membership-terms-overview/), [Case examples](https://memberpress.com/docs/membership-terms-case-examples/).

## The store currency and business details

Set the currency under **MemberPress > Settings > General** (Currency Code and Currency Symbol), and the business address under **Settings > Info**, before the first plan goes on sale. Receipts and tax rates use them.

## Several plans

- **Monthly and yearly of the same thing:** two memberships. Let one rule admit both ([access-rules.md](access-rules.md)).
- **Levels (Basic, Pro):** one membership per level. Add each higher level as a condition on the lower level's rules too, so it gets everything below it.
- **Moving between levels:** MemberPress **Groups** put related memberships together, and members switch between them with the **Change Plan** pop-up, instead of holding two. Docs: [Creating groups](https://memberpress.com/docs/creating-groups/).

## Coupons

**MemberPress > Coupons > Add New Coupon** makes a discount code: a percentage or a fixed amount, on one-time or recurring payments, for one or more memberships. Publish it, then test it in test mode like any other purchase. Docs: [Creating a coupon](https://memberpress.com/docs/creating-a-coupon/).

## Check it

Open the sign-up page logged out. The price, interval and trial shown must match what the person asked for, written in words they'd use ("$15 a month until canceled").
