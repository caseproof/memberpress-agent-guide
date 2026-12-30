# MemberPress guide for AI agents

Short Markdown files that teach AI agents to plan, build and launch membership sites with [MemberPress](https://memberpress.com) on WordPress.

Agents start with [guide/skill.md](guide/skill.md), which points them to the few files each question needs. The whole guide in one file: [guide/llms-full.txt](guide/llms-full.txt).

## Use it

Paste this into your AI chat, and fill in the last line:

```
Before you plan or build anything with MemberPress, read the MemberPress guide for AI agents and follow it:
https://raw.githubusercontent.com/caseproof/memberpress-agent-guide/main/guide/skill.md

1. Read skill.md first. It is short, and it tells you which file to open next.
2. Open only the files this job needs. They are all listed here:
https://raw.githubusercontent.com/caseproof/memberpress-agent-guide/main/guide/manifest.json
3. If you can't open links, tell me, and I'll paste in the one-file version from here:
https://raw.githubusercontent.com/caseproof/memberpress-agent-guide/main/guide/llms-full.txt
4. Ask me only what you need for a first version, then show me your plan before you change a live site.
5. MemberPress is a paid plugin. Ask me for the plugin file, and don't look for a copy anywhere else. Never ask me to paste a license key, a password or a payment key into this chat.
6. Before you tell me the site is ready, go through the guide's "going live" page with me, including one test sign-up.

My site: [what it's for, who joins, and what they pay]
```

## What's here

| Path | What it is |
|---|---|
| [guide/skill.md](guide/skill.md) | The entry file: rules for agents and where to look |
| [guide/intents.md](guide/intents.md) | Common goals with short answers |
| [guide/core/](guide/core/) | Setup, memberships, access rules, payments, test mode, emails, canceling and refunds, caching, UK rules, going live, developers, Membership MCP |
| [guide/sites/](guide/sites/index.md) | Profiles for associations, clubs, communities, online courses, coaching, and paid content |
| [guide/manifest.json](guide/manifest.json) | Machine index of every page |
| [guide/facts.json](guide/facts.json) | The versions and dates the guide was checked against |
| [maintenance/](maintenance/) | Scripts that build and check the guide |
| [MAINTAINING.md](MAINTAINING.md) | How to update it |

For WordPress itself, use the [WordPress guide for agents](https://github.com/WordPress/agent-guide). For coding skills, see [caseproof/memberpress-agent-skills](https://github.com/caseproof/memberpress-agent-skills) and [WordPress/agent-skills](https://github.com/WordPress/agent-skills).

## Check your changes

Needs [Node.js](https://nodejs.org/) 20 or newer and nothing else.

```bash
node maintenance/build.mjs
node maintenance/check-links.mjs
```

`build.mjs` creates `guide/manifest.json` and `guide/llms-full.txt`, so don't edit those two by hand.

## Contribute

Found something wrong, missing or out of date? [Open an issue](https://github.com/caseproof/memberpress-agent-guide/issues/new).

## Credit

The layout and some text are adapted from the [WordPress guide for agents](https://github.com/WordPress/agent-guide) by WordPress contributors, used under the GPL. This guide is made by the MemberPress team at Caseproof and is not endorsed by WordPress.

## License

GPL-2.0-or-later. See [LICENSE](LICENSE).
