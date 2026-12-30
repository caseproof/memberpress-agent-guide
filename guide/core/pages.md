---
title: MemberPress pages
description: "The Thank You, Account and Login pages MemberPress needs, the cart pages, the unauthorized message, and what not to protect."
covers: [pages, thank-you, account, login, unauthorized, cart-pages]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Pages

## The three pages MemberPress needs

| Page | What it does | Notes |
|---|---|---|
| Thank You | Shown after a purchase | Never close it with a rule |
| Account | Where members see subscriptions, payments and their profile, and cancel | Never close it with a rule; link it from the menu for logged-in members |
| Login | MemberPress's login form | Send the unauthorized redirect here; never close it with a rule |

MemberPress creates them on install. To make one again: **MemberPress > Settings > Pages**, choose **Auto Create New Page** for it, then **Update Options**. They can stay empty: MemberPress fills them in.

Docs: [Default pages](https://memberpress.com/docs/memberpress-settings-and-default-pages/), [Pages tab](https://memberpress.com/docs/pages/), [Thank You page](https://memberpress.com/docs/thank-you-page/).

## Each membership's own sign-up page

Every membership (MemberPress calls them **Products** in the menu) has a registration page at `/register/<slug>/`. Use it as the Join link. See [checkout-and-payments.md](checkout-and-payments.md) for when a membership sells through the cart instead.

## Cart pages

New installs start with the cart on, which adds **Shop**, **Cart** and **Checkout** pages. A site with one or two plans often doesn't need the cart. If the owner turns it off, set those pages to draft and take them out of the menu.

## What a non-member sees

**Settings > Pages** also holds the **Unauthorized Access** settings: **Redirect unauthorized visitors to a specific URL**, **Show an excerpt to unauthorized visitors** (More Tag, Post Excerpt or Custom), **Show a login form on pages containing unauthorized content**, and the **Default Unauthorized Message**. A common setup: a short message, the login form, and a link to the Join page. Per-rule settings can override it ([access-rules.md](access-rules.md)).

## Menus

Put Join (the registration page) and Login in the menu for visitors, and Account and the members' pages for members. Use a menu plugin or block visibility setting to show each set to the right people, and test both as a visitor and as a member.

## Before launch

- Remove WordPress's Sample Page and Hello World post, or replace them.
- Check that no rule covers Thank You, Account or Login.
- Check every page in the menu as a logged-out visitor.
