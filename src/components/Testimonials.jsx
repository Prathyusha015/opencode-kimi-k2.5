import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Adventure Enthusiast',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    rating: 5,
    text: 'The Santorini tour exceeded all my expectations! The guides were knowledgeable, the accommodations were perfect, and the sunset views were absolutely breathtaking. I will definitely book with Wanderlust again.',
    tour: 'Santorini Sunset Experience',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Photography Lover',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    rating: 5,
    text: 'Kyoto during cherry blossom season was a dream come true. Every detail was perfectly planned, from the traditional tea ceremonies to the temple visits. Best travel experience of my life!',
    tour: 'Kyoto Cherry Blossom Tour',
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    role: 'Nature Explorer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    rating: 5,
    text: 'Seeing the Northern Lights in Iceland was magical. The small group size made it feel personal, and our guide knew all the best spots. An unforgettable adventure!',
    tour: 'Iceland Northern Lights',
  },
];

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="glass-card p-6 relative">
      <Quote className="absolute top-4 right-4 w-8 h-8 text-yellow-400/30" />
      
      <div className="flex items-center gap-4 mb-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-14 h-14 rounded-full object-cover border-2 border-yellow-400"
        />
        <div>
          <h4 className="font-bold text-lg">{testimonial.name}</h4>
          <p className="text-white/60 text-sm">{testimonial.role}</p>
        </div>
      </div>
      
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
        ))}
      </div>
      
      <p className="text-white/80 mb-4 leading-relaxed">{testimonial.text}</p>
      
      <div className="pt-4 border-t border-white/10">
        <span className="text-yellow-400 text-sm font-medium">Tour: {testimonial.tour}</span>
      </div>
    </div>
  );
};

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 px-4 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <span className="text-yellow-400 font-medium">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            What Our <span className="text-yellow-400">Travelers</span> Say
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Real stories from real adventurers. See why thousands of travelers choose Wanderlust for their journeys.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;