import { Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import './FavoriteButton.css';

export default function FavoriteButton({ item }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(item.id, item.type);

  return (
    <button
      className={`favorite-btn ${active ? 'active' : ''}`}
      onClick={(e) => { e.stopPropagation(); toggleFavorite(item); }}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart size={18} fill={active ? 'currentColor' : 'none'} />
    </button>
  );
}
