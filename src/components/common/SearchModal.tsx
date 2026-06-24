import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Award, Landmark, Building2, Wrench, BookOpen, GraduationCap, Route } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { fetchSearchIndex, searchIndex, SearchItem } from '../../utils/searchIndex';
import { HighlightText } from './HighlightText';

interface SearchModalProps { isOpen: boolean; onClose: () => void; }

const TYPE_CONFIG: Record<string, { icon: React.ReactNode; label: string; color: string; bg: string }> = {
  scholarship:     { icon: <Award className="w-4 h-4" />,         label: 'Scholarship',  color: '#6C5CE7', bg: 'rgba(108,92,231,0.10)' },
  scheme:          { icon: <Landmark className="w-4 h-4" />,      label: 'Scheme',       color: '#4A90D9', bg: 'rgba(74,144,217,0.10)' },
  college:         { icon: <Building2 className="w-4 h-4" />,     label: 'College',      color: '#F7B731', bg: 'rgba(247,183,49,0.10)' },
  polytechnic_iti: { icon: <Wrench className="w-4 h-4" />,        label: 'ITI/Poly',     color: '#00B8A9', bg: 'rgba(0,184,169,0.10)' },
  pathway_10th:    { icon: <BookOpen className="w-4 h-4" />,      label: '10th Path',    color: '#6C5CE7', bg: 'rgba(108,92,231,0.10)' },
  pathway_12th:    { icon: <GraduationCap className="w-4 h-4" />, label: '12th Path',    color: '#E91E8C', bg: 'rgba(233,30,140,0.10)' },
  roadmap:         { icon: <Route className="w-4 h-4" />,         label: 'Roadmap',      color: '#6C5CE7', bg: 'rgba(108,92,231,0.10)' },
};

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState<SearchItem[]>([]);
  const [suggestions, setSuggestions] = useState<SearchItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      fetchSearchIndex().then(setIndex);
      inputRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  useEffect(() => {
    if (query.trim() === '') { setSuggestions([]); return; }
    setSuggestions(searchIndex(index, query).slice(0, 7));
    setSelectedIndex(-1);
  }, [query, index]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { onClose(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIndex(p => p < suggestions.length - 1 ? p + 1 : p); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIndex(p => p > 0 ? p - 1 : -1); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0) handleSelect(suggestions[selectedIndex]);
      else if (query.trim()) { onClose(); navigate(`/search?q=${encodeURIComponent(query.trim())}`); }
    }
  };

  const handleSelect = (item: SearchItem) => { onClose(); navigate(item.link); };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-[#1A1A2E]/50 backdrop-blur-sm" onClick={onClose} />
      <div className="flex min-h-full items-start justify-center p-4 sm:p-6">
        <div className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#E8E4F8] mt-16 md:mt-24">

          {/* Input row */}
          <div className="relative flex items-center border-b border-[#E8E4F8] px-4 py-3.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mr-3 flex-shrink-0" style={{ background: 'linear-gradient(135deg,#6C5CE7,#A78BFA)' }}>
              <Search className="w-4 h-4 text-white" />
            </div>
            <input
              ref={inputRef}
              type="text"
              className="flex-grow bg-transparent border-0 text-[#1A1A2E] placeholder-[#B0B0CC] focus:outline-none focus:ring-0 text-base font-medium"
              placeholder="Search pathways, scholarships, colleges..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[#F4F2FF] text-[#A78BFA] hover:text-[#6C5CE7] transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results */}
          {query.trim() !== '' && (
            <div className="p-2 max-h-[60vh] overflow-y-auto">
              <p className="text-[10px] font-bold text-[#A78BFA] px-3 py-2 uppercase tracking-wider">
                {suggestions.length} result{suggestions.length !== 1 ? 's' : ''} for "{query}"
              </p>

              {suggestions.length > 0 ? (
                <div className="space-y-1">
                  {suggestions.map((item, idx) => {
                    const cfg = TYPE_CONFIG[item.type] || { icon: <Search className="w-4 h-4" />, label: item.type, color: '#6C5CE7', bg: 'rgba(108,92,231,0.10)' };
                    return (
                      <button
                        key={`${item.type}-${item.id}`}
                        onClick={() => handleSelect(item)}
                        className={`w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${selectedIndex === idx ? 'bg-[#F4F2FF]' : 'hover:bg-[#F4F2FF]'}`}
                      >
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: cfg.bg, color: cfg.color }}>
                          {cfg.icon}
                        </div>
                        <div className="flex-grow min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-[#1A1A2E] text-sm truncate">
                              <HighlightText text={item.title} search={query} />
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex-shrink-0" style={{ background: cfg.bg, color: cfg.color }}>
                              {cfg.label}
                            </span>
                          </div>
                          <span className="text-xs text-[#8B8BAA] truncate block mt-0.5">
                            <HighlightText text={item.description} search={query} />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Search className="w-8 h-8 text-[#D4C8FF] mx-auto mb-2" />
                  <p className="text-sm text-[#8B8BAA]">No results found for "<span className="font-semibold text-[#6C5CE7]">{query}</span>"</p>
                </div>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-[#E8E4F8] bg-[#F4F2FF]">
            <p className="text-xs text-[#8B8BAA]">Press <span className="font-semibold text-[#6C5CE7]">Enter</span> to search all results</p>
            <div className="flex gap-3 text-xs text-[#8B8BAA]">
              <span className="flex items-center gap-1.5">
                <kbd className="bg-white border border-[#E8E4F8] rounded-lg px-1.5 py-0.5 text-[10px] font-mono text-[#6C5CE7] shadow-sm">Esc</kbd> Close
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="bg-white border border-[#E8E4F8] rounded-lg px-1.5 py-0.5 text-[10px] font-mono text-[#6C5CE7] shadow-sm">↑↓</kbd> Navigate
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
