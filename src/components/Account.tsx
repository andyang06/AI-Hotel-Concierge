import { Check, Smartphone } from 'lucide-react';
import { guestProfile } from '../data';

export default function Account() {
  return (
    <div className="min-h-screen bg-stone-cream pb-20">
      {/* Header */}
      <header className="bg-stone-cream/80 backdrop-blur-md border-b border-charcoal/10 py-6 px-6 sticky top-0 z-10">
        <h1 className="font-serif text-3xl">Guest Profile</h1>
      </header>

      {/* Profile Card */}
      <div className="px-6 py-8">
        <div className="bg-gradient-to-br from-charcoal to-charcoal/90 rounded-luxury p-8 text-stone-cream relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 border border-gold-champagne/20 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 border border-gold-champagne/20 rounded-full -ml-12 -mb-12"></div>

          {/* Content */}
          <div className="relative z-10">
            {/* Logo */}
            <div className="flex items-center justify-between mb-8">
              <div className="w-12 h-12 border border-gold-champagne rounded-luxury flex items-center justify-center">
                <span className="font-serif text-2xl">L</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-stone-cream/60 uppercase tracking-wider">
                  {guestProfile.status}
                </p>
                <div className="h-px w-12 bg-gold-champagne mt-1 ml-auto"></div>
              </div>
            </div>

            {/* Guest Info */}
            <div className="space-y-6">
              <div>
                <p className="text-xs text-stone-cream/60 mb-1 uppercase tracking-wider">
                  Guest Name
                </p>
                <h2 className="font-serif text-2xl">{guestProfile.name}</h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-stone-cream/60 mb-1 uppercase tracking-wider">
                    Room
                  </p>
                  <p className="font-serif text-xl">{guestProfile.room}</p>
                </div>
                <div>
                  <p className="text-xs text-stone-cream/60 mb-1 uppercase tracking-wider">
                    Checkout
                  </p>
                  <p className="font-serif text-xl">{guestProfile.checkoutDate}</p>
                </div>
              </div>

              {/* Mobile Key Status */}
              {guestProfile.mobileKeyActive && (
                <div className="flex items-center space-x-2 pt-4 border-t border-stone-cream/20">
                  <div className="bg-gold-champagne rounded-full p-1">
                    <Check size={14} strokeWidth={3} className="text-charcoal" />
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Smartphone size={16} strokeWidth={1.5} />
                    <span className="text-sm">Mobile Key Active</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 space-y-4">
          <div className="bg-white border border-charcoal/10 rounded-luxury p-5">
            <h3 className="font-serif text-lg mb-2">The Lumiere</h3>
            <p className="text-sm text-charcoal/70">
              601 Post Street, San Francisco, CA 94109
            </p>
            <p className="text-sm text-charcoal/70 mt-1">
              +1 (415) 555-0100
            </p>
          </div>

          <div className="bg-white border border-charcoal/10 rounded-luxury p-5">
            <h3 className="font-serif text-lg mb-2">Membership Benefits</h3>
            <ul className="space-y-2 text-sm text-charcoal/70">
              <li className="flex items-start">
                <span className="text-gold-champagne mr-2">•</span>
                <span>Complimentary room upgrades (subject to availability)</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold-champagne mr-2">•</span>
                <span>Priority reservations for experiences and dining</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold-champagne mr-2">•</span>
                <span>24/7 dedicated concierge service</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold-champagne mr-2">•</span>
                <span>Extended checkout until 4 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
