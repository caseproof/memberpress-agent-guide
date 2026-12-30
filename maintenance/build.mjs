// Builds guide/manifest.json and guide/llms-full.txt from the guide's Markdown files.
// Run from the repo root: node maintenance/build.mjs
// Exits 1 if a page lacks front matter or a file is over the size limit.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const GUIDE = 'guide';
const LIMIT = 16 * 1024;
const ORDER = ['skill.md', 'intents.md', 'core', 'sites'];

function frontMatter(path, text) {
	const m = text.match(/^---\n([\s\S]*?)\n---\n/);
	if (!m) throw new Error(`${path}: no front matter`);
	const out = {};
	for (const line of m[1].split('\n')) {
		const i = line.indexOf(':');
		if (i < 0) continue;
		let v = line.slice(i + 1).trim();
		if (v.startsWith('[')) {
			v = v.slice(1, -1).split(',').map((s) => s.trim().replace(/^"|"$/g, ''));
		} else {
			v = v.replace(/^"|"$/g, '');
		}
		out[line.slice(0, i).trim()] = v;
	}
	for (const k of ['description', 'covers', 'updated']) {
		if (!(k in out)) throw new Error(`${path}: front matter has no ${k}`);
	}
	return out;
}

function files() {
	const list = [];
	for (const entry of ORDER) {
		if (entry.endsWith('.md')) {
			list.push(entry);
			continue;
		}
		const dir = readdirSync(join(GUIDE, entry)).filter((f) => f.endsWith('.md')).sort();
		const first = dir.filter((f) => f === 'index.md');
		list.push(...first.concat(dir.filter((f) => f !== 'index.md')).map((f) => `${entry}/${f}`));
	}
	return list;
}

const pages = [];
const parts = [];
let failed = false;
for (const rel of files()) {
	const path = join(GUIDE, rel);
	const text = readFileSync(path, 'utf8');
	const bytes = Buffer.byteLength(text);
	if (bytes > LIMIT) {
		console.error(`${path}: ${bytes} bytes, over the ${LIMIT}-byte limit`);
		failed = true;
	}
	const fm = frontMatter(path, text);
	pages.push({ path: rel, title: fm.title || fm.name, description: fm.description, covers: fm.covers, updated: fm.updated, bytes });
	parts.push(`<!-- file: guide/${rel} -->\n${text.trim()}\n`);
}
if (failed) process.exit(1);

const facts = JSON.parse(readFileSync(join(GUIDE, 'facts.json'), 'utf8'));
const manifest = {
	name: 'memberpress-agent-guide',
	entry: 'skill.md',
	full: 'llms-full.txt',
	facts: 'facts.json',
	checked: facts.checked,
	pages,
};
writeFileSync(join(GUIDE, 'manifest.json'), JSON.stringify(manifest, null, '\t') + '\n');
writeFileSync(join(GUIDE, 'llms-full.txt'), '# MemberPress guide for AI agents: every page in one file\n\n' + parts.join('\n'));
console.log(`built ${pages.length} pages`);
