import React, { useState, useEffect } from 'react';
import { Search, Landmark, ArrowRight, ShieldCheck } from 'lucide-react';

export const Schemes = () => {
  const [schemes, setSchemes] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  useEffect(() => {
    fetch('/data/schemes.json')
      .then(res => res.json())
      .then(data => setSchemes(data))
      .catch(console.error);
  }, []);

  const filteredData = schemes.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.provider.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#fafafa] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-soft pb-6">
          <div>
            <h1 className="text-3xl font-bold text-black tracking-tight flex items-center gap-2">
              <Landmark className="text-black w-6 h-6" strokeWidth={2.5} />
              Government Schemes
            </h1>
            <p className="text-gray-500 mt-2 text-sm max-w-xl leading-relaxed">
              Explore verified state and central government welfare programs designed to support students with equipment, hostels, and financial aid.
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-subtle border border-soft mb-8 max-w-2xl">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 bg-[#fafafa] border border-soft rounded-md focus:outline-none focus:bg-white focus:ring-1 focus:ring-black text-black placeholder-gray-400 text-sm tracking-tight transition-colors"
              placeholder="Search by scheme name or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredData.map(item => (
            <div key={item.id} className="bg-white rounded-lg border border-soft p-6 flex flex-col hover-card transition-all relative overflow-hidden group">
              <div className="flex items-start justify-between mb-4">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-[#fafafa] text-gray-600 border border-soft tracking-wider uppercase">
                  {item.provider}
                </span>
                <ShieldCheck className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" />
              </div>
              
              <h3 className="text-lg font-semibold text-black mb-2 tracking-tight group-hover:underline">
                {item.name}
              </h3>
              
              <p className="text-gray-500 text-sm mb-6 flex-grow leading-relaxed">
                <span className="font-semibold text-black block mb-0.5">Benefits:</span>
                {item.amount_benefits}
              </p>
              
              <div className="bg-[#fafafa] p-4 rounded-md border border-soft mb-6">
                <span className="font-semibold text-black block text-xs mb-1 uppercase tracking-wider">Eligibility Requirements</span>
                <span className="text-gray-600 text-sm">{item.eligibility}</span>
              </div>
              
              <a href={item.application_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-black font-semibold text-sm hover:underline transition-colors mt-auto pt-4 border-t border-soft">
                View Scheme Details <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
        
        {filteredData.length === 0 && (
          <div className="text-center py-24 bg-white rounded-lg border border-soft">
            <Landmark className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No schemes found matching "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
};
