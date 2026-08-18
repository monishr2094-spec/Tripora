import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Landmark, Utensils, Hotel, Zap } from 'lucide-react';
import { DestinationCard, AttractionCard, RestaurantCard, HotelCard, ActivityCard } from '../components/Cards';
import {
  destinations,
  attractions,
  restaurants,
  hotels,
  activities,
  searchDestinations,
  getDestinationById,
} from '../data/mockData';
import './Explore.css';

const tabs = [
  { id: 'destinations', label: 'Destinations', icon: Search },
  { id: 'attractions', label: 'Attractions', icon: Landmark },
  { id: 'restaurants', label: 'Restaurants', icon: Utensils },
  { id: 'hotels', label: 'Hotels', icon: Hotel },
  { id: 'activities', label: 'Activities', icon: Zap },
];

export default function Explore() {
  const [searchParams] = useSearchParams();
  const cityParam = searchParams.get('city');
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('destinations');
  const [selectedCity, setSelectedCity] = useState(cityParam || 'chennai');

  useEffect(() => {
    if (cityParam) {
      setSelectedCity(cityParam);
      setActiveTab('attractions');
    }
  }, [cityParam]);

  const filteredDestinations = searchDestinations(query);
  const city = getDestinationById(selectedCity);

  const filterByCity = (items) =>
    items.filter((i) => i.destinationId === selectedCity);

  return (
    <div className="explore-page">
      <section className="page-hero">
        <div className="container">
          <h1>Explore Destinations</h1>
          <p>Search cities, browse attractions, restaurants, hotels, and activities</p>
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search for a city or destination..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="explore-tabs">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`explore-tab ${activeTab === id ? 'active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>

          {activeTab !== 'destinations' && (
            <div className="city-filter">
              <label>Showing results for:</label>
              <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
          )}

          {activeTab === 'destinations' && (
            <div className="card-grid">
              {filteredDestinations.map((d) => (
                <DestinationCard key={d.id} destination={d} />
              ))}
              {filteredDestinations.length === 0 && (
                <p className="empty-msg">No destinations found for &ldquo;{query}&rdquo;</p>
              )}
            </div>
          )}

          {activeTab === 'attractions' && (
            <div className="card-grid card-grid-sm">
              {filterByCity(attractions).map((a) => (
                <AttractionCard key={a.id} item={a} />
              ))}
            </div>
          )}

          {activeTab === 'restaurants' && (
            <RestaurantSection items={filterByCity(restaurants)} />
          )}

          {activeTab === 'hotels' && (
            <HotelSection items={filterByCity(hotels)} />
          )}

          {activeTab === 'activities' && (
            <div className="card-grid card-grid-sm">
              {filterByCity(activities).map((a) => (
                <ActivityCard key={a.id} activity={a} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function RestaurantSection({ items }) {
  const [cuisine, setCuisine] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [price, setPrice] = useState('all');

  const cuisines = ['all', ...new Set(items.map((r) => r.cuisine))];

  const filtered = items.filter((r) => {
    if (cuisine !== 'all' && r.cuisine !== cuisine) return false;
    if (r.rating < minRating) return false;
    if (price !== 'all' && r.priceRange !== price) return false;
    return true;
  });

  return (
    <>
      <div className="filters-bar">
        <select value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
          {cuisines.map((c) => (
            <option key={c} value={c}>{c === 'all' ? 'All Cuisines' : c}</option>
          ))}
        </select>
        <select value={minRating} onChange={(e) => setMinRating(Number(e.target.value))}>
          <option value={0}>Any Rating</option>
          <option value={4}>4+ Stars</option>
          <option value={4.5}>4.5+ Stars</option>
        </select>
        <select value={price} onChange={(e) => setPrice(e.target.value)}>
          <option value="all">Any Price</option>
          <option value="₹">Budget (₹)</option>
          <option value="₹₹">Mid (₹₹)</option>
          <option value="₹₹₹">Premium (₹₹₹)</option>
        </select>
      </div>
      <div className="card-grid card-grid-sm">
        {filtered.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} showFilters />
        ))}
      </div>
    </>
  );
}

function HotelSection({ items }) {
  const [minRating, setMinRating] = useState(0);
  const [price, setPrice] = useState('all');
  const [facility, setFacility] = useState('all');

  const allFacilities = ['all', ...new Set(items.flatMap((h) => h.facilities))];

  const filtered = items.filter((h) => {
    if (h.rating < minRating) return false;
    if (price !== 'all' && h.priceRange !== price) return false;
    if (facility !== 'all' && !h.facilities.includes(facility)) return false;
    return true;
  });

  return (
    <>
      <div className="filters-bar">
        <select value={minRating} onChange={(e) => setMinRating(Number(e.target.value))}>
          <option value={0}>Any Rating</option>
          <option value={4}>4+ Stars</option>
          <option value={4.5}>4.5+ Stars</option>
        </select>
        <select value={price} onChange={(e) => setPrice(e.target.value)}>
          <option value="all">Any Price</option>
          <option value="₹₹">Budget (₹₹)</option>
          <option value="₹₹₹">Mid (₹₹₹)</option>
          <option value="₹₹₹₹">Luxury (₹₹₹₹)</option>
        </select>
        <select value={facility} onChange={(e) => setFacility(e.target.value)}>
          {allFacilities.map((f) => (
            <option key={f} value={f}>{f === 'all' ? 'All Facilities' : f}</option>
          ))}
        </select>
      </div>
      <div className="card-grid card-grid-sm">
        {filtered.map((h) => (
          <HotelCard key={h.id} hotel={h} />
        ))}
      </div>
    </>
  );
}
