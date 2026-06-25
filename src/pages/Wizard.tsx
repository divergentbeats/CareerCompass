import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, Check, ArrowRight, RotateCcw, Award, Building2, BookOpen, AlertCircle, TrendingUp, CheckCircle2, Clock } from 'lucide-react';
import { wizardQuestions, generateAnalysis } from '../data/wizardRules';

export const Wizard = () => {
  const navigate = useNavigate();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  
  const [colleges, setColleges] = useState<any[]>([]);
  const [scholarships, setScholarships] = useState<any[]>([]);

  useEffect(() => {
    fetch('/data/colleges.json').then(r => r.json()).then(setColleges).catch(console.error);
    fetch('/data/scholarships.json').then(r => r.json()).then(setScholarships).catch(console.error);
  }, []);

  const handleAnswer = (optionId: string) => {
    const question = wizardQuestions[currentStepIndex];
    setAnswers({ ...answers, [question.id]: optionId });
    if (currentStepIndex < wizardQuestions.length) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) setCurrentStepIndex(prev => prev - 1);
  };

  const handleRestart = () => {
    setCurrentStepIndex(0);
    setAnswers({});
  };

  // State: Results (Counseling Report)
  if (currentStepIndex >= wizardQuestions.length) {
    const analysis = generateAnalysis(answers);
    const { primaryRecs, alternativeRecs, summary, reasoning, allExams, collegeKeywords, scholarshipKeywords } = analysis;

    // Filter relevant colleges based on primary rec keywords
    const relevantColleges = colleges.filter(c => 
      collegeKeywords.some(kw => c.type?.includes(kw) || c.courses_offered?.some((co: string) => co.includes(kw)) || c.name?.includes(kw))
    ).slice(0, 4);

    // Filter relevant scholarships
    const relevantScholarships = scholarships.filter(s => 
      scholarshipKeywords.some(kw => s.category?.includes(kw) || s.eligibilityChecklist?.some((ec: string) => ec.includes(kw)))
    ).slice(0, 3);

    return (
      <div className="min-h-screen py-12 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 mb-6">
              <Compass className="w-8 h-8" />
            </div>
            <h1>Your Career Assessment Report</h1>
            <p className="mt-4 text-lg max-w-2xl mx-auto text-slate-600">A personalized analysis and roadmap based on your academic stage, performance, and goals.</p>
          </div>

          {/* 1. Profile Summary & 2. Reasoning */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-subtle">
              <h3 className="flex items-center gap-2 text-lg mb-3 text-slate-800"><CheckCircle2 className="w-5 h-5 text-green-600" /> Profile Summary</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{summary}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-subtle">
              <h3 className="flex items-center gap-2 text-lg mb-3 text-slate-800"><Compass className="w-5 h-5 text-indigo-600" /> Why These Recommendations?</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{reasoning}</p>
            </div>
          </div>

          {/* 3. Recommended Educational Paths */}
          <div>
            <h2 className="text-2xl mb-6">Primary Recommended Pathways</h2>
            <div className="space-y-6">
              {primaryRecs.map((rec, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-6 md:p-8 border-2 border-indigo-100 shadow-card">
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/2 pr-0 md:pr-6 md:border-r border-slate-100">
                      <div className="flex items-center justify-between mb-4">
                        <span className="inline-block px-3 py-1 bg-indigo-600 text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
                          Top Match {idx + 1}
                        </span>
                        <span className={`text-sm font-bold ${rec.matchPercentage >= 80 ? 'text-green-600' : 'text-amber-500'}`}>
                          {rec.matchPercentage}% Match
                        </span>
                      </div>
                      <h3 className="text-xl mb-3 text-slate-900">{rec.title}</h3>
                      <p className="text-slate-600 text-sm mb-4">{rec.description}</p>
                      
                      <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 mb-6">
                        <p className="text-xs text-indigo-900 leading-relaxed font-medium">
                          <strong className="text-indigo-700 block mb-1">Why this match?</strong>
                          {rec.dynamicReasoning}
                        </p>
                      </div>
                      
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3">Career Outlook</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <p className="text-[10px] uppercase text-slate-400 mb-1">Duration</p>
                          <p className="text-xs font-bold text-slate-700">{rec.outlook.duration}</p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <p className="text-[10px] uppercase text-slate-400 mb-1">Demand</p>
                          <p className="text-xs font-bold text-slate-700">{rec.outlook.demand}</p>
                        </div>
                        <div className="col-span-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <p className="text-[10px] uppercase text-slate-400 mb-1">Expected Salary</p>
                          <p className="text-xs font-bold text-slate-700">{rec.outlook.salary}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="md:w-1/2">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Learning Roadmap</h4>
                      <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                        {rec.roadmap.map((step, i) => (
                          <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-white bg-slate-200 group-[.is-active]:bg-indigo-600 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                            <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] p-3 rounded-xl border border-slate-100 bg-slate-50 shadow-sm">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-bold text-indigo-600 text-[10px] uppercase tracking-wider">{step.step}</span>
                              </div>
                              <div className="text-xs text-slate-600 font-medium">{step.desc}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Alternative Paths & 5. Entrance Exams */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h3 className="text-lg mb-4 text-slate-800">Alternative Paths</h3>
              <ul className="space-y-3">
                {alternativeRecs.map((rec, i) => (
                  <li key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                    <ArrowRight className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-slate-700">{rec.title}</p>
                      <p className="text-xs text-slate-500 mt-1">{rec.outlook.outcomes}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h3 className="text-lg mb-4 text-slate-800">Required Entrance Exams</h3>
              {allExams.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {allExams.map((exam, i) => (
                    <span key={i} className="px-3 py-1.5 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-100">
                      {exam}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">No specific entrance exams required for the primary paths. Direct or merit admission applies.</p>
              )}
            </div>
          </div>

          {/* 7. Recommended Colleges */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl">Recommended Institutions</h2>
              <button onClick={() => navigate('/colleges')} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">View All Colleges →</button>
            </div>
            {relevantColleges.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {relevantColleges.map((c, i) => (
                  <div key={i} className="p-4 bg-white border border-slate-200 rounded-xl shadow-subtle hover:border-institutions transition-colors">
                    <Building2 className="w-5 h-5 text-institutions mb-3" />
                    <h4 className="text-sm font-bold text-slate-800 mb-1 line-clamp-2">{c.name}</h4>
                    <p className="text-xs text-slate-500 mb-2">{c.city}</p>
                    <span className="text-[10px] font-bold px-2 py-1 bg-slate-100 rounded-md text-slate-600 uppercase tracking-wider">{c.type}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 bg-white border border-slate-200 rounded-xl text-center">
                <p className="text-sm text-slate-500">Browse the directory to find institutions matching these pathways.</p>
              </div>
            )}
          </div>

          {/* 6. Recommended Scholarships */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl">Applicable Scholarships</h2>
              <button onClick={() => navigate('/scholarships')} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">View All Scholarships →</button>
            </div>
            {relevantScholarships.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relevantScholarships.map((s, i) => (
                  <div key={i} className="p-5 bg-white border border-slate-200 rounded-xl shadow-subtle hover:border-scholarships transition-colors">
                    <Award className="w-5 h-5 text-scholarships mb-3" />
                    <h4 className="text-sm font-bold text-slate-800 mb-2 line-clamp-2">{s.name}</h4>
                    <p className="text-xs font-bold text-scholarships mb-1">{s.amount_benefits}</p>
                    <p className="text-[10px] text-slate-500 line-clamp-2">{s.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 bg-white border border-slate-200 rounded-xl text-center">
                <p className="text-sm text-slate-500">Explore the scholarships directory to find financial aid matching your profile.</p>
              </div>
            )}
          </div>

          <div className="flex justify-center border-t border-slate-200 pt-8 mt-10">
            <button onClick={handleRestart} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-semibold text-sm transition-colors">
              <RotateCcw className="w-4 h-4" /> Start Over Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  // State: Question Form
  const currentStep = wizardQuestions[currentStepIndex];
  const progress = Math.min(100, Math.max(5, ((currentStepIndex) / wizardQuestions.length) * 100));

  return (
    <div className="min-h-screen py-12 bg-slate-50 flex items-center justify-center">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">
            <span>Career Assessment</span>
            <span>Step {currentStepIndex + 1} of {wizardQuestions.length}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
            <div className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl shadow-elevated border border-slate-200 p-8 md:p-10 mb-6">
          <h2 className="text-3xl mb-8 leading-tight">{currentStep.question}</h2>
          
          <div className="space-y-3">
            {currentStep.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleAnswer(option.id)}
                className="w-full flex items-center justify-between p-4 rounded-xl border-2 border-slate-100 hover:border-indigo-600 hover:bg-indigo-50 text-left transition-all group"
              >
                <span className="font-semibold text-slate-700 group-hover:text-indigo-900">{option.label}</span>
                <div className="w-5 h-5 rounded-full border-2 border-slate-200 group-hover:border-indigo-600 flex items-center justify-center">
                  <Check className="w-3 h-3 text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={3} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-between items-center px-2">
          <button
            onClick={handleBack}
            disabled={currentStepIndex === 0}
            className={`text-sm font-semibold transition-colors ${currentStepIndex === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:text-indigo-600'}`}
          >
            ← Back
          </button>
          
          <button onClick={handleRestart} className="text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
