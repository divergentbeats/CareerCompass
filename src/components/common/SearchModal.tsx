import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Award, Landmark, Building2, Wrench, BookOpen, GraduationCap, Route } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { fetchSearchIndex, searchIndex, SearchItem } from '../../utils/searchIndex';
import { HighlightText } from './HighlightText';

interface SearchModalProps { isOpen: boolean; onClose: () => void; }

const TYPE_CONFIG: Record<string, { icon: React.ReactNode; label: string; colorClass: string; bgClass: string }> = {
  scholarship:     { icon: <Award className="w-4 h-4" />,         label: 'Scholarship',  colorClass: 'text-scholarships', bgClass: 'bg-scholarships-soft' },
  scheme:          { icon: <Landmark className="w-4 h-4" />,      label: 'Scheme',       colorClass: 'text-schemes', bgClass: 'bg-schemes-soft' },
  college:         { icon: <Building2 className="w-4 h-4" />,     label: 'College',      colorClass: 'text-institutions', bgClass: 'bg-institutions-soft' },
  polytechnic_iti: { icon: <Wrench className="w-4 h-4" />,        label: 'ITI/Poly',     colorClass: 'text-institutions', bgClass: 'bg-institutions-soft' },
  pathway_10th:    { icon: <BookOpen className="w-4 h-4" />,      label: '10th Path',    colorClass: 'text-pathways', bgClass: 'bg-pathways-soft' },
  pathway_12th:    { icon: <GraduationCap className="w-4 h-4" />, label: '12th Path',    colorClass: 'text-pathways', bgClass: 'bg-pathways-soft' },
  roadmap:         { icon: <Route className="w-4 h-4" />,         label: 'Roadmap',      colorClass: 'text-pathways', bgClass: 'bg-pathways-soft' },
};

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState<SearchItem[]>([]);
  const [suggestions, setSuggestions] = useState<SearchItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      fetchSearchIndex().then(setIndex);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setQuery('');
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  useEffect(() => {
    if (query.trim() === '') { setSuggestions([]); return; }
    setSuggestions(searchIndex(index, query).slice(0, 7));
    setSelectedIndex(-1);
  }, [query, index]);

  // Block native keyboard events from bubbling up to window (fixes global listener leaks)
  useEffect(() => {
    if (!isOpen) return;

    const blockNativeKeyboardPropagation = (e: KeyboardEvent) => {
      if (modalRef.current?.contains(e.target as Node)) {
        e.stopPropagation();
      }
    };

    document.addEventListener('keydown', blockNativeKeyboardPropagation);
    document.addEventListener('keyup', blockNativeKeyboardPropagation);
    document.addEventListener('keypress', blockNativeKeyboardPropagation);

    return () => {
      document.removeEventListener('keydown', blockNativeKeyboardPropagation);
      document.removeEventListener('keyup', blockNativeKeyboardPropagation);
      document.removeEventListener('keypress', blockNativeKeyboardPropagation);
    };
  }, [isOpen]);

  // Trap focus inside modal
  useEffect(() => {
    if (!isOpen) return;

    const handleFocusTrap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      if (!modalRef.current) return;

      const focusableSelectors = 'input, button, a, [tabindex="0"]';
      const focusables = Array.from(modalRef.current.querySelectorAll(focusableSelectors))
        .filter(el => {
          const style = window.getComputedStyle(el);
          return style.display !== 'none' && style.visibility !== 'hidden';
        });

      if (focusables.length === 0) return;

      const first = focusables[0] as HTMLElement;
      const last = focusables[focusables.length - 1] as HTMLElement;

      if (e.shiftKey) {
        if (document.activeElement === first) {
          last.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleFocusTrap);
    return () => window.removeEventListener('keydown', handleFocusTrap);
  }, [isOpen, suggestions]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    e.stopPropagation();

    if (e.key === 'Escape') { 
      e.preventDefault();
      onClose(); 
    }
    else if (e.key === 'ArrowDown') { 
      e.preventDefault(); 
      setSelectedIndex(p => p < suggestions.length - 1 ? p + 1 : p); 
    }
    else if (e.key === 'ArrowUp') { 
      e.preventDefault(); 
      setSelectedIndex(p => p > 0 ? p - 1 : -1); 
    }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0) {
        handleSelect(suggestions[selectedIndex]);
      } else if (query.trim()) {
        onClose();
        navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      }
    }
  };

  const handleSelect = (item: SearchItem) => { 
    onClose(); 
    navigate(item.link); 
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto" 
      role="dialog" 
      aria-modal="true"
      onKeyDown={handleKeyDown}
      onKeyUp={e => e.stopPropagation()}
      onKeyPress={e => e.stopPropagation()}
    >
      <div className="fixed inset-0 bg-slate-900/50" />
      <div className="relative flex min-h-full items-start justify-center p-4 sm:p-6" onClick={onClose}>
        <div 
          ref={modalRef}
          className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white shadow-elevated border border-slate-200 mt-16 md:mt-24"
          onClick={e => e.stopPropagation()} // Stop click bubbling
        >
          {/* Input row */}
          <div className="relative flex items-center border-b border-slate-200 px-4 py-3.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 bg-indigo-600">
              <Search className="w-4 h-4 text-white" />
            </div>
            <input
              ref={inputRef}
              type="text"
              className="flex-grow bg-transparent border-0 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-0 text-base font-medium"
              placeholder="Search pathways, scholarships, colleges..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-indigo-600 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results */}
          {query.trim() !== '' && (
            <div className="p-2 max-h-[60vh] overflow-y-auto">
              <p className="text-[10px] font-bold text-slate-400 px-3 py-2 uppercase tracking-wider">
                {suggestions.length} result{suggestions.length !== 1 ? 's' : ''} for "{query}"
              </p>

              {suggestions.length > 0 ? (
                <div className="space-y-1">
                  {suggestions.map((item, idx) => {
                    const cfg = TYPE_CONFIG[item.type] || { icon: <Search className="w-4 h-4" />, label: item.type, colorClass: 'text-indigo-600', bgClass: 'bg-indigo-50' };
                    return (
                      <button
                        key={`${item.type}-${item.id}`}
                        onClick={() => handleSelect(item)}
                        className={`w-full text-left flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${selectedIndex === idx ? 'bg-slate-50' : 'hover:bg-slate-50'}`}
                      >
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.bgClass} ${cfg.colorClass}`}>
                          {cfg.icon}
                        </div>
                        <div className="flex-grow min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-slate-900 text-sm truncate">
                              <HighlightText text={item.title} search={query} />
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex-shrink-0 ${cfg.bgClass} ${cfg.colorClass}`}>
                              {cfg.label}
                            </span>
                          </div>
                          <span className="text-xs text-slate-500 truncate block mt-0.5">
                            <HighlightText text={item.description} search={query} />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Search className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm text-slate-500">No results found for "<span className="font-semibold text-indigo-600">{query}</span>"</p>
                </div>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 bg-slate-50">
            <p className="text-xs text-slate-500">Press <span className="font-semibold text-indigo-600">Enter</span> to search all results</p>
            <div className="flex gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <kbd className="bg-white border border-slate-200 rounded-lg px-1.5 py-0.5 text-[10px] font-mono text-slate-500 shadow-sm">Esc</kbd> Close
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="bg-white border border-slate-200 rounded-lg px-1.5 py-0.5 text-[10px] font-mono text-slate-500 shadow-sm">↑↓</kbd> Navigate
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
