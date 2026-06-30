import React from 'react';
import { Leaf } from 'lucide-react';

const Navigation = ({ currentView, setCurrentView, setSelectedField }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-20 bg-bg-deep/80 backdrop-blur-md border-b border-white/10 z-50 flex items-center justify-between px-8">
      <div className="flex items-center space-x-12">
        {/* Brand Logo */}
        <div 
          className="flex items-center space-x-2 cursor-pointer group"
          onClick={() => setCurrentView('landing')}
        >
          <Leaf className="w-8 h-8 text-brand group-hover:scale-110 transition-transform" />
          <span className="text-2xl font-bold tracking-widest text-brand uppercase">AGROSENSE</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <button 
            onClick={() => setCurrentView('landing')}
            className={`hover:text-brand transition-colors ${currentView === 'landing' ? 'text-brand' : 'text-gray-300'}`}
          >
            Platform
          </button>
          <button 
            onClick={() => {
              setCurrentView('dashboard');
              if (setSelectedField) setSelectedField(null);
            }}
            className={`hover:text-brand transition-colors ${currentView === 'dashboard' ? 'text-brand' : 'text-gray-300'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setCurrentView('fields')}
            className={`hover:text-brand transition-colors ${currentView === 'fields' ? 'text-brand' : 'text-gray-300'}`}
          >
            Fields
          </button>
          <button 
            onClick={() => setCurrentView('pricing')}
            className={`hover:text-brand transition-colors ${currentView === 'pricing' ? 'text-brand' : 'text-gray-300'}`}
          >
            Pricing
          </button>
          <button 
            onClick={() => setCurrentView('docs')}
            className={`hover:text-brand transition-colors ${currentView === 'docs' ? 'text-brand' : 'text-gray-300'}`}
          >
            Docs
          </button>
        </div>
      </div>

      {/* Auth / CTA */}
      <div className="flex items-center space-x-6">
        <button className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Sign in</button>
        <button className="bg-brand text-bg-deep px-5 py-2.5 rounded-full text-sm font-bold hover:bg-brand-alt transition-colors hover:scale-105 transform">
          Get Demo
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
