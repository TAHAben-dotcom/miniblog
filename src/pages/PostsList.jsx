
import { useState } from "react";
import { API_URL } from "../api";
import useFetch from "../hooks/useFetch";
import PostCard from "../components/PostCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function PostsList() {
  const [search, setSearch] = useState("");

  const [deletedIds, setDeletedIds] = useState(() => {
    return JSON.parse(localStorage.getItem("deletedPosts") || "[]");
  });

  const { data: posts, loading, error } = useFetch(
    API_URL + "/posts"
  );

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this article?"
    );

    if (!confirmDelete) return;

    const updatedIds = [...deletedIds, id];

    setDeletedIds(updatedIds);
    localStorage.setItem("deletedPosts", JSON.stringify(updatedIds));
  };

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  const visiblePosts = (posts || []).filter(
    (post) => !deletedIds.includes(post.id)
  );

  const filtered = visiblePosts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <h1>Articles</h1>

      <input
        type="search"
        placeholder="Rechercher un article..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>{filtered.length} article(s) trouvé(s)</p>

      {filtered.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onDelete={handleDelete}
        />
      ))}
    </section>
  );
}
