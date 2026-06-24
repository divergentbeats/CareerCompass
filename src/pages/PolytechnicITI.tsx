import React, { useState, useEffect } from 'react';
import { Search, Wrench, MapPin, Globe, Phone } from 'lucide-react';

export const PolytechnicITI = () => {
  const [institutions, setInstitutions] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState('All');

  useEffect(() => {
    fetch('/data/polytechnic-iti.json').then(r => r.json()).then(setInstitutions).catch(console.error);
  }, []);

  const districts = ['All', ...Array.from(new Set(institutions.map(c => c.district))).sort()];
  const filteredData = institutions.filter(item => {
    const q = searchQuery.toLowerCase();
    return (item.name.toLowerCase().includes(q) || item.courses_offered.some((c: string) => c.toLowerCase().includes(q)))
      && (districtFilter === 'All' || item.district === districtFilter);
  });

  return (
    <div style={{ background: '#F4F2FF' }} className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-10">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-[#FFF0E6] text-[#F7B731] text-xs font-semibold">
            <Wrench className="w-3.5 h-3.5" /> Vocational Institutes
          </div>
          <h1 className="text-3xl font-extrabold text-[#1A1A2E]" style={{ fontFamily: 'Plus Jakarta Sans' }}>Polytechnic & ITI</h1>
          <p className="text-[#6B6B8A] text-sm mt-2 max-w-xl leading-relaxed">Discover vocational training institutes and diploma courses in Karnataka.</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#E8E4F8] shadow-card mb-8 flex flex-col md:flex-row gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A78BFA]" />
            <input type="text" className="w-full border border-[#E8E4F8] rounded-xl pl-9 pr-3 py-2.5 text-sm bg-[#F4F2FF] placeholder-[#B0B0CC] text-[#1A1A2E] focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
              placeholder="Search institutes or courses..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </div>
          <select value={districtFilter} onChange={e => setDistrictFilter(e.target.value)}
            className="border border-[#E8E4F8] rounded-xl px-3 py-2.5 text-sm bg-[#F4F2FF] text-[#4A4A6A] focus:outline-none focus:ring-2 focus:ring-[#6C5CE7] md:w-48">
            {districts.map(d => <option key={d} value={d}>{d === 'All' ? 'All Districts' : d}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredData.map(item => (
            <div key={item.id} className="bg-white rounded-2xl border border-[#E8E4F8] p-5 hover:border-[#6C5CE7] hover:shadow-card transition-all flex flex-col">
              <h3 className="font-bold text-[#1A1A2E] text-sm mb-1 line-clamp-2">{item.name}</h3>
              <div className="flex items-center text-[#8B8BAA] text-xs font-medium mb-4">
                <MapPin className="w-3.5 h-3.5 mr-1 text-[#A78BFA]" /> {item.district}
              </div>
              <div className="mb-5 flex-grow">
                <p className="text-[10px] font-bold text-[#A78BFA] uppercase tracking-wider mb-2">Trades / Courses</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.courses_offered.map((course: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-[#FFF8E8] border border-[#FFE9A0] text-[#F7B731] rounded-lg text-[10px] font-semibold">{course}</span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-[#E8E4F8] flex justify-between items-center mt-auto">
                <div className="flex items-center text-[#8B8BAA] text-xs font-mono">
                  <Phone className="w-3.5 h-3.5 mr-1.5 text-[#A78BFA]" /> {item.contact}
                </div>
                {item.website && item.website !== '#' && (
                  <a href={item.website} target="_blank" rel="noopener noreferrer" className="p-1.5 text-[#6C5CE7] hover:bg-[#EDE9FF] rounded-lg transition-colors">
                    <Globe className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-24 bg-white rounded-2xl border border-[#E8E4F8]">
            <Wrench className="w-10 h-10 text-[#D4C8FF] mx-auto mb-3" />
            <p className="text-[#8B8BAA] text-sm">No institutes found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};
