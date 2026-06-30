import React, { useState } from 'react';
import Navigation from './components/Navigation';
import LandingPage from './views/LandingPage';
import DashboardView from './views/DashboardView';
import FieldMonitor from './views/FieldMonitor';
import PricingPage from './views/PricingPage';
import DocsPage from './views/DocsPage';

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [selectedField, setSelectedField] = useState(null);

  const navigateToDashboard = (field) => {
    setSelectedField(field);
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen bg-bg-deep text-white font-sans selection:bg-brand selection:text-black">
      <Navigation currentView={currentView} setCurrentView={setCurrentView} setSelectedField={setSelectedField} />
      
      <main className="pt-20">
        {currentView === 'landing' && <LandingPage />}
        {currentView === 'dashboard' && <DashboardView selectedField={selectedField} />}
        {currentView === 'fields' && <FieldMonitor onSelectField={navigateToDashboard} />}
        {currentView === 'pricing' && <PricingPage />}
        {currentView === 'docs' && <DocsPage />}
      </main>
    </div>
  );
}

export default App;
