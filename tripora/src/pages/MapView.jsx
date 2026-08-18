import { useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Navigation, Landmark, Utensils, Hotel } from 'lucide-react';
import MapPlaceholder, { MapActions } from '../components/MapPlaceholder';
import { attractions, restaurants, hotels, getDestinationById } from '../data/mockData';
import { openDirections } from '../services/mapsService';
import './MapView.css';

export default function MapView() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedLocation = location.state?.location || null;
  const trip = location.state?.trip || null;

  const center = trip?.destination
    ? getDestinationById(trip.destination.id)
    : getDestinationById('chennai');

  const allMarkers = [
    ...attractions.filter((a) => a.destinationId === 'chennai'),
    ...restaurants.filter((r) => r.destinationId === 'chennai').slice(0, 3),
    ...hotels.filter((h) => h.destinationId === 'chennai').slice(0, 2),
  ];

  const categories = [
    { id: 'attractions', label: 'Tourist Attractions', icon: Landmark, items: attractions.filter((a) => a.destinationId === 'chennai') },
    { id: 'restaurants', label: 'Restaurants', icon: Utensils, items: restaurants.filter((r) => r.destinationId === 'chennai') },
    { id: 'hotels', label: 'Hotels', icon: Hotel, items: hotels.filter((h) => h.destinationId === 'chennai') },
  ];

  return (
    <div className="map-page">
      <section className="page-hero page-hero-sm">
        <div className="container">
          <h1><MapPin size={28} /> Maps &amp; Directions</h1>
          <p>View recommended locations and get directions</p>
        </div>
      </section>

      <section className="section">
        <div className="container map-layout">
          <div className="map-main">
            <MapPlaceholder
              center={center}
              markers={allMarkers}
              selectedLocation={selectedLocation}
            />
            <div className="map-actions-bar">
              <MapActions location={selectedLocation || center} />
              <button
                className="btn btn-secondary"
                onClick={() => openDirections(selectedLocation || center)}
              >
                <Navigation size={16} />
                Get Directions
              </button>
            </div>
          </div>

          <aside className="map-sidebar">
            {selectedLocation && (
              <div className="selected-location-card">
                <h3>{selectedLocation.name}</h3>
                <p>{selectedLocation.description || selectedLocation.location}</p>
                <MapActions location={selectedLocation} />
              </div>
            )}

            {trip && (
              <div className="trip-locations">
                <h3>{trip.title}</h3>
                {trip.schedule.flatMap((d) => d.items.filter((i) => i.place)).map((item, idx) => (
                  <button
                    key={idx}
                    className="map-list-item"
                    onClick={() => navigate('/map', { state: { location: item.place, trip } })}
                  >
                    <MapPin size={14} />
                    <span>{item.time} — {item.label}</span>
                  </button>
                ))}
              </div>
            )}

            {categories.map(({ id, label, icon: Icon, items }) => (
              <div key={id} className="map-category">
                <h3><Icon size={16} /> {label}</h3>
                {items.map((item) => (
                  <button
                    key={item.id}
                    className={`map-list-item ${selectedLocation?.id === item.id ? 'active' : ''}`}
                    onClick={() => navigate('/map', { state: { location: item, trip } })}
                  >
                    <MapPin size={14} />
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            ))}
          </aside>
        </div>
      </section>
    </div>
  );
}
