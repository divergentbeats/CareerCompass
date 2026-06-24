import React from 'react';
import { ShieldCheck, ExternalLink, AlertTriangle, FileText, CheckCircle2 } from 'lucide-react';

interface SourceItem {
  name: string;
  category: string;
  website: string;
  status: 'Verified' | 'Under Review' | 'Update Pending';
  lastReviewDate: string;
  description: string;
}

export const Sources = () => {
  const sections: { title: string; items: SourceItem[] }[] = [
    {
      title: 'Scholarship Sources',
      items: [
        {
          name: 'State Scholarship Portal (SSP)',
          category: 'State Government',
          website: 'https://ssp.postmatric.karnataka.gov.in',
          status: 'Verified',
          lastReviewDate: '2026-06-15',
          description: 'Official consolidated portal for post-matric fee waivers and student allowances run by the Karnataka State Government.'
        },
        {
          name: 'National Scholarship Portal',
          category: 'Central Government',
          website: 'https://scholarships.gov.in',
          status: 'Verified',
          lastReviewDate: '2026-06-10',
          description: 'Union government gateway offering central sector schemes, minority welfare programs, and state-funded central plans.'
        },
        {
          name: 'Sitaram Jindal Foundation',
          category: 'Private Trust',
          website: 'https://www.sitaramjindalfoundation.org',
          status: 'Verified',
          lastReviewDate: '2026-05-20',
          description: 'Official site of the Jindal trust detailing eligibility brackets, offline forms, and merit cutoffs.'
        }
      ]
    },
    {
      title: 'Scheme Sources',
      items: [
        {
          name: 'Dept of Backward Classes Welfare',
          category: 'State Government',
          website: 'https://bcwd.karnataka.gov.in',
          status: 'Verified',
          lastReviewDate: '2026-06-12',
          description: 'Nodal department publishing information on hostels, study incentives, and OBC category welfare initiatives.'
        },
        {
          name: 'Dept of Minorities Welfare',
          category: 'State Government',
          website: 'https://gokdom.kar.nic.in',
          status: 'Verified',
          lastReviewDate: '2026-06-18',
          description: 'Official source for minority educational loan options (Arivu), admissions, and specialized incentives.'
        }
      ]
    },
    {
      title: 'Educational Boards',
      items: [
        {
          name: 'Pre-University Education (PUE)',
          category: 'State Board',
          website: 'https://pue.karnataka.gov.in',
          status: 'Verified',
          lastReviewDate: '2026-05-25',
          description: 'Governing board for class 11 & 12 (Pre-University) programs, course streams, and board regulations.'
        },
        {
          name: 'Technical Education (DTE)',
          category: 'State Board',
          website: 'https://dte.karnataka.gov.in',
          status: 'Verified',
          lastReviewDate: '2026-06-01',
          description: 'Official regulatory body providing curricula, guidelines, and admission updates for Polytechnic & ITI streams.'
        }
      ]
    },
    {
      title: 'Admissions Sources',
      items: [
        {
          name: 'Karnataka Examinations Authority',
          category: 'Exam Board',
          website: 'https://kea.kar.nic.in',
          status: 'Verified',
          lastReviewDate: '2026-06-20',
          description: 'Official entrance examination authority conducting KCET, DCET, and administering state seat counseling allocation.'
        },
        {
          name: 'Visvesvaraya Tech University (VTU)',
          category: 'University',
          website: 'https://vtu.ac.in',
          status: 'Verified',
          lastReviewDate: '2026-06-05',
          description: 'Academic cataloging reference source for approved engineering college lists and course branches in Karnataka.'
        }
      ]
    }
  ];

  const getStatusBadge = (status: SourceItem['status']) => {
    switch (status) {
      case 'Verified':
        return 'bg-[#fafafa] text-black border-soft';
      case 'Under Review':
        return 'bg-gray-100 text-gray-600 border-gray-200';
      case 'Update Pending':
        return 'bg-gray-100 text-gray-500 border-gray-200';
    }
  };

  return (
    <div className="bg-[#fafafa] min-h-screen py-16 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex p-3 bg-white rounded-md mb-6 border border-soft shadow-subtle text-black">
            <ShieldCheck className="w-8 h-8" strokeWidth={2} />
          </div>
          <h1 className="text-3xl font-bold text-black tracking-tight mb-4">
            Data Verification
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            In our commitment to accuracy and transparency, we list all the official public portals and datasets utilized to compile the Career Compass platform.
          </p>
        </div>

        {/* Warning Callout */}
        <div className="bg-white border border-soft rounded-lg p-6 mb-12 flex items-start gap-4 max-w-4xl mx-auto shadow-subtle">
          <AlertTriangle className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-black text-sm uppercase tracking-wider mb-1">Important Disclaimer</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              This platform serves as a primary navigation index for convenience. Policies, deadlines, and seat matrices change frequently. <strong>Students and parent guardians must always cross-check critical criteria directly on the official department websites listed below before applying.</strong>
            </p>
          </div>
        </div>

        {/* Sections Grid */}
        <div className="space-y-12">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-white rounded-lg border border-soft p-6 md:p-8 shadow-subtle">
              <h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2 border-b border-soft pb-4 tracking-tight">
                <FileText className="w-5 h-5 text-black" strokeWidth={2.5} /> {section.title}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {section.items.map((item, itemIdx) => (
                  <div 
                    key={itemIdx} 
                    className="border border-soft rounded-md p-5 hover-card transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          {item.category}
                        </span>
                        
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${getStatusBadge(item.status)}`}>
                          ✓ {item.status}
                        </span>
                      </div>

                      <h3 className="text-base font-semibold text-black mb-2 tracking-tight">
                        {item.name}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-6">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-soft pt-4 mt-auto text-xs">
                      <div className="text-gray-400 font-medium">
                        Last Reviewed: <span className="font-semibold text-black">{item.lastReviewDate}</span>
                      </div>
                      
                      <a 
                        href={item.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-black hover:underline font-semibold transition-colors"
                      >
                        Official Website <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Verification seal banner */}
        <div className="mt-16 text-center border-t border-soft pt-10">
          <div className="flex items-center justify-center gap-2 text-black text-sm font-semibold mb-2">
            <CheckCircle2 className="w-4 h-4 text-black" />
            <span>Information Verification Pipeline Active</span>
          </div>
          <p className="text-xs text-gray-500">
            Data updates are conducted bi-weekly by volunteers.
          </p>
        </div>

      </div>
    </div>
  );
};
