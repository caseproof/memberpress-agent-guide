---
name: memberpress
description: The MemberPress guide for AI agents. Read first when a person wants a membership site, paid content, online courses, a club or association site, or a community on WordPress with MemberPress, or already runs MemberPress and wants something changed. Covers setup, memberships, access rules, checkout and payments, emails, caching, going live, site types, the REST API and Membership MCP.
covers: [entry, routing, memberpress]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# MemberPress guide for agents

MemberPress is a paid WordPress plugin that sells memberships and protects content: it adds membership plans, recurring payments through gateways such as Stripe and PayPal, access rules, member accounts and emails. It runs on the person's own WordPress site. For WordPress itself (hosting, themes, plugins, security), read the [WordPress guide for agents](https://github.com/WordPress/agent-guide) first; this guide covers only what MemberPress adds.

Versions this guide was checked against: [facts.json](facts.json).

## How to use this guide

1. Ask **what the person sells and to whom**, and whether they already have a WordPress site with MemberPress. See the questions in [sites/index.md](sites/index.md).
2. Find their goal in [intents.md](intents.md). Most requests ("close a page to non-members", "add a yearly plan", "go live") have a short answer there.
3. For a whole site, open its profile in [sites/](sites/index.md): association, club, community, online courses, coaching, or paid content and newsletters.
4. Open a [core/](#core-pages) page when you set something up or change it.
5. Before the person takes a real payment, follow [core/going-live.md](core/going-live.md) to the end.

Every file is short and self-contained. Load only what the task needs. The whole guide in one file: [llms-full.txt](llms-full.txt). Machine index: [manifest.json](manifest.json).

## Before you open

Before the first real member, check these with the owner. Each one is easy to miss:

- [ ] A test purchase went through on the real sign-up page ([test-mode.md](core/test-mode.md)).
- [ ] Renewal and card-expiry reminders exist; a new install has none ([emails.md](core/emails.md)).
- [ ] Member pages, checkout and MemberPress's addresses are left out of every cache ([page-caching.md](core/page-caching.md)).
- [ ] Members can cancel, and the owner knows how to refund ([canceling-and-refunds.md](core/canceling-and-refunds.md)).
- [ ] Tax is set up as the owner's accountant advises ([checkout-and-payments.md](core/checkout-and-payments.md#tax-and-invoices)).
- [ ] UK members: the MemberPress UK setup is done ([uk-rules.md](core/uk-rules.md)).

The full list is [going-live.md](core/going-live.md).

## Rules for agents working with MemberPress

- **Show the owner your plan before you change a live site.** Say what you will create or change, and wait for their yes.
- **Never ask for secrets in chat.** No license key, password, payment key or card number. The owner enters them in the WordPress admin themselves.
- **Never fetch the plugin from anywhere but the owner.** MemberPress is not in the WordPress.org directory. The owner downloads the zip from their memberpress.com account and puts it on the site, or gives you the file. Don't look for copies elsewhere.
- **Test as a stranger.** After every access change, open the page logged out and as a logged-in account without the membership. An administrator always sees everything, so your own view proves nothing.
- **Test a payment in test mode before anyone pays.** A plan that exists is not a plan that can be bought. See [core/test-mode.md](core/test-mode.md).
- **Say what you did not test.** If you added a member by hand instead of through checkout, say that real payment, renewal and cancellation are untested.
- **Tell the owner what they would not think to ask.** Five things are missed most often: page caching on member pages, renewal reminder emails (a new install has none), refunds, tax, and the UK subscription rules from January 1, 2027. Each is covered here.
- **Link the MemberPress docs; don't invent rules.** For legal or tax questions, point to the docs page and to the owner's own adviser. State no legal rule of your own.
- **Check the live docs when a step matters.** Menu names change between versions. Each page here links the docs page it came from.

## Core pages

| File | Read when you need to |
|---|---|
| [install-and-license.md](core/install-and-license.md) | Install MemberPress and activate the license |
| [pages.md](core/pages.md) | Set up the Thank You, Account and Login pages |
| [memberships-and-pricing.md](core/memberships-and-pricing.md) | Create a plan: price, billing, trial, end date |
| [access-rules.md](core/access-rules.md) | Close pages, posts or files to non-members |
| [checkout-and-payments.md](core/checkout-and-payments.md) | Connect a gateway and make sure checkout takes money |
| [test-mode.md](core/test-mode.md) | Run a test purchase |
| [emails.md](core/emails.md) | Receipts, failed payments and renewal reminders |
| [canceling-and-refunds.md](core/canceling-and-refunds.md) | Let members cancel; refund a payment |
| [page-caching.md](core/page-caching.md) | Keep caching from breaking logins and checkout |
| [uk-rules.md](core/uk-rules.md) | Members in the UK, from January 1, 2027 |
| [going-live.md](core/going-live.md) | The checklist before the first real member |
| [developers.md](core/developers.md) | Talk to MemberPress from code: REST API, webhooks, the SDK |
| [membership-mcp.md](core/membership-mcp.md) | Run the site day to day from an AI chat |

## Coding skills

When you write code for a MemberPress site, install the matching skills from [caseproof/memberpress-agent-skills](https://github.com/caseproof/memberpress-agent-skills), and for general WordPress work from [WordPress/agent-skills](https://github.com/WordPress/agent-skills).

```bash
npx skills add caseproof/memberpress-agent-skills --list
```

## Building versus running

This guide helps you **build** a membership site: plan it, set it up, test it and launch it. Once it is live, an owner can **run** it from an AI chat with [Membership MCP](https://membershipmcp.ai): ask about members, revenue and renewals, and make changes. See [core/membership-mcp.md](core/membership-mcp.md).
