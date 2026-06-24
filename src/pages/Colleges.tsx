import React, { useState, useEffect } from 'react';
import { Search, Building2, MapPin, Globe, Phone, Bookmark, BookmarkCheck } from 'lucide-react';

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

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('college_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarks(prev => {
      const updated = prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id];
      localStorage.setItem('college_bookmarks', JSON.stringify(updated));
      return updated;
    });
  };

  const filteredData = colleges.filter(item => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = (item.name.toLowerCase().includes(q) || item.courses_offered.some((c: string) => c.toLowerCase().includes(q)))
      && (districtFilter === 'All' || item.district === districtFilter)
      && (typeFilter === 'All' || item.type === typeFilter);
    return showBookmarkedOnly ? matchesSearch && bookmarks.includes(item.id) : matchesSearch;
  });

  const inputStyle = "border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-600 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-600";

  return (
    <div className="min-h-screen py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-10">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-institutions-soft text-institutions text-xs font-semibold">
            <Building2 className="w-3.5 h-3.5" /> College Directory
          </div>
          <h1>College Directory</h1>
          <p className="mt-2 max-w-xl mb-4">Find the right institution for your higher education in Karnataka.</p>
          <button 
            onClick={() => setShowBookmarkedOnly(!showBookmarkedOnly)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-all ${showBookmarkedOnly ? 'bg-indigo-600 border-indigo-600 text-white shadow-subtle' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-600 hover:text-indigo-600'}`}
          >
            {showBookmarkedOnly ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            Bookmarked ({bookmarks.length})
          </button>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-card mb-8 flex flex-col md:flex-row gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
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
            <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-5 hover-card flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase ${item.type === 'Govt' ? 'bg-institutions-soft text-institutions' : 'bg-slate-100 text-slate-600'}`}>
                  {item.type}
                </span>
                <button onClick={e => toggleBookmark(item.id, e)} className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-indigo-600 transition-colors">
                  {bookmarks.includes(item.id) ? <BookmarkCheck className="w-4 h-4 text-indigo-600" /> : <Bookmark className="w-4 h-4" />}
                </button>
              </div>
              <h3 className="text-base mb-1 line-clamp-2" title={item.name}>{item.name}</h3>
              <div className="flex items-center text-slate-500 text-xs font-medium mb-4">
                <MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" /> {item.district}
              </div>
              <div className="mb-5 flex-grow">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Courses Offered</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.courses_offered.map((course: string, i: number) => (
                    <span key={i} className="px-2 py-1 bg-slate-50 border border-slate-200 text-slate-600 rounded-lg text-[10px] font-semibold">{course}</span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-200 flex justify-between items-center mt-auto">
                <div className="flex items-center text-slate-500 text-xs font-mono">
                  <Phone className="w-3.5 h-3.5 mr-1.5 text-slate-400" /> {item.contact}
                </div>
                <a href={item.website} target="_blank" rel="noopener noreferrer" className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Visit Website">
                  <Globe className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-24 bg-white rounded-2xl border border-slate-200">
            <Building2 className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">No colleges found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};
