import { createContext, useContext, useState, useCallback } from 'react';
import * as db from '../services/databaseService';

const TripContext = createContext(null);

export function TripProvider({ children }) {
  const [currentTrip, setCurrentTrip] = useState(null);
  const [savedTrips, setSavedTrips] = useState([]);

  const saveCurrentTrip = useCallback(async () => {
    if (!currentTrip) return;
    const trips = await db.saveTrip(currentTrip);
    setSavedTrips(trips);
    return trips;
  }, [currentTrip]);

  const loadSavedTrips = useCallback(async () => {
    const trips = await db.getTrips();
    setSavedTrips(trips);
    return trips;
  }, []);

  return (
    <TripContext.Provider
      value={{
        currentTrip,
        setCurrentTrip,
        savedTrips,
        saveCurrentTrip,
        loadSavedTrips,
      }}
    >
      {children}
    </TripContext.Provider>
  );
}

export function useTrip() {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error('useTrip must be used within TripProvider');
  return ctx;
}
