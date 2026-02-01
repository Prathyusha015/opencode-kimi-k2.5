import { Star, Clock, MapPin, ArrowRight } from 'lucide-react';

const tours = [
  {
    id: 1,
    title: 'Santorini Sunset Experience',
    location: 'Santorini, Greece',
    duration: '7 Days',
    rating: 4.9,
    reviews: 128,
    price: '$1,299',
    image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=900&q=90',
    description: 'Experience the magical sunsets and white-washed architecture of Santorini.',
  },
  {
    id: 2,
    title: 'Kyoto Cherry Blossom Tour',
    location: 'Kyoto, Japan',
    duration: '10 Days',
    rating: 4.8,
    reviews: 256,
    price: '$2,499',
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=900&q=90',
    description: 'Witness the breathtaking cherry blossoms in ancient Kyoto temples.',
  },
  {
    id: 3,
    title: 'Iceland Northern Lights',
    location: 'Reykjavik, Iceland',
    duration: '5 Days',
    rating: 4.9,
    reviews: 89,
    price: '$1,899',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900&q=90',
    description: 'Chase the aurora borealis across Iceland\'s stunning landscapes.',
  },
  {
    id: 4,
    title: 'Maldives Paradise Escape',
    location: 'Malé, Maldives',
    duration: '6 Days',
    rating: 5.0,
    reviews: 167,
    price: '$3,199',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900&q=90',
    description: 'Relax in overwater bungalows surrounded by crystal clear waters.',
  },
  {
    id: 5,
    title: 'Machu Picchu Adventure',
    location: 'Cusco, Peru',
    duration: '8 Days',
    rating: 4.7,
    reviews: 203,
    price: '$1,599',
    image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=900&q=90',
    description: 'Trek through the Andes to discover the lost city of the Incas.',
  },
  {
    id: 6,
    title: 'Safari in Serengeti',
    location: 'Arusha, Tanzania',
    duration: '9 Days',
    rating: 4.9,
    reviews: 142,
    price: '$2,799',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=900&q=90',
    description: 'Witness the great migration and spot the Big Five in their natural habitat.',
  },
];

const TourCard = ({ tour }) => {
  return (
    <div className="glass-card overflow-hidden group">
      <div className="relative h-48 overflow-hidden bg-white/5">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900&q=90';
          }}
        />
        <div className="absolute top-3 right-3 glass px-2 py-1 flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-sm font-semibold">{tour.rating}</span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-1 text-white/60 text-sm mb-2">
          <MapPin className="w-4 h-4" />
          <span>{tour.location}</span>
        </div>
        
        <h3 className="text-xl font-bold mb-2">{tour.title}</h3>
        <p className="text-white/60 text-sm mb-4 line-clamp-2">{tour.description}</p>
        
        <div className="flex items-center gap-4 text-sm text-white/60 mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{tour.duration}</span>
          </div>
          <span>({tour.reviews} reviews)</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-yellow-400">{tour.price}</span>
            <span className="text-white/60 text-sm">/person</span>
          </div>
          <button className="btn-primary text-sm flex items-center gap-1">
            Book Now <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const FeaturedTours = () => {
  return (
    <section id="tours" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-yellow-400 font-medium">Popular Tours</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Featured <span className="text-yellow-400">Adventures</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Handpicked destinations for unforgettable experiences. Each tour is carefully curated to provide you with the best memories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-glass flex items-center gap-2 mx-auto">
            View All Tours <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTours;