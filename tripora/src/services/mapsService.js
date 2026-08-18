/**
 * Maps Service – ready for Google Maps / OpenStreetMap integration
 * Set VITE_MAPS_API_KEY and VITE_MAPS_PROVIDER in .env
 */

const MAPS_API_KEY = import.meta.env.VITE_MAPS_API_KEY || null;
const MAPS_PROVIDER = import.meta.env.VITE_MAPS_PROVIDER || 'mock';

export function isMapsConfigured() {
  return Boolean(MAPS_API_KEY);
}

export function getMapsProvider() {
  return MAPS_PROVIDER;
}

export function getDirectionsUrl(origin, destination) {
  const from = encodeURIComponent(origin);
  const to = encodeURIComponent(`${destination.lat},${destination.lng}`);

  if (MAPS_PROVIDER === 'google' && MAPS_API_KEY) {
    return `https://www.google.com/maps/dir/?api=1&origin=${from}&destination=${to}&key=${MAPS_API_KEY}`;
  }

  return `https://www.openstreetmap.org/directions?from=${from}&to=${to}`;
}

export function getEmbedMapUrl(center, markers = []) {
  if (MAPS_PROVIDER === 'google' && MAPS_API_KEY) {
    const markerParams = markers
      .map((m) => `&markers=${m.lat},${m.lng}`)
      .join('');
    return `https://www.google.com/maps/embed/v1/view?key=${MAPS_API_KEY}&center=${center.lat},${center.lng}&zoom=13${markerParams}`;
  }

  return null;
}

export function openDirections(location, userLocation = 'Chennai, India') {
  const url = getDirectionsUrl(userLocation, location.coordinates || location);
  window.open(url, '_blank', 'noopener,noreferrer');
}
