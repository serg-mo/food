import React, { useEffect, useState } from 'react';

function RecipeStep({ step }: { step: any }) {
  if (typeof step === 'string')
    return (
      <div className="border-b border-stone-300 px-2 py-1.5 text-nowrap">
        {step}
      </div>
    );

  if (Array.isArray(step))
    return step.map((item, i) => <RecipeStep key={i} step={item} />);

  const [action, contents] = Object.entries(step)[0];

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto]">
      <div className="border-r border-stone-300">
        <RecipeStep step={contents} />
      </div>
      <div className="w-16 flex items-center justify-center border-b border-stone-300 px-2 py-1.5  uppercase">
        {action}
      </div>
    </div>
  );
}

// TODO: add step and recipe shapes
export default function Recipe({ url }: { url: string }) {
  const [recipe, setRecipe] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    fetch(url)
      .then((res) => res.json())
      .then(setRecipe)
      .finally(() => setLoading(false));
  }, [url]);

  if (loading)
    return <div className="text-center text-stone-400">Loading...</div>;
  if (!recipe) return null;

  const { header, steps, footer } = recipe;

  return (
    <div className="border border-stone-300 text-stone-600 text-sm [&>*:last-child]:border-b-0">
      {header.map((item: string, i: number) => (
        <div
          key={i}
          className="bg-stone-50 border-b border-stone-300 px-2 py-1.5 text-center"
        >
          {item}
        </div>
      ))}

      {steps.map((step: any, i: number) => (
        <RecipeStep key={i} step={step} />
      ))}

      {footer?.map((item: string, i: number) => (
        <div
          key={i}
          className="bg-stone-50 border-b border-stone-300 px-2 py-1.5 text-center "
        >
          {item}
        </div>
      ))}
    </div>
  );
}
