import { useState } from 'react';
import { IconChevronDown, IconChevronUp } from '@tabler/icons-react';
import { formatTime } from './utils';
import type { BrevilleRecipe } from './types';

type RecipeTableProps = {
  recipes: BrevilleRecipe[];
  names: string[];
  toggleName: (name: string) => void;
  tabs: string[];
  tab: string;
  setTab: (tab: string) => void;
};

type SortKey = keyof BrevilleRecipe;

const columns: [SortKey, string][] = [
  ['name', 'Name'],
  ['temp', 'Temp'],
  ['totalSeconds', 'Time'],
  ['timerStart', 'Start'],
  // hidden on small screens
  ['timerEnd', 'End'],
  ['intensity', 'Intensity'],
];

export default function BrevilleRecipeTable({
  recipes,
  names,
  toggleName,
  tabs,
  tab,
  setTab,
}: RecipeTableProps) {
  const [sort, setSort] = useState<{ key: SortKey; desc: boolean }>({
    key: 'name',
    desc: false,
  });

  const toggleSort = (key: SortKey) =>
    setSort((s) => ({ key, desc: s.key === key ? !s.desc : false }));

  // TODO: sort by name makes the most sense, temp and time only makes sense within a tab
  // TODO: start, end, and intensity all have 3/4 values, add an icon, and toggle through them on click, maybe with a tooltip
  const sorted = recipes.sort((a, b) => {
    const result = String(a[sort.key]).localeCompare(String(b[sort.key]));
    return sort.desc ? result : -result;
  });

  return (
    <div className="mx-auto w-full sm:max-w-max text-xs sm:text-sm text-nowrap">
      <div className="flex flex-row flex-wrap justify-center gap-1 mb-2 divide-x divide-zinc-800 ">
        {tabs.map((t) => (
          <div
            key={t}
            onClick={() => setTab(t.toLocaleLowerCase())}
            className={`px-2 py-1 hover:underline ${t == tab ? 'underline' : ''} cursor-pointer capitalize`}
          >
            {t}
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
              className={`group transition-colors ${names.includes(recipe.name) ? 'bg-zinc-500/40' : 'hover:bg-zinc-800/40'} cursor-pointer`}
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
