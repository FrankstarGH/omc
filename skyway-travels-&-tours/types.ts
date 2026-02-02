
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  price?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  location: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
