import BrevilleRecipes from './BrevilleRecipes';
import MyRecipes from './MyRecipes';
import MyRecipe from './MyRecipe';
import { Routes, Route, NavLink, HashRouter } from 'react-router-dom';
import { LuBookMarked, LuFlame } from 'react-icons/lu';

export default function App() {
  const className = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg m-2 font-semibold ${isActive ? 'text-gray-200' : 'text-gray-500'}`;

  return (
    <HashRouter>
      <div className="min-h-screen bg-zinc-900 text-zinc-100 text-sm p-1 sm:p-2">
        <nav className="w-fit mx-auto flex gap-2">
          <NavLink to="my-recipes" className={className}>
            <LuBookMarked size={25} title="My Recipes" />
          </NavLink>

          <NavLink to="breville-recipes" className={className}>
            <LuFlame size={25} title="Breville Recipes" />
          </NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<BrevilleRecipes />} />
          <Route path="my-recipes" element={<MyRecipes />} />
          <Route path="my-recipes/:name" element={<MyRecipe />} />
          <Route path="breville-recipes" element={<BrevilleRecipes />} />
        </Routes>
      </div>
    </HashRouter>
  );
}
