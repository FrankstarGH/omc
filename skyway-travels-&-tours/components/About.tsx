
import React from 'react';
import { WHY_CHOOSE_US } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* About Text */}
          <div className="order-2 lg:order-1">
            <h2 className="text-blue-900 text-sm font-bold uppercase tracking-[0.2em] mb-4">Who We Are</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-8">Trusted Travel Partners in West Africa</h3>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                SkyWay Travels & Tours is a trusted travel agency dedicated to helping individuals, families, and businesses travel with peace of mind. 
              </p>
              <p>
                Based in the vibrant heart of Accra, Ghana, we provide end-to-end travel solutions — from flight booking to accommodation and visa guidance — ensuring a smooth and stress-free journey for every client.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-8 mt-12">
              {WHY_CHOOSE_US.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                    <item.icon className="text-amber-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500 leading-snug">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* About Image Collage */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800" 
                alt="Travelers enjoying their trip" 
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
            {/* Decoration */}
            <div className="absolute -bottom-6 -right-6 w-3/4 h-3/4 bg-amber-500 rounded-[2rem] -z-10" />
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-blue-900/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
