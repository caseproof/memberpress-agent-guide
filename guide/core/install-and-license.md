---
title: Install MemberPress and activate the license
description: "Where the plugin comes from, how to install it, how the license works, and what happens without one."
covers: [install, license, setup-wizard, staging]
verified_against: "MemberPress 1.14.5"
updated: 2026-12-30
---

# Install and license

## Get the plugin from the owner

MemberPress is a paid plugin. It is not in the WordPress.org plugin directory, so `wp plugin install memberpress` and the Add New search will not find it. The owner downloads the zip from their account on memberpress.com. Ask them for the file, or to put it on the server. Never look for it anywhere else.

The zip is often larger than a host's upload limit (2 MB on some servers). If the WordPress upload screen refuses it, ask the owner to copy it to the server by SFTP or the host's file manager, then install it from there.

## Install

MemberPress 1.14.5 needs WordPress 6.5 or newer, PHP 7.4 or newer and MySQL 8.0 or newer with NO_ZERO_DATE and Strict Mode turned off. It runs on self-hosted WordPress and on WordPress.com Business plans. Docs: [Technical requirements](https://memberpress.com/docs/what-are-the-technical-requirements-for-memberpress/).

1. **Plugins > Add New > Upload Plugin.** Choose the zip (don't unzip it), then **Install Now** and **Activate Plugin**. Uploading the unzipped folder to `wp-content/plugins/` by FTP also works.
2. With a command line: `wp plugin install /path/to/memberpress.zip --activate`.
3. Set **Settings > Permalinks** to anything other than Plain, so MemberPress's sign-up and account addresses work.

Docs: [How to install MemberPress](https://memberpress.com/docs/how-to-install-memberpress/).

## The license

- "MemberPress requires an active license to work." The owner pastes the key at **MemberPress > Settings > License** and clicks **Activate License**. The setup wizard can do the same. Don't ask for the key yourself: tell the owner where it goes.
- The plugin edition and the key must come from the same plan.
- A test or staging copy of a site uses separate staging activations, two for each site activation.
- Online activation needs the server to reach the internet. A server that can't (some local or locked-down setups) can't activate.
- Without an active license there are 21 days' grace, then the MemberPress admin screens are switched off. The owner can then activate a license, or use **Reactivate Backend Instantly**, which charges an Expired License Transaction Fee.
- Add-ons are not listed until the key is active.

Docs: [Activate your license](https://memberpress.com/docs/activate-your-memberpress-license/), [Backend deactivated](https://memberpress.com/docs/memberpress-backend-deactivated/), [Add-ons](https://memberpress.com/docs/enabling-features-with-memberpress-add-ons/).

## The setup wizard

After activation a wizard runs: Activate License, Enable Features, Create or Select Content, Create Membership, Protect Content, Payment Options, Finish Setup. If the wizard makes a membership or rule, edit that one later instead of making a second. Docs: [Getting started](https://memberpress.com/docs/getting-started-with-memberpress/).

## What a new install does by itself

- Creates the Thank You, Account and Login pages ([pages.md](pages.md)).
- Turns the **cart** on, which adds Shop, Cart and Checkout pages. The cart changes which gateways checkout offers: read [checkout-and-payments.md](checkout-and-payments.md) before the first test purchase.

## Before you install on a live site

Take a backup of the database and files first, or ask the host to. Say so if you couldn't.
