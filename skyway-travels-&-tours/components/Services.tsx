
import React from 'react';
import * as LucideIcons from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-900 text-sm font-bold uppercase tracking-[0.2em] mb-3">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6">World-Class Travel Solutions</h3>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            We simplify the complex world of travel. From local expertise to global connections, we handle every detail of your journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const IconComponent = (LucideIcons as any)[service.icon];
            return (
              <div 
                key={service.id} 
                className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-8 group-hover:bg-blue-900 transition-colors duration-300">
                  <IconComponent className="text-blue-900 group-hover:text-amber-500 transition-colors duration-300" size={32} />
                </div>
                <h4 className="text-2xl font-bold text-blue-900 mb-4">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href="#contact" className="text-blue-900 font-bold flex items-center gap-2 group-hover:text-amber-500 transition-colors">
                  Learn More
                  <LucideIcons.ChevronRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
