import { Star, MapPin, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FavoriteButton from './FavoriteButton';
import './Card.css';

export function DestinationCard({ destination }) {
  const navigate = useNavigate();

  return (
    <article className="card destination-card fade-in">
      <div className="card-image-wrap">
        <img src={destination.image} alt={destination.name} loading="lazy" />
        <FavoriteButton item={{ ...destination, type: 'place' }} />
      </div>
      <div className="card-body">
        <div className="card-meta">
          <MapPin size={14} />
          <span>{destination.country}</span>
        </div>
        <h3>{destination.name}</h3>
        <p className="card-desc">{destination.description}</p>
        <div className="card-tags">
          {destination.popularAttractions.slice(0, 3).map((a) => (
            <span key={a} className="tag">{a}</span>
          ))}
          {destination.popularAttractions.length > 3 && (
            <span className="tag tag-more">+{destination.popularAttractions.length - 3}</span>
          )}
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => navigate(`/explore?city=${destination.id}`)}>
          Explore
        </button>
      </div>
    </article>
  );
}

export function AttractionCard({ item }) {
  const navigate = useNavigate();

  return (
    <article className="card item-card fade-in">
      <div className="card-image-wrap card-image-sm">
        <img src={item.image} alt={item.name} loading="lazy" />
        <FavoriteButton item={{ ...item, type: 'place' }} />
        <span className="card-badge">{item.category}</span>
      </div>
      <div className="card-body">
        <h3>{item.name}</h3>
        <p className="card-desc">{item.description}</p>
        <div className="card-info-row">
          <span className="rating"><Star size={14} fill="currentColor" /> {item.rating}</span>
          <span><Clock size={14} /> {item.duration}</span>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => navigate('/map', { state: { location: item } })}>
          View on Map
        </button>
      </div>
    </article>
  );
}

export function RestaurantCard({ restaurant, showFilters = false }) {
  const navigate = useNavigate();

  return (
    <article className="card item-card fade-in">
      <div className="card-image-wrap card-image-sm">
        <img src={restaurant.image} alt={restaurant.name} loading="lazy" />
        <FavoriteButton item={{ ...restaurant, type: 'restaurant' }} />
      </div>
      <div className="card-body">
        <h3>{restaurant.name}</h3>
        <div className="card-info-row">
          <span className="tag">{restaurant.cuisine}</span>
          <span className="rating"><Star size={14} fill="currentColor" /> {restaurant.rating}</span>
          <span className="price">{restaurant.priceRange}</span>
        </div>
        <p className="card-meta-text"><MapPin size={13} /> {restaurant.location}</p>
        {showFilters && <p className="card-meta-text">{restaurant.distance} away</p>}
        <button className="btn btn-outline btn-sm" onClick={() => navigate('/map', { state: { location: restaurant } })}>
          View Details
        </button>
      </div>
    </article>
  );
}

export function HotelCard({ hotel }) {
  const navigate = useNavigate();

  return (
    <article className="card item-card fade-in">
      <div className="card-image-wrap card-image-sm">
        <img src={hotel.image} alt={hotel.name} loading="lazy" />
        <FavoriteButton item={{ ...hotel, type: 'hotel' }} />
      </div>
      <div className="card-body">
        <h3>{hotel.name}</h3>
        <div className="card-info-row">
          <span className="rating"><Star size={14} fill="currentColor" /> {hotel.rating}</span>
          <span className="price">{hotel.priceRange}</span>
        </div>
        <p className="card-meta-text"><MapPin size={13} /> {hotel.location}</p>
        <div className="card-tags">
          {hotel.facilities.slice(0, 4).map((f) => (
            <span key={f} className="tag tag-sm">{f}</span>
          ))}
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => navigate('/map', { state: { location: hotel } })}>
          View Details
        </button>
      </div>
    </article>
  );
}

export function ActivityCard({ activity }) {
  return (
    <article className="card item-card fade-in">
      <div className="card-image-wrap card-image-sm">
        <img src={activity.image} alt={activity.name} loading="lazy" />
        <FavoriteButton item={{ ...activity, type: 'activity' }} />
        <span className="card-badge">{activity.category}</span>
      </div>
      <div className="card-body">
        <h3>{activity.name}</h3>
        <p className="card-desc">{activity.description}</p>
        <div className="card-info-row">
          <span className="rating"><Star size={14} fill="currentColor" /> {activity.rating}</span>
          <span>{activity.price}</span>
          <span><Clock size={14} /> {activity.duration}</span>
        </div>
      </div>
    </article>
  );
}
