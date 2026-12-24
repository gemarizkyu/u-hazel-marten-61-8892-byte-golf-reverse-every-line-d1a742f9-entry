import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const file = readdirSync('/input')[0];
let text = readFileSync('/input/' + file, 'utf8');
if (text && !text.endsWith('\n')) text += '\n';
writeFileSync('/output/' + file.slice(0, -3) + '.out', text.replace(/[^\n]+/g, (line) => [...line].reverse().join('')));
