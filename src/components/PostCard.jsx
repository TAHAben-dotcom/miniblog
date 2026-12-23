
import { Link } from "react-router-dom";

export default function PostCard({ post, onDelete }) {
  return (
    <article className="card">
      <h3>{post.title}</h3>
      <p>{post.body.slice(0, 100)}...</p>

      <Link to={"/articles/" + post.id}>
        Lire la suite
      </Link>

      <button
        className="delete-btn"
        onClick={() => onDelete(post.id)}
      >
        Delete
      </button>
    </article>
  );
}
