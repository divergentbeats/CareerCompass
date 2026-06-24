import React, { useState, useEffect } from 'react';
import { GraduationCap, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export const After12th = () => {
  const [pathways, setPathways] = useState<any[]>([]);

  useEffect(() => {
    fetch('/data/pathways-12th.json').then(r => r.json()).then(setPathways).catch(console.error);
  }, []);

  return (
    <div className="min-h-screen py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-12">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-pathways-soft text-pathways text-xs font-semibold">
            <GraduationCap className="w-3.5 h-3.5" /> Pathways After 12th
          </div>
          <h1>After 12th Standard</h1>
          <p className="mt-2 max-w-xl">
            The transition to higher education starts here. Choose from Engineering, Medical, Commerce, Arts, and professional courses.
          </p>
        </div>

        <div className="space-y-6">
          {pathways.map((pathway) => (
            <div key={pathway.id} className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 flex flex-col md:flex-row gap-8 hover-card transition-all">
              
              <div className="md:w-1/3 flex flex-col justify-start border-b md:border-b-0 md:border-r border-slate-200 pb-6 md:pb-0 md:pr-8">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider mb-4 text-pathways">
                  <Star className="w-3.5 h-3.5 fill-current" /> Recommended for
                </div>
                <div className="inline-block px-3 py-1.5 rounded-full text-[10px] font-bold mb-5 w-fit uppercase tracking-wider border bg-pathways-soft text-pathways border-pathways/20">
                  {pathway.eligibility}
                </div>
                <h3 className="mb-2">{pathway.title}</h3>
                <p className="text-xs font-medium text-slate-500">{pathway.duration} Degree Program</p>
              </div>

              <div className="md:w-2/3 flex flex-col">
                <p className="text-[10px] font-bold uppercase tracking-wider mb-2 text-slate-400">About the Course</p>
                <p className="text-sm mb-6">
                  {pathway.description}. This degree opens up numerous professional opportunities in both private and government sectors.
                </p>

                <p className="text-[10px] font-bold uppercase tracking-wider mb-3 text-slate-400">Target Positions</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {pathway.career_options.map((opt: string, i: number) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border bg-slate-50 text-slate-600 border-slate-200">{opt}</span>
                  ))}
                </div>

                <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-5 border-t border-slate-200">
                  <Link to="/colleges" className="inline-flex justify-center items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all bg-pathways hover:bg-purple-600 shadow-subtle">
                    Find Colleges <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to="/roadmaps" className="inline-flex justify-center items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-pathways hover:text-pathways transition-all">
                    View Roadmaps
                  </Link>
                  {pathway.next_steps_urls && pathway.next_steps_urls.map((link: any, i: number) => (
                    <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-pathways bg-pathways-soft border border-pathways/20 hover:bg-pathways hover:text-white transition-all">
                      {link.name} <ArrowRight className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
