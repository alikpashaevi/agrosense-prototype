import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, BarChart, Bar, Legend } from 'recharts';
import { ChevronDown, AlertTriangle, Calendar, TrendingUp, Droplets, Map } from 'lucide-react';

// --- MOCK DATA SETS ---
const yearlyReportData = [
  { name: 'Jan', actual: 120, target: 110 }, { name: 'Feb', actual: 150, target: 140 },
  { name: 'Mar', actual: 180, target: 170 }, { name: 'Apr', actual: 220, target: 200 },
  { name: 'May', actual: 260, target: 250 }, { name: 'Jun', actual: 310, target: 300 },
  { name: 'Jul', actual: 340, target: 330 }, { name: 'Aug', actual: 380, target: 350 },
  { name: 'Sep', actual: 420, target: 400 }, { name: 'Oct', actual: 390, target: 410 },
  { name: 'Nov', actual: 310, target: 320 }, { name: 'Dec', actual: 200, target: 210 },
];

const mockFieldData = {
  "North Sector — Field 4": {
    yield: [
      { name: 'W1', forecast: 2.1, actual: 2.0 }, { name: 'W2', forecast: 2.8, actual: 2.7 },
      { name: 'W3', forecast: 3.5, actual: 3.4 }, { name: 'W4', forecast: 4.2, actual: 4.0 },
      { name: 'W5', forecast: 4.8, actual: 4.6 }, { name: 'W6', forecast: 5.5, actual: 5.2 },
      { name: 'W7', forecast: 6.1, actual: null }, { name: 'W8', forecast: 6.8, actual: null },
    ],
    moisture: [
      { name: 'W1', forecast: 45, actual: 42 }, { name: 'W2', forecast: 50, actual: 48 },
      { name: 'W3', forecast: 55, actual: 50 }, { name: 'W4', forecast: 52, actual: 49 },
      { name: 'W5', forecast: 60, actual: 58 }, { name: 'W6', forecast: 58, actual: 55 },
      { name: 'W7', forecast: 55, actual: null }, { name: 'W8', forecast: 50, actual: null },
    ],
    stats: { projected: "6.5 t/ha", events: "4 today", alertLevel: "Nominal" }
  },
  "East Plateau — Field 7": {
    yield: [
      { name: 'W1', forecast: 3.1, actual: 3.2 }, { name: 'W2', forecast: 3.6, actual: 3.0 },
      { name: 'W3', forecast: 4.2, actual: 3.8 }, { name: 'W4', forecast: 5.0, actual: 4.1 },
      { name: 'W5', forecast: 5.8, actual: 4.7 }, { name: 'W6', forecast: 6.5, actual: 5.0 },
      { name: 'W7', forecast: 7.2, actual: null }, { name: 'W8', forecast: 8.0, actual: null },
    ],
    moisture: [
      { name: 'W1', forecast: 35, actual: 30 }, { name: 'W2', forecast: 38, actual: 28 },
      { name: 'W3', forecast: 40, actual: 25 }, { name: 'W4', forecast: 42, actual: 20 },
      { name: 'W5', forecast: 45, actual: 22 }, { name: 'W6', forecast: 48, actual: 18 },
      { name: 'W7', forecast: 50, actual: null }, { name: 'W8', forecast: 52, actual: null },
    ],
    stats: { projected: "7.1 t/ha", events: "1 today", alertLevel: "Warning" }
  },
  "South Basin — Field 2": {
    yield: [
      { name: 'W1', forecast: 1.5, actual: 1.6 }, { name: 'W2', forecast: 2.0, actual: 2.1 },
      { name: 'W3', forecast: 2.8, actual: 2.9 }, { name: 'W4', forecast: 3.5, actual: 3.6 },
      { name: 'W5', forecast: 4.2, actual: 4.3 }, { name: 'W6', forecast: 5.0, actual: 5.2 },
      { name: 'W7', forecast: 5.8, actual: null }, { name: 'W8', forecast: 6.5, actual: null },
    ],
    moisture: [
      { name: 'W1', forecast: 60, actual: 62 }, { name: 'W2', forecast: 62, actual: 64 },
      { name: 'W3', forecast: 65, actual: 66 }, { name: 'W4', forecast: 63, actual: 65 },
      { name: 'W5', forecast: 60, actual: 61 }, { name: 'W6', forecast: 58, actual: 60 },
      { name: 'W7', forecast: 55, actual: null }, { name: 'W8', forecast: 50, actual: null },
    ],
    stats: { projected: "6.8 t/ha", events: "2 today", alertLevel: "Nominal" }
  }
};

