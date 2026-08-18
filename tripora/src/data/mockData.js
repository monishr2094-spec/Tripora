export const destinations = [
  {
    id: 'chennai',
    name: 'Chennai',
    country: 'India',
    description: 'A vibrant coastal city blending ancient temples, colonial heritage, and modern culture.',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80',
    popularAttractions: ['Marina Beach', 'Kapaleeshwarar Temple', 'Fort St. George', 'Government Museum', 'San Thome Basilica', 'Guindy National Park'],
    bestTime: 'November to February',
    coordinates: { lat: 13.0827, lng: 80.2707 },
  },
  {
    id: 'goa',
    name: 'Goa',
    country: 'India',
    description: 'Sun-kissed beaches, Portuguese architecture, and a laid-back coastal vibe.',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80',
    popularAttractions: ['Baga Beach', 'Basilica of Bom Jesus', 'Fort Aguada', 'Dudhsagar Falls'],
    bestTime: 'November to March',
    coordinates: { lat: 15.2993, lng: 74.1240 },
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    country: 'India',
    description: 'The Pink City of majestic forts, royal palaces, and colorful bazaars.',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80',
    popularAttractions: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Jantar Mantar'],
    bestTime: 'October to March',
    coordinates: { lat: 26.9124, lng: 75.7873 },
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    country: 'India',
    description: 'India\'s bustling financial capital with iconic landmarks and street food culture.',
    image: 'https://images.unsplash.com/photo-1566554273541-37a9ca77aae6?w=800&q=80',
    popularAttractions: ['Gateway of India', 'Marine Drive', 'Elephanta Caves', 'Colaba Causeway'],
    bestTime: 'November to February',
    coordinates: { lat: 19.0760, lng: 72.8777 },
  },
];

export const attractions = [
  {
    id: 'marina-beach',
    name: 'Marina Beach',
    destinationId: 'chennai',
    type: 'attraction',
    description: 'One of the longest urban beaches in the world, perfect for sunrise walks and street food.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
    rating: 4.5,
    category: 'Nature',
    coordinates: { lat: 13.0500, lng: 80.2824 },
    duration: '2 hours',
  },
  {
    id: 'kapaleeshwarar',
    name: 'Kapaleeshwarar Temple',
    destinationId: 'chennai',
    type: 'attraction',
    description: 'A stunning Dravidian-style Shiva temple with a towering gopuram in Mylapore.',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80',
    rating: 4.7,
    category: 'Culture',
    coordinates: { lat: 13.0339, lng: 80.2696 },
    duration: '1.5 hours',
  },
  {
    id: 'fort-st-george',
    name: 'Fort St. George',
    destinationId: 'chennai',
    type: 'attraction',
    description: 'The first English fortress in India, housing a museum of colonial artifacts.',
    image: 'https://images.unsplash.com/photo-1524492417197-784162561f45?w=600&q=80',
    rating: 4.3,
    category: 'History',
    coordinates: { lat: 13.0797, lng: 80.2870 },
    duration: '2 hours',
  },
  {
    id: 'govt-museum',
    name: 'Government Museum',
    destinationId: 'chennai',
    type: 'attraction',
    description: 'One of India\'s oldest museums with bronze galleries and archaeological treasures.',
    image: 'https://images.unsplash.com/photo-1566127444979-b3faf2a4b0b5?w=600&q=80',
    rating: 4.4,
    category: 'History',
    coordinates: { lat: 13.0709, lng: 80.2624 },
    duration: '2.5 hours',
  },
  {
    id: 'san-thome',
    name: 'San Thome Basilica',
    destinationId: 'chennai',
    type: 'attraction',
    description: 'A beautiful neo-Gothic basilica built over the tomb of St. Thomas the Apostle.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80',
    rating: 4.6,
    category: 'Culture',
    coordinates: { lat: 13.0330, lng: 80.2776 },
    duration: '1 hour',
  },
  {
    id: 'guindy-park',
    name: 'Guindy National Park',
    destinationId: 'chennai',
    type: 'attraction',
    description: 'A rare urban national park with deer, snakes, and lush greenery in the heart of Chennai.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80',
    rating: 4.2,
    category: 'Nature',
    coordinates: { lat: 13.0067, lng: 80.2206 },
    duration: '3 hours',
  },
  {
    id: 'besant-nagar-church',
    name: 'Besant Nagar Church',
    destinationId: 'chennai',
    type: 'attraction',
    description: 'A serene seaside church near Elliot\'s Beach, popular for evening visits.',
    image: 'https://images.unsplash.com/photo-1438036784870-8567e9982c37?w=600&q=80',
    rating: 4.4,
    category: 'Culture',
    coordinates: { lat: 13.0002, lng: 80.2669 },
    duration: '1 hour',
  },
];

