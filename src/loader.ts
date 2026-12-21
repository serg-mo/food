import type { BrevilleRecipe } from './types';

const RECORD_SIZE = 36;
const RECORDS_PER_PAGE = 7;

const ALARM_NAME_LENGTH = 20;
const RECIPE_NAME_LENGTH = 26;

const BUFFER_LENGTH = 8192;
const ALARM_OFFSET = 4096;
const BLOCK_LENGTH = 256;


const INTENSITY = ['Slow', 'Medium', 'Fast', 'Reserved'] as const;
const TIMER_START = ['Immediate', 'At Temp', 'Prompt', 'Reserved'] as const;
const TIMER_END = ['Continue', 'Stop', 'Keep Warm', 'Repeat'] as const;

const decoder = new TextDecoder('ascii'); // NOTE: expensive to recreate

export async function loadFile(url: string): Promise<DataView> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`loadFile: ${response.status} ${response.statusText}`);
  }

  return new DataView(await response.arrayBuffer());
}

function parseName(view: DataView, offset: number): string {
  const bytes = new Uint8Array(view.buffer, view.byteOffset + offset, 30);
  const end = bytes.indexOf(0);
  const decoder = new TextDecoder('ascii');

  return decoder.decode(bytes.subarray(0, end === -1 ? 30 : end)).trim();
}

function flagLabel(labels: readonly string[], index: number): string {
  return labels[index] ?? labels[labels.length - 1] ?? '';
}

// https://github.com/ndjc/controlfreak
export function parseFile(view: DataView): BrevilleRecipe[] {
  const recipes: BrevilleRecipe[] = [];

  for (let page = 0; page < view.byteLength; page += PAGE_SIZE) {
    for (let slot = 0; slot < RECORDS_PER_PAGE; slot++) {
      const offset = page + slot * RECORD_SIZE;
      if (offset + RECORD_SIZE > view.byteLength) {
        break;
      }

      const name = parseName(view, offset);

      if (!name) {
        continue;
      }

      const tempLow = view.getUint8(offset + 30);
      const flags = view.getUint8(offset + 31);
      const hours = view.getUint8(offset + 32);
      const minutes = view.getUint8(offset + 33);
      const seconds = view.getUint8(offset + 34);

      recipes.push({
        name,
        temp: tempLow + (flags & 0x80 ? 256 : 0),
        intensity: flagLabel(INTENSITY, (flags >> 2) & 0b11),
        timerStart: flagLabel(TIMER_START, flags & 0b11),
        timerEnd: flagLabel(TIMER_END, (flags >> 5) & 0b11),
        hours,
        minutes,
        seconds,
        totalSeconds: hours * 3600 + minutes * 60 + seconds,
      });
    }
  }

  return recipes;
}
