import React, { useState, useEffect } from 'react';
import BrevilleRecipeChart from './BrevilleRecipeChart';
import BrevilleRecipeTable from './BrevilleRecipeTable';
import type { BrevilleRecipe } from './types';

// TODO: filter and sort belong here
export default function BrevilleRecipes() {
  const [recipes, setRecipes] = useState<BrevilleRecipe[]>([]);
  const [names, setNames] = useState<string[]>([]);
  const [filter, setFilter] = useState('');

  const toggleName = (name: string) => {
    setNames((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name],
    );
  };

  useEffect(() => {
    // NOTE: must work for / and /folder/, see webpack.config.js::publicPath
    const url = `${__webpack_public_path__}recipes.json`;
    const filter = ({ hours, minutes }: BrevilleRecipe) =>
      hours < 1 && minutes < 30; // chicken stock is like 2+ hrs

    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`loadFile: ${response.status}`);
        return response.json();
      })
      .then((recipes) => setRecipes(recipes.filter(filter)))
      .catch(console.error);
  }, []);

  if (!recipes.length) return; // NOTE: chart freaks out otherwise

  return (
    <div className="flex flex-col gap-4">
      <div className="w-3/4 mx-auto p-2 hidden sm:block">
        <BrevilleRecipeChart
          recipes={recipes}
          toggleName={toggleName}
          names={names}
        />
      </div>
      <BrevilleRecipeTable
        recipes={recipes}
        toggleName={toggleName}
        names={names}
        filter={filter}
        setFilter={setFilter}
      />
    </div>
  );
}
