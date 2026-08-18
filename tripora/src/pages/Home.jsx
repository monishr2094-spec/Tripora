import { useNavigate } from 'react-router-dom';
import { MapPin, MessageCircle, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { DestinationCard } from '../components/Cards';
import { destinations } from '../data/mockData';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content fade-in">
            <span className="hero-badge">
              <Sparkles size={14} /> AI-Powered Travel
            </span>
            <h1>
              <span className="hero-brand">Tripora</span>
              <span className="hero-subtitle">Your AI Travel Guide</span>
            </h1>
            <p className="hero-tagline">&ldquo;Explore More, Stress Less.&rdquo;</p>
            <p className="hero-desc">
              Discover amazing places, plan your perfect trip, find restaurants and hotels,
              and get personalized travel recommendations with your AI travel companion.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg" onClick={() => navigate('/explore')}>
                <MapPin size={18} />
                Start Exploring
              </button>
              <button className="btn btn-secondary btn-lg" onClick={() => navigate('/plan')}>
                <Calendar size={18} />
                Plan My Trip
              </button>
            </div>
            <div className="hero-flow">
              <span>Open Tripora</span>
              <ArrowRight size={14} />
              <span>Enter Destination</span>
              <ArrowRight size={14} />
              <span>Chat with AI</span>
              <ArrowRight size={14} />
              <span>Create Itinerary</span>
            </div>
          </div>
          <div className="hero-visual fade-in">
            <div className="hero-image-wrap">
              <img
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80"
                alt="Travel adventure"
              />
              <div className="hero-float-card">
                <MessageCircle size={20} />
                <div>
                  <strong>Ask Tripora</strong>
                  <p>Best places in Chennai?</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Popular Destinations</h2>
            <p>Start your journey with our top picks</p>
          </div>
          <div className="card-grid">
            {destinations.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card fade-in" onClick={() => navigate('/chat')}>
              <MessageCircle size={32} />
              <h3>AI Travel Chat</h3>
              <p>Ask anything about destinations, food, and itineraries.</p>
            </div>
            <div className="feature-card fade-in" onClick={() => navigate('/plan')}>
              <Calendar size={32} />
              <h3>Trip Planner</h3>
              <p>Get personalized day-by-day itineraries based on your preferences.</p>
            </div>
            <div className="feature-card fade-in" onClick={() => navigate('/explore')}>
              <MapPin size={32} />
              <h3>Explore Places</h3>
              <p>Discover attractions, restaurants, hotels, and activities.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-inner">
          <h2>Ready to explore Chennai?</h2>
          <p>Chat with Tripora and get instant recommendations for your next adventure.</p>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/chat')}>
            <MessageCircle size={18} />
            Chat with Tripora
          </button>
        </div>
      </section>
    </div>
  );
}