export const restaurants = [
  {
    id: 'dakshin',
    name: 'Dakshin',
    destinationId: 'chennai',
    type: 'restaurant',
    cuisine: 'South Indian',
    rating: 4.8,
    priceRange: '₹₹₹',
    location: 'Cathedral Road, Chennai',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
    description: 'Award-winning restaurant serving authentic South Indian delicacies in a royal setting.',
    coordinates: { lat: 13.0437, lng: 80.2512 },
    distance: '2.5 km',
  },
  {
    id: 'murugan-idli',
    name: 'Murugan Idli Shop',
    destinationId: 'chennai',
    type: 'restaurant',
    cuisine: 'South Indian',
    rating: 4.5,
    priceRange: '₹',
    location: 'T. Nagar, Chennai',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80',
    description: 'Famous for fluffy idlis, crispy dosas, and filter coffee — a Chennai institution.',
    coordinates: { lat: 13.0418, lng: 80.2341 },
    distance: '4 km',
  },
  {
    id: 'annalakshmi',
    name: 'Annalakshmi',
    destinationId: 'chennai',
    type: 'restaurant',
    cuisine: 'Vegetarian',
    rating: 4.6,
    priceRange: '₹₹',
    location: 'Egmore, Chennai',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80',
    description: 'Pay-as-you-wish vegetarian restaurant with homestyle Tamil cooking.',
    coordinates: { lat: 13.0732, lng: 80.2609 },
    distance: '1.8 km',
  },
  {
    id: 'main-street',
    name: 'Main Street',
    destinationId: 'chennai',
    type: 'restaurant',
    cuisine: 'Continental',
    rating: 4.4,
    priceRange: '₹₹₹',
    location: 'Velachery, Chennai',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    description: 'Upscale continental dining with creative fusion dishes and elegant ambiance.',
    coordinates: { lat: 12.9815, lng: 80.2180 },
    distance: '8 km',
  },
  {
    id: 'saravana-bhavan',
    name: 'Saravana Bhavan',
    destinationId: 'chennai',
    type: 'restaurant',
    cuisine: 'South Indian',
    rating: 4.3,
    priceRange: '₹',
    location: 'Multiple locations, Chennai',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568fa7098?w=600&q=80',
    description: 'World-renowned vegetarian chain known for thali meals and traditional sweets.',
    coordinates: { lat: 13.0604, lng: 80.2496 },
    distance: '3 km',
  },
  {
    id: 'copper-chimney',
    name: 'Copper Chimney',
    destinationId: 'chennai',
    type: 'restaurant',
    cuisine: 'North Indian',
    rating: 4.5,
    priceRange: '₹₹',
    location: 'Nungambakkam, Chennai',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
    description: 'Classic North Indian cuisine with tandoor specialties and rich curries.',
    coordinates: { lat: 13.0615, lng: 80.2425 },
    distance: '2 km',
  },
];

