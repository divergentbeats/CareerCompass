import React, { useState, useEffect } from 'react';
import { Search, Building2, MapPin, Globe, Phone } from 'lucide-react';

export const Colleges = () => {
  const [colleges, setColleges] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  useEffect(() => {
    fetch('/data/colleges.json').then(r => r.json()).then(setColleges).catch(console.error);
  }, []);

  const districts = ['All', ...Array.from(new Set(colleges.map(c => c.district))).sort()];
  const types = ['All', ...Array.from(new Set(colleges.map(c => c.type))).sort()];

  const filteredData = colleges.filter(item => {
    const q = searchQuery.toLowerCase();
    return (item.name.toLowerCase().includes(q) || item.courses_offered.some((c: string) => c.toLowerCase().includes(q)))
      && (districtFilter === 'All' || item.district === districtFilter)
      && (typeFilter === 'All' || item.type === typeFilter);
  });

  const inputStyle = "border border-[#E8E4F8] rounded-xl px-3 py-2.5 text-sm text-[#4A4A6A] bg-[#F4F2FF] focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]";

  return (
    <div style={{ background: '#F4F2FF' }} className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-10">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-[#FFF0E6] text-[#F7B731] text-xs font-semibold">
            <Building2 className="w-3.5 h-3.5" /> College Directory
          </div>
          <h1 className="text-3xl font-extrabold text-[#1A1A2E]" style={{ fontFamily: 'Plus Jakarta Sans' }}>College Directory</h1>
          <p className="text-[#6B6B8A] text-sm mt-2 max-w-xl leading-relaxed">Find the right institution for your higher education in Karnataka.</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E8E4F8] shadow-card mb-8 flex flex-col md:flex-row gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A78BFA]" />
            <input type="text" className={inputStyle + " w-full pl-9"} placeholder="Search by college name or course..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </div>
          <div className="flex gap-3">
            <select value={districtFilter} onChange={e => setDistrictFilter(e.target.value)} className={inputStyle}>
              {districts.map(d => <option key={d} value={d}>{d === 'All' ? 'All Districts' : d}</option>)}
            </select>
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className={inputStyle}>
              {types.map(t => <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredData.map(item => (
            <div key={item.id} className="bg-white rounded-2xl border border-[#E8E4F8] p-5 hover:border-[#6C5CE7] hover:shadow-card transition-all flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${item.type === 'Govt' ? 'bg-[#EDE9FF] text-[#6C5CE7]' : 'bg-[#E8F5E9] text-[#2E7D32]'}`}>
                  {item.type}
                </span>
              </div>
              <h3 className="font-bold text-[#1A1A2E] text-sm mb-1 line-clamp-2" title={item.name}>{item.name}</h3>
              <div className="flex items-center text-[#8B8BAA] text-xs font-medium mb-4">
                <MapPin className="w-3.5 h-3.5 mr-1 text-[#A78BFA]" /> {item.district}
              </div>
              <div className="mb-5 flex-grow">
                <p className="text-[10px] font-bold text-[#A78BFA] uppercase tracking-wider mb-2">Courses Offered</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.courses_offered.map((course: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-[#F4F2FF] border border-[#E8E4F8] text-[#6C5CE7] rounded-lg text-[10px] font-semibold">{course}</span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-[#E8E4F8] flex justify-between items-center mt-auto">
                <div className="flex items-center text-[#8B8BAA] text-xs font-mono">
                  <Phone className="w-3.5 h-3.5 mr-1.5 text-[#A78BFA]" /> {item.contact}
                </div>
                <a href={item.website} target="_blank" rel="noopener noreferrer" className="p-1.5 text-[#6C5CE7] hover:bg-[#EDE9FF] rounded-lg transition-colors" title="Visit Website">
                  <Globe className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-24 bg-white rounded-2xl border border-[#E8E4F8]">
            <Building2 className="w-10 h-10 text-[#D4C8FF] mx-auto mb-3" />
            <p className="text-[#8B8BAA] text-sm">No colleges found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};
