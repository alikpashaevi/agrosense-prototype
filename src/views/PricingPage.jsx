import React from 'react';
import { Check } from 'lucide-react';

const PricingPage = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 uppercase">
          Predictable Pricing
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Scale your agricultural operations with intelligent forecasting. No hidden fees.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {/* Basic Plan */}
        <div className="bg-surface border border-white/5 rounded-3xl p-8 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-2">Basic Plan</h3>
          <p className="text-gray-400 text-sm mb-6">Perfect for small independent farms.</p>
          <div className="mb-8 flex items-end">
            <span className="text-4xl font-bold text-white">$0</span>
            <span className="text-gray-500 ml-1 mb-1">/ month</span>
          </div>
          <button className="w-full py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/5 transition-colors mb-8">
            Get Started
          </button>
          <div className="space-y-4 flex-grow">
            {[
              'Live telemetry dashboard', 
              'Standard field monitor views', 
              'Manual data refreshes'
            ].map((feature, i) => (
              <div key={i} className="flex items-start">
                <Check className="w-5 h-5 text-gray-500 mr-3 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Premium AI Plan (Highlighted) */}
        <div className="bg-surface border border-brand shadow-[0_0_30px_rgba(91,226,103,0.15)] rounded-3xl p-8 flex flex-col relative transform md:-translate-y-4">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand text-bg-deep px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            Most Popular
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Premium AI Plan</h3>
          <p className="text-gray-400 text-sm mb-6">Advanced analytics for growing operations.</p>
          <div className="mb-8 flex items-end">
            <span className="text-4xl font-bold text-white">$10</span>
            <span className="text-gray-500 ml-1 mb-1">/ month</span>
          </div>
          <button className="w-full py-3 rounded-full bg-brand text-bg-deep font-bold hover:bg-brand-alt transition-colors hover:scale-105 transform mb-8 shadow-[0_0_15px_rgba(91,226,103,0.3)]">
            Upgrade to Premium
          </button>
          <div className="space-y-4 flex-grow">
            {[
              'Advanced AI disease diagnostics & early warnings', 
              'Automated smart irrigation scheduler (up to 45% water savings)', 
              'Dynamic crop yield forecasting models', 
              '24/7 local vernacular support'
            ].map((feature, i) => (
              <div key={i} className="flex items-start">
                <Check className="w-5 h-5 text-brand mr-3 flex-shrink-0" />
                <span className="text-gray-100 text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Enterprise Plan */}
        <div className="bg-surface border border-white/5 rounded-3xl p-8 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
          <p className="text-gray-400 text-sm mb-6">Custom solutions for large agribusinesses.</p>
          <div className="mb-8">
            <span className="text-3xl font-bold text-white">Custom Quote</span>
          </div>
          <button className="w-full py-3 rounded-full bg-[#1A252E] text-white font-bold hover:bg-[#253542] border border-white/10 transition-colors mb-8">
            Contact Sales
          </button>
          <div className="space-y-4 flex-grow">
            {[
              'Fleet management for multi-hectare agro-corporations', 
              'Full developer API access', 
              'Custom soil typing calibration matrices', 
              'Dedicated regional account managers'
            ].map((feature, i) => (
              <div key={i} className="flex items-start">
                <Check className="w-5 h-5 text-gray-500 mr-3 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
