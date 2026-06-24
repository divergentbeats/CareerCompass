import React, { useState, useEffect } from 'react';
import { BookOpen, GraduationCap, Laptop, Stethoscope, Briefcase, Paintbrush, Landmark, Wrench, ChevronRight, ChevronLeft, Award, Building2, CheckCircle, RotateCcw, Route } from 'lucide-react';
import { wizardRules, defaultRecommendation, DecisionRule } from '../data/wizardRules';

export const Wizard = () => {
  const [step, setStep] = useState(1);
  const [qualification, setQualification] = useState<'10th' | '12th' | null>(null);
  const [interest, setInterest] = useState<DecisionRule['interest'] | null>(null);
  const [preference, setPreference] = useState<DecisionRule['preference'] | null>(null);
  
  const [scholarships, setScholarships] = useState<any[]>([]);
  const [institutions, setInstitutions] = useState<any[]>([]);
  const [polytechnics, setPolytechnics] = useState<any[]>([]);
  
  const [recommendation, setRecommendation] = useState<any>(null);
  const [recommendedScholarships, setRecommendedScholarships] = useState<any[]>([]);
  const [recommendedInstitutions, setRecommendedInstitutions] = useState<any[]>([]);

  useEffect(() => {
    Promise.all([
      fetch('/data/scholarships.json').then(res => res.json()).catch(() => []),
      fetch('/data/colleges.json').then(res => res.json()).catch(() => []),
      fetch('/data/polytechnic-iti.json').then(res => res.json()).catch(() => [])
    ]).then(([sch, col, poly]) => {
      setScholarships(sch);
      setInstitutions(col);
      setPolytechnics(poly);
    });
  }, []);

  const handleNext = () => {
    if (step < 3) {
      setStep(prev => prev + 1);
    } else {
      generateRecommendation();
      setStep(4);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  const resetWizard = () => {
    setQualification(null);
    setInterest(null);
    setPreference(null);
    setRecommendation(null);
    setRecommendedScholarships([]);
    setRecommendedInstitutions([]);
    setStep(1);
  };

  const generateRecommendation = () => {
    if (!qualification || !interest || !preference) return;

    const rule = wizardRules.find(
      r => r.qualification === qualification && 
           r.interest === interest && 
           r.preference === preference
    );

    const rec = rule ? rule.recommendation : defaultRecommendation;
    setRecommendation(rec);

    const filteredSch = scholarships.filter(s => 
      rec.scholarshipKeywords.some((kw: string) => 
        (s.category && s.category.toLowerCase().includes(kw.toLowerCase())) ||
        (s.name && s.name.toLowerCase().includes(kw.toLowerCase())) ||
        (s.description && s.description.toLowerCase().includes(kw.toLowerCase()))
      )
    ).slice(0, 3);
    setRecommendedScholarships(filteredSch);

    let filteredInsts: any[] = [];
    if (rec.institutionType === 'college' || rec.institutionType === 'both') {
      const matchedColleges = institutions.filter(c => 
        rec.institutionKeywords.some((kw: string) => 
          c.name.toLowerCase().includes(kw.toLowerCase()) || 
          c.courses_offered.some((course: string) => course.toLowerCase().includes(kw.toLowerCase()))
        )
      );
      filteredInsts = [...filteredInsts, ...matchedColleges];
    }
    if (rec.institutionType === 'polytechnic_iti' || rec.institutionType === 'both') {
      const matchedPoly = polytechnics.filter(p => 
        rec.institutionKeywords.some((kw: string) => 
          p.name.toLowerCase().includes(kw.toLowerCase()) ||
          p.courses_offered.some((course: string) => course.toLowerCase().includes(kw.toLowerCase()))
        )
      );
      filteredInsts = [...filteredInsts, ...matchedPoly];
    }
    setRecommendedInstitutions(filteredInsts.slice(0, 3));
  };

  const isNextDisabled = () => {
    if (step === 1 && !qualification) return true;
    if (step === 2 && !interest) return true;
    if (step === 3 && !preference) return true;
    return false;
  };

  const getInterestIcon = (type: DecisionRule['interest']) => {
    switch (type) {
      case 'Technology': return <Laptop className="w-5 h-5 text-black" strokeWidth={2} />;
      case 'Healthcare': return <Stethoscope className="w-5 h-5 text-black" strokeWidth={2} />;
      case 'Commerce': return <Briefcase className="w-5 h-5 text-black" strokeWidth={2} />;
      case 'Arts': return <Paintbrush className="w-5 h-5 text-black" strokeWidth={2} />;
      case 'Government Jobs': return <Landmark className="w-5 h-5 text-black" strokeWidth={2} />;
      case 'Skilled Trades': return <Wrench className="w-5 h-5 text-black" strokeWidth={2} />;
    }
  };

  return (
    <div className="bg-[#fafafa] min-h-[calc(100vh-80px)] py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="mb-12 text-center">
          <h1>
            Career Evaluation
          </h1>
          <p className="text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
            Answer three precise questions to generate tailored academic pathways and verified institutional recommendations.
          </p>
        </div>

        {/* Progress bar */}
        {step <= 3 && (
          <div className="mb-8 max-w-lg mx-auto">
            <div className="flex justify-between text-xs text-gray-400 font-medium mb-3 uppercase tracking-wider">
              <span>Step {step} of 3</span>
              <span>{Math.round(((step - 1) / 3) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 h-0.5 rounded-full overflow-hidden">
              <div 
                className="bg-black h-full transition-all duration-500 ease-out"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Wizard Card */}
        <div className="bg-white rounded-lg border border-soft shadow-subtle p-6 sm:p-10 min-h-[420px] flex flex-col justify-between">
          
          {/* Step 1: Qualification */}
          {step === 1 && (
            <div className="animate-fade-in">
              <h2 className="text-center mb-8">Select your current qualification</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
                <button
                  onClick={() => setQualification('10th')}
                  className={`flex flex-col items-center p-6 border rounded-md transition-colors ${
                    qualification === '10th' 
                      ? 'border-black ring-1 ring-black bg-[#fafafa]' 
                      : 'border-soft hover:border-gray-400'
                  }`}
                >
                  <BookOpen className="w-8 h-8 text-black mb-4" strokeWidth={1.5} />
                  <span className="font-semibold text-black text-sm tracking-tight mb-1">10th Standard</span>
                  <span className="text-gray-500 text-xs text-center leading-relaxed">PUC, Diplomas, and ITI trades</span>
                </button>
                <button
                  onClick={() => setQualification('12th')}
                  className={`flex flex-col items-center p-6 border rounded-md transition-colors ${
                    qualification === '12th' 
                      ? 'border-black ring-1 ring-black bg-[#fafafa]' 
                      : 'border-soft hover:border-gray-400'
                  }`}
                >
                  <GraduationCap className="w-8 h-8 text-black mb-4" strokeWidth={1.5} />
                  <span className="font-semibold text-black text-sm tracking-tight mb-1">12th Standard</span>
                  <span className="text-gray-500 text-xs text-center leading-relaxed">Degree courses and professional streams</span>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Interests */}
          {step === 2 && (
            <div className="animate-fade-in">
              <h2 className="text-center mb-8">Which area interests you the most?</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {(['Technology', 'Healthcare', 'Commerce', 'Arts', 'Government Jobs', 'Skilled Trades'] as DecisionRule['interest'][]).map(type => (
                  <button
                    key={type}
                    onClick={() => setInterest(type)}
                    className={`flex flex-col items-center justify-center p-5 border rounded-md transition-colors min-h-[110px] ${
                      interest === type 
                        ? 'border-black ring-1 ring-black bg-[#fafafa]' 
                        : 'border-soft hover:border-gray-400'
                    }`}
                  >
                    <div className="mb-3">{getInterestIcon(type)}</div>
                    <span className="font-medium text-black text-xs tracking-tight">{type}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Preferences */}
          {step === 3 && (
            <div className="animate-fade-in">
              <h2 className="text-center mb-8">Preferred education format?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
                {[
                  { key: 'Degree', label: 'Degree (B.E, B.Com, B.Sc)', desc: 'Standard 3-4 year academic course.' },
                  { key: 'Diploma', label: 'Diploma (Polytechnic)', desc: '3-year highly practical technical courses.' },
                  { key: 'Vocational', label: 'Vocational / ITI Trades', desc: '1-2 year skills training focusing on job readiness.' },
                  { key: 'Short-Term Skill Programs', label: 'Short-term Programs', desc: 'Bootcamps, apprenticeships, specialized certs.' }
                ].map(item => (
                  <button
                    key={item.key}
                    onClick={() => setPreference(item.key as DecisionRule['preference'])}
                    className={`flex flex-col items-start p-5 border rounded-md transition-colors text-left ${
                      preference === item.key 
                        ? 'border-black ring-1 ring-black bg-[#fafafa]' 
                        : 'border-soft hover:border-gray-400'
                    }`}
                  >
                    <span className="font-semibold text-black text-sm tracking-tight">{item.label}</span>
                    <span className="text-gray-500 text-xs mt-1.5 leading-relaxed">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Results */}
          {step === 4 && recommendation && (
            <div className="animate-fade-in space-y-12">
              
              {/* Header Match */}
              <div className="border-l-2 border-black pl-5 py-1">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">
                  Generated Pathway
                </span>
                <h2>{recommendation.title}</h2>
                <p className="text-gray-600 text-sm mt-3 max-w-2xl leading-relaxed">
                  {recommendation.description}
                </p>
              </div>

              {/* Recommended Pathways Journey */}
              <div>
                <h3 className="text-sm font-bold text-black mb-6 uppercase tracking-wider flex items-center gap-2">
                  <Route className="w-4 h-4 text-gray-400" /> Milestone Journey
                </h3>
                <div className="relative border-l border-soft ml-2 pl-6 space-y-8">
                  {recommendation.pathway.map((pStep: string, idx: number) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-[29px] top-1.5 w-2 h-2 rounded-full bg-black ring-4 ring-white" />
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase block mb-1">Phase {idx + 1}</span>
                        <h4 className="font-semibold text-black text-sm">{pStep}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggested courses */}
              <div>
                <h3 className="text-sm font-bold text-black mb-4 uppercase tracking-wider">Relevant Branches</h3>
                <div className="flex flex-wrap gap-2">
                  {recommendation.courses.map((course: string, idx: number) => (
                    <span key={idx} className="px-3 py-1.5 bg-[#fafafa] border border-soft text-black rounded-md text-xs font-medium">
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Matching Scholarships */}
              {recommendedScholarships.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-black mb-4 uppercase tracking-wider flex items-center gap-2">
                    <Award className="w-4 h-4 text-gray-400" /> Applicable Scholarships
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {recommendedScholarships.map(s => (
                      <div key={s.id} className="border border-soft rounded-md p-4 flex flex-col justify-between hover-card">
                        <div>
                          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                            {s.provider}
                          </span>
                          <h4 className="font-semibold text-black text-sm mt-1 line-clamp-1">{s.name}</h4>
                          <p className="text-gray-500 text-xs mt-1.5 line-clamp-2">{s.eligibilityChecklist?.[0]}</p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-soft text-black font-semibold text-xs">
                          {s.amount_benefits}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommended Colleges / Polytechnic Institutes */}
              {recommendedInstitutions.length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-black mb-4 uppercase tracking-wider flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-gray-400" /> Target Institutions
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {recommendedInstitutions.map(inst => (
                      <div key={inst.id} className="border border-soft rounded-md p-4 flex flex-col justify-between hover-card">
                        <div>
                          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                            {inst.district}
                          </span>
                          <h4 className="font-semibold text-black text-sm mt-1 line-clamp-2">{inst.name}</h4>
                        </div>
                        <div className="mt-4 pt-3 border-t border-soft flex items-center justify-between text-gray-500 text-xs">
                          <span className="font-mono">📞 {inst.contact}</span>
                          {inst.website && inst.website !== '#' && (
                            <a 
                              href={inst.website} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-black hover:underline font-semibold"
                            >
                              Visit Site ↗
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reset trigger */}
              <div className="pt-8 flex justify-start">
                <button
                  onClick={resetWizard}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-soft hover:bg-[#fafafa] text-black rounded-md text-sm font-medium transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Start Over
                </button>
              </div>

            </div>
          )}

          {/* Controls */}
          {step <= 3 && (
            <div className="flex justify-between items-center mt-12 pt-6 border-t border-soft">
              <button
                onClick={handleBack}
                disabled={step === 1}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  step === 1 
                    ? 'text-gray-300 cursor-not-allowed opacity-50' 
                    : 'text-gray-500 hover:text-black hover:bg-[#fafafa]'
                }`}
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              
              <button
                onClick={handleNext}
                disabled={isNextDisabled()}
                className={`inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-md transition-colors ${
                  isNextDisabled()
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-black text-white hover:bg-gray-800 shadow-subtle cursor-pointer'
                }`}
              >
                {step === 3 ? 'Evaluate' : 'Continue'} <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
