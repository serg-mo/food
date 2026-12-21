import Temps from './Temps';
import Recipes from './Recipes';
import Recipe from './Recipe';
import { Routes, Route } from 'react-router-dom';
import Nav from './Nav';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 text-sm p-1 sm:p-2">
      <Nav />

      <Routes>
        <Route path="/" element={<Temps />} />
        <Route path="temps" element={<Temps />} />
        <Route path="recipes" element={<Recipes />} />
        <Route path="recipe/:name" element={<Recipe />} />
      </Routes>
    </div>
  );
}
