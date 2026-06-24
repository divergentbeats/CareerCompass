import React, { useState } from 'react';
import { Route, ChevronDown, ChevronUp, Clock, DollarSign, Award, Target } from 'lucide-react';
import { roadmapsData, RoadmapJourney } from '../data/roadmapsData';

export const Roadmaps = () => {
  const [selectedCategory, setSelectedCategory] = useState<'After 10th' | 'After 12th'>('After 10th');
  const [selectedRoadmap, setSelectedRoadmap] = useState<RoadmapJourney>(
    roadmapsData.find(r => r.category === 'After 10th') || roadmapsData[0]
  );
  const [expandedNodes, setExpandedNodes] = useState<Record<number, boolean>>({ 0: true });

  const handleCategoryChange = (category: 'After 10th' | 'After 12th') => {
    setSelectedCategory(category);
    const first = roadmapsData.find(r => r.category === category);
    if (first) { setSelectedRoadmap(first); setExpandedNodes({ 0: true }); }
  };

  const handleRoadmapChange = (roadmap: RoadmapJourney) => {
    setSelectedRoadmap(roadmap);
    setExpandedNodes({ 0: true });
  };

  const toggleNode = (idx: number) => {
    setExpandedNodes(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const filteredRoadmaps = roadmapsData.filter(r => r.category === selectedCategory);

  return (
    <div style={{ background: '#F4F2FF' }} className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex p-1 bg-white rounded-xl mb-6 border border-[#E8E4F8] shadow-subtle">
            {(['After 10th', 'After 12th'] as const).map(cat => (
              <button key={cat} onClick={() => handleCategoryChange(cat)}
                className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all ${selectedCategory === cat ? 'text-white shadow-md' : 'text-[#8B8BAA] hover:text-[#6C5CE7]'}`}
                style={selectedCategory === cat ? { background: 'linear-gradient(135deg,#6C5CE7,#A78BFA)' } : {}}>
                {cat}
              </button>
            ))}
          </div>
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-[#EDE9FF] text-[#6C5CE7] text-xs font-semibold">
            <Route className="w-3.5 h-3.5" /> Career Roadmaps
          </div>
          <h1 className="text-3xl font-extrabold text-[#1A1A2E]" style={{ fontFamily: 'Plus Jakarta Sans' }}>Visual Career Roadmaps</h1>
          <p className="text-[#6B6B8A] text-sm mt-2">Flowchart-style journeys with branching career streams, timelines, and outcomes.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-3">
            <h3 className="text-[10px] font-bold text-[#A78BFA] uppercase tracking-wider px-1">Select a Pathway</h3>
            <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-2 lg:pb-0 hide-scrollbar">
              {filteredRoadmaps.map(roadmap => (
                <button key={roadmap.id} onClick={() => handleRoadmapChange(roadmap)}
                  className={`flex-shrink-0 lg:w-full text-left px-4 py-3.5 rounded-2xl border transition-all ${selectedRoadmap.id === roadmap.id ? 'text-white border-transparent shadow-[0_4px_16px_rgba(108,92,231,0.35)]' : 'bg-white border-[#E8E4F8] text-[#4A4A6A] hover:border-[#6C5CE7] hover:text-[#6C5CE7]'}`}
                  style={selectedRoadmap.id === roadmap.id ? { background: 'linear-gradient(135deg,#6C5CE7,#A78BFA)' } : {}}>
                  <div className="font-bold text-sm">{roadmap.title}</div>
                  <div className={`text-[10px] mt-1 uppercase tracking-wider font-bold ${selectedRoadmap.id === roadmap.id ? 'text-purple-200' : 'text-[#A78BFA]'}`}>{roadmap.duration}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Main */}
          <div className="lg:col-span-3 space-y-6">
            {/* KPI cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: <Clock className="w-5 h-5" />, color: '#6C5CE7', bg: 'rgba(108,92,231,0.10)', label: 'Est. Duration', val: selectedRoadmap.duration },
                { icon: <DollarSign className="w-5 h-5" />, color: '#00B8A9', bg: 'rgba(0,184,169,0.10)', label: 'Salary Outlook', val: selectedRoadmap.salaryOutlook },
                { icon: <Target className="w-5 h-5" />, color: '#E91E8C', bg: 'rgba(233,30,140,0.10)', label: 'Target Positions', val: selectedRoadmap.outcomes.slice(0,2).join(', ') },
              ].map((m, i) => (
                <div key={i} className="bg-white p-5 rounded-2xl border border-[#E8E4F8] shadow-subtle flex flex-col gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: m.bg, color: m.color }}>{m.icon}</div>
                  <div>
                    <span className="text-[10px] font-bold text-[#A78BFA] uppercase tracking-wider block mb-1">{m.label}</span>
                    <span className="font-bold text-[#1A1A2E] text-sm truncate block">{m.val}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-2xl border border-[#E8E4F8] p-6 md:p-8 shadow-card">
              <h2 className="text-xl font-extrabold text-[#1A1A2E] mb-6 border-b border-[#E8E4F8] pb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                Journey: <span style={{ color: '#6C5CE7' }}>{selectedRoadmap.title}</span>
              </h2>

              <div className="relative border-l-2 border-[#E8E4F8] ml-4 md:ml-8 space-y-8">
                {selectedRoadmap.nodes.map((node, idx) => {
                  const isExpanded = !!expandedNodes[idx];
                  return (
                    <div key={idx} className="relative pl-8 md:pl-10">
                      <div className="absolute -left-[9px] top-3.5 w-4 h-4 rounded-full border-2 border-white shadow-sm"
                        style={{ background: 'linear-gradient(135deg,#6C5CE7,#A78BFA)' }} />

                      <div className="border border-[#E8E4F8] rounded-2xl overflow-hidden hover:border-[#6C5CE7] transition-colors">
                        <div onClick={() => toggleNode(idx)} className="p-4 flex items-center justify-between cursor-pointer bg-white hover:bg-[#F4F2FF] transition-colors">
                          <div className="min-w-0 pr-4">
                            <span className="inline-block px-2.5 py-0.5 bg-[#EDE9FF] text-[#6C5CE7] text-[10px] font-bold rounded-full mb-2 uppercase tracking-wider">{node.duration}</span>
                            <h3 className="font-bold text-[#1A1A2E] text-base truncate">{node.title}</h3>
                          </div>
                          <div className="text-[#A78BFA] p-1.5 bg-[#F4F2FF] rounded-xl">
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="p-4 border-t border-[#E8E4F8] bg-[#F4F2FF] space-y-4">
                            <p className="text-[#4A4A6A] text-sm leading-relaxed">{node.description}</p>
                            {node.details && node.details.length > 0 && (
                              <ul className="space-y-2">
                                {node.details.map((d, i) => (
                                  <li key={i} className="text-[#4A4A6A] text-sm flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#6C5CE7] flex-shrink-0 mt-1.5" />
                                    {d}
                                  </li>
                                ))}
                              </ul>
                            )}
                            {node.branches && node.branches.length > 0 && (
                              <div>
                                <p className="text-[10px] font-bold text-[#A78BFA] uppercase tracking-wider mb-3">Branch Options</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {node.branches.map((b, i) => (
                                    <div key={i} className="flex items-center gap-2 p-3 bg-white border border-[#E8E4F8] rounded-xl text-xs font-semibold text-[#1A1A2E] hover:border-[#6C5CE7] transition-colors">
                                      <span className="w-2 h-2 rounded-full bg-[#6C5CE7] flex-shrink-0" /> {b}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Outcome card */}
              <div className="mt-10 rounded-2xl p-6 flex flex-col md:flex-row gap-5 items-center" style={{ background: 'linear-gradient(135deg, rgba(108,92,231,0.08), rgba(167,139,250,0.08))', border: '1px solid #D4C8FF' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-white" style={{ background: 'linear-gradient(135deg,#6C5CE7,#A78BFA)' }}>
                  <Award className="w-6 h-6" />
                </div>
                <div className="text-center md:text-left">
                  <h4 className="font-extrabold text-[#1A1A2E] text-base mb-1" style={{ fontFamily: 'Plus Jakarta Sans' }}>Goal: {selectedRoadmap.title}</h4>
                  <p className="text-[#6B6B8A] text-sm">Career titles: <span className="font-semibold text-[#6C5CE7]">{selectedRoadmap.outcomes.join(', ')}</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
