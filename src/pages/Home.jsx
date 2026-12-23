import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section>
      <h1>Bienvenue dans MiniBlog Explorer</h1>
      <p>Découvrez des articles et leurs auteurs.</p>
      <p><Link to="/articles">Voir les articles</Link></p>
      <p><Link to="/auteurs">Voir les auteurs</Link></p>
    </section>
  );
}