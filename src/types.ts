export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ExperienceItem {
  id: string;
  title: string;
  description: string;
  price: number;
  category: 'Experience' | 'Service' | 'Dining';
  imageUrl: string;
  reserved: boolean;
}

export interface GuestProfile {
  name: string;
  room: string;
  status: 'Platinum' | 'Gold' | 'Silver';
  checkoutDate: string;
  mobileKeyActive: boolean;
}
