import { NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function Navbar() {
  const { favorites } = useFavorites();

  const linkClass = ({ isActive }) => isActive ? "lien actif" : "lien";

  return (
    <nav className="navbar">
      <NavLink to="/" end className={linkClass}>Accueil</NavLink>
      <NavLink to="/articles" className={linkClass}>Articles</NavLink>
      <NavLink to="/auteurs" className={linkClass}>Auteurs</NavLink>
      <NavLink to="/nouveau" className={linkClass}>Nouvel article</NavLink>
      <NavLink to="/favoris" className={linkClass}>
        Favoris ({favorites.length})
      </NavLink>
    </nav>
  );
}