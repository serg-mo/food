import Temps from './Temps';
import RecipeList from './RecipeList';
import { Routes, Route, Navigate } from 'react-router-dom';

export default function App() {
  return (
    <Routes>
      <Route path="/temps" element={<Temps />} />
      <Route path="/recipe/:name" element={<RecipeList />} />
      <Route path="*" element={<Navigate to="/temps" replace />} />
    </Routes>
  );
}
