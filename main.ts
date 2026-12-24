import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const [entry] = readdirSync('/input');
let content = readFileSync('/input/' + entry, 'utf8');
if (content && !content.endsWith('\n')) content += '\n';
writeFileSync('/output/' + entry.slice(0, -3) + '.out', content.replace(/[^\n]+/g, (line) => [...line].reverse().join('')));
