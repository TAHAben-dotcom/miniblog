import { Link } from "react-router-dom";
import { API_URL } from "../api";
import useFetch from "../hooks/useFetch";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function UsersList() {
  const { data: users, loading, error } = useFetch(API_URL + "/users");

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section>
      <h1>Auteurs</h1>
      {users.map((user) => (
        <div className="card" key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <p>{user.address.city}</p>
          <Link to={"/auteurs/" + user.id}>Voir le profil</Link>
        </div>
      ))}
    </section>
  );
}