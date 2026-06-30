import React from 'react';
import { BookOpen, Code, Database, Zap, Shield, FileText } from 'lucide-react';

const DocsPage = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto min-h-[calc(100vh-5rem)] flex flex-col items-center">
      <div className="text-center mb-16 mt-8">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 uppercase">
          AGRŌ Documentation
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Everything you need to integrate, scale, and manage your agricultural intelligence suite.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-16">
        <DocCard 
          icon={<BookOpen className="w-8 h-8 text-brand" />}
          title="Getting Started"
          description="Learn the basics of setting up your AGRŌ account, adding fields, and configuring initial sensor telemetry integrations."
        />
        <DocCard 
          icon={<Code className="w-8 h-8 text-alert-amber" />}
          title="API Reference"
          description="Access raw data streams, yield forecasts, and satellite imagery directly through our high-throughput REST API."
        />
        <DocCard 
          icon={<Database className="w-8 h-8 text-blue-400" />}
          title="Data Pipelines"
          description="Set up webhooks and data pipelines to stream your IoT sensor data securely into the AGRŌ analytics engine."
        />
        <DocCard 
          icon={<Zap className="w-8 h-8 text-yellow-400" />}
          title="Automated Triggers"
          description="Configure custom irrigation and fertilization triggers based on live NDVI scores and soil moisture thresholds."
        />
        <DocCard 
          icon={<Shield className="w-8 h-8 text-green-400" />}
          title="Security & Auth"
          description="Manage API keys, team permissions, and enterprise single sign-on (SSO) to keep your agronomic data secure."
        />
        <DocCard 
          icon={<FileText className="w-8 h-8 text-purple-400" />}
          title="Case Studies"
          description="Read whitepapers and implementation guides on how mega-farms optimize yields and water usage using AGRŌ."
        />
      </div>

      <div className="w-full bg-surface border border-white/5 p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center text-left">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">Need developer support?</h3>
          <p className="text-gray-400">Our agronomy and engineering teams are ready to assist with complex integrations.</p>
        </div>
        <button className="mt-6 md:mt-0 px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full transition-colors border border-white/20">
          Contact Engineering
        </button>
      </div>
    </div>
  );
};

const DocCard = ({ icon, title, description }) => {
  return (
    <div className="bg-surface border border-white/5 rounded-2xl p-6 hover:bg-white/[0.02] transition-colors cursor-pointer group hover:border-brand/30">
      <div className="mb-4 bg-black/20 p-3 rounded-xl inline-block border border-white/5 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand transition-colors">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
};

export default DocsPage;
