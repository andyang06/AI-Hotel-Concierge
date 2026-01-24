import { MessageSquare, ShoppingBag, User } from 'lucide-react';

interface NavigationProps {
  activeTab: 'concierge' | 'curated' | 'account';
  onTabChange: (tab: 'concierge' | 'curated' | 'account') => void;
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { id: 'concierge' as const, label: 'Concierge', icon: MessageSquare },
    { id: 'curated' as const, label: 'Curated', icon: ShoppingBag },
    { id: 'account' as const, label: 'Account', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-stone-cream/80 backdrop-blur-md border-t border-charcoal/10 z-50">
      <div className="max-w-2xl mx-auto flex">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 flex flex-col items-center py-3 transition-all duration-300 ${
                isActive
                  ? 'text-gold-champagne'
                  : 'text-charcoal/60 hover:text-charcoal'
              }`}
            >
              <Icon size={24} strokeWidth={1.5} />
              <span
                className={`text-xs mt-1 ${
                  isActive ? 'font-serif font-medium' : 'font-sans'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
