# Maintaining the guide

## Rules for every file

- **Every guide file under 16 KB.** Agents load only what a task needs. `build.mjs` refuses a larger page. `llms-full.txt` is the one exception.
- **Front matter** with `title` (or `name` in `skill.md`), `description`, `covers`, `verified_against` and `updated`. The description says when to read the file.
- **Steps written out.** An AI may not be able to open the MemberPress docs, so each page gives the steps itself. A docs link is extra, for a person to check against.
- **Only what was checked.** Every step is checked against the current MemberPress docs or a test site. What can't be checked is left out, not guessed.
- **Plain words.** Short sentences. Name menus exactly as MemberPress shows them, in bold: **MemberPress > Settings > Payments**.
- **No secrets, no customer data,** no copy of the paid plugin or link to one, no private repository names, no coupon codes.
- **No legal or tax rules of our own.** Link the MemberPress docs page and the owner's adviser. UK subscription rules: link only.

## When MemberPress changes

The **docs keeper** owns this: when a new stable MemberPress ships, they recheck the guide against it.

1. Check each step against the new version on a test site and against the MemberPress docs.
2. Update the page, its `verified_against` and `updated`.
3. Update [guide/facts.json](guide/facts.json).
4. Run the build and the link check:

```bash
node maintenance/build.mjs
node maintenance/check-links.mjs
```

5. Commit the pages together with the rebuilt `manifest.json` and `llms-full.txt`.

## Adding a site profile

Copy the shape of an existing profile in [guide/sites/](guide/sites/index.md): Ask the person first, Pages, MemberPress setup, Common mistakes, Launch checklist. Add it to [guide/sites/index.md](guide/sites/index.md) and, if it answers a common goal, to [guide/intents.md](guide/intents.md).

## Feedback

Issues are open to everyone. A fix to a step needs the source: the docs page, or what a test site showed, with the MemberPress version.