const defaultData = mockFieldData["North Sector — Field 4"];

const DashboardView = ({ selectedField }) => {
  if (!selectedField) {
    return <MainDashboard />;
  }
  return <FieldDashboard selectedField={selectedField} />;
};

// --- MAIN DASHBOARD (YEARLY REPORT) ---
const MainDashboard = () => {
  return (
    <div className="p-8 w-full max-w-[98%] 2xl:max-w-[1800px] mx-auto min-h-[calc(100vh-5rem)] flex flex-col justify-center">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-2">OVERVIEW / <span className="text-white">Global Yearly Report</span></h2>
          <p className="text-gray-400 text-sm">Aggregated performance across all active sectors and fields.</p>
        </div>
        <div className="flex items-center space-x-2 bg-brand/10 text-brand px-4 py-2 rounded-full border border-brand/20">
          <Calendar className="w-4 h-4" />
          <span className="text-sm font-bold">2026 Season YTD</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-8">
        {/* Main Chart Card */}
        <div className="w-full lg:w-[75%] bg-surface rounded-3xl p-8 border border-white/5 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
          
          <div className="flex justify-between items-center mb-8 relative z-10">
            <h3 className="text-xl font-medium text-white">Aggregated Yield Volume (Tons)</h3>
          </div>

          <div className="h-[450px] 2xl:h-[550px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yearlyReportData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} dx={-10} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{ backgroundColor: '#111A15', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ fontSize: '14px', fontWeight: '500' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="actual" name="Actual Harvest" fill="#5BE267" radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" name="Target Projection" fill="#1f2937" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Global Stats Sidebar */}
        <div className="w-full lg:w-[25%] flex flex-col space-y-4">
          <div className="bg-gradient-to-br from-brand/20 to-surface rounded-2xl p-6 border border-brand/30 shadow-lg">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-4 h-4 text-brand" />
              <h4 className="text-brand text-sm font-bold uppercase tracking-wide">Total YTD Yield</h4>
            </div>
            <span className="text-4xl font-bold text-white tracking-tight">3,280</span>
            <span className="text-gray-400 ml-2">Tons</span>
            <p className="text-sm mt-2 text-brand font-medium">+14.2% vs 2025</p>
          </div>

          <MetricCard title="Active Fields" value="3" subtext="All sectors mapped" icon={<Map className="w-4 h-4" />} />
          <MetricCard title="Water Saved" value="1.2M" subtext="Liters conserved YTD" icon={<Droplets className="w-4 h-4" />} trend="up" />
          <MetricCard title="Global Health" value="92%" subtext="Average crop vitality" />
        </div>
      </div>
    </div>
  );
};

