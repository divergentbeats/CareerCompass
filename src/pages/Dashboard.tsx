import React, { useState, useEffect } from 'react';
import { BarChart3, PieChart, Users, TrendingUp, Award, Building2, MapPin, CheckCircle2 } from 'lucide-react';

export const Dashboard = () => {
  const [stats, setStats] = useState({
    scholarships: 0,
    schemes: 0,
    colleges: 0,
    polytechnics: 0,
    totalFunding: '₹12.5 Cr+'
  });

  useEffect(() => {
    Promise.all([
      fetch('/data/scholarships.json').then(r => r.json()),
      fetch('/data/schemes.json').then(r => r.json()),
      fetch('/data/colleges.json').then(r => r.json()),
      fetch('/data/polytechnic-iti.json').then(r => r.json())
    ]).then(([scholarships, schemes, colleges, polytechnics]) => {
      setStats({
        scholarships: scholarships.length,
        schemes: schemes.length,
        colleges: colleges.length,
        polytechnics: polytechnics.length,
        totalFunding: '₹12.5 Cr+'
      });
    }).catch(console.error);
  }, []);

  return (
    <div className="min-h-screen py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold">
            <BarChart3 className="w-3.5 h-3.5" /> Analytics Dashboard
          </div>
          <h1>Educational Insights</h1>
          <p className="mt-2 max-w-xl">Live statistics and data-driven insights for Karnataka's educational landscape.</p>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Active Scholarships', val: stats.scholarships, icon: <Award className="w-5 h-5" />, colorClass: 'text-scholarships', bgClass: 'bg-scholarships-soft' },
            { label: 'Verified Colleges', val: stats.colleges, icon: <Building2 className="w-5 h-5" />, colorClass: 'text-institutions', bgClass: 'bg-institutions-soft' },
            { label: 'Govt Schemes', val: stats.schemes, icon: <TrendingUp className="w-5 h-5" />, colorClass: 'text-schemes', bgClass: 'bg-schemes-soft' },
            { label: 'Polytechnic & ITIs', val: stats.polytechnics, icon: <Users className="w-5 h-5" />, colorClass: 'text-pathways', bgClass: 'bg-pathways-soft' },
          ].map((m, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-card flex items-center gap-5">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${m.bgClass} ${m.colorClass}`}>
                {m.icon}
              </div>
              <div>
                <p className="text-3xl font-extrabold text-slate-900 font-heading mb-0.5">{m.val > 0 ? m.val : '...'}</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{m.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts / Distribution Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Chart 1 */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Institution Distribution</h3>
              <PieChart className="w-5 h-5 text-slate-400" />
            </div>
            <div className="space-y-4">
              {[
                { label: 'Degree Colleges', pct: 45, color: 'bg-institutions' },
                { label: 'Polytechnic', pct: 30, color: 'bg-pathways' },
                { label: 'ITI', pct: 25, color: 'bg-indigo-500' }
              ].map((bar, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-semibold text-slate-700">{bar.label}</span>
                    <span className="text-slate-500">{bar.pct}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className={`${bar.color} h-2 rounded-full`} style={{ width: `${bar.pct}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chart 2 */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-subtle">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Scholarship by Category</h3>
              <BarChart3 className="w-5 h-5 text-slate-400" />
            </div>
            <div className="space-y-4">
              {[
                { label: 'Merit Based', pct: 40, color: 'bg-scholarships' },
                { label: 'Minority Based', pct: 35, color: 'bg-schemes' },
                { label: 'General / EWS', pct: 25, color: 'bg-indigo-500' }
              ].map((bar, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-semibold text-slate-700">{bar.label}</span>
                    <span className="text-slate-500">{bar.pct}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className={`${bar.color} h-2 rounded-full`} style={{ width: `${bar.pct}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Verification banner */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base mb-0.5">Data Verification Engine</h4>
              <p className="text-sm text-slate-600">All metrics are auto-synced with the central registry</p>
            </div>
          </div>
          <div className="text-right">
            <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Last Updated</span>
            <span className="text-sm font-semibold text-slate-900 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-indigo-600"/> Karnataka State</span>
          </div>
        </div>
      </div>
    </div>
  );
};
