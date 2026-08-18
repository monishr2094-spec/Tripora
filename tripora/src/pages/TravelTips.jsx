import { Bus, Sun, Utensils, Shield, Heart, Backpack } from 'lucide-react';
import { travelTips } from '../data/mockData';
import './TravelTips.css';

const iconMap = {
  bus: Bus,
  sun: Sun,
  utensils: Utensils,
  shield: Shield,
  heart: Heart,
  backpack: Backpack,
};

export default function TravelTips() {
  return (
    <div className="tips-page">
      <section className="page-hero page-hero-sm">
        <div className="container">
          <h1>Travel Tips</h1>
          <p>Essential information for your Chennai adventure</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="tips-grid">
            {travelTips.map((tip) => {
              const Icon = iconMap[tip.icon] || Sun;
              return (
                <article key={tip.id} className="tip-card fade-in">
                  <div className="tip-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{tip.title}</h3>
                  <ul>
                    {tip.tips.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
