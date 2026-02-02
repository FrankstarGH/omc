
import React from 'react';
import { DESTINATIONS } from '../constants';
import { ExternalLink } from 'lucide-react';

interface DestinationsProps {
  onExploreAll?: () => void;
}

const Destinations: React.FC<DestinationsProps> = ({ onExploreAll }) => {
  return (
    <section id="destinations" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-blue-900 text-sm font-bold uppercase tracking-[0.2em] mb-3">Popular Packages</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900">Your Dream Destinations Await</h3>
          </div>
          {onExploreAll && (
            <button 
              onClick={onExploreAll}
              className="text-blue-900 font-bold flex items-center gap-2 border-b-2 border-amber-500 pb-1 hover:text-amber-600 transition-colors"
            >
              View All Packages
              <ExternalLink size={18} />
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESTINATIONS.map((dest) => (
            <div key={dest.id} className="group cursor-pointer">
              <div className="relative h-[400px] rounded-3xl overflow-hidden mb-6">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-6 left-6 right-6">
                  {dest.price && (
                    <div className="bg-amber-500 text-white text-xs font-bold py-1 px-3 rounded-full inline-block mb-3">
                      {dest.price}
                    </div>
                  )}
                  <h4 className="text-white text-2xl font-bold mb-1">{dest.name}</h4>
                  <p className="text-white/70 text-sm line-clamp-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    {dest.description}
                  </p>
                </div>
              </div>
              <button className="w-full py-3 border-2 border-slate-200 rounded-xl font-bold text-slate-700 group-hover:bg-blue-900 group-hover:text-white group-hover:border-blue-900 transition-all">
                Request Package
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
