---
title: Test mode and a test purchase
description: "Run a full test purchase before anyone pays: Stripe's test mode, PayPal's sandbox, what to check, and how to switch to live."
covers: [testing, test-mode, sandbox, stripe, paypal, test-purchase]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Test mode and a test purchase

Adding a member by hand proves the rules work. Only a test purchase proves someone can pay. Do both.

## Turn test mode on

- **Stripe:** the gateway at **MemberPress > Settings > Payments** has a **Test Mode** box, off on a new install. Tick it while testing; untick it to go live. It can't be unticked on a site without SSL, and the Stripe account must be verified for live use before it will connect. Docs: [Stripe](https://memberpress.com/docs/stripe/).
- **PayPal Complete Payments:** no box. The gateway has separate **Sandbox** and **Production** connections; go live by connecting the live Business account under Production **and unticking "Use PayPal Sandbox"**. The sandbox needs a PayPal Developer account and test accounts. Docs: [PayPal sandbox with MemberPress](https://memberpress.com/docs/paypal-complete-payments-sandbox-with-memberpress/).
- **PayPal Standard:** put live details in the test gateway when done, or add a second, live gateway and hide the test one on every membership. Docs: [PayPal sandbox](https://memberpress.com/docs/paypal-sandbox/). New members can't pay with PayPal Standard from January 2027 ([checkout-and-payments.md](checkout-and-payments.md)).

Test card numbers come from each gateway's own docs; the MemberPress testing page links them for Stripe, PayPal, Square and Authorize.net. To see the site as a member, create a test user by hand or use a user-switching plugin. Docs: [How to test in MemberPress](https://memberpress.com/docs/how-to-test-in-memberpress/).

## The test purchase

In a private browser window, logged out, as a new person:

- [ ] Open the Join link from the site's own menu, not from the admin.
- [ ] The price, interval and trial shown are the ones the owner asked for.
- [ ] Pay with a test card. The payment goes through, with no "payments aren't available" message (if it appears, see the cart trap in [checkout-and-payments.md](checkout-and-payments.md)).
- [ ] The Thank You page shows.
- [ ] The receipt and welcome emails arrive, at a real inbox ([emails.md](emails.md)).
- [ ] The new member can open the members' content, and a logged-out visitor still can't.
- [ ] The payment shows under **MemberPress > Transactions**, and the subscription under **Subscriptions**.
- [ ] The member can cancel from the Account page ([canceling-and-refunds.md](canceling-and-refunds.md)), and keeps access until the paid period ends.
- [ ] A declined test card shows a clear error and gives no access.

Run it once for each gateway and each kind of plan (monthly, yearly, one-time, with a trial).

## After the test

Cancel the test members' subscriptions first, then delete the test members and their payments, or mark them clearly. Tell the owner which steps were tested and which were not (renewal can't be seen until the next billing date, unless the gateway's test tools can move time).

## Going live

Switch the gateway to live mode ([going-live.md](going-live.md)) and make one real purchase with a real card at the lowest price, then use Refund & Cancel on it if the owner wants, so nothing renews.
