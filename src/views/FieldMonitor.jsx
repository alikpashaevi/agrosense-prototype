import React from 'react';
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';

const FieldMonitor = ({ onSelectField }) => {
  return (
    <div className="p-8 w-full max-w-[95%] 2xl:max-w-[1600px] mx-auto min-h-[calc(100vh-5rem)] flex flex-col justify-center">
      <div className="mb-10">
        <h2 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-2">FIELD MONITOR / <span className="text-white">Active Field Status</span></h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Card 1: Optimal State */}
        <FieldCard 
          image="/field1.png"
          ndvi="0.81"
          status="OPTIMAL"
          statusColor="bg-brand text-bg-deep"
          title="North Sector — Field 4"
          subtitle="Winter Wheat · 142 ha"
          score={94}
          scoreColor="bg-brand"
          footerIcon={<CheckCircle2 className="w-4 h-4 mr-2" />}
          footerText="All systems nominal"
          footerColor="text-brand bg-brand/10"
          onClick={() => onSelectField({ name: "North Sector — Field 4", crop: "Winter Wheat", size: "142 ha", ndvi: "0.81", status: "OPTIMAL" })}
        />

        {/* Card 2: Warning State */}
        <FieldCard 
          image="/field2.png"
          ndvi="0.62"
          status="WARNING"
          statusColor="bg-alert-amber text-bg-deep"
          title="East Plateau — Field 7"
          subtitle="Corn (Maize) · 89 ha"
          score={71}
          scoreColor="bg-alert-amber"
          footerIcon={<AlertTriangle className="w-4 h-4 mr-2" />}
          footerText="Low soil moisture in Zone B1"
          footerColor="text-alert-amber bg-alert-amber/10"
          onClick={() => onSelectField({ name: "East Plateau — Field 7", crop: "Corn (Maize)", size: "89 ha", ndvi: "0.62", status: "WARNING" })}
        />

        {/* Card 3: Good State */}
        <FieldCard 
          image="/field3.png"
          ndvi="0.76"
          status="GOOD"
          statusColor="bg-blue-500 text-white"
          title="South Basin — Field 2"
          subtitle="Soybeans · 215 ha"
          score={88}
          scoreColor="bg-blue-500"
          footerIcon={<CheckCircle2 className="w-4 h-4 mr-2" />}
          footerText="All systems nominal"
          footerColor="text-brand bg-brand/10"
          onClick={() => onSelectField({ name: "South Basin — Field 2", crop: "Soybeans", size: "215 ha", ndvi: "0.76", status: "GOOD" })}
        />
      </div>
    </div>
  );
};

const FieldCard = ({ image, ndvi, status, statusColor, title, subtitle, score, scoreColor, footerIcon, footerText, footerColor, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-surface rounded-3xl overflow-hidden border border-white/5 shadow-2xl flex flex-col group transition-transform hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] cursor-pointer"
    >
      {/* Background Image */}
      <div 
        className="h-64 w-full relative overflow-hidden group-hover:scale-105 transition-transform duration-700 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
      >
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
        
        {/* Absolute positioned NDVI badge */}
        <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 font-mono text-sm font-bold text-white shadow-lg">
          NDVI {ndvi}
        </div>

        {/* Health status pill indicator */}
        <div className="absolute bottom-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase ${statusColor} shadow-lg`}>
            {status}
          </span>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow relative bg-surface z-10">
        {/* Plot identification text */}
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand transition-colors">{title}</h3>
        <p className="text-gray-400 text-base font-medium mb-8">{subtitle}</p>

        {/* Horizontal Health Score bar tracker */}
        <div className="mt-auto">
          <div className="flex justify-between items-end mb-2">
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Health Score</span>
            <span className="text-sm font-mono text-white font-bold">{score}%</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <div 
              className={`h-full ${scoreColor} rounded-full transition-all duration-1000 ease-out`}
              style={{ width: `${score}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Footer notice banner */}
      <div className={`px-6 py-4 flex items-center border-t border-white/5 font-medium text-sm ${footerColor}`}>
        {footerIcon}
        <span>{footerText}</span>
      </div>
    </div>
  );
};

export default FieldMonitor;
