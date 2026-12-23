import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostsList from "./pages/PostsList";
import PostDetail from "./pages/PostDetail";
import UsersList from "./pages/UsersList";
import UserProfile from "./pages/UserProfile";
import NewPost from "./pages/NewPost";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/articles" element={<PostsList />} />
          <Route path="/articles/:id" element={<PostDetail />} />
          <Route path="/auteurs" element={<UsersList />} />
          <Route path="/auteurs/:id" element={<UserProfile />} />
          <Route path="/nouveau" element={<NewPost />} />
          <Route path="/favoris" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}