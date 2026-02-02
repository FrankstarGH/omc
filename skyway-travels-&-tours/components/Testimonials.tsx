
import React from 'react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-blue-950 text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-amber-500 text-sm font-bold uppercase tracking-[0.2em] mb-4">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">Voices of Our Happy Travelers</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {TESTIMONIALS.map((test) => (
            <div key={test.id} className="bg-white/5 border border-white/10 backdrop-blur-sm p-10 rounded-3xl relative">
              <Quote className="absolute top-8 right-8 text-amber-500/20" size={64} />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="text-xl text-white/90 leading-relaxed mb-8 italic">
                "{test.text}"
              </p>
              <div>
                <h4 className="font-bold text-white text-lg">{test.name}</h4>
                <p className="text-amber-500 text-sm">{test.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
