import { NavLink } from 'react-router-dom';
import { LuBookMarked, LuFlame } from 'react-icons/lu';

export default function Nav() {
  const className = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg m-2 font-semibold ${isActive ? 'text-gray-200' : 'text-gray-500'}`;

  return (
    <nav className="w-fit mx-auto flex gap-2">
      <NavLink to="/recipes" className={className}>
        <LuBookMarked size={25} title="Recipes" />
      </NavLink>

      <NavLink to="/temps" className={className}>
        <LuFlame size={25} title="Temps" />
      </NavLink>
    </nav>
  );
}
