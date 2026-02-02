
import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import { PageView } from '../App';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <button 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 mb-6"
            >
              <div className="w-8 h-8 bg-blue-900 rounded flex items-center justify-center">
                <span className="text-amber-500 font-bold">S</span>
              </div>
              <span className="font-serif text-2xl font-bold text-white">SkyWay</span>
            </button>
            <p className="mb-8 leading-relaxed">
              Premium travel agency based in Accra, dedicated to making your global travel dreams a seamless reality.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: 'Home', view: 'home' as PageView },
                { name: 'Our Services', view: 'services' as PageView },
                { name: 'Destinations', view: 'destinations' as PageView },
                { name: 'About Us', view: 'about' as PageView },
                { name: 'Contact', view: 'contact' as PageView }
              ].map((item) => (
                <li key={item.name}>
                  <button 
                    onClick={() => onNavigate(item.view)}
                    className="hover:text-amber-500 transition-colors text-left"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-4">
              {['Flight Bookings', 'Tour Packages', 'Hotel Reservations', 'Visa Assistance', 'Travel Consultation'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => onNavigate('services')}
                    className="hover:text-amber-500 transition-colors text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="text-amber-500 shrink-0" size={20} />
                <span>Oxford Street, Osu, Accra, Ghana</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-amber-500 shrink-0" size={20} />
                <span>+233 00 000 0000</span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-amber-500 shrink-0" size={20} />
                <span>info@skywaytravelsgh.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} SkyWay Travels & Tours. All Rights Reserved. Built with excellence in Accra.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
