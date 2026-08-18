/**
 * Database Service – ready for Supabase / Firebase integration
 * Currently uses localStorage for demo persistence
 */

const STORAGE_KEYS = {
  favorites: 'tripora_favorites',
  trips: 'tripora_trips',
};

function read(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function write(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export async function getFavorites() {
  return read(STORAGE_KEYS.favorites);
}

export async function saveFavorite(item) {
  const favorites = read(STORAGE_KEYS.favorites);
  const exists = favorites.some((f) => f.id === item.id && f.type === item.type);
  if (!exists) {
    favorites.push({ ...item, savedAt: new Date().toISOString() });
    write(STORAGE_KEYS.favorites, favorites);
  }
  return favorites;
}

export async function removeFavorite(id, type) {
  const favorites = read(STORAGE_KEYS.favorites).filter(
    (f) => !(f.id === id && f.type === type)
  );
  write(STORAGE_KEYS.favorites, favorites);
  return favorites;
}

export async function isFavorite(id, type) {
  return read(STORAGE_KEYS.favorites).some((f) => f.id === id && f.type === type);
}

export async function getTrips() {
  return read(STORAGE_KEYS.trips);
}

export async function saveTrip(trip) {
  const trips = read(STORAGE_KEYS.trips);
  trips.push({ ...trip, id: `trip-${Date.now()}`, savedAt: new Date().toISOString() });
  write(STORAGE_KEYS.trips, trips);
  return trips;
}

export async function removeTrip(tripId) {
  const trips = read(STORAGE_KEYS.trips).filter((t) => t.id !== tripId);
  write(STORAGE_KEYS.trips, trips);
  return trips;
}

// Future: replace with Supabase/Firebase calls
// export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