// --- FIELD SPECIFIC DASHBOARD ---
const FieldDashboard = ({ selectedField }) => {
  const [activeTab, setActiveTab] = useState('yield');
  const [alertOpen, setAlertOpen] = useState(false);

  const fieldKey = selectedField.name;
  const currentData = mockFieldData[fieldKey] || defaultData;
  const data = activeTab === 'yield' ? currentData.yield : currentData.moisture;
  const yAxisLabel = activeTab === 'yield' ? 't/ha' : '% Moisture';

  const isWarning = currentData.stats.alertLevel === "Warning";

  return (
    <div className="p-8 w-full max-w-[98%] 2xl:max-w-[1800px] mx-auto min-h-[calc(100vh-5rem)] flex flex-col justify-center">
      <div className="mb-8">
        <h2 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-2">ANALYTICS / <span className="text-white">{selectedField.name}</span></h2>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Panel (70%) */}
        <div className="w-full lg:w-[70%] bg-surface rounded-3xl p-8 border border-white/5 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

          <div className="flex justify-between items-center mb-8 relative z-10">
            <h3 className="text-xl font-medium text-white">{selectedField.crop} {activeTab === 'yield' ? 'Yield Forecast' : 'Soil Moisture'} vs Actual · {yAxisLabel}</h3>
            <div className="flex space-x-2 bg-black/20 p-1 rounded-full border border-white/10">
              <button 
                onClick={() => setActiveTab('yield')}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'yield' ? 'bg-brand text-bg-deep shadow-lg scale-105' : 'text-gray-400 hover:text-white'}`}
              >
                Yield Forecast
              </button>
              <button 
                onClick={() => setActiveTab('moisture')}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'moisture' ? 'bg-brand text-bg-deep shadow-lg scale-105' : 'text-gray-400 hover:text-white'}`}
              >
                Soil Moisture
              </button>
            </div>
          </div>

          <div className="h-[500px] 2xl:h-[600px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5BE267" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#5BE267" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F1C40F" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F1C40F" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} dx={-10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111A15', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ fontSize: '14px', fontWeight: '500' }}
                />
                <Area type="monotone" dataKey="forecast" name="Forecast" stroke="#5BE267" strokeWidth={3} fillOpacity={1} fill="url(#colorForecast)" activeDot={{ r: 6, fill: '#5BE267', stroke: '#090F0C', strokeWidth: 2 }} />
                <Area type="monotone" dataKey="actual" name="Actual" stroke="#F1C40F" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" activeDot={{ r: 6, fill: '#F1C40F', stroke: '#090F0C', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Sidebar (30%) */}
        <div className="w-full lg:w-[30%] flex flex-col space-y-4">
          <MetricCard title="Projected Yield" value={currentData.stats.projected} subtext="+8.3% vs last season" trend="up" />
          
          {/* Active Alerts Card with Dropdown */}
          <div className="bg-surface rounded-2xl p-6 border border-white/5 shadow-lg transition-transform hover:scale-[1.02] cursor-pointer" onClick={() => setAlertOpen(!alertOpen)}>
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-gray-400 text-sm font-medium uppercase tracking-wide">Active Alerts</h4>
              <div className={`${isWarning ? 'bg-alert-amber/20' : 'bg-brand/20'} p-1.5 rounded-lg`}>
                <AlertTriangle className={`w-4 h-4 ${isWarning ? 'text-alert-amber' : 'text-brand'}`} />
              </div>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className={`text-3xl font-bold ${isWarning ? 'text-alert-amber' : 'text-white'}`}>{isWarning ? '1' : '0'}</span>
            </div>
            <p className="text-sm text-gray-500 mt-1 font-medium flex justify-between items-center">
              ↓ {isWarning ? '2 resolved today' : 'All systems nominal'}
              {isWarning && <ChevronDown className={`w-4 h-4 transition-transform ${alertOpen ? 'rotate-180' : ''}`} />}
            </p>
            
            {/* Dropdown Content */}
            {isWarning && (
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${alertOpen ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-start space-x-3 bg-alert-amber/10 p-3 rounded-xl border border-alert-amber/20">
                    <div className="w-2 h-2 rounded-full bg-alert-amber mt-1.5 animate-pulse"></div>
                    <div>
                      <h5 className="text-sm font-bold text-white mb-1">Warning Anomaly</h5>
                      <p className="text-xs text-gray-400">Located inside <span className="text-alert-amber font-mono bg-alert-amber/10 px-1 py-0.5 rounded">Zone B1</span>. Low soil moisture detected. Irrigation recommended within 24h.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <MetricCard title="Irrigation Events" value={currentData.stats.events} subtext="Next: 14:30" />
          <MetricCard title="Avg NDVI Score" value={selectedField.ndvi} subtext="+0.04 vs last week" trend="up" />
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, subtext, trend, icon }) => {
  return (
    <div className="bg-surface rounded-2xl p-6 border border-white/5 shadow-lg transition-transform hover:scale-[1.02]">
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-gray-400 text-sm font-medium uppercase tracking-wide">{title}</h4>
        {icon && <div className="text-gray-500">{icon}</div>}
      </div>
      <div className="flex items-baseline space-x-2">
        <span className="text-3xl font-bold text-white tracking-tight">{value}</span>
      </div>
      <p className={`text-sm mt-1 font-medium ${trend === 'up' ? 'text-brand' : 'text-gray-500'}`}>
        {subtext}
      </p>
    </div>
  );
};

export default DashboardView;
