
import { NavLink } from 'react-router-dom';

export default function Navbar() {

  const style = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar">

      <NavLink to="/" end className={style}>
        Accueil
      </NavLink>

      <NavLink to="/articles" className={style}>
        Articles
      </NavLink>

      <NavLink to="/auteurs" className={style}>
        Auteurs
      </NavLink>

      <NavLink to="/nouveau" className={style}>
        Nouvel article
      </NavLink>

      <NavLink to="/favoris" className={style}>
        Favoris
      </NavLink>

    </nav>
  );
}
