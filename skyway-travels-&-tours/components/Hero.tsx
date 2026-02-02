
import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';

interface HeroProps {
  onPlanTrip: () => void;
}

const Hero: React.FC<HeroProps> = ({ onPlanTrip }) => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-blue-950">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] scale-110 animate-subtleZoom"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000")' }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 hero-gradient" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <div className="inline-block px-4 py-1.5 bg-amber-500/20 border border-amber-500/30 rounded-full mb-6">
            <span className="text-amber-500 text-sm font-bold tracking-wider uppercase">Premium Travel Agency in Accra</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-6">
            Explore the World With <span className="text-amber-500">Confidence</span>
          </h1>
          <p className="text-xl text-white/80 mb-10 leading-relaxed max-w-2xl">
            Flights, tours, visas, and unforgettable travel experiences made easy. SkyWay is your trusted partner for seamless global journeys.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onPlanTrip}
              className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:translate-y-[-2px] shadow-lg shadow-amber-500/20"
            >
              Plan Your Trip
              <ArrowRight size={20} />
            </button>
            <a 
              href="https://wa.me/233000000000" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-all"
            >
              <MessageCircle size={20} className="text-green-400" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Stats/Floating elements */}
      <div className="hidden lg:flex absolute bottom-12 right-12 z-10 space-x-8">
        {[
          { label: 'Destinations', value: '50+' },
          { label: 'Visa Success', value: '98%' },
          { label: 'Happy Travelers', value: '10k+' }
        ].map((stat) => (
          <div key={stat.label} className="text-right">
            <div className="text-amber-500 text-3xl font-bold">{stat.value}</div>
            <div className="text-white/60 text-sm uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
