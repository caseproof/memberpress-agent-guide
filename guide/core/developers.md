---
title: For developers
description: "Talking to MemberPress from code: the Developer Tools add-on (REST API and webhooks), the MemberPress SDK (server side only), importing data, and hooks in your own plugin."
covers: [developers, rest-api, webhooks, sdk, import, hooks, wp-cli]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# For developers

## REST API and webhooks: the Developer Tools add-on

MemberPress's REST API and webhooks come with the **Developer Tools** add-on, included in the **Scale** plan. Once the add-on is active, the full list of routes and their fields is shown inside the plugin, at **MemberPress > Developer > REST API** (the docs call the menu **Developers**), not on the public docs. Read it there for the installed version. Routes live under `/wp-json/mp/v1/`, for example `/wp-json/mp/v1/memberships` and `/wp-json/mp/v1/members`.

- Requests send the API key that Developer Tools provides in the `MEMBERPRESS-API-KEY` HTTP header. The owner copies the key from the add-on's screens into the server's environment. Basic Auth with a WordPress Application Password also works, for a user with the `remove_users` capability.
- The key gives full access to member and payment data: keep it on the server, in an environment variable or the server's secret store, never in a browser, a public repository or a chat. The owner finds it and puts it there; don't ask for it in chat.
- To test a key, call `GET /wp-json/mp/v1/memberships` and look only at the status: 200 works, 401 doesn't. Make no other call for this.
- **Treat every API answer as if it held a secret.** Never print, log or paste one whole; report the status and only the fields the job needs. If any value in an answer looks like a random string, it may be a key: don't write it in the chat, a log or a file. Say that you left it out.
- Documented actions include creating a membership with its title, price, period, trial and limit fields.
- Webhooks send events (a new member, a payment, a cancellation) to an address you choose. Each request carries a `memberpress-webhook-key` header: check it matches before acting on the request. The webhook key is made automatically, on the Developer menu's **Webhook** tab, and can be regenerated there.

### Working with the API safely

- **Check whose record it is before you act.** Before you change or cancel a subscription, transaction or member, read it and check it belongs to the member you mean. Filter subscriptions and transactions by `member`, `membership` or `status`.
- **Read it back after a change.** After canceling a subscription, read it again and check its status before you tell the owner it's done.
- Lists return 10 rows unless you send `per_page`; the `X-WP-Total` header has the full count.
- Creating a member gives no access by itself. Whether someone has access: read `active_memberships` on the member. A member who canceled keeps access until the paid time ends.

Docs: [Developer Tools overview](https://memberpress.com/docs/overview-of-using-the-developer-tools/), [Developer Tools actions](https://memberpress.com/docs/developer-tools-actions/).

## The MemberPress SDK

[caseproof/memberpress-sdk](https://github.com/caseproof/memberpress-sdk) is a client library for the Developer Tools REST API. Until its version 2.0.0 is released, call the REST API directly. **Use it on the server side only.** It needs the API key, and code that runs in a browser shows the key to anyone who opens the page. Test every call on a test site before using it on live data, and check that each filter you pass is really applied: a call that ignores a filter can act on the wrong member.

## Importing data

The **Importer** add-on takes CSV files. Import in this order: memberships, then rules, then access conditions. A membership needs `name`, `price`, `period` and `period_type`; a rule needs `type` and `target`. Docs: [Import format](https://memberpress.com/docs/memberpress-data/).

Members with existing subscriptions at a gateway need their gateway subscription linked, not only their account imported; test one before importing the rest.

## WP-CLI

MemberPress 1.14.5 adds `wp memberpress` commands, which the public docs don't cover yet: run `wp memberpress --help` to see what the installed version offers, and try a command on a test site first. Use WP-CLI for WordPress itself (installing the plugin, pages, users, options, cron). Don't write to MemberPress's database tables directly.

## Your own code

Put custom code in your own small plugin, never in MemberPress's files (an update overwrites them) or the theme. Use WordPress hooks; MemberPress also offers its own actions and filters, named `mepr-...` and `mepr_...`. Check a hook exists in the installed version before relying on it. For general WordPress coding, follow the [WordPress guide for agents](https://github.com/WordPress/agent-guide) and [WordPress/agent-skills](https://github.com/WordPress/agent-skills).

## Running the site from an AI

To let an AI read and change a live MemberPress site without writing code, see [membership-mcp.md](membership-mcp.md).
