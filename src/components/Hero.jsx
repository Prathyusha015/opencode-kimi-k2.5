import { ArrowRight, MapPin, Calendar, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Unsplash hero background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=90)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-transparent to-purple-500/10" />

      {/* Animated circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <div className="inline-block glass px-4 py-2 mb-6">
            <span className="text-yellow-400 font-medium">✨ Discover Your Next Adventure</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Explore the World<br />
            <span className="text-yellow-400">One Journey</span> at a Time
          </h1>
          
          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-8">
            Experience breathtaking destinations, immerse yourself in local cultures, and create memories that last a lifetime.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="btn-primary flex items-center justify-center gap-2 text-lg">
              Start Your Journey <ArrowRight className="w-5 h-5" />
            </button>
            <button className="btn-glass flex items-center justify-center gap-2 text-lg">
              Watch Video
            </button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="glass-card p-6 flex items-center gap-4">
              <MapPin className="w-8 h-8 text-yellow-400" />
              <div className="text-left">
                <div className="text-2xl font-bold">150+</div>
                <div className="text-white/60 text-sm">Destinations</div>
              </div>
            </div>
            <div className="glass-card p-6 flex items-center gap-4">
              <Calendar className="w-8 h-8 text-yellow-400" />
              <div className="text-left">
                <div className="text-2xl font-bold">10K+</div>
                <div className="text-white/60 text-sm">Tours Completed</div>
              </div>
            </div>
            <div className="glass-card p-6 flex items-center gap-4">
              <Users className="w-8 h-8 text-yellow-400" />
              <div className="text-left">
                <div className="text-2xl font-bold">50K+</div>
                <div className="text-white/60 text-sm">Happy Travelers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;