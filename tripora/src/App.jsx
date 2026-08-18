import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import { TripProvider } from './context/TripContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import PlanTrip from './pages/PlanTrip';
import Chat from './pages/Chat';
import Favorites from './pages/Favorites';
import TravelTips from './pages/TravelTips';
import MapView from './pages/MapView';

export default function App() {
  return (
    <BrowserRouter>
      <FavoritesProvider>
        <TripProvider>
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/plan" element={<PlanTrip />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/tips" element={<TravelTips />} />
              <Route path="/map" element={<MapView />} />
            </Routes>
          </main>
          <Footer />
        </TripProvider>
      </FavoritesProvider>
    </BrowserRouter>
  );
}
