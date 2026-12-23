import { createContext, useContext, useState, useEffect } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favoris");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favoris", JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (id) => favorites.some((post) => post.id === id);

  const toggleFavorite = (post) => {
    setFavorites((oldFavorites) =>
      oldFavorites.some((item) => item.id === post.id)
        ? oldFavorites.filter((item) => item.id !== post.id)
        : [...oldFavorites, post]
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);