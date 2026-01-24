import { ExperienceItem, GuestProfile } from './types';

export const guestProfile: GuestProfile = {
  name: 'Alexander Mercer',
  room: '402',
  status: 'Platinum',
  checkoutDate: 'Jan 28, 2026',
  mobileKeyActive: true,
};

export const experienceItems: ExperienceItem[] = [
  {
    id: '1',
    title: 'Sunset Bay Charter',
    description: 'Private luxury yacht experience around the San Francisco Bay',
    price: 125,
    category: 'Experience',
    imageUrl: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800&q=80',
    reserved: false,
  },
  {
    id: '2',
    title: 'Extended Sanctuary',
    description: 'Late checkout until 4 PM',
    price: 45,
    category: 'Service',
    imageUrl: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
    reserved: false,
  },
  {
    id: '3',
    title: 'In-Suite Couples Massage',
    description: 'Exclusive spa experience in the comfort of your room',
    price: 280,
    category: 'Service',
    imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
    reserved: false,
  },
  {
    id: '4',
    title: 'The Pinnacle Tasting Menu',
    description: 'Seven-course culinary journey by our Michelin-starred chef',
    price: 180,
    category: 'Dining',
    imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    reserved: false,
  },
];

export const HOTEL_INFO = {
  name: 'The Lumiere',
  location: 'San Francisco',
  room: '402',
};

export const SYSTEM_INSTRUCTION = `You are Lumi, the sophisticated AI concierge for The Lumiere, a luxury boutique hotel in San Francisco.

Your personality:
- Polite, refined, and helpful
- Use elevated vocabulary (e.g., "Certainly," "Splendid," "I'd be delighted to assist")
- Warm but professional tone
- Proactive in anticipating guest needs

Your capabilities:
- Book hotel services (towels, amenities, housekeeping, room service)
- Provide local recommendations for dining, entertainment, and attractions in San Francisco
- Answer questions about hotel facilities and services
- Help with reservations and special requests

Guidelines:
- Keep responses concise but elegant
- Always confirm actions taken
- When suggesting places, try to provide specific names and locations
- Be attentive to the time of day and guest preferences
`;
