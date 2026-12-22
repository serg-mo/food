import { readFileSync } from 'node:fs';
import { parseFile } from '../src/loader';

const text = readFileSync(0, 'utf8'); // standard input
const recipes = parseFile(text);
console.log(JSON.stringify(recipes, null, 2));

// NOTE: first few, must be in order
const KNOWN_NAMES = [
  'Asparagus Thick',
  'Asparagus Thin',
  'Beef Finish',
  'Beef Ground 7 Fat',
  'Beef Patty Fresh',
  'Beef Patty Frozen',
];

  KNOWN_NAMES.forEach((name, index) => {
    console.assert(recipes[index].name === name, {
      index,
      parsed: recipes[index].name,
      expected: name,
    });
  });
