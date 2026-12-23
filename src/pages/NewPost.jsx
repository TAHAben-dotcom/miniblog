import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setMessage("Tous les champs sont obligatoires.");
      return;
    }

    setSending(true);
    try {
      const res = await fetch(API_URL + "/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body, userId: 1 })
      });
      const created = await res.json();
      setMessage("Article créé avec l'id " + created.id + " (simulation).");
      setTimeout(() => navigate("/articles"), 1500);
    } catch {
      setMessage("Échec de l'envoi, réessayez.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section>
      <h1>Nouvel article</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Titre"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Contenu"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <button disabled={sending}>
          {sending ? "Envoi..." : "Publier"}
        </button>
        {message && <p>{message}</p>}
      </form>
    </section>
  );
}