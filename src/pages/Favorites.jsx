import { useFavorites } from "../context/FavoritesContext";
import PostCard from "../components/PostCard";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <section>
      <h1>Mes favoris</h1>
      {favorites.length === 0
        ? <p>Aucun favori pour le moment.</p>
        : favorites.map((post) => <PostCard key={post.id} post={post} />)}
    </section>
  );
}