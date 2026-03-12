import { createContext, useState } from "react";

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {

  const [favorites, setFavorites] = useState([]);

  function addToFavorites(product) {

    const exists = favorites.find(item => item.id === product.id);

    if (exists) {
      removeFromFavorites(product.id);
      return;
    }

    setFavorites([...favorites, product]);
  }

  function removeFromFavorites(id) {
    setFavorites(favorites.filter(item => item.id !== id));
  }

  function isFavorite(id) {
    return favorites.some(item => item.id === id);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}