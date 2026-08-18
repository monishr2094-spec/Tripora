import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Save, MapPin, MessageCircle, CheckCircle } from 'lucide-react';
import { destinations, travelTypes, budgetOptions, interestCategories, attractions } from '../data/mockData';
import { useTrip } from '../context/TripContext';
import './PlanTrip.css';

function generateItinerary({ destination, days, budget, travelType, interests }) {
  const dest = destinations.find((d) => d.id === destination);
  const destAttractions = attractions.filter((a) => a.destinationId === destination);

  const interestFiltered = interests.length
    ? destAttractions.filter((a) => interests.some((i) => a.category.toLowerCase().includes(i.toLowerCase()) || i.toLowerCase().includes(a.category.toLowerCase())))
    : destAttractions;

  const pool = interestFiltered.length ? interestFiltered : destAttractions;

  const schedule = [];
  const times = ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM', '7:00 PM'];
  const labels = ['Morning activity', 'Explore', 'Lunch recommendation', 'Afternoon visit', 'Evening spot', 'Dinner recommendation'];

  for (let d = 0; d < days; d++) {
    const dayItems = [];
    for (let i = 0; i < Math.min(6, pool.length); i++) {
      const item = pool[(d * 3 + i) % pool.length];
      if (i === 2 || i === 5) {
        dayItems.push({ time: times[i], label: labels[i], type: 'meal' });
      } else {
        dayItems.push({ time: times[i], label: item.name, type: 'place', place: item });
      }
    }
    schedule.push({ day: d + 1, items: dayItems });
  }

  return {
    destination: dest,
    days,
    budget,
    travelType,
    interests,
    schedule,
    title: `${dest?.name || 'Trip'} – ${days} Day${days > 1 ? ' Trip' : ' Trip'}`,
  };
}

export default function PlanTrip() {
  const navigate = useNavigate();
  const { setCurrentTrip, saveCurrentTrip, currentTrip } = useTrip();
  const [form, setForm] = useState({
    destination: 'chennai',
    days: 1,
    budget: 'Mid-range (₹₹)',
    travelType: 'Solo',
    interests: [],
  });
  const [itinerary, setItinerary] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (currentTrip) {
      setItinerary(currentTrip);
      setForm({
        destination: currentTrip.destination?.id || 'chennai',
        days: currentTrip.days || 1,
        budget: currentTrip.budget || 'Mid-range (₹₹)',
        travelType: currentTrip.travelType || 'Solo',
        interests: currentTrip.interests || [],
      });
    }
  }, [currentTrip]);

  const toggleInterest = (interest) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trip = generateItinerary(form);
    setItinerary(trip);
    setCurrentTrip(trip);
    setSaved(false);
  };

  const handleSave = async () => {
    await saveCurrentTrip();
    setSaved(true);
  };

  return (
    <div className="plan-page">
      <section className="page-hero page-hero-sm">
        <div className="container">
          <h1><Calendar size={28} /> Plan My Trip</h1>
          <p>Get a personalized itinerary tailored to your preferences</p>
        </div>
      </section>

      <section className="section">
        <div className="container plan-layout">
          <form className="plan-form" onSubmit={handleSubmit}>
            <h2>Trip Details</h2>

            <div className="form-group">
              <label htmlFor="destination">Destination</label>
              <select
                id="destination"
                value={form.destination}
                onChange={(e) => setForm({ ...form, destination: e.target.value })}
              >
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}, {d.country}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="days">Number of Days</label>
              <input
                id="days"
                type="number"
                min={1}
                max={14}
                value={form.days}
                onChange={(e) => setForm({ ...form, days: Number(e.target.value) })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="budget">Budget</label>
              <select
                id="budget"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
              >
                {budgetOptions.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Travel Type</label>
              <div className="chip-group">
                {travelTypes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`chip ${form.travelType === t ? 'active' : ''}`}
                    onClick={() => setForm({ ...form, travelType: t })}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Interests</label>
              <div className="chip-group">
                {interestCategories.map((i) => (
                  <button
                    key={i}
                    type="button"
                    className={`chip ${form.interests.includes(i) ? 'active' : ''}`}
                    onClick={() => toggleInterest(i)}
                  >
                    {i}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Generate Itinerary
            </button>
          </form>

          <div className="plan-result">
            {itinerary ? (
              <>
                <div className="itinerary-header">
                  <h2>{itinerary.title}</h2>
                  <div className="itinerary-meta">
                    <span>{itinerary.travelType}</span>
                    <span>{itinerary.budget}</span>
                    {itinerary.interests.length > 0 && (
                      <span>{itinerary.interests.join(', ')}</span>
                    )}
                  </div>
                </div>

                {itinerary.schedule.map((day) => (
                  <div key={day.day} className="itinerary-day">
                    {itinerary.days > 1 && <h3>Day {day.day}</h3>}
                    <div className="timeline">
                      {day.items.map((item, idx) => (
                        <div key={idx} className={`timeline-item ${item.type}`}>
                          <span className="timeline-time">{item.time}</span>
                          <span className="timeline-dot" />
                          <span className="timeline-label">{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="itinerary-actions">
                  <button className="btn btn-primary" onClick={handleSave}>
                    <Save size={16} />
                    Save Trip
                  </button>
                  <button className="btn btn-secondary" onClick={() => navigate('/map', { state: { trip: itinerary } })}>
                    <MapPin size={16} />
                    View on Map
                  </button>
                  <button className="btn btn-outline" onClick={() => navigate('/chat')}>
                    <MessageCircle size={16} />
                    Ask Tripora
                  </button>
                </div>

                {saved && (
                  <div className="save-confirm">
                    <CheckCircle size={16} /> Trip saved to Favorites!
                  </div>
                )}
              </>
            ) : (
              <div className="plan-empty">
                <Calendar size={48} />
                <h3>Your itinerary will appear here</h3>
                <p>Fill in your trip details and click Generate Itinerary</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
