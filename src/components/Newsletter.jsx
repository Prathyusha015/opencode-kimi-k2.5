import { useState } from 'react';
import { Mail, ArrowRight, Check } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section id="newsletter" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="glass p-8 md:p-12 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 text-center">
            <div className="inline-block p-3 rounded-full bg-yellow-400/20 mb-6">
              <Mail className="w-8 h-8 text-yellow-400" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Subscribe to Our <span className="text-yellow-400">Newsletter</span>
            </h2>
            
            <p className="text-white/60 max-w-xl mx-auto mb-8">
              Get exclusive travel deals, destination guides, and inspiration delivered straight to your inbox. Join 50,000+ travelers worldwide.
            </p>

            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-5 py-3 rounded-xl bg-[rgba(255,255,255,0.1)] border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-yellow-400 transition-colors"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className={`btn-primary flex items-center justify-center gap-2 whitespace-nowrap ${isSubmitted ? 'bg-green-500 hover:bg-green-500' : ''}`}
                  disabled={isSubmitted}
                >
                  {isSubmitted ? (
                    <>
                      <Check className="w-5 h-5" /> Subscribed!
                    </>
                  ) : (
                    <>
                      Subscribe <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </form>

            <p className="text-white/40 text-sm mt-4">
              No spam, ever. Unsubscribe anytime.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-6 mt-8 pt-8 border-t border-white/10">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">50K+</div>
                <div className="text-white/60 text-sm">Subscribers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">Weekly</div>
                <div className="text-white/60 text-sm">Updates</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">Exclusive</div>
                <div className="text-white/60 text-sm">Deals</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;