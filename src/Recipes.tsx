import React from 'react';
import { RECIPE_URLS, formatName } from './Recipe';
import { NavLink } from 'react-router-dom';

export default function Recipes() {
  return (
    <div className="w-full sm:w-1/2 mx-auto flex flex-row justify-center gap-3 text-sm">
      <nav className="w-content">
        {RECIPE_URLS.map((url) => {
          const recipeName = formatName(url);
          // NOTE: must be relative, because production is on domain/folder/, see webpack.config.js::publicPath
          const to = `${__webpack_public_path__}recipe/${encodeURIComponent(recipeName)}`;
          const className = ({ isActive }: { isActive: boolean }) =>
            `block w-full rounded-lg px-3 py-2 font-medium font-semibold text-nowrap ${isActive ? 'text-gray-200' : 'text-gray-500'}`;

          return (
            <NavLink key={url} to={to} className={className}>
              {recipeName}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
