---
title: Intents
description: "Common goals on a MemberPress site (sell a membership, close a page, add a yearly plan, take a test payment, go live) mapped to short answers and the page to read."
covers: [intents, routing, memberships, access, payments, emails]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# What do you need to do?

Each entry gives the short answer and where to go deeper. Menu names are from MemberPress 1.14.5.

## Setting up

### Start a membership site from nothing
WordPress first (hosting with HTTPS, a theme), then MemberPress from the owner's zip, a membership, rules, a gateway, a test purchase. Ask the questions in [sites/index.md](sites/index.md), then follow the site's profile. [core/install-and-license.md](core/install-and-license.md)

### Install MemberPress
The owner gives you the zip from their memberpress.com account; it isn't in the WordPress.org directory. Upload it, activate, and the owner enters the license. [core/install-and-license.md](core/install-and-license.md)

## Memberships and prices

### Sell a monthly or yearly membership
**MemberPress > Products > Add New Product**, Billing Type Recurring, Interval monthly or yearly. [core/memberships-and-pricing.md](core/memberships-and-pricing.md)

### Offer a free trial
The membership's Trial Period: days and trial amount; one trial per member. [core/memberships-and-pricing.md](core/memberships-and-pricing.md)

### Sell lifetime access or a one-off course
Billing Type One-Time. For a payment plan, Recurring with Limit Payment Cycles. [core/memberships-and-pricing.md](core/memberships-and-pricing.md)

### Add a discount code
**MemberPress > Coupons**. Test it in test mode. [core/memberships-and-pricing.md](core/memberships-and-pricing.md#coupons)

## Access

### Close a page to non-members
A rule: **MemberPress > Rules > Add New**, the page, and the membership as a condition. Then test logged out and as a non-member. [core/access-rules.md](core/access-rules.md)

### Let a second membership into closed content
Add it as a condition on the existing rule. Don't add a second rule. [core/access-rules.md](core/access-rules.md#one-rule-per-item)

### Release lessons week by week
The rule's timed release (drip). [core/access-rules.md](core/access-rules.md#timed-release-drip-and-expiry)

### Let visitors read a few articles free
The PayWall. [sites/paid-content.md](sites/paid-content.md)

## Payments

### Connect Stripe or PayPal
**MemberPress > Settings > Payments**, the owner connects their own account. PayPal Standard stops taking new payments in January 2027. [core/checkout-and-payments.md](core/checkout-and-payments.md)

### Fix "payments aren't available" at sign-up
The membership sells through the cart and no gateway has **Enable for cart** ticked. Tick it, or make the membership a Standalone registration page. [core/checkout-and-payments.md](core/checkout-and-payments.md#the-cart-trap-a-sign-up-page-that-cant-take-money)

### Make a test purchase
Gateway in test mode, then the checklist. [core/test-mode.md](core/test-mode.md)

### Refund a payment
From the payment under **MemberPress > Transactions**, or at the gateway. It ends access at once; **Refund & Cancel** also stops the subscription. Partial refunds at the gateway. [core/canceling-and-refunds.md](core/canceling-and-refunds.md)

### Let members cancel
On by default, from the Account page. Keep it on. [core/canceling-and-refunds.md](core/canceling-and-refunds.md)

## Emails

### Remind members before they renew
**MemberPress > Reminders > Add New**, trigger **before Subscription Renews**. A new install has none. [core/emails.md](core/emails.md#reminders-to-add)

### Members aren't getting emails
Use an SMTP or email-delivery plugin and test a real inbox. Reminders also need a real server cron. [core/emails.md](core/emails.md)

## Launch and after

### Is it ready for my first member?
Only when every line of [core/going-live.md](core/going-live.md) is checked, including a test purchase and a real one.

### Members in the UK
New rules from January 1, 2027. Link the MemberPress docs; state no rules yourself. [core/uk-rules.md](core/uk-rules.md)

### Logins or checkout break with caching
Leave MemberPress's addresses and logged-in users out of every cache. [core/page-caching.md](core/page-caching.md)

### Connect MemberPress to another app or my own code
The Developer Tools add-on (REST API, webhooks) and the MemberPress SDK, server side only. [core/developers.md](core/developers.md)

### Ask about members and revenue from an AI chat
Membership MCP. [core/membership-mcp.md](core/membership-mcp.md)
