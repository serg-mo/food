import React, { useState, useEffect } from 'react';
import BrevilleRecipeChart from './BrevilleRecipeChart';
import BrevilleRecipeTable from './BrevilleRecipeTable';
import type { BrevilleRecipe } from './types';

const firstWord = (name: string) =>
  name.trim().split(/\s+/)[0]?.toLowerCase() ?? '';

function getTabs(recipes: BrevilleRecipe[], minCount = 2) {
  const counts = recipes.reduce<Record<string, number>>((acc, recipe) => {
    const word = firstWord(recipe.name);
    acc[word] = (acc[word] || 0) + 1;
    return acc;
  }, {});

  const filtered = Object.entries(counts)
    .filter(([_, count]) => count > minCount)
    .map(([word, _]) => word);

  return ['all', ...filtered, 'other']; // must be lowercase
}

export default function BrevilleRecipes() {
  const [recipes, setRecipes] = useState<BrevilleRecipe[]>([]);
  const [names, setNames] = useState<string[]>([]);
  const [tab, setTab] = useState('all');

  const toggleName = (name: string) => {
    setNames((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name],
    );
  };

  // NOTE: chicken stock is 2+ hrs and it ruins the chart
  const recipeFilter = ({ totalSeconds }: BrevilleRecipe) =>
    totalSeconds < 20 * 60;

  useEffect(() => {
    // NOTE: must work for / and /folder/, see webpack.config.js::publicPath
    const url = `${__webpack_public_path__}recipes.json`;

    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`loadFile: ${response.status}`);
        return response.json();
      })
      .then((recipes) => setRecipes(recipes.filter(recipeFilter)))
      .catch(console.error);
  }, []);

  if (!recipes.length) return; // NOTE: chart freaks out otherwise

  const tabs = getTabs(recipes);

  const filtered =
    !tab || tab === 'all'
      ? recipes
      : tab === 'other'
        ? recipes.filter((r) => !tabs.includes(firstWord(r.name)))
        : recipes.filter((r) => firstWord(r.name) === tab);

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full max-w-5xl mx-auto p-2 hidden sm:block">
        <BrevilleRecipeChart
          recipes={recipes}
          toggleName={toggleName}
          names={names}
        />
      </div>
      <BrevilleRecipeTable
        recipes={filtered}
        toggleName={toggleName}
        names={names}
        tabs={tabs}
        tab={tab}
        setTab={setTab}
      />
    </div>
  );
}
