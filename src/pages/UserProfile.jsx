import { useParams, Link } from "react-router-dom";
import { API_URL } from "../api";
import useFetch from "../hooks/useFetch";
import PostCard from "../components/PostCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function UserProfile() {
  const { id } = useParams();
  const { data: user, loading, error } = useFetch(API_URL + "/users/" + id);
  const { data: posts } = useFetch(API_URL + "/users/" + id + "/posts");

  if (loading) return <Loader />;
  if (error || !user || !user.id) return <ErrorMessage message="Auteur introuvable" />;

  return (
    <section>
      <h1>{user.name}</h1>
      <p>Email : {user.email}</p>
      <p>Ville : {user.address.city}</p>
      <h2>Ses articles</h2>
      {posts && posts.map((post) => <PostCard key={post.id} post={post} />)}
      <Link to="/auteurs">Retour aux auteurs</Link>
    </section>
  );
}