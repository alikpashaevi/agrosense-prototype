import React from 'react';
import { ArrowUpRight, Play, CloudSun, Activity } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/landing.jpg')" }}
      >
        <div className="absolute inset-0 bg-bg-deep/80 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-deep"></div>
      </div>

      {/* Top Widgets */}
      <div className="relative z-10 flex justify-between items-start w-full px-12 pt-8">
        {/* Live Badge */}
        <div className="flex items-center space-x-2 bg-surface/80 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
          <div className="w-2 h-2 rounded-full bg-brand animate-pulse"></div>
          <span className="text-xs font-mono text-gray-300 font-medium tracking-wide">LIVE · 3 fields active</span>
        </div>

        {/* Weather Widget */}
        <div className="flex items-center space-x-3 bg-surface/80 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
          <CloudSun className="w-4 h-4 text-alert-amber" />
          <span className="text-xs font-mono text-gray-300 font-medium tracking-wide">23°C · Sunny · 12 km/h NW</span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative z-10 flex-grow flex flex-col items-center justify-center px-4 text-center mt-12 mb-24">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cream to-brand mb-6 uppercase drop-shadow-lg" style={{ backgroundImage: 'linear-gradient(to right, #f3f4f6, #5BE267)' }}>
          Cultivate Intelligence
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-gray-300 leading-relaxed mb-10 font-light">
          Field-level intelligence for the modern farm operation. Monitor crop health, forecast yields, and automate irrigation decisions — all from a single command center.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button className="flex items-center space-x-2 bg-brand text-bg-deep px-8 py-4 rounded-full font-bold hover:bg-brand-alt hover:scale-105 transition-all transform shadow-[0_0_20px_rgba(91,226,103,0.3)] hover:shadow-[0_0_30px_rgba(91,226,103,0.5)]">
            <span>Start Free Trial</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>
          
          <button className="flex items-center space-x-2 border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white/10 hover:border-white/40 hover:scale-105 transition-all transform">
            <span>Watch Demo</span>
            <Play className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>

      {/* Bottom Analytics Banner */}
      <div className="relative z-10 w-full bg-surface border-t border-white/10 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
        {[
          { label: "Farms monitored", value: "4,200+" },
          { label: "Avg yield increase", value: "18%" },
          { label: "Water saved", value: "30%" },
          { label: "Platform uptime", value: "99.97%" }
        ].map((stat, i) => (
          <div key={i} className="p-8 flex flex-col items-center justify-center text-center group hover:bg-white/[0.02] transition-colors">
            <span className="text-3xl font-bold text-white mb-1 group-hover:text-brand transition-colors">{stat.value}</span>
            <span className="text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
