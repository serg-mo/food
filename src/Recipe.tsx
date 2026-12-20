import React, { useEffect, useState } from 'react';
import RecipeStep from './RecipeStep';
import { useParams } from 'react-router-dom';

// NOTE: must be unique + relative + sorted
export const RECIPE_URLS = [
  `${__webpack_public_path__}recipes/banana-bread.json`,
  `${__webpack_public_path__}recipes/BLT.json`,
  `${__webpack_public_path__}recipes/herb-mayo.json`,
  // '/recipes/deviled-eggs.json',
];

export function formatName(url: string) {
  return (url.split('/').pop() ?? '')
    .replace('.json', '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function RecipeStep({ step }: { step: any }) {
  if (typeof step === 'string')
    return <div className="border-b border-zinc-800 px-2 py-1.5">{step}</div>;

  if (Array.isArray(step))
    return step.map((item, i) => <RecipeStep key={i} step={item} />);

  const [action, contents] = Object.entries(step)[0];

  // NOTE: be careful with the action text length
  // TODO: only allow certain, short verbs for action text
  return (
    <div className="grid w-full min-w-0 grid-cols-[minmax(max-content,1fr)_3rem]">
      <div className="w-auto border-r border-zinc-800">
        <RecipeStep step={contents} />
      </div>
      <div className="flex items-center justify-center border-b border-zinc-800 px-2 py-1.5 text-center uppercase truncate">
        {action}
      </div>
    </div>
  );
}

export default function Recipe() {
  const { name } = useParams();
  const url = RECIPE_URLS.find((url) => formatName(url) === name) || RECIPE_URLS[0];

  const [recipe, setRecipe] = useState<any | null>(null);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then(setRecipe)
  }, [url]);

  if (!url || !recipe) return null;

  const { header = [], steps, footer = [] } = recipe;

  const noteStyle =
    'w-full bg-zinc-900 border-zinc-800 px-3 py-2 text-center font-semibold';

  return (
    <>
      <div className="mx-auto border-zinc-800 px-3 py-2 text-center font-semibold">
        {formatName(url)}
      </div>

      <div className="mx-auto w-full sm:w-fit rounded-xl border border-zinc-800 text-zinc-100 text-sm text-nowrap">

        {header.map((item: string, i: number) => (
          <div key={i} className={`${noteStyle} border-b ${i == 0 ? ' rounded-t-xl' : ''}`}>{item}</div>
        ))}

        <RecipeStep step={steps} />

        {footer?.map((item: string, i: number) => (
          <div key={i} className={`${noteStyle} ${i < footer.length - 1 ? ' border-b' : 'rounded-b-xl'}`}>{item}</div>
        ))}
      </div>
    </>
  );
}
