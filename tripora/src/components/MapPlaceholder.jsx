import { MapPin, Navigation } from 'lucide-react';
import { openDirections } from '../services/mapsService';
import './MapPlaceholder.css';

export default function MapPlaceholder({ center, markers = [], selectedLocation = null }) {
  const allMarkers = selectedLocation
    ? [...markers, selectedLocation]
    : markers;

  return (
    <div className="map-placeholder">
      <div className="map-visual">
        <div className="map-grid" />
        {allMarkers.map((m, i) => (
          <div
            key={m.id || i}
            className={`map-pin ${selectedLocation?.id === m.id ? 'selected' : ''}`}
            style={{
              left: `${15 + (i * 17) % 70}%`,
              top: `${20 + (i * 23) % 55}%`,
            }}
          >
            <MapPin size={20} />
          </div>
        ))}
        <div className="map-center-label">
          <Navigation size={16} />
          <span>{center?.name || 'Chennai'}</span>
        </div>
      </div>
      <p className="map-note">
        Map preview — connect Google Maps or OpenStreetMap API for live maps
      </p>
    </div>
  );
}

export function MapActions({ location }) {
  if (!location) return null;

  return (
    <button
      className="btn btn-primary"
      onClick={() => openDirections(location)}
    >
      <Navigation size={16} />
      Get Directions
    </button>
  );
}
