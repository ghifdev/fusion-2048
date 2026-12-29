// Writes worker/engine.js from the part of the game between "engine start" and "engine end"
import { readFileSync, writeFileSync } from 'node:fs';
const at = p => new URL(p, import.meta.url);
const code = readFileSync(at('../public/fusion-2048/index.html'), 'utf8').match(/\/\/ -+ engine start -+\n([\s\S]*?)\/\/ -+ engine end -+/)?.[1];
if (!code) throw new Error('No engine found in index.html');
writeFileSync(at('engine.js'), `// Made by build.mjs from index.html. Do not edit\n${code}\nexport { N, A, RULES, GAMMA, replay };\n`);
