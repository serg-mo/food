import { useState } from 'react';
import { IconChevronDown, IconChevronUp } from '@tabler/icons-react';
import { formatTime } from './utils';
import type { BrevilleRecipe } from './types';

type RecipeTableProps = {
  recipes: BrevilleRecipe[];
  names: string[];
  toggleName: (name: string) => void;
  filter: string;
  setFilter: (filter: string) => void;
};

type SortKey = keyof BrevilleRecipe;

const firstWord = (name: string) =>
  name.trim().split(/\s+/)[0]?.toLowerCase() ?? '';

const columns: [SortKey, string][] = [
  ['name', 'Name'],
  ['temp', 'Temp'],
  ['totalSeconds', 'Time'],
  ['timerStart', 'Start'],
  // hidden on small screens
  ['timerEnd', 'End'],
  ['intensity', 'Intensity'],
];

function getTabs(recipes: BrevilleRecipe[], minCount = 2) {
  const counts = recipes.reduce<Record<string, number>>((acc, recipe) => {
    const word = firstWord(recipe.name);
    acc[word] = (acc[word] || 0) + 1;
    return acc;
  }, {});

  const filtered = Object.entries(counts)
    .filter(([_, count]) => count > minCount)
    .map(([word, _]) => word);

  return ['All', ...filtered, 'Rest'];
}

export default function BrevilleRecipeTable({
  recipes,
  names,
  toggleName,
  filter,
  setFilter,
}: RecipeTableProps) {
  const [sort, setSort] = useState<{ key: SortKey; desc: boolean }>({
    key: 'name',
    desc: false,
  });

  const toggleSort = (key: SortKey) =>
    setSort((s) => ({ key, desc: s.key === key ? !s.desc : false }));

  const tabs = getTabs(recipes);

  const filtered =
    !filter || filter === 'all'
      ? recipes
      : filter === 'rest'
        ? recipes.filter((r) => !tabs.includes(firstWord(r.name)))
        : recipes.filter((r) => firstWord(r.name) === filter);

  const sorted = filtered.sort((a, b) => {
    const result = String(a[sort.key]).localeCompare(
      String(b[sort.key]),
      undefined,
      {
        numeric: true,
      },
    );
    return sort.desc ? -result : result;
  });

  return (
    <div className="mx-auto w-full sm:max-w-max text-xs sm:text-sm text-nowrap">
      <div className="flex flex-row flex-wrap justify-center gap-1 mb-2 divide-x divide-zinc-800 ">
        {tabs.map((tab) => (
          <div
            key={tab}
            onClick={() => setFilter(tab.toLocaleLowerCase())}
            className={`px-2 py-1 hover:underline ${tab == filter ? 'underline' : ''} cursor-pointer capitalize`}
          >
            {tab}
          </div>
        ))}
      </div>

      <table className="w-full rounded-xl border border-zinc-800 border-separate border-spacing-0 overflow-hidden">
        <thead className="border border-zinc-800 text-left uppercase text-zinc-500">
          <tr>
            {columns.map(([key, label], index) => (
              <th
                key={key}
                onClick={() => toggleSort(key)}
                className={`cursor-pointer p-2 hover:text-zinc-200 select-none ${index > 3 ? 'hidden sm:table-cell' : ''}`}
              >
                <span className="inline-flex items-center">
                  {label}
                  <span className="inline-flex w-4 justify-center">
                    {sort.key === key &&
                      (sort.desc ? (
                        <IconChevronDown size={15} stroke={1.75} />
                      ) : (
                        <IconChevronUp size={15} stroke={1.75} />
                      ))}
                  </span>
                </span>
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-zinc-800">
          {sorted.map((recipe, index) => (
            <tr
              key={`${recipe.name}-${index}`}
              onClick={() => toggleName(recipe.name)}
              className={`group transition-colors hover:bg-zinc-800/40 ${names.includes(recipe.name) ? 'bg-zinc-500/40' : ''} cursor-pointer`}
            >
              <td className="p-2 w-auto">{recipe.name}</td>
              <td className="p-2">{recipe.temp}F</td>
              <td className="p-2">{formatTime(recipe)}</td>
              <td className="p-2">{recipe.timerStart}</td>
              <td className="p-2 hidden sm:table-cell">{recipe.timerEnd}</td>
              <td className="p-2 hidden sm:table-cell">{recipe.intensity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
