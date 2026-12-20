import React, { useState, useEffect } from 'react';
import DragAndDrop from './DragAndDrop';
import { loadFile, parseFile } from './loader';
import RecipeChart from './RecipeChart';
import RecipeTable from './RecipeTable';

// NOTE: must be relative, because production is on domain/folder/, see webpack.config.js::publicPath
const CF_FILE_URL = `${__webpack_public_path__}CMC850.FA1`;

// TODO: fix all the anys
export default function Temps() {
  const [recipes, setRecipes] = useState<any[]>([]);

  // NOTE: selected recipe names live in the url query string
  const [names, setNames] = useState<string[]>(
    () =>
      new URLSearchParams(window.location.search)
        .get('names')
        ?.split(',')
        .filter(Boolean) ?? [],
  );

  const toggleName = (name: string) => {
    setNames((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name],
    );
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set('names', names.join(',')); // overwrite
    const url = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, '', url);
  }, [names]);

  useEffect(() => {
    loadFile(CF_FILE_URL)
      .then(parseFile)
      .then((recipes) =>
        setRecipes(recipes.filter((recipe) => recipe.totalSeconds < 15 * 60)),
      )
      .catch(console.error);
  }, []);

  const handleTxts = (txts: string[]) => {
    const first = txts[0];
    if (first === undefined) {
      return;
    }

    const bytes = Uint8Array.from(first, (c) => c.charCodeAt(0));
    const recipes = parseFile(new DataView(bytes.buffer));

    setRecipes(recipes.filter((recipe) => recipe.totalSeconds < 15 * 60));
  };

  if (!recipes.length) {
    // return <DragAndDrop>{handleTxts}</DragAndDrop>;
    return null; // TODO: show loading spinner
  }

  return (
    <div className="mx-auto w-full sm:max-w-4xl flex flex-col gap-4 p-1 sm:p-2">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 hidden sm:block">
        <RecipeChart recipes={recipes} toggleName={toggleName} names={names} />
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80">
        <RecipeTable recipes={recipes} toggleName={toggleName} names={names} />
      </div>
    </div>
  );
}
