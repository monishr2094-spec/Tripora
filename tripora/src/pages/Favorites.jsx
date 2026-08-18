import { Heart, MapPin, Utensils, Hotel, Calendar, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useTrip } from '../context/TripContext';
import { useEffect } from 'react';
import * as db from '../services/databaseService';
import './Favorites.css';

const typeIcons = {
  place: MapPin,
  restaurant: Utensils,
  hotel: Hotel,
  activity: MapPin,
  trip: Calendar,
};

const typeLabels = {
  place: 'Places',
  restaurant: 'Restaurants',
  hotel: 'Hotels',
  activity: 'Activities',
  trip: 'Trips',
};

export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites();
  const { savedTrips, loadSavedTrips, setCurrentTrip } = useTrip();
  const navigate = useNavigate();

  useEffect(() => {
    loadSavedTrips();
  }, [loadSavedTrips]);

  const allItems = [
    ...favorites,
    ...savedTrips.map((t) => ({ ...t, type: 'trip', name: t.title })),
  ];

  const grouped = Object.keys(typeLabels).reduce((acc, type) => {
    acc[type] = allItems.filter((i) => i.type === type);
    return acc;
  }, {});

  const totalCount = allItems.length;

  return (
    <div className="favorites-page">
      <section className="page-hero page-hero-sm">
        <div className="container">
          <h1><Heart size={28} /> Favorites</h1>
          <p>Your saved places, restaurants, hotels, and trips</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {totalCount === 0 ? (
            <div className="favorites-empty">
              <Heart size={48} />
              <h3>No favorites yet</h3>
              <p>Save places, restaurants, hotels, or trips to see them here.</p>
              <button className="btn btn-primary" onClick={() => navigate('/explore')}>
                Start Exploring
              </button>
            </div>
          ) : (
            Object.entries(grouped).map(([type, items]) => {
              if (items.length === 0) return null;
              const Icon = typeIcons[type];
              return (
                <div key={type} className="favorites-group">
                  <h2><Icon size={20} /> {typeLabels[type]} ({items.length})</h2>
                  <div className="favorites-grid">
                    {items.map((item) => (
                      <div key={`${item.type}-${item.id}`} className="favorite-item">
                        {item.image && (
                          <img src={item.image} alt={item.name} />
                        )}
                        <div className="favorite-item-body">
                          <h4>{item.name || item.title}</h4>
                          <p>{item.description || item.location || `${item.days} days · ${item.travelType}`}</p>
                          <div className="favorite-item-actions">
                            {type === 'trip' ? (
                              <>
                                <button
                                  className="btn btn-outline btn-sm"
                                  onClick={() => { setCurrentTrip(item); navigate('/plan'); }}
                                >
                                  View Trip
                                </button>
                                <button
                                  className="btn-icon danger"
                                  onClick={async () => { await db.removeTrip(item.id); loadSavedTrips(); }}
                                  aria-label="Remove"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </>
                            ) : (
                              <button
                                className="btn btn-outline btn-sm"
                                onClick={() => navigate('/map', { state: { location: item } })}
                              >
                                View on Map
                              </button>
                            )}
                            {type !== 'trip' && (
                              <button
                                className="btn-icon danger"
                                onClick={() => removeFavorite(item.id, item.type)}
                                aria-label="Remove"
                              >
                                <Trash2 size={16} />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