export const hotels = [
  {
    id: 'taj-coromandel',
    name: 'Taj Coromandel',
    destinationId: 'chennai',
    type: 'hotel',
    rating: 4.8,
    priceRange: '₹₹₹₹',
    location: 'Nungambakkam, Chennai',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
    description: 'Luxury heritage hotel with world-class amenities and fine dining.',
    facilities: ['Pool', 'Spa', 'Gym', 'Restaurant', 'WiFi'],
    coordinates: { lat: 13.0609, lng: 80.2428 },
    pricePerNight: 12000,
  },
  {
    id: 'leela-palace',
    name: 'The Leela Palace',
    destinationId: 'chennai',
    type: 'hotel',
    rating: 4.9,
    priceRange: '₹₹₹₹',
    location: 'Adyar, Chennai',
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80',
    description: 'Opulent seaside palace hotel with panoramic Bay of Bengal views.',
    facilities: ['Pool', 'Spa', 'Beach Access', 'Restaurant', 'Bar'],
    coordinates: { lat: 13.0065, lng: 80.2548 },
    pricePerNight: 15000,
  },
  {
    id: 'park-hyatt',
    name: 'Park Hyatt Chennai',
    destinationId: 'chennai',
    type: 'hotel',
    rating: 4.7,
    priceRange: '₹₹₹',
    location: 'Velachery, Chennai',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80',
    description: 'Contemporary luxury hotel with rooftop dining and modern design.',
    facilities: ['Pool', 'Gym', 'Restaurant', 'WiFi', 'Parking'],
    coordinates: { lat: 12.9792, lng: 80.2201 },
    pricePerNight: 8500,
  },
  {
    id: 'ibis-city',
    name: 'ibis Chennai City Centre',
    destinationId: 'chennai',
    type: 'hotel',
    rating: 4.2,
    priceRange: '₹₹',
    location: 'Egmore, Chennai',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
    description: 'Budget-friendly modern hotel in the heart of the city.',
    facilities: ['WiFi', 'Restaurant', 'Parking', 'AC'],
    coordinates: { lat: 13.0775, lng: 80.2615 },
    pricePerNight: 3500,
  },
  {
    id: 'residency-towers',
    name: 'Residency Towers',
    destinationId: 'chennai',
    type: 'hotel',
    rating: 4.4,
    priceRange: '₹₹₹',
    location: 'T. Nagar, Chennai',
    image: 'https://images.unsplash.com/photo-1618773928121-c7694a8d4b46?w=600&q=80',
    description: 'Well-located business hotel near shopping districts and transit hubs.',
    facilities: ['Pool', 'Gym', 'Restaurant', 'WiFi', 'Conference'],
    coordinates: { lat: 13.0412, lng: 80.2338 },
    pricePerNight: 5500,
  },
];

export const activities = [
  {
    id: 'surf-elliots',
    name: 'Surfing at Elliot\'s Beach',
    destinationId: 'chennai',
    type: 'activity',
    description: 'Catch waves at Besant Nagar with beginner-friendly surf schools.',
    image: 'https://images.unsplash.com/photo-1502680390469-be688c86fe57?w=600&q=80',
    rating: 4.3,
    category: 'Adventure',
    price: '₹1,500',
    duration: '2 hours',
  },
  {
    id: 'mylapore-walk',
    name: 'Mylapore Heritage Walk',
    destinationId: 'chennai',
    type: 'activity',
    description: 'Guided walking tour through ancient lanes, temples, and local markets.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80',
    rating: 4.6,
    category: 'Culture',
    price: '₹800',
    duration: '3 hours',
  },
  {
    id: 'food-tour',
    name: 'Chennai Street Food Tour',
    destinationId: 'chennai',
    type: 'activity',
    description: 'Taste authentic filter coffee, sundal, and local snacks with a food guide.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
    rating: 4.7,
    category: 'Food',
    price: '₹1,200',
    duration: '3 hours',
  },
  {
    id: 'photo-tour',
    name: 'Sunrise Photography at Marina',
    destinationId: 'chennai',
    type: 'activity',
    description: 'Capture stunning sunrise shots along Marina Beach with a pro photographer.',
    image: 'https://images.unsplash.com/photo-1493246507139-910e8efd863f?w=600&q=80',
    rating: 4.5,
    category: 'Photography',
    price: '₹2,000',
    duration: '2 hours',
  },
];

export const travelTips = [
  {
    id: 'transport',
    title: 'Local Transportation',
    icon: 'bus',
    tips: [
      'Chennai Metro connects major areas — buy a smart card for convenience.',
      'Auto-rickshaws are everywhere; agree on fare or insist on meter.',
      'Uber and Ola are widely available and affordable.',
      'Suburban trains connect Chennai to nearby beach towns.',
    ],
  },
  {
    id: 'best-time',
    title: 'Best Time to Visit',
    icon: 'sun',
    tips: [
      'November to February offers pleasant weather (20–28°C).',
      'Avoid peak summer (April–June) when temperatures exceed 40°C.',
      'Monsoon season (October–December) brings occasional heavy rains.',
      'Plan beach visits early morning or evening to beat the heat.',
    ],
  },
  {
    id: 'local-food',
    title: 'Local Food',
    icon: 'utensils',
    tips: [
      'Try filter coffee — Chennai\'s signature beverage.',
      'Don\'t miss idli, dosa, and pongal for breakfast.',
      'Chettinad cuisine offers spicy, flavorful non-veg dishes.',
      'Street food at Marina Beach is popular but choose busy stalls.',
    ],
  },
  {
    id: 'safety',
    title: 'Safety Tips',
    icon: 'shield',
    tips: [
      'Chennai is generally safe; stay aware in crowded areas.',
      'Keep valuables secure and avoid displaying expensive items.',
      'Use registered taxis or ride apps at night.',
      'Stay hydrated and carry sunscreen during outdoor activities.',
    ],
  },
  {
    id: 'culture',
    title: 'Cultural Tips',
    icon: 'heart',
    tips: [
      'Remove footwear before entering temples.',
      'Dress modestly when visiting religious sites.',
      'Tamil is the local language; English is widely understood.',
      'Bargaining is common in street markets but not in malls.',
    ],
  },
  {
    id: 'essentials',
    title: 'Things to Carry',
    icon: 'backpack',
    tips: [
      'Light cotton clothing and comfortable walking shoes.',
      'Sunscreen, sunglasses, and a reusable water bottle.',
      'Umbrella or raincoat during monsoon months.',
      'Power bank and universal adapter for electronics.',
    ],
  },
];

