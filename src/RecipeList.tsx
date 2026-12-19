import React, { useState } from 'react';
import Recipe from './Recipe';
import { Link, useParams } from 'react-router-dom';

// NOTE: must be unique + relative
const RECIPE_URLS = [
  `${__webpack_public_path__}recipes/banana-bread.json`,
  `${__webpack_public_path__}recipes/BLT.json`,
  `${__webpack_public_path__}recipes/herb-mayo.json`,
  // '/recipes/deviled-eggs.json',
];

function formatName(url: string) {
  return (url.split('/').pop() ?? '')
    .replace('.json', '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function RecipeList() {
  const { name } = useParams();
  const selectedUrl =
    RECIPE_URLS.find((url) => formatName(url) === name) || RECIPE_URLS[0];

  return (
    <div className="m-auto flex w-1/2 flex-row gap-3 text-sm">
      <nav className="w-full shrink-0 md:w-56">
        {RECIPE_URLS.map((url) => {
          // NOTE: must be relative, because production is on domain/folder/, see webpack.config.js::publicPath
          const to = `${__webpack_public_path__}recipe/${encodeURIComponent(recipeName)}`;
          const recipeName = formatName(url);

          return (
            <Link
              key={url}
              to={to}
              className={`block w-full rounded-lg px-3 py-2 font-medium ${
                selectedUrl === url
                  ? 'bg-stone-100 text-stone-700'
                  : 'text-stone-400 hover:bg-stone-100 hover:text-stone-700'
              }`}
            >
              {recipeName}
            </Link>
          );
        })}
      </nav>

      <main className="min-w-0 flex-1">
        <header className="px-3 py-2 text-center font-bold">
          {formatName(selectedUrl)}
        </header>
        <Recipe url={selectedUrl} />
      </main>
    </div>
  );
}
