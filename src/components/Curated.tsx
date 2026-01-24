import { useState } from 'react';
import { experienceItems } from '../data';
import { ExperienceItem } from '../types';

export default function Curated() {
  const [items, setItems] = useState<ExperienceItem[]>(experienceItems);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Experience' | 'Service' | 'Dining'>('All');

  const filters = ['All', 'Experience', 'Service', 'Dining'] as const;

  const handleReserve = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, reserved: true } : item
      )
    );
  };

  const filteredItems =
    activeFilter === 'All'
      ? items
      : items.filter((item) => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-stone-cream pb-20">
      {/* Header */}
      <header className="bg-stone-cream/80 backdrop-blur-md border-b border-charcoal/10 py-6 px-6 sticky top-0 z-10">
        <h1 className="font-serif text-3xl mb-2">Curated Experiences</h1>
        <p className="text-sm text-charcoal/60">
          Exclusive offerings for discerning guests
        </p>
      </header>

      {/* Filters */}
      <div className="px-6 py-4 flex space-x-3 overflow-x-auto no-scrollbar">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-luxury whitespace-nowrap transition-all duration-300 ${
              activeFilter === filter
                ? 'bg-charcoal text-stone-cream'
                : 'bg-white border border-charcoal/20 text-charcoal hover:border-gold-champagne'
            }`}
          >
            <span className={activeFilter === filter ? 'font-serif' : 'font-sans'}>
              {filter}
            </span>
          </button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="px-6 py-4 space-y-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-charcoal/10 rounded-luxury overflow-hidden hover:border-gold-champagne transition-all duration-300"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 bg-charcoal/80 backdrop-blur-sm text-stone-cream px-3 py-1 rounded-luxury">
                <span className="font-serif text-sm">${item.price}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-serif text-xl mb-1">{item.title}</h3>
                  <p className="text-sm text-charcoal/70">{item.description}</p>
                </div>
              </div>

              {/* Reserve Button */}
              <button
                onClick={() => handleReserve(item.id)}
                disabled={item.reserved}
                className={`w-full mt-3 py-2.5 rounded-luxury transition-all duration-300 ${
                  item.reserved
                    ? 'bg-white border border-charcoal/20 text-charcoal/40 cursor-not-allowed'
                    : 'bg-gold-champagne text-charcoal hover:bg-gold-champagne/90'
                }`}
              >
                <span className="font-serif">
                  {item.reserved ? 'Confirmed' : 'Reserve'}
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
