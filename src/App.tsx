import { useState } from 'react';
import Landing from './components/Landing';
import Navigation from './components/Navigation';
import Concierge from './components/Concierge';
import Curated from './components/Curated';
import Account from './components/Account';

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeTab, setActiveTab] = useState<'concierge' | 'curated' | 'account'>('concierge');

  if (!hasEntered) {
    return <Landing onEnter={() => setHasEntered(true)} />;
  }

  return (
    <div className="relative">
      {activeTab === 'concierge' && <Concierge />}
      {activeTab === 'curated' && <Curated />}
      {activeTab === 'account' && <Account />}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;
