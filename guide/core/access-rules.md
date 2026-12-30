---
title: Access rules
description: "Close pages, posts, categories, files or parts of a page to non-members with MemberPress rules; what a visitor sees; one rule per item; and the leaks to check."
covers: [rules, access, protect-content, unauthorized, paywall, drip, leaks]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Access rules

A rule says which content is closed and who may open it. **MemberPress > Rules > Add New.**

## What a rule can cover

One page or post, a category, a tag, a whole content type, a custom web address (Custom URI), or part of a page (with a shortcode or block). Make each rule cover exactly what should be closed, no more. A category rule also closes posts added to that category later, so check the category holds nothing that should stay open.

## Who gets in

The conditions are **Product** (a membership), **Member**, **Role**, **Login State**, **Capability** and **Course Completed**. **With several conditions in one rule, meeting any one is enough.**

## One rule per item

The docs say to give each item only one rule, or "subscriber access will not be correct". To let a second membership in, **add a condition to the rule that's already there**; don't add a second rule. The one exception the docs give is a rule with timed release (drip) beside one without. If several rules cover one page anyway, only one rule's excerpt setting is used.

Docs: [Rule conflicts](https://memberpress.com/docs/avoiding-rule-conflicts/), [Rules overview](https://memberpress.com/docs/rules-overview/).

## What a visitor sees

An excerpt, a message with a login form, or a redirect to another page, set in the rule; the redirect is a site-wide setting in **Settings > Pages**. With the **PayWall** on (Settings > General, off by default, not on the Launch plan), a visitor sees the full content for a set number of free views first.

Docs: [Protect content](https://memberpress.com/docs/protect-content-with-memberpress/).

## Timed release (drip) and expiry

A rule can open content a set time after a member joins (drip), or close it again after a time with its expiration setting. The two work independently. Use drip for a course released week by week. Docs: [Dripping and expiring content](https://memberpress.com/docs/dripping-and-expiring-content/).

## Leaks to check

- **Themes and page builders** that show content in their own way (sliders, grids, custom templates) can show closed content. A Custom URI rule can close it. Check every place the content appears, not only its own page.
- **Files** uploaded to a closed page are not closed by the page's rule: their direct address still opens. Use a downloads add-on or a file rule for paid files.
- **Search, feeds and the REST API.** Check site search, `/feed/`, and `/wp-json/wp/v2/posts` as a logged-out visitor. MemberPress's **Enable WP Rest API search discovery protection** (Settings > General) guards against content discovery through the REST API; the docs warn it can affect other plugins, so test the site after turning it on.
- **Copies made for AI tools.** Other plugins that generate `llms.txt`, `llms-full.txt` or Markdown copies of pages can include closed content. Check them or exclude closed content.
- **Page caching** can show one member's page to a visitor: [page-caching.md](page-caching.md).
- **Never close** the Login, Account or Thank You pages.

## Test every rule, as a stranger

An administrator sees everything, so test each closed item as:

| Visitor | Should see |
|---|---|
| Logged out | The unauthorized message, not the content |
| Logged in, no membership | The unauthorized message |
| Member with an active membership | The content |
| Member whose membership expired or was canceled and has ended | The unauthorized message |

Use a private browser window for logged out, and test accounts for the rest. Delete the test accounts afterwards, and say which tests used memberships added by hand rather than bought.
