import React from 'react';
import { Compass, Shield, Users, Target, CheckCircle2 } from 'lucide-react';

export const About = () => {
  return (
    <div className="min-h-screen py-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-indigo-600 mb-6 shadow-elevated">
            <Compass className="w-10 h-10 text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">About CareerCompass</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            An official initiative to empower the youth of Karnataka with clear, verified, and structured pathways to higher education and professional success.
          </p>
        </div>

        {/* Mission Card */}
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-card mb-12">
          <div className="flex items-start gap-6 mb-8">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
              <Target className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-2xl mb-3">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed">
                To bridge the information gap for students transitioning from 10th and 12th standards. We aim to consolidate thousands of fragmented data points—from state scholarships to vocational ITI courses—into one accessible, unified platform.
              </p>
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {[
            { icon: Shield, title: 'Verified Information', desc: 'All data is cross-checked with official government portals and institutional directories.', colorClass: 'text-schemes', bgClass: 'bg-schemes-soft' },
            { icon: Users, title: 'Accessible to All', desc: 'Designed to be inclusive, easy to navigate, and free for all students across the state.', colorClass: 'text-pathways', bgClass: 'bg-pathways-soft' }
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-subtle flex flex-col items-start hover-card transition-all">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${item.bgClass} ${item.colorClass}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl mb-3">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* NSS Association */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden shadow-elevated">
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl text-white mb-6">Karnataka NSS Initiative</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
              Developed in association with the National Service Scheme (NSS) to promote student welfare and educational awareness.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-bold text-white uppercase tracking-widest backdrop-blur-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400" /> Authorized Platform
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
