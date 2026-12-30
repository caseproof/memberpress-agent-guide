// Checks that every relative link in the guide's Markdown points at a file that exists.
// Run from the repo root: node maintenance/check-links.mjs
// Exits 1 on any broken link. Outside links are listed with --external, not checked.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, normalize } from 'node:path';

function walk(dir) {
	return readdirSync(dir).flatMap((f) => {
		const p = join(dir, f);
		return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : [];
	});
}

const external = process.argv.includes('--external');
let broken = 0;
let checked = 0;
for (const file of ['README.md', 'MAINTAINING.md', ...walk('guide')]) {
	const text = readFileSync(file, 'utf8');
	for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
		if (/^https?:/.test(target)) {
			if (external) console.log(`${file}: ${target}`);
			continue;
		}
		const path = target.split('#')[0];
		if (!path) continue;
		checked++;
		const resolved = normalize(join(dirname(file), path));
		if (!existsSync(resolved)) {
			console.error(`${file}: broken link ${target}`);
			broken++;
		}
	}
}
console.log(`${checked} relative links checked, ${broken} broken`);
process.exit(broken ? 1 : 0);
