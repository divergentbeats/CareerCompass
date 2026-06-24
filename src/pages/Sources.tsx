import React from 'react';
import { ShieldCheck, ExternalLink, Database, Globe, Landmark, GraduationCap } from 'lucide-react';

export const Sources = () => {
  const sourceGroups = [
    {
      title: "Scholarship Portals",
      icon: <Globe className="w-5 h-5 text-scholarships" />,
      bgClass: "bg-scholarships-soft",
      sources: [
        { name: "National Scholarship Portal (NSP)", url: "https://scholarships.gov.in/", verified: true },
        { name: "State Scholarship Portal (SSP Karnataka)", url: "https://ssp.postmatric.karnataka.gov.in/", verified: true },
        { name: "Vidyasiri / ePass Karnataka", url: "https://karepass.cgg.gov.in/", verified: true }
      ]
    },
    {
      title: "Government Schemes",
      icon: <Landmark className="w-5 h-5 text-schemes" />,
      bgClass: "bg-schemes-soft",
      sources: [
        { name: "Karnataka State Govt Official Portal", url: "https://karnataka.gov.in/", verified: true },
        { name: "Department of Social Welfare Karnataka", url: "https://sw.kar.nic.in/", verified: true },
        { name: "MyScheme - National Portal", url: "https://www.myscheme.gov.in/", verified: true }
      ]
    },
    {
      title: "Educational Institutions",
      icon: <GraduationCap className="w-5 h-5 text-institutions" />,
      bgClass: "bg-institutions-soft",
      sources: [
        { name: "Department of Collegiate Education", url: "https://dce.karnataka.gov.in/", verified: true },
        { name: "Department of Technical Education (DTE)", url: "https://dte.karnataka.gov.in/", verified: true },
        { name: "AICTE Directory", url: "https://www.aicte-india.org/", verified: true }
      ]
    }
  ];

  return (
    <div className="min-h-screen py-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 mb-6 shadow-subtle">
            <Database className="w-8 h-8 text-indigo-600" />
          </div>
          <h1>Data Sources & Verification</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mt-4 leading-relaxed">
            Transparency is our priority. Below are the official portals and directories from which CareerCompass aggregates its information.
          </p>
        </div>

        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 mb-12 flex items-start gap-4">
          <ShieldCheck className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-indigo-900 text-lg mb-2">Verification Protocol</h3>
            <p className="text-indigo-800 text-sm leading-relaxed">
              Every data point provided on this platform undergoes a bi-annual review against its source origin. Links provided below will direct you to the official government or institutional websites for primary verification.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {sourceGroups.map((group, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-card">
              <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${group.bgClass}`}>
                  {group.icon}
                </div>
                <h2 className="text-lg mb-0">{group.title}</h2>
              </div>
              <div className="divide-y divide-slate-100">
                {group.sources.map((source, sIdx) => (
                  <div key={sIdx} className="px-6 py-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      {source.verified && <ShieldCheck className="w-4 h-4 text-green-500 flex-shrink-0" />}
                      <span className="font-semibold text-slate-900 text-sm">{source.name}</span>
                    </div>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" 
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:text-indigo-600 hover:border-indigo-600 transition-colors shadow-sm">
                      Visit Site <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
