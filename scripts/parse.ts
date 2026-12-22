import { readFileSync } from 'node:fs';
import { parseFile } from '../src/loader';

const text = readFileSync(0, 'utf8'); // standard input
const recipes = parseFile(text);
console.log(JSON.stringify(recipes, null, 2));

// NOTE: must be in order
const KNOWN_NAMES_HEAD = [
  'Asparagus Thick',
  'Asparagus Thin',
  'Beef Finish',
  'Beef Ground 7 Fat',
  'Beef Patty Fresh',
];

// NOTE: must be in order
const KNOWN_NAMES_TAIL = [
  'Warm Tortilla',
  'Warm Naan',
  'Tomatoes',
  'Toast Sourdough',
  'Toast Muffins',
  'Toast Bun',
  'Toast Bagel',
];

KNOWN_NAMES_HEAD.forEach((name, index) => {
  console.assert(recipes[index].name === name, {
    index,
    parsed: recipes[index].name,
    expected: name,
  });
});

KNOWN_NAMES_TAIL.forEach((name, index) => {
  const lastIndex = recipes.length - 1 - index;
  console.assert(recipes[lastIndex].name === name, {
    index: lastIndex,
    parsed: recipes[lastIndex].name,
    expected: name,
  });
});
