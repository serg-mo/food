import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { type MyRecipe, type MyRecipeStep } from './types';

// NOTE: must work for / and /folder/, see webpack.config.js::publicPath
// NOTE: must be unique + relative + sorted
export const RECIPE_URLS = [
  `${__webpack_public_path__}recipes/banana-bread.json`,
  `${__webpack_public_path__}recipes/blt.json`,
  `${__webpack_public_path__}recipes/herb-mayo.json`,
  // '/recipes/deviled-eggs.json',
];

export function formatName(url: string) {
  return (url.split('/').pop() ?? '')
    .replace('.json', '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// TODO: onclick convert imerial to metric measurements
function RecipeStep({ step }: { step: MyRecipeStep | MyRecipeStep[] }) {
  if (typeof step === 'string')
    return <div className="border-b border-zinc-800 px-2 py-1.5">{step}</div>;

  if (Array.isArray(step))
    return step.map((item, i) => <RecipeStep key={i} step={item} />);

  const [action, contents] = Object.entries(step)[0];

  // NOTE: action column needs a fixed, but relative, width
  return (
    <div className="grid w-full min-w-0 grid-cols-[minmax(max-content,1fr)_3rem]">
      <div className="w-auto border-r border-zinc-800">
        <RecipeStep step={contents} />
      </div>
      <div className="flex items-center justify-center border-b border-zinc-800 px-2 py-1.5 uppercase truncate">
        {action}
      </div>
    </div>
  );
}

function MyRecipeInner({ name, recipe }: { name: string; recipe: MyRecipe }) {
  const { header = [], steps, footer = [] } = recipe;

  const headerStyle =
    'w-full border-zinc-800 px-3 py-2 text-center font-semibold';

  return (
    <>
      <div className={`mx-auto ${headerStyle}`}>{name}</div>

      <div className="mx-auto w-full sm:w-fit rounded-xl border border-zinc-800 text-nowrap">
        {header.map((item: string, i: number) => (
          <div
            key={i}
            className={`${headerStyle} bg-zinc-700 border-b ${i == 0 ? ' rounded-t-xl' : ''}`}
          >
            {item}
          </div>
        ))}

        <RecipeStep step={steps} />

        {footer?.map((item: string, i: number) => (
          <div
            key={i}
            className={`${headerStyle} bg-zinc-700 ${i < footer.length - 1 ? ' border-b' : 'rounded-b-xl'}`}
          >
            {item}
          </div>
        ))}
      </div>
    </>
  );
}

export default function MyRecipePage() {
  const [recipe, setRecipe] = useState<MyRecipe | null>(null);

  const { name } = useParams();
  const url = RECIPE_URLS.find((url) => formatName(url) === name);
  // console.log({ name, url })

  if (!url) return <div className="mx-auto text-center">Recipe not found</div>;

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then(setRecipe);
  }, [url]);

  return recipe && <MyRecipeInner name={formatName(url)} recipe={recipe} />;
}
