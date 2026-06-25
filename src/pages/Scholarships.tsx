import React, { useState, useEffect } from 'react';
import { Award, Calendar, CheckSquare, ExternalLink, Bookmark, BookmarkCheck, SlidersHorizontal, ArrowUpDown, Info, X, Search } from 'lucide-react';

interface Scholarship {
  id: string; name: string; provider: string; category: string; state: string;
  educationLevel: string; incomeLimit: string; incomeValue: number; gender: string;
  type: string; amountValue: number; amount_benefits: string; deadline: string;
  applicationMode: string; lastUpdated: string; eligibilityChecklist: string[];
  description: string; application_link: string; featured?: boolean;
}

export const Scholarships = () => {
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [stateFilter, setStateFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');
  const [incomeFilter, setIncomeFilter] = useState('All');
  const [genderFilter, setGenderFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'name' | 'deadline' | 'amount'>('name');
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('scholarship_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedScholarship, setSelectedScholarship] = useState<Scholarship | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch('/data/scholarships.json').then(r => r.json()).then((data: Scholarship[]) => { setScholarships(data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarks(prev => {
      const updated = prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id];
      localStorage.setItem('scholarship_bookmarks', JSON.stringify(updated));
      return updated;
    });
  };

  const getFilteredScholarships = () => {
    let list = [...scholarships];
    if (searchQuery.trim()) { const q = searchQuery.toLowerCase(); list = list.filter(s => s.name.toLowerCase().includes(q) || s.provider.toLowerCase().includes(q)); }
    if (categoryFilter !== 'All') list = list.filter(s => s.category === categoryFilter);
    if (stateFilter !== 'All') list = list.filter(s => s.state === stateFilter);
    if (levelFilter !== 'All') list = list.filter(s => s.educationLevel === levelFilter);
    if (incomeFilter !== 'All') list = list.filter(s => s.incomeValue <= parseInt(incomeFilter));
    if (genderFilter !== 'All') list = list.filter(s => s.gender === genderFilter);
    if (typeFilter !== 'All') list = list.filter(s => s.type === typeFilter);
    if (showBookmarkedOnly) list = list.filter(s => bookmarks.includes(s.id));
    list.sort((a, b) => sortBy === 'name' ? a.name.localeCompare(b.name) : sortBy === 'deadline' ? new Date(a.deadline).getTime() - new Date(b.deadline).getTime() : b.amountValue - a.amountValue);
    return list;
  };

  const filteredList = getFilteredScholarships();

  const resetFilters = () => { setCategoryFilter('All'); setStateFilter('All'); setLevelFilter('All'); setIncomeFilter('All'); setGenderFilter('All'); setTypeFilter('All'); setShowBookmarkedOnly(false); setSearchQuery(''); };

  const selectStyle = "w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600";
  const labelStyle = "text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2";

  return (
    <div className="min-h-screen py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-scholarships-soft text-scholarships text-xs font-semibold">
              <Award className="w-3.5 h-3.5" /> Scholarship Explorer
            </div>
            <h1>Scholarships Directory</h1>
            <p className="mt-2 max-w-xl">Discover and bookmark verified government and private financial aid.</p>
          </div>
          <button
            onClick={() => setShowBookmarkedOnly(!showBookmarkedOnly)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-semibold transition-all ${showBookmarkedOnly ? 'bg-indigo-600 border-indigo-600 text-white shadow-subtle' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-600 hover:text-indigo-600'}`}
          >
            {showBookmarkedOnly ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            Bookmarked ({bookmarks.length})
          </button>
        </div>

        {/* Featured Section */}
        {!loading && scholarships.filter(s => s.featured).length > 0 && !searchQuery && categoryFilter === 'All' && !showBookmarkedOnly && (
          <div className="mb-10">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2"><Award className="w-5 h-5 text-indigo-600" /> Featured Opportunities</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {scholarships.filter(s => s.featured).slice(0, 3).map(s => (
                <div key={s.id} onClick={() => setSelectedScholarship(s)} className="bg-indigo-600 text-white p-5 rounded-2xl cursor-pointer hover:bg-indigo-700 transition-colors shadow-card">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold px-2 py-1 bg-white/20 rounded-full uppercase">{s.provider}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-1">{s.name}</h3>
                  <p className="text-indigo-100 text-sm mb-4 line-clamp-2">{s.description}</p>
                  <p className="text-xs font-semibold bg-white/10 inline-block px-2 py-1 rounded-md">{s.amount_benefits}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-card h-fit space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <span className="font-semibold text-slate-900 text-sm flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-indigo-600" /> Filters
              </span>
              <button onClick={resetFilters} className="text-xs font-semibold text-slate-400 hover:text-indigo-600 transition-colors">Reset All</button>
            </div>
            {[
              { label: 'Category', val: categoryFilter, set: setCategoryFilter, opts: [['All','All Categories'],['Merit','Merit Based'],['Minority','Minority Based'],['General','General / EWS']] },
              { label: 'Region', val: stateFilter, set: setStateFilter, opts: [['All','All Regions'],['Karnataka','Karnataka'],['Central','Central Govt'],['Other','Other Private']] },
              { label: 'Education Level', val: levelFilter, set: setLevelFilter, opts: [['All','All Levels'],['10th Pass','10th Pass'],['12th Pass','12th Pass'],['Graduate','Undergrad / Graduate']] },
              { label: 'Max Family Income', val: incomeFilter, set: setIncomeFilter, opts: [['All','No Income Limit'],['200000','Below ₹2.0L'],['250000','Below ₹2.5L'],['450000','Below ₹4.5L'],['800000','Below ₹8.0L']] },
            ].map(f => (
              <div key={f.label}>
                <label className={labelStyle}>{f.label}</label>
                <select value={f.val} onChange={e => f.set(e.target.value)} className={selectStyle}>
                  {f.opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
            ))}
            <div>
              <label className={labelStyle}>Gender</label>
              <div className="grid grid-cols-2 gap-2">
                {['All','Girls Only'].map(opt => (
                  <button key={opt} onClick={() => setGenderFilter(opt)} className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${genderFilter === opt ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-600 hover:text-indigo-600'}`}>
                    {opt === 'All' ? 'Co-Ed' : 'Girls Only'}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className={labelStyle}>Provider Type</label>
              <div className="grid grid-cols-3 gap-2">
                {['All','Government','Private'].map(opt => (
                  <button key={opt} onClick={() => setTypeFilter(opt)} className={`px-2 py-2 rounded-xl border text-xs font-semibold transition-colors ${typeFilter === opt ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-600 hover:text-indigo-600'}`}>{opt}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Main */}
          <div className="lg:col-span-3 space-y-5">
            {/* Toolbar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-card flex flex-col md:flex-row gap-3 items-center">
              <div className="relative flex-grow w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="text" placeholder="Search scholarship name..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 text-slate-900" />
              </div>
              <div className="flex items-center gap-2 w-full md:w-auto">
                <ArrowUpDown className="w-4 h-4 text-slate-400" />
                <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className={selectStyle + " !w-auto"}>
                  <option value="name">Sort: A-Z</option>
                  <option value="deadline">Sort: Deadline</option>
                  <option value="amount">Sort: Amount</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600" /></div>
            ) : filteredList.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredList.map(s => {
                  const isBookmarked = bookmarks.includes(s.id);
                  return (
                    <div key={s.id} onClick={() => setSelectedScholarship(s)}
                      className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between hover:border-indigo-600 hover:shadow-card cursor-pointer group transition-all">
                      <div>
                        <div className="flex justify-between items-start gap-3 mb-3">
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${s.type === 'Government' ? 'bg-schemes-soft text-schemes' : 'bg-institutions-soft text-institutions'}`}>
                            {s.type}
                          </span>
                          <button onClick={e => toggleBookmark(s.id, e)} className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-indigo-600 transition-colors">
                            {isBookmarked ? <BookmarkCheck className="w-4 h-4 text-indigo-600" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                        </div>
                        <h3 className="font-bold text-slate-900 text-sm mb-1 line-clamp-2 group-hover:text-indigo-600 transition-colors">{s.name}</h3>
                        <p className="text-xs text-slate-500 font-medium mb-4">{s.provider}</p>
                        <div className="space-y-1.5 text-xs text-slate-600 mb-4 bg-slate-50 rounded-xl p-3">
                          <div className="flex justify-between"><span className="text-slate-500">Level</span><span className="font-semibold text-slate-900">{s.educationLevel}</span></div>
                          <div className="flex justify-between"><span className="text-slate-500">Mode</span><span className="font-semibold text-slate-900">{s.applicationMode}</span></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between border-t border-slate-200 pt-4 mt-auto">
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider mb-0.5">Benefit</span>
                          <span className="text-sm font-bold text-scholarships">{s.amount_benefits}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider mb-0.5">Deadline</span>
                          <span className="text-xs font-semibold text-slate-900 flex items-center gap-1"><Calendar className="w-3 h-3 text-slate-400" />{s.deadline}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
                <Info className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <h3 className="font-bold text-slate-900 mb-1">No scholarships found</h3>
                <p className="text-slate-500 text-sm mb-4">Adjust filters to see more results.</p>
                <button onClick={resetFilters} className="btn-primary">Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {selectedScholarship && (
        <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setSelectedScholarship(null)} />
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-white rounded-3xl shadow-elevated p-8 relative border border-slate-200">
              <button onClick={() => setSelectedScholarship(null)} className="absolute top-4 right-4 p-2 rounded-xl hover:bg-slate-50 text-slate-400 hover:text-indigo-600 transition-colors">
                <X className="w-5 h-5" />
              </button>
              <div className="mb-6 pr-8">
                <span className="inline-block px-3 py-1 bg-scholarships-soft text-scholarships text-[10px] font-bold rounded-full uppercase tracking-wider mb-3">
                  {selectedScholarship.category} Scholarship
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 leading-tight">{selectedScholarship.name}</h2>
                <p className="text-xs text-slate-500 font-medium mt-2">Provided by: {selectedScholarship.provider}</p>
              </div>
              <div className="mb-5">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Description</p>
                <p className="text-slate-600 text-sm leading-relaxed">{selectedScholarship.description}</p>
              </div>
              <div className="mb-6 bg-slate-50 rounded-2xl p-4">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5"><CheckSquare className="w-3.5 h-3.5" /> Eligibility Requirements</p>
                <ul className="space-y-2">
                  {selectedScholarship.eligibilityChecklist.map((item, idx) => (
                    <li key={idx} className="text-sm text-slate-900 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-scholarships flex-shrink-0 mt-1.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mb-6">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Similar Scholarships</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {scholarships.filter(s => s.id !== selectedScholarship.id && (s.category === selectedScholarship.category || s.educationLevel === selectedScholarship.educationLevel)).slice(0, 2).map(s => (
                    <div key={s.id} onClick={() => setSelectedScholarship(s)} className="p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:border-indigo-600 transition-colors">
                      <p className="text-xs font-bold text-slate-900 line-clamp-1">{s.name}</p>
                      <p className="text-[10px] text-slate-500 mt-1">{s.amount_benefits}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {[['Region', selectedScholarship.state], ['Max Income', selectedScholarship.incomeLimit], ['Gender', selectedScholarship.gender === 'All' ? 'Co-Ed' : 'Girls Only'], ['Updated', selectedScholarship.lastUpdated]].map(([k, v]) => (
                  <div key={k} className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider mb-0.5">{k}</span>
                    <span className="text-xs font-bold text-slate-900">{v}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-between pt-5 border-t border-slate-200">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider mb-0.5">Award Value</span>
                  <span className="text-lg font-extrabold text-scholarships">{selectedScholarship.amount_benefits}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={e => toggleBookmark(selectedScholarship.id, e)}
                    className={`px-4 py-2.5 rounded-xl border text-xs font-semibold transition-colors ${bookmarks.includes(selectedScholarship.id) ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-900 hover:border-indigo-600'}`}>
                    {bookmarks.includes(selectedScholarship.id) ? 'Bookmarked' : 'Bookmark'}
                  </button>
                  <a href={selectedScholarship.application_link} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold text-white transition-all bg-indigo-600 hover:bg-indigo-700">
                    Apply Now <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
