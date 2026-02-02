
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Destinations from './components/Destinations';
import About from './components/About';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import AIChat from './components/AIChat';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'framer-motion';

export type PageView = 'home' | 'services' | 'destinations' | 'about' | 'contact';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>('home');

  // Handle scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onPlanTrip={() => setCurrentPage('contact')} />
            <Services />
            <Destinations onExploreAll={() => setCurrentPage('destinations')} />
            <About />
            <Testimonials />
            <ContactForm />
          </>
        );
      case 'services':
        return (
          <div className="pt-20">
            <PageHeader title="Our Services" subtitle="Tailored travel solutions for every journey." />
            <Services />
            <div className="max-w-7xl mx-auto px-4 pb-20">
               <div className="bg-blue-900 rounded-[2rem] p-12 text-center text-white">
                  <h2 className="text-3xl font-serif mb-4">Need a Custom Travel Plan?</h2>
                  <p className="text-white/70 mb-8 text-lg">Our experts are ready to design a journey that fits your specific needs.</p>
                  <button 
                    onClick={() => setCurrentPage('contact')}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all"
                  >
                    Get a Quote
                  </button>
               </div>
            </div>
          </div>
        );
      case 'destinations':
        return (
          <div className="pt-20">
            <PageHeader title="Explore Destinations" subtitle="Discover your next adventure across the globe." />
            <Destinations />
            <div className="bg-slate-50 py-20">
               <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
                  <div className="text-center p-8 bg-white rounded-2xl shadow-sm">
                    <h3 className="text-xl font-bold mb-4">Group Tours</h3>
                    <p className="text-slate-600">Join our scheduled group departures for shared experiences and better rates.</p>
                  </div>
                  <div className="text-center p-8 bg-white rounded-2xl shadow-sm">
                    <h3 className="text-xl font-bold mb-4">Honeymooners</h3>
                    <p className="text-slate-600">Specially curated romantic getaways for newlyweds in exotic locations.</p>
                  </div>
                  <div className="text-center p-8 bg-white rounded-2xl shadow-sm">
                    <h3 className="text-xl font-bold mb-4">Corporate Travel</h3>
                    <p className="text-slate-600">Efficient business travel management for organizations of all sizes.</p>
                  </div>
               </div>
            </div>
          </div>
        );
      case 'about':
        return (
          <div className="pt-20">
            <PageHeader title="About SkyWay" subtitle="Your trusted bridge to the rest of the world." />
            <About />
            <Testimonials />
          </div>
        );
      case 'contact':
        return (
          <div className="pt-20">
            <PageHeader title="Contact Us" subtitle="We're here to help you plan your perfect trip." />
            <ContactForm />
          </div>
        );
      default:
        return <Hero onPlanTrip={() => setCurrentPage('contact')} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer onNavigate={(page: PageView) => setCurrentPage(page)} />
      <AIChat />
    </div>
  );
};

const PageHeader: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
  <div className="bg-blue-950 py-20 relative overflow-hidden">
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20" />
    <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
      <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">{title}</h1>
      <p className="text-white/70 text-lg max-w-2xl mx-auto">{subtitle}</p>
    </div>
  </div>
);

export default App;
