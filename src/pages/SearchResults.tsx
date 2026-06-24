import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Award, Landmark, Building2, Wrench, BookOpen, GraduationCap, Route, ArrowRight } from 'lucide-react';
import { fetchSearchIndex, searchIndex, SearchItem } from '../utils/searchIndex';
import { HighlightText } from '../components/common/HighlightText';

export const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [index, setIndex] = useState<SearchItem[]>([]);
  const [results, setResults] = useState<SearchItem[]>([]);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchSearchIndex().then(data => {
      setIndex(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (index.length === 0) return;
    const searchResults = searchIndex(index, query);
    setResults(searchResults);
  }, [query, index]);

  const tabs = ['All', 'Scholarship', 'Scheme', 'College', 'Polytechnic ITI', 'Pathway', 'Roadmap'];

  const filteredResults = results.filter(item => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Pathway') return item.type === 'pathway_10th' || item.type === 'pathway_12th';
    if (activeTab === 'Polytechnic ITI') return item.type === 'polytechnic_iti';
    return item.type === activeTab.toLowerCase();
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'scholarship': return <Award className="w-5 h-5 text-amber-500" />;
      case 'scheme': return <Landmark className="w-5 h-5 text-emerald-500" />;
      case 'college': return <Building2 className="w-5 h-5 text-blue-500" />;
      case 'polytechnic_iti': return <Wrench className="w-5 h-5 text-orange-500" />;
      case 'pathway_10th': return <BookOpen className="w-5 h-5 text-blue-600" />;
      case 'pathway_12th': return <GraduationCap className="w-5 h-5 text-purple-600" />;
      case 'roadmap': return <Route className="w-5 h-5 text-indigo-500" />;
      default: return <Search className="w-5 h-5 text-slate-400" />;
    }
  };

  const getBadgeName = (type: string) => {
    return type.replace('_', ' ').toUpperCase();
  };

  const getBadgeClass = (type: string) => {
    switch (type) {
      case 'scholarship': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'scheme': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'college': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'polytechnic_iti': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'pathway_10th': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'pathway_12th': return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'roadmap': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Search Results
        </h1>
        <p className="text-slate-600 text-lg">
          Showing results for <span className="font-semibold text-slate-800">"{query}"</span>
        </p>
      </div>

      <div className="flex border-b border-slate-200 mb-8 overflow-x-auto pb-px hide-scrollbar gap-8">
        {tabs.map(tab => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap pb-4 text-sm font-medium border-b-2 transition-all ${
                isActive 
                  ? 'border-primary text-primary font-semibold' 
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : filteredResults.length > 0 ? (
        <div className="space-y-6">
          <div className="text-sm text-slate-500">
            Found {filteredResults.length} matching {filteredResults.length === 1 ? 'item' : 'items'}
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {filteredResults.map(item => (
              <div 
                key={`${item.type}-${item.id}`} 
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow group"
              >
                <div className="flex items-start gap-4 flex-grow min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center flex-shrink-0 border border-slate-100 group-hover:scale-105 transition-transform">
                    {getIcon(item.type)}
                  </div>
                  
                  <div className="min-w-0 flex-grow">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getBadgeClass(item.type)}`}>
                        {getBadgeName(item.type)}
                      </span>
                      {item.location && (
                        <span className="text-xs text-slate-500 font-medium">
                          📍 {item.location}
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors truncate">
                      <HighlightText text={item.title} search={query} />
                    </h3>
                    
                    <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                      <HighlightText text={item.description} search={query} />
                    </p>

                    {item.eligibility && (
                      <p className="text-xs text-slate-500 mt-2 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100 w-fit">
                        <span className="font-semibold">Eligibility:</span> <HighlightText text={item.eligibility} search={query} />
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex-shrink-0 md:self-center">
                  <Link 
                    to={item.link} 
                    className="inline-flex items-center justify-center px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-medium transition-colors gap-2 w-full md:w-auto"
                  >
                    Explore <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-3xl border border-slate-200 border-dashed max-w-xl mx-auto px-4">
          <Search className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">No results found</h3>
          <p className="text-slate-500 mb-6">
            We couldn't find anything matching "{query}". Try checking your spelling, choosing a different category tab, or broadening your keywords.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/scholarships" className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors">
              Browse Scholarships
            </Link>
            <Link to="/colleges" className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors">
              Browse Colleges
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
