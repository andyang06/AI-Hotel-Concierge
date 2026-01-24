import { Wifi } from 'lucide-react';
import { HOTEL_INFO } from '../data';

interface LandingProps {
  onEnter: () => void;
}

export default function Landing({ onEnter }: LandingProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/60 to-charcoal/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 text-center max-w-md">
        {/* Logo Monogram */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 border border-gold-champagne/50 rounded-luxury">
            <span className="font-serif text-4xl text-stone-cream">L</span>
          </div>
        </div>

        {/* Hotel Name */}
        <h1 className="font-serif text-5xl text-stone-cream mb-2">
          The Lumiere
        </h1>
        <p className="text-stone-cream/70 font-light tracking-wider mb-12">
          {HOTEL_INFO.location}
        </p>

        {/* Room Card */}
        <div className="bg-stone-cream/10 backdrop-blur-md border border-stone-cream/20 rounded-luxury p-6 mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-stone-cream/60 text-sm">Your Room</span>
            <div className="flex items-center text-gold-champagne">
              <Wifi size={16} strokeWidth={1.5} />
              <span className="text-xs ml-1.5">Connected</span>
            </div>
          </div>
          <p className="font-serif text-3xl text-stone-cream">
            Room {HOTEL_INFO.room}
          </p>
        </div>

        {/* Enter Button */}
        <button
          onClick={onEnter}
          className="w-full bg-gold-champagne text-charcoal font-serif text-lg py-4 rounded-luxury hover:bg-gold-champagne/90 transition-all duration-300"
        >
          Access Concierge
        </button>
      </div>
    </div>
  );
}
