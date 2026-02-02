
import React from 'react';
import { Plane, Globe, Hotel, CreditCard, Headphones, ShieldCheck, Map, Clock } from 'lucide-react';
import { Service, Destination, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Flight Bookings',
    description: 'Competitive rates for domestic and international flights with flexible scheduling.',
    icon: 'Plane'
  },
  {
    id: '2',
    title: 'Tour Packages',
    description: 'Curated experiences across the globe, from luxury retreats to adventurous trails.',
    icon: 'Map'
  },
  {
    id: '3',
    title: 'Hotel Reservations',
    description: 'Handpicked accommodations ensuring comfort and premium service at your destination.',
    icon: 'Hotel'
  },
  {
    id: '4',
    title: 'Visa Assistance',
    description: 'Expert guidance and documentation support for hassle-free visa applications.',
    icon: 'CreditCard'
  },
  {
    id: '5',
    title: 'Travel Consultation',
    description: 'Personalized travel advice from our experienced local consultants in Accra.',
    icon: 'Headphones'
  }
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'd1',
    name: 'Dubai Getaway',
    description: 'Experience luxury, shopping, and desert adventures in the heart of the UAE.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800',
    price: 'From $1,200'
  },
  {
    id: 'd2',
    name: 'UK & Europe Tours',
    description: 'Explore historical landmarks and cultural wonders across London, Paris, and Rome.',
    image: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&q=80&w=800',
    price: 'From $2,500'
  },
  {
    id: 'd3',
    name: 'USA Travel Assistance',
    description: 'Comprehensive support for your journey to the United States for business or leisure.',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd4',
    name: 'African Holiday Packages',
    description: 'Discover the rich heritage and wildlife of Ghana, Kenya, and South Africa.',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=800',
    price: 'From $800'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Ama Serwaa',
    location: 'Accra, Ghana',
    text: 'SkyWay made my Dubai trip smooth and stress-free. From flights to tours, everything was perfectly handled.'
  },
  {
    id: 't2',
    name: 'Kojo Boateng',
    location: 'Kumasi, Ghana',
    text: 'Professional service and quick visa support for my UK tour. I highly recommend their travel consultation.'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Experienced Consultants',
    description: 'Our team has decades of collective experience in the global travel industry.',
    icon: ShieldCheck
  },
  {
    title: 'Affordable Packages',
    description: 'Premium travel experiences tailored to fit your budget without compromising quality.',
    icon: Globe
  },
  {
    title: 'Reliable Visa Guidance',
    description: 'High success rates through meticulous documentation and expert advisory.',
    icon: CreditCard
  },
  {
    title: '24/7 Customer Support',
    description: 'We are with you every step of the way, no matter where you are in the world.',
    icon: Clock
  }
];
