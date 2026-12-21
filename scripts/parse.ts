import { readFileSync } from 'node:fs';
import { parseFile } from '../src/loader';

const text = readFileSync(0, 'utf8'); // standard input
console.log(JSON.stringify(parseFile(text), null, 2));
