import { useParams, useNavigate, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import { useFavorites } from "../context/FavoritesContext";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: post, loading, error } = useFetch(API_URL + "/posts/" + id);
  const { data: comments } = useFetch(API_URL + "/posts/" + id + "/comments");
  const { isFavorite, toggleFavorite } = useFavorites();

  if (loading) return <Loader />;
  if (error || !post || !post.id) return <ErrorMessage message="Article introuvable" />;

  return (
    <article>
      <button onClick={() => navigate(-1)}>Retour</button>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <p><Link to={"/auteurs/" + post.userId}>Voir l'auteur</Link></p>
      <button onClick={() => toggleFavorite(post)}>
        {isFavorite(post.id) ? "★ Retirer des favoris" : "☆ Ajouter aux favoris"}
      </button>
      <h2>Commentaires ({comments ? comments.length : 0})</h2>
      {comments && comments.map((comment) => (
        <div className="card" key={comment.id}>
          <strong>{comment.email}</strong>
          <p>{comment.body}</p>
        </div>
      ))}
    </article>
  );
}