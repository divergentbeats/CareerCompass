import React, { useState, useEffect } from 'react';
import { GraduationCap, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const ACCENT_COLORS = [
  { color: '#6C5CE7', bg: 'rgba(108,92,231,0.10)', border: '#D4C8FF' },
  { color: '#E91E8C', bg: 'rgba(233,30,140,0.10)', border: '#F9BFDF' },
  { color: '#00B8A9', bg: 'rgba(0,184,169,0.10)', border: '#B2EAE6' },
  { color: '#4A90D9', bg: 'rgba(74,144,217,0.10)', border: '#B8D5F5' },
  { color: '#F7B731', bg: 'rgba(247,183,49,0.10)', border: '#FFE9A0' },
];

export const After12th = () => {
  const [pathways, setPathways] = useState<any[]>([]);

  useEffect(() => {
    fetch('/data/pathways-12th.json').then(r => r.json()).then(setPathways).catch(console.error);
  }, []);

  return (
    <div style={{ background: '#F4F2FF' }} className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-[#FFF0FA] text-[#E91E8C] text-xs font-semibold">
            <GraduationCap className="w-3.5 h-3.5" /> Pathways After 12th
          </div>
          <h1 className="text-3xl font-extrabold text-[#1A1A2E]" style={{ fontFamily: 'Plus Jakarta Sans' }}>After 12th Standard</h1>
          <p className="text-[#6B6B8A] text-sm mt-2 max-w-xl leading-relaxed">
            The transition to higher education starts here. Choose from Engineering, Medical, Commerce, Arts, and professional courses.
          </p>
        </div>

        <div className="space-y-6">
          {pathways.map((pathway, idx) => {
            const accent = ACCENT_COLORS[idx % ACCENT_COLORS.length];
            return (
              <div key={pathway.id} className="bg-white rounded-2xl border border-[#E8E4F8] p-6 md:p-8 flex flex-col md:flex-row gap-8 hover:border-[#6C5CE7] hover:shadow-card transition-all">

                <div className="md:w-1/3 flex flex-col justify-start border-b md:border-b-0 md:border-r border-[#E8E4F8] pb-6 md:pb-0 md:pr-8">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider mb-4" style={{ color: accent.color }}>
                    <Star className="w-3.5 h-3.5 fill-current" /> Recommended for
                  </div>
                  <div className="inline-block px-3 py-1.5 rounded-full text-[10px] font-bold mb-5 w-fit uppercase tracking-wider border" style={{ background: accent.bg, color: accent.color, borderColor: accent.border }}>
                    {pathway.eligibility}
                  </div>
                  <h2 className="text-xl font-extrabold text-[#1A1A2E] mb-2" style={{ fontFamily: 'Plus Jakarta Sans' }}>{pathway.title}</h2>
                  <p className="text-[#8B8BAA] text-xs font-medium">{pathway.duration} Degree Program</p>
                </div>

                <div className="md:w-2/3 flex flex-col">
                  <p className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: accent.color }}>About the Course</p>
                  <p className="text-[#4A4A6A] text-sm mb-6 leading-relaxed">
                    {pathway.description}. This degree opens up numerous professional opportunities in both private and government sectors.
                  </p>

                  <p className="text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: accent.color }}>Target Positions</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {pathway.career_options.map((opt: string, i: number) => (
                      <span key={i} className="px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border" style={{ background: accent.bg, color: accent.color, borderColor: accent.border }}>{opt}</span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-5 border-t border-[#E8E4F8]">
                    <Link to="/colleges" className="inline-flex justify-center items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all" style={{ background: `linear-gradient(135deg,${accent.color},${accent.color}CC)`, boxShadow: `0 4px 16px ${accent.color}33` }}>
                      Find Colleges <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link to="/roadmaps" className="inline-flex justify-center items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#4A4A6A] bg-white border border-[#E8E4F8] hover:border-[#6C5CE7] hover:text-[#6C5CE7] transition-all">
                      View Roadmaps
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
