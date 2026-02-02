
import React, { useState } from 'react';
import { MessageCircle, Mail, MapPin, Send, Loader2, CheckCircle } from 'lucide-react';

const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <div>
            <h2 className="text-blue-900 text-sm font-bold uppercase tracking-[0.2em] mb-4">Get In Touch</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-8">Ready to Start Your Adventure?</h3>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Whether you're planning a honeymoon, a family vacation, or a business trip, our consultants are ready to help you every step of the way.
            </p>

            <div className="space-y-6">
              <a 
                href="https://wa.me/233000000000" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center group-hover:bg-green-500 transition-colors">
                  <MessageCircle className="text-green-500 group-hover:text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Chat on WhatsApp</h4>
                  <p className="text-slate-500">Instant response during business hours</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Mail className="text-blue-900" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Email Us</h4>
                  <p className="text-slate-500">info@skywaytravelsgh.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center">
                  <MapPin className="text-amber-500" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Visit Our Office</h4>
                  <p className="text-slate-500">Oxford Street, Osu, Accra - Ghana</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-slate-50 p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-100">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-fadeIn">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="text-green-500" size={40} />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-2">Message Sent Successfully!</h4>
                <p className="text-slate-500 max-w-sm">Thank you for reaching out. One of our travel consultants will contact you shortly.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-blue-900 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/10 focus:border-blue-900 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/10 focus:border-blue-900 bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Destination of Interest</label>
                  <select className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/10 focus:border-blue-900 bg-white">
                    <option>Dubai Getaway</option>
                    <option>UK & Europe Tours</option>
                    <option>USA Travel Assistance</option>
                    <option>African Holiday Packages</option>
                    <option>Other / Custom Trip</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Your Message</label>
                  <textarea 
                    rows={4} 
                    placeholder="Tell us about your travel plans..." 
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/10 focus:border-blue-900 bg-white resize-none"
                  ></textarea>
                </div>
                <button 
                  disabled={status === 'loading'}
                  type="submit" 
                  className="w-full bg-blue-900 hover:bg-blue-950 text-white py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      Send Enquiry
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
