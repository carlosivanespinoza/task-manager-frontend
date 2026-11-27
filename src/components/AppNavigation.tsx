import { NavLink } from 'react-router';

function linkClass({
  isActive,
}: {
  isActive: boolean;
}): string {
  return [
    'app-navigation__link',
    isActive ? 'app-navigation__link--active' : '',
  ]
    .filter(Boolean)
    .join(' ');
}

export function AppNavigation() {
  return (
    <nav
      className="app-navigation"
      aria-label="Navegación principal"
    >
      <ul className="app-navigation__list">
        <li>
          {/* end evita que Inicio quede activo en todas las rutas. */}
          <NavLink to="/" end className={linkClass}>
            Inicio
          </NavLink>
        </li>

        <li>
          <NavLink to="/tasks" className={linkClass}>
            Tareas
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
