import { NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  `navlink ${isActive ? "navlink--active" : ""}`;

function Navbar() {
  return (
    <header className="header">
      <div className="header__brand">
        <span className="dot" />
        <span className="brand__text">TechServices</span>
      </div>

      <nav className="header__nav" aria-label="Navegación principal">
        <NavLink to="/" end className={navLinkClass}>
          Inicio
        </NavLink>
        <NavLink to="/servicios" className={navLinkClass}>
          Servicios
        </NavLink>
        <NavLink to="/acerca" className={navLinkClass}>
          Acerca
        </NavLink>
        <NavLink to="/contacto" className={navLinkClass}>
          Contacto
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
