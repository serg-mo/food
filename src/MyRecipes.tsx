import React from 'react';
import { RECIPE_URLS, formatName } from './MyRecipe';
import { NavLink } from 'react-router-dom';

export default function MyRecipes() {
  return (
    <nav className="w-fit mx-auto py-2 flex flex-col justify-center text-m">
      {RECIPE_URLS.map((url) => {
        const recipeName = formatName(url);
        const className = ({ isActive }: { isActive: boolean }) =>
          `mb-2 font-medium font-semibold text-nowrap ${isActive ? 'text-gray-200' : 'text-gray-500'} hover:text-gray-200`;

        // NOTE: to must start with / for HashRouter to work
        return (
          <NavLink
            key={recipeName}
            to={`/my-recipes/${encodeURIComponent(recipeName)}`}
            className={className}
          >
            {recipeName}
          </NavLink>
        );
      })}
    </nav>
  );
}
