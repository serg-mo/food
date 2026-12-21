import React from 'react';
import { RECIPE_URLS, formatName } from './Recipe';
import { NavLink } from 'react-router-dom';

export default function Recipes() {
  return (
    <nav className="w-fit mx-auto py-2 flex flex-col justify-center text-m">
      {RECIPE_URLS.map((url) => {
        const recipeName = formatName(url);
        const className = ({ isActive }: { isActive: boolean }) =>
          `mb-2 font-medium font-semibold text-nowrap ${isActive ? 'text-gray-200' : 'text-gray-500'} hover:text-gray-200`;

        return (
          <NavLink key={url} to={`/recipe/${recipeName}`} className={className}>
            {recipeName}
          </NavLink>
        );
      })}
    </nav>
  );
}
