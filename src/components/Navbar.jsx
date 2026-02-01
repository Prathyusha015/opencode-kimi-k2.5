import { useState } from 'react';
import { Menu, X, Compass } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-dark mx-4 mt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Compass className="w-8 h-8 text-yellow-400" />
            <span className="text-xl font-bold">Wanderlust</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#hero" className="text-white/80 hover:text-yellow-400 transition-colors">Home</a>
            <a href="#tours" className="text-white/80 hover:text-yellow-400 transition-colors">Tours</a>
            <a href="#testimonials" className="text-white/80 hover:text-yellow-400 transition-colors">Reviews</a>
            <a href="#newsletter" className="text-white/80 hover:text-yellow-400 transition-colors">Contact</a>
          </div>

          <div className="hidden md:block">
            <button className="btn-primary">Book Now</button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden glass-dark mt-2 mx-0">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <a href="#hero" className="block py-2 text-white/80 hover:text-yellow-400">Home</a>
            <a href="#tours" className="block py-2 text-white/80 hover:text-yellow-400">Tours</a>
            <a href="#testimonials" className="block py-2 text-white/80 hover:text-yellow-400">Reviews</a>
            <a href="#newsletter" className="block py-2 text-white/80 hover:text-yellow-400">Contact</a>
            <button className="btn-primary w-full mt-2">Book Now</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;