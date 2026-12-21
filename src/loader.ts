import type { BrevilleRecipe } from './types';

// https://github.com/ndjc/controlfreak
const PAGE_SIZE = 256; // NOTE: this is important
const RECORD_SIZE = 36;
const RECORDS_PER_PAGE = 7;

const ALARM_NAME_LENGTH = 20;
const RECIPE_NAME_LENGTH = 26;

const BUFFER_LENGTH = 8192;
const ALARM_OFFSET = 4096;
const BLOCK_LENGTH = 256;

const INTENSITY = ['Slow', 'Medium', 'Fast'];
const TIMER_START = ['Immediate', 'At Temp', 'Prompt'];
const TIMER_END = ['Continue', 'Stop', 'Keep Warm', 'Repeat'];

// NOTE: first few, must be in order
const KNOWN_NAMES = [
  'Asparagus Thick',
  'Asparagus Thin',
  'Bacon 2mm',
  'Bacon 3mm',
  'Bacon 4mm',
  'Beef Finish',
  'Beef Ground 7 Fat',
  'Beef Patty Fresh',
  'Beef Patty Frozen',
];

function parseTemp(temp: number, flags: number) {
  return {
    // 0b11 extracts the last 2 bits, which is an index in a 2^2=4 element lookup
    // shift flags to the right so the last 2 bits always resolve to a 0..3 index
    timerStart: TIMER_START[flags & 0b11],
    intensity: INTENSITY[(flags >> 2) & 0b11],
    timerEnd: TIMER_END[(flags >> 5) & 0b11],
    // 0x80 extracts the 8th bit (flags >> 7) & 0b1), which is on when temp > 256, i.e., more than a byte can hold
    temp: temp + (flags & 0x80 ? 256 : 0),
  };
}

function parseRecord(record: number[]) {
  // NOTE: consecutive bytes, each with its own purpose
  const [temp, flags, hours, minutes, seconds] = record.slice(30, 35);

  return {
    ...parseTemp(temp, flags),
    hours,
    minutes,
    seconds,
    totalSeconds: hours * 3600 + minutes * 60 + seconds,
  };
}

function parseRecipes(bytes: string[], chars: string[]): BrevilleRecipe[] {
  const recipes: BrevilleRecipe[] = [];

  // NOTE: nested loop is necessary because pages
  for (let page = 0; page < bytes.length; page += PAGE_SIZE) {
    for (let slot = 0; slot < RECORDS_PER_PAGE; slot++) {
      const offset = page + slot * RECORD_SIZE;

      if (offset + RECORD_SIZE > bytes.length) break;

      const record = bytes
        .slice(offset, offset + RECORD_SIZE)
        .map((byte) => parseInt(byte, 16)); // one byte => two hex => int
      if (record.every((byte) => byte === 0xff)) continue; // skip padding

      const name = chars
        .slice(offset, offset + 30)
        .join('')
        .split('.')[0]
        .trim();
      if (!name) continue;

      recipes.push({ name, ...parseRecord(record) });
    }
  }

  KNOWN_NAMES.forEach((name, index) => {
    console.assert(recipes[index].name === name, {
      index,
      parsed: recipes[index].name,
      expected: name,
    });
  });

  return recipes;
}

export function parseFile(text: string): BrevilleRecipe[] {
  // xxd can see "Onions 6mm", but js can not
  // xxd -g 1 CMC850.FA1 > recipes.txt
  // xxd -r recipes.txt restored.FA1
  const lines = text.trimEnd().split(/\r?\n/);
  const bytes = lines.flatMap((line) => line.slice(10, 57).split(/\s+/));
  const chars = lines.flatMap((line) => line.slice(59, 76).split(''));
  // console.log(bytes.join(''), chars.join(''))
  console.assert(bytes.length == chars.length, [bytes.length, chars.length]);

  return parseRecipes(bytes, chars);
}
