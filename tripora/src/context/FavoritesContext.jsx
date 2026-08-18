import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as db from '../services/databaseService';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    db.getFavorites().then((data) => {
      setFavorites(data);
      setLoading(false);
    });
  }, []);

  const toggleFavorite = useCallback(async (item) => {
    const exists = favorites.some((f) => f.id === item.id && f.type === item.type);
    if (exists) {
      const updated = await db.removeFavorite(item.id, item.type);
      setFavorites(updated);
    } else {
      const updated = await db.saveFavorite(item);
      setFavorites(updated);
    }
  }, [favorites]);

  const isFavorite = useCallback(
    (id, type) => favorites.some((f) => f.id === id && f.type === type),
    [favorites]
  );

  const removeFavorite = useCallback(async (id, type) => {
    const updated = await db.removeFavorite(id, type);
    setFavorites(updated);
  }, []);

  return (
    <FavoritesContext.Provider value={{ favorites, loading, toggleFavorite, isFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
