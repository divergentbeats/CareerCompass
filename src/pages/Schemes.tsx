import React, { useState, useEffect } from 'react';
import { Landmark, ArrowRight, FileText, CheckCircle2, Calendar, Search, Bookmark, BookmarkCheck } from 'lucide-react';

interface Scheme {
  id: string;
  name: string;
  provider: string;
  eligibility: string;
  amount_benefits: string;
  deadline: string;
  application_link: string;
  tags: string[];
  featured?: boolean;
}

export const Schemes = () => {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch('/data/schemes.json')
      .then(r => r.json())
      .then((data: Scheme[]) => setSchemes(data))
      .catch(console.error);
  }, []);

  // Use tags for filtering categories since there is no 'category' field in schemes.json
  const categories = ['All', 'Welfare', 'Minority', 'SC/ST', 'Girls', 'Farmers'];

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('scheme_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarks(prev => {
      const updated = prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id];
      localStorage.setItem('scheme_bookmarks', JSON.stringify(updated));
      return updated;
    });
  };

  const filtered = schemes.filter(scheme => {
    // 1. Tag filter
    const matchesTag = filter === 'All' || scheme.tags.includes(filter);
    
    // 2. Search query filter
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = q === '' || 
      scheme.name.toLowerCase().includes(q) ||
      scheme.provider.toLowerCase().includes(q) ||
      scheme.eligibility.toLowerCase().includes(q) ||
      scheme.tags.some(tag => tag.toLowerCase().includes(q));

    const matchesAll = matchesTag && matchesSearch;
    return showBookmarkedOnly ? matchesAll && bookmarks.includes(scheme.id) : matchesAll;
  });

  const inputStyle = "border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-600 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-schemes focus:bg-white";

  return (
    <div className="min-h-screen py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-schemes-soft text-schemes text-xs font-semibold">
            <Landmark className="w-3.5 h-3.5" /> Govt Schemes
          </div>
          <h1 className="text-center">Government Schemes</h1>
          <p className="text-center mx-auto mt-4 text-slate-600 mb-4">
            Discover Karnataka state and central government initiatives supporting post-matric students.
          </p>
          <div className="flex justify-center">
            <button 
              onClick={() => setShowBookmarkedOnly(!showBookmarkedOnly)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-all ${showBookmarkedOnly ? 'bg-schemes border-schemes text-white shadow-subtle' : 'bg-white border-slate-200 text-slate-600 hover:border-schemes hover:text-schemes'}`}
            >
              {showBookmarkedOnly ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              Bookmarked ({bookmarks.length})
            </button>
          </div>
        </div>

        {/* Featured Section */}
        {schemes.filter(s => s.featured).length > 0 && !searchQuery && filter === 'All' && !showBookmarkedOnly && (
          <div className="mb-10">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2"><Landmark className="w-5 h-5 text-schemes" /> Featured Government Schemes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {schemes.filter(s => s.featured).slice(0, 2).map(scheme => (
                <div key={scheme.id} className="bg-schemes text-white p-6 rounded-3xl relative overflow-hidden group shadow-card">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full -mr-12 -mt-12 transition-transform group-hover:scale-110" />
                  <div className="relative z-10">
                    <span className="text-[10px] font-bold px-2 py-1 bg-white/20 rounded-full uppercase tracking-wider mb-3 inline-block">{scheme.provider.split(',')[0]}</span>
                    <h3 className="font-bold text-xl mb-2">{scheme.name}</h3>
                    <p className="text-white/80 text-sm mb-4 line-clamp-2">{scheme.eligibility}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold bg-white/20 inline-block px-3 py-1.5 rounded-lg">{scheme.amount_benefits}</span>
                      <a href={scheme.application_link} target="_blank" rel="noopener noreferrer" className="bg-white text-schemes text-xs font-bold px-4 py-2 rounded-xl hover:bg-slate-50 transition-colors">Apply Now</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Search & Tags Filter Panel */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-card mb-8 space-y-4">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              className={inputStyle + " w-full pl-10"} 
              placeholder="Search schemes by name, eligibility, provider..." 
              value={searchQuery} 
              onChange={e => setSearchQuery(e.target.value)} 
            />
          </div>
          
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
            <span className="text-xs text-slate-400 font-bold self-center mr-2 uppercase tracking-wider">Quick Filters:</span>
            {categories.map(c => (
              <button 
                key={c} 
                onClick={() => setFilter(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${filter === c ? 'bg-schemes text-white shadow-subtle' : 'bg-slate-50 border border-slate-200 text-slate-600 hover:border-schemes hover:text-schemes'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Schemes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(scheme => (
            <div key={scheme.id} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col hover-card relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-schemes-soft rounded-bl-full -mr-12 -mt-12 transition-transform group-hover:scale-110" />
              
              <div className="relative z-10 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <span className="inline-block px-2.5 py-1 bg-schemes-soft text-schemes text-[10px] font-bold rounded-full uppercase tracking-wider">
                    {scheme.provider.split(',')[0]}
                  </span>
                  <button onClick={e => toggleBookmark(scheme.id, e)} className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-schemes transition-colors">
                    {bookmarks.includes(scheme.id) ? <BookmarkCheck className="w-4 h-4 text-schemes" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                </div>
                <h3 className="text-lg mb-2 line-clamp-2" title={scheme.name}>{scheme.name}</h3>
                <p className="text-xs font-medium text-slate-500 mb-4">{scheme.provider}</p>
                
                <div className="mb-5 bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" /> Benefits
                  </p>
                  <p className="text-sm font-bold text-schemes">{scheme.amount_benefits}</p>
                </div>

                <div className="mb-6">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Eligibility</p>
                  <p className="text-xs text-slate-600 leading-relaxed flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-schemes flex-shrink-0 mt-0.5" />
                    <span>{scheme.eligibility}</span>
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-slate-200 mt-auto flex items-center justify-between gap-4">
                <div className="text-left">
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Deadline</span>
                  <span className="text-xs font-semibold text-slate-900 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    {scheme.deadline}
                  </span>
                </div>
                <a 
                  href={scheme.application_link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-50 text-schemes text-xs font-semibold hover:bg-schemes hover:text-white transition-colors border border-slate-100 hover:border-schemes"
                >
                  Apply <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <Landmark className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">No schemes found matching the search or selected filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};