export const suggestedQuestions = [
  'What are the best places to visit in Chennai?',
  'Suggest a 1-day itinerary for Chennai',
  'Best restaurants near Marina Beach',
  'What is the best time to visit Chennai?',
  'Family-friendly activities in Chennai',
  'How do I get around Chennai?',
];

export const chatResponses = {
  'best places in chennai': {
    text: `Here are some places you can explore:

• Marina Beach
• Kapaleeshwarar Temple
• Fort St. George
• Government Museum
• San Thome Basilica
• Besant Nagar Church
• Guindy National Park

Would you like me to create a one-day itinerary?`,
    followUp: 'create itinerary',
  },
  'itinerary': {
    text: `Here's a suggested 1-day Chennai itinerary:

🌅 9:00 AM — Marina Beach (sunrise walk)
🏛️ 11:00 AM — Kapaleeshwarar Temple
🍽️ 1:00 PM — Lunch at Murugan Idli Shop
🏰 3:00 PM — Fort St. George & Museum
⛪ 5:00 PM — San Thome Basilica
🌊 6:30 PM — Elliot's Beach & Besant Nagar Church
🍽️ 7:30 PM — Dinner at Dakshin

Want me to customize this based on your interests?`,
  },
  'restaurants': {
    text: `Top restaurant picks in Chennai:

🍽️ Dakshin — Authentic South Indian (₹₹₹)
🥘 Murugan Idli Shop — Famous idlis & dosas (₹)
🌿 Annalakshmi — Vegetarian homestyle (₹₹)
🍝 Main Street — Continental fusion (₹₹₹)
🍛 Copper Chimney — North Indian tandoor (₹₹)

Would you like recommendations near a specific area?`,
  },
  'best time': {
    text: `The best time to visit Chennai is November to February when the weather is pleasant (20–28°C).

Avoid April to June (extreme heat) and be prepared for occasional rains in October–December.

Beach visits are best early morning or evening year-round!`,
  },
  'transport': {
    text: `Getting around Chennai:

🚇 Metro — Fast and connects major hubs
🚕 Auto-rickshaws — Everywhere; use meter or negotiate
📱 Uber/Ola — Convenient and affordable
🚂 Suburban trains — Great for nearby beach towns

I'd recommend getting a Chennai Metro smart card for easy travel!`,
  },
  'default': {
    text: `I'd love to help you explore! Here are some things I can assist with:

• Recommend places to visit
• Create personalized itineraries
• Suggest restaurants and hotels
• Share travel tips and local info

Try asking about Chennai destinations, food, or trip planning!`,
  },
};

export const interestCategories = [
  'History', 'Nature', 'Food', 'Shopping', 'Adventure', 'Culture', 'Photography',
];

export const travelTypes = ['Solo', 'Family', 'Friends', 'Couple'];

export const budgetOptions = ['Budget (₹)', 'Mid-range (₹₹)', 'Luxury (₹₹₹)'];

export function getDestinationById(id) {
  return destinations.find((d) => d.id === id);
}

export function getItemsByDestination(destinationId, type) {
  const collections = { attraction: attractions, restaurant: restaurants, hotel: hotels, activity: activities };
  return (collections[type] || []).filter((item) => item.destinationId === destinationId);
}

export function searchDestinations(query) {
  const q = query.toLowerCase().trim();
  if (!q) return destinations;
  return destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.popularAttractions.some((a) => a.toLowerCase().includes(q))
  );
}
