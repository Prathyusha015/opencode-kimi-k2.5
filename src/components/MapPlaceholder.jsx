import { MapPin, Globe } from 'lucide-react';

const MapPlaceholder = () => {
  const destinations = [
    { name: 'Paris', x: 48, y: 25 },
    { name: 'Tokyo', x: 82, y: 35 },
    { name: 'New York', x: 22, y: 30 },
    { name: 'Sydney', x: 88, y: 75 },
    { name: 'Dubai', x: 58, y: 40 },
    { name: 'London', x: 45, y: 22 },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Popular <span className="text-yellow-400">Destinations</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Explore our most visited locations around the globe. Click on any destination to learn more.
          </p>
        </div>

        <div className="glass p-8 relative overflow-hidden">
          <div className="aspect-[16/9] relative">
            {/* World Map SVG placeholder */}
            <svg
              viewBox="0 0 100 60"
              className="w-full h-full"
              style={{ filter: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.3))' }}
            >
              {/* Simplified world map paths */}
              <defs>
                <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(251, 191, 36, 0.3)" />
                  <stop offset="100%" stopColor="rgba(251, 191, 36, 0.1)" />
                </linearGradient>
              </defs>
              
              {/* North America */}
              <path
                d="M5,15 Q15,10 25,15 Q30,20 25,30 Q20,35 15,32 Q10,30 8,25 Q5,20 5,15"
                fill="url(#mapGradient)"
                stroke="rgba(251, 191, 36, 0.5)"
                strokeWidth="0.3"
              />
              
              {/* South America */}
              <path
                d="M22,38 Q28,36 30,42 Q32,50 28,55 Q24,58 22,52 Q20,46 22,38"
                fill="url(#mapGradient)"
                stroke="rgba(251, 191, 36, 0.5)"
                strokeWidth="0.3"
              />
              
              {/* Europe */}
              <path
                d="M42,15 Q50,12 55,18 Q52,25 48,24 Q44,22 42,15"
                fill="url(#mapGradient)"
                stroke="rgba(251, 191, 36, 0.5)"
                strokeWidth="0.3"
              />
              
              {/* Africa */}
              <path
                d="M45,28 Q55,25 58,35 Q60,45 55,52 Q48,55 45,48 Q42,40 45,28"
                fill="url(#mapGradient)"
                stroke="rgba(251, 191, 36, 0.5)"
                strokeWidth="0.3"
              />
              
              {/* Asia */}
              <path
                d="M58,15 Q75,10 88,20 Q92,30 85,40 Q78,45 68,42 Q60,38 58,28 Q56,20 58,15"
                fill="url(#mapGradient)"
                stroke="rgba(251, 191, 36, 0.5)"
                strokeWidth="0.3"
              />
              
              {/* Australia */}
              <path
                d="M78,48 Q88,45 92,52 Q90,58 82,58 Q76,56 78,48"
                fill="url(#mapGradient)"
                stroke="rgba(251, 191, 36, 0.5)"
                strokeWidth="0.3"
              />

              {/* Destination markers */}
              {destinations.map((dest, index) => (
                <g key={index}>
                  <circle
                    cx={dest.x}
                    cy={dest.y}
                    r="2"
                    fill="#fbbf24"
                    className="animate-pulse"
                  >
                    <animate
                      attributeName="r"
                      values="1.5;2.5;1.5"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                  <text
                    x={dest.x}
                    y={dest.y - 3}
                    textAnchor="middle"
                    fill="white"
                    fontSize="3"
                    fontWeight="bold"
                  >
                    {dest.name}
                  </text>
                </g>
              ))}
            </svg>

            {/* Overlay stats */}
            <div className="absolute top-4 left-4 glass p-4">
              <div className="flex items-center gap-2 text-yellow-400">
                <Globe className="w-5 h-5" />
                <span className="font-semibold">Live Map</span>
              </div>
              <div className="text-white/60 text-sm mt-1">6 continents • 150+ destinations</div>
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 right-4 glass p-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-yellow-400" />
                <span className="text-sm text-white/80">Popular destinations</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapPlaceholder;