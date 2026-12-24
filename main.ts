import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const [entry] = readdirSync('/input');
let text = readFileSync('/input/' + entry, 'utf8');
text += text && !text.endsWith('\n') ? '\n' : '';
writeFileSync('/output/' + entry.slice(0, -3) + '.out', text.replace(/[^\n]+/g, (line) => [...line].reverse().join('')));
