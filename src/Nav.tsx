import { NavLink } from 'react-router-dom';
import { FiBookOpen, FiThermometer } from 'react-icons/fi';

export default function Nav() {
  const className = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold ${isActive ? 'text-gray-200' : 'text-gray-500'}`;

  return (
    <nav className="w-fit mx-auto flex gap-2 rounded-xl p-1">
      <NavLink to="/recipes" className={className}>
        <FiBookOpen size={16} title="Recipes" />
      </NavLink>

      <NavLink to="/temps" className={className}>
        <FiThermometer size={16} title="Temps" />
      </NavLink>
    </nav>
  );
}
