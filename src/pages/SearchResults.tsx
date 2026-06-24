import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { fetchSearchIndex, searchIndex, SearchItem } from '../utils/searchIndex';
import { Search, ChevronRight, Award, Landmark, Building2, Wrench, BookOpen, GraduationCap, Route } from 'lucide-react';
import { HighlightText } from '../components/common/HighlightText';

const TYPE_CONFIG: Record<string, { icon: React.ReactNode; label: string; colorClass: string; bgClass: string }> = {
  scholarship:     { icon: <Award className="w-5 h-5" />,         label: 'Scholarship',  colorClass: 'text-scholarships', bgClass: 'bg-scholarships-soft' },
  scheme:          { icon: <Landmark className="w-5 h-5" />,      label: 'Scheme',       colorClass: 'text-schemes', bgClass: 'bg-schemes-soft' },
  college:         { icon: <Building2 className="w-5 h-5" />,     label: 'College',      colorClass: 'text-institutions', bgClass: 'bg-institutions-soft' },
  polytechnic_iti: { icon: <Wrench className="w-5 h-5" />,        label: 'ITI/Poly',     colorClass: 'text-institutions', bgClass: 'bg-institutions-soft' },
  pathway_10th:    { icon: <BookOpen className="w-5 h-5" />,      label: '10th Path',    colorClass: 'text-pathways', bgClass: 'bg-pathways-soft' },
  pathway_12th:    { icon: <GraduationCap className="w-5 h-5" />, label: '12th Path',    colorClass: 'text-pathways', bgClass: 'bg-pathways-soft' },
  roadmap:         { icon: <Route className="w-5 h-5" />,         label: 'Roadmap',      colorClass: 'text-pathways', bgClass: 'bg-pathways-soft' },
};

export const SearchResults = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('q') || '';
  const [index, setIndex] = useState<SearchItem[]>([]);
  const [results, setResults] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchSearchIndex().then(data => {
      setIndex(data);
      if (query.trim()) {
        setResults(searchIndex(data, query));
      } else {
        setResults([]);
      }
      setLoading(false);
    });
  }, [query]);

  return (
    <div className="min-h-screen py-12 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10">
          <h1>Search Results</h1>
          <p className="mt-2 text-slate-600">
            {loading ? 'Searching...' : `Found ${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`}
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600" />
          </div>
        ) : results.length > 0 ? (
          <div className="space-y-4">
            {results.map((item, idx) => {
              const cfg = TYPE_CONFIG[item.type] || { icon: <Search className="w-5 h-5" />, label: item.type, colorClass: 'text-indigo-600', bgClass: 'bg-indigo-50' };
              return (
                <Link
                  key={`${item.type}-${item.id}-${idx}`}
                  to={item.link}
                  className="block bg-white rounded-2xl border border-slate-200 p-6 hover-card transition-all group"
                >
                  <div className="flex items-start gap-5">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.bgClass} ${cfg.colorClass}`}>
                      {cfg.icon}
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${cfg.bgClass} ${cfg.colorClass}`}>
                          {cfg.label}
                        </span>
                        <h3 className="text-lg mb-0 text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                          <HighlightText text={item.title} search={query} />
                        </h3>
                      </div>
                      <p className="text-sm text-slate-600 line-clamp-2">
                        <HighlightText text={item.description} search={query} />
                      </p>
                    </div>
                    <div className="flex-shrink-0 self-center hidden sm:block">
                      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-2xl border border-slate-200 shadow-subtle">
            <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl mb-2 text-slate-900">No matching results</h3>
            <p className="text-slate-500 mb-6">Try adjusting your search terms or exploring the categories.</p>
            <Link to="/wizard" className="btn-primary">
              Use Career Wizard
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};
