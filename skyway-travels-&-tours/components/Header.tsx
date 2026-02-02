
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { PageView } from '../App';

interface HeaderProps {
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string; view: PageView }[] = [
    { name: 'Home', view: 'home' },
    { name: 'Services', view: 'services' },
    { name: 'Destinations', view: 'destinations' },
    { name: 'About', view: 'about' },
    { name: 'Contact', view: 'contact' },
  ];

  const handleNavClick = (view: PageView) => {
    setCurrentPage(view);
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled || currentPage !== 'home' ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center">
              <span className="text-amber-500 font-bold text-xl">S</span>
            </div>
            <span className={`font-serif text-2xl font-bold ${isScrolled || currentPage !== 'home' ? 'text-blue-900' : 'text-white'}`}>
              SkyWay
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.view)}
                className={`text-sm font-medium transition-colors hover:text-amber-500 ${
                  currentPage === link.view 
                    ? 'text-amber-500 border-b-2 border-amber-500' 
                    : (isScrolled || currentPage !== 'home' ? 'text-slate-600' : 'text-white/90')
                } pb-1`}
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="tel:+233000000000" 
              className={`flex items-center gap-2 text-sm font-semibold ${isScrolled || currentPage !== 'home' ? 'text-blue-900' : 'text-white'}`}
            >
              <Phone size={16} className="text-amber-500" />
              +233 00 000 0000
            </a>
            <button 
              onClick={() => handleNavClick('contact')}
              className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className={isScrolled || currentPage !== 'home' ? 'text-slate-900' : 'text-white'} />
            ) : (
              <Menu className={isScrolled || currentPage !== 'home' ? 'text-slate-900' : 'text-white'} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-xl absolute top-full left-0 w-full py-4 px-6 border-t border-slate-100">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.view)}
                className={`text-left text-lg font-medium hover:text-amber-500 ${currentPage === link.view ? 'text-amber-500' : 'text-slate-700'}`}
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-4">
              <a href="tel:+233000000000" className="flex items-center gap-2 text-blue-900 font-bold">
                <Phone size={18} className="text-amber-500" />
                +233 00 000 0000
              </a>
              <button 
                onClick={() => handleNavClick('contact')}
                className="bg-blue-900 text-white text-center py-3 rounded-lg font-bold"
              >
                Plan Your Trip
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
