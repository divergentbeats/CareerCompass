export interface WizardQuestion {
  id: string;
  question: string;
  options: { id: string; label: string }[];
}

export const wizardQuestions: WizardQuestion[] = [
  {
    id: 'academic_stage',
    question: "What is your current academic stage?",
    options: [
      { id: '10th', label: '10th Standard Completed' },
      { id: '12th', label: '12th Standard Completed' }
    ]
  },
  {
    id: 'performance',
    question: "What is your approximate academic performance?",
    options: [
      { id: 'below60', label: 'Below 60%' },
      { id: '60_75', label: '60% - 75%' },
      { id: '75_90', label: '75% - 90%' },
      { id: 'above90', label: '90% and Above' }
    ]
  },
  {
    id: 'interest',
    question: "Which of these areas interests you the most?",
    options: [
      { id: 'software', label: 'Software & Technology' },
      { id: 'ai', label: 'Artificial Intelligence' },
      { id: 'electronics', label: 'Electronics' },
      { id: 'mechanical', label: 'Mechanical Systems' },
      { id: 'civil', label: 'Civil Infrastructure' },
      { id: 'healthcare', label: 'Healthcare' },
      { id: 'medicine', label: 'Medicine' },
      { id: 'commerce', label: 'Commerce' },
      { id: 'finance', label: 'Finance' },
      { id: 'business', label: 'Business' },
      { id: 'design', label: 'Design' },
      { id: 'arts', label: 'Arts' },
      { id: 'law', label: 'Law' },
      { id: 'government', label: 'Government Services' },
      { id: 'trades', label: 'Skilled Trades' },
      { id: 'teaching', label: 'Teaching & Education' },
      { id: 'agriculture', label: 'Agriculture' },
      { id: 'research', label: 'Research & Science' }
    ]
  },
  {
    id: 'career_pref',
    question: "What is your primary career preference?",
    options: [
      { id: 'salary', label: 'High Salary' },
      { id: 'govt', label: 'Government Job' },
      { id: 'entrepreneur', label: 'Entrepreneurship' },
      { id: 'stability', label: 'Job Stability' },
      { id: 'research', label: 'Research & Innovation' },
      { id: 'creative', label: 'Creative Work' },
      { id: 'fast', label: 'Fast Employment' }
    ]
  },
  {
    id: 'study_pref',
    question: "What type of study pathway do you prefer?",
    options: [
      { id: 'degree', label: 'Degree (3-4 Years)' },
      { id: 'diploma', label: 'Diploma (2-3 Years)' },
      { id: 'vocational', label: 'Vocational/ITI (1-2 Years)' },
      { id: 'certification', label: 'Certification/Bootcamp (<1 Year)' }
    ]
  },
  {
    id: 'location',
    question: "What is your location preference for study?",
    options: [
      { id: 'karnataka', label: 'Karnataka Only' },
      { id: 'anywhere', label: 'Anywhere in India' }
    ]
  }
];

export interface Recommendation {
  id: string;
  title: string;
  score: number;
  description: string;
  reasoning: string;
  pathways: string[];
  entranceExams: string[];
  scholarshipKeywords: string[];
  collegeKeywords: string[];
  outlook: {
    duration: string;
    outcomes: string;
    demand: string;
    salary: string;
  };
  roadmap: { step: string; desc: string }[];
}

const allPaths: Partial<Recommendation>[] = [
  {
    id: 'btech_cs',
    title: 'B.E. / B.Tech in Computer Science',
    description: 'A 4-year degree focusing on software engineering, AI, and systems.',
    pathways: ['12th Science', 'KCET / COMEDK', 'B.Tech in CS/IT', 'Software Engineer'],
    entranceExams: ['KCET', 'COMEDK UGET', 'JEE Main'],
    scholarshipKeywords: ['Merit', 'Tech', 'Engineering'],
    collegeKeywords: ['Engineering', 'Institute of Technology', 'IIT', 'NIT'],
    outlook: { duration: '4 Years', outcomes: 'Software Engineer, Data Analyst, Cloud Architect', demand: 'Very High', salary: '₹4L - ₹15L+ per annum' },
    roadmap: [
      { step: 'Year 1', desc: 'Core Engineering Mathematics & Basic Sciences' },
      { step: 'Year 2', desc: 'Data Structures, Algorithms & Web Basics' },
      { step: 'Year 3', desc: 'Advanced Computing, AI/ML, Internships' },
      { step: 'Year 4', desc: 'Final Project, Campus Placement' }
    ]
  },
  {
    id: 'mbbs',
    title: 'MBBS / Medical Sciences',
    description: 'Comprehensive medical degree to become a licensed physician.',
    pathways: ['12th Science (PCB)', 'NEET UG', 'MBBS Degree', 'Doctor / Surgeon'],
    entranceExams: ['NEET UG'],
    scholarshipKeywords: ['Medical', 'Merit'],
    collegeKeywords: ['Medical', 'Health', 'Institute of Medical Sciences'],
    outlook: { duration: '5.5 Years', outcomes: 'Doctor, Medical Officer, Surgeon', demand: 'High', salary: '₹6L - ₹20L+ per annum' },
    roadmap: [
      { step: 'Year 1-2', desc: 'Pre-clinical & Para-clinical Subjects' },
      { step: 'Year 3-4', desc: 'Clinical Postings & Advanced Medical Studies' },
      { step: 'Year 5', desc: 'Final Exams & 1-Year Mandatory Internship' }
    ]
  },
  {
    id: 'bcom_bba',
    title: 'B.Com / BBA',
    description: 'Undergraduate degree in commerce and business management.',
    pathways: ['12th Commerce', 'B.Com/BBA', 'Corporate Job / MBA / CA Prep'],
    entranceExams: ['CUET', 'University Level Entrance'],
    scholarshipKeywords: ['Commerce', 'General'],
    collegeKeywords: ['Commerce', 'Arts & Science', 'Management', 'Degree College'],
    outlook: { duration: '3-4 Years', outcomes: 'Accountant, Financial Analyst, HR Executive', demand: 'High', salary: '₹3L - ₹8L per annum' },
    roadmap: [
      { step: 'Year 1', desc: 'Basics of Accounting & Business Law' },
      { step: 'Year 2', desc: 'Corporate Finance & Taxation' },
      { step: 'Year 3', desc: 'Specializations & Internships' }
    ]
  },
  {
    id: 'diploma_engg',
    title: 'Diploma in Engineering',
    description: 'A 3-year practical engineering diploma leading to rapid employment.',
    pathways: ['10th Standard', 'Polytechnic Diploma', 'Junior Engineer / Lateral B.Tech'],
    entranceExams: ['State Polytechnic Entrance'],
    scholarshipKeywords: ['Welfare', 'OBC'],
    collegeKeywords: ['Polytechnic', 'Technology'],
    outlook: { duration: '3 Years', outcomes: 'Junior Engineer, Technician, Site Supervisor', demand: 'High', salary: '₹2.5L - ₹5L per annum' },
    roadmap: [
      { step: 'Year 1', desc: 'Applied Sciences & Basic Engineering' },
      { step: 'Year 2', desc: 'Core Branch Subjects (Mech/Civil/CS)' },
      { step: 'Year 3', desc: 'Industrial Training & Final Project' }
    ]
  },
  {
    id: 'iti_trades',
    title: 'ITI / Vocational Trade',
    description: 'Short-term skill training for hands-on technical jobs.',
    pathways: ['10th Standard', 'ITI Trade (1-2 Yrs)', 'Apprenticeship', 'Technician'],
    entranceExams: ['Direct Admission / Merit'],
    scholarshipKeywords: ['Welfare', 'SC/ST'],
    collegeKeywords: ['ITI', 'Industrial Training'],
    outlook: { duration: '1-2 Years', outcomes: 'Electrician, Fitter, Welder, Mechanic', demand: 'Very High', salary: '₹2L - ₹4L per annum' },
    roadmap: [
      { step: 'Months 1-6', desc: 'Trade Theory & Workshop Practice' },
      { step: 'Months 6-12', desc: 'Advanced Practical Skills' },
      { step: 'Year 2', desc: 'Apprenticeship / On-the-job training' }
    ]
  },
  {
    id: 'ca_cs',
    title: 'Chartered Accountancy (CA)',
    description: 'Prestigious professional accounting qualification.',
    pathways: ['12th Standard', 'CA Foundation', 'Articleship', 'Chartered Accountant'],
    entranceExams: ['CA Foundation'],
    scholarshipKeywords: ['Commerce', 'Merit'],
    collegeKeywords: ['Commerce', 'ICAI Chapter'],
    outlook: { duration: '4-5 Years', outcomes: 'Chartered Accountant, Tax Consultant, Auditor', demand: 'High', salary: '₹7L - ₹15L+ per annum' },
    roadmap: [
      { step: 'Step 1', desc: 'Clear CA Foundation Exam' },
      { step: 'Step 2', desc: 'Clear CA Intermediate' },
      { step: 'Step 3', desc: '3-Year Articleship Training' },
      { step: 'Step 4', desc: 'Clear CA Final Exam' }
    ]
  },
  {
    id: 'law_ba_llb',
    title: 'Integrated Law (BA LLB / BBA LLB)',
    description: '5-year integrated law degree for legal professions.',
    pathways: ['12th Standard', 'CLAT', 'BA LLB', 'Lawyer / Corporate Counsel'],
    entranceExams: ['CLAT', 'LSAT India'],
    scholarshipKeywords: ['Law', 'General'],
    collegeKeywords: ['Law', 'University'],
    outlook: { duration: '5 Years', outcomes: 'Lawyer, Legal Advisor, Judge', demand: 'Medium', salary: '₹4L - ₹12L per annum' },
    roadmap: [
      { step: 'Year 1-2', desc: 'Foundational Arts/Commerce + Basic Law' },
      { step: 'Year 3-4', desc: 'Core Legal Subjects & Moot Courts' },
      { step: 'Year 5', desc: 'Specializations & Law Firm Internships' }
    ]
  },
  {
    id: 'civil_services',
    title: 'Degree + Civil Services Prep (UPSC/KPSC)',
    description: 'Pursue any degree while preparing for prestigious government administrative roles.',
    pathways: ['12th Standard', 'Any Degree', 'UPSC/KPSC Preparation', 'Civil Servant'],
    entranceExams: ['UPSC CSE', 'KPSC'],
    scholarshipKeywords: ['Government', 'SC/ST'],
    collegeKeywords: ['Arts', 'Science', 'Degree College'],
    outlook: { duration: '3-4 Years + Prep', outcomes: 'IAS, IPS, KAS Officer', demand: 'Very Competitive', salary: '₹7L - ₹12L+ per annum (Govt Scale)' },
    roadmap: [
      { step: 'Year 1-3', desc: 'Complete Bachelor\'s Degree' },
      { step: 'Year 4', desc: 'Intensive UPSC/KPSC Coaching' },
      { step: 'Year 5', desc: 'Prelims, Mains, and Interview' }
    ]
  }
];

export const generateAnalysis = (answers: Record<string, string>) => {
  // 1. Scoring Logic
  let scoredPaths = allPaths.map(p => ({ ...p, score: 0 })) as Recommendation[];
  
  const addScore = (id: string, points: number) => {
    const path = scoredPaths.find(p => p.id === id);
    if (path) path.score += points;
  };

  // Interest Scoring
  const int = answers.interest;
  if (['software', 'ai'].includes(int)) { addScore('btech_cs', 5); addScore('diploma_engg', 2); }
  if (['electronics', 'mechanical', 'civil'].includes(int)) { addScore('btech_cs', 3); addScore('diploma_engg', 4); addScore('iti_trades', 2); }
  if (['healthcare', 'medicine'].includes(int)) addScore('mbbs', 5);
  if (['commerce', 'finance', 'business'].includes(int)) { addScore('bcom_bba', 5); addScore('ca_cs', 4); }
  if (['law'].includes(int)) addScore('law_ba_llb', 5);
  if (['government'].includes(int)) addScore('civil_services', 5);
  if (['trades'].includes(int)) { addScore('iti_trades', 5); addScore('diploma_engg', 3); }

  // Career Pref Scoring
  const cPref = answers.career_pref;
  if (cPref === 'salary') { addScore('btech_cs', 3); addScore('mbbs', 2); addScore('ca_cs', 2); }
  if (cPref === 'govt') { addScore('civil_services', 4); addScore('diploma_engg', 2); addScore('iti_trades', 2); }
  if (cPref === 'fast') { addScore('iti_trades', 4); addScore('diploma_engg', 3); }
  if (cPref === 'stability') { addScore('civil_services', 3); addScore('mbbs', 2); addScore('bcom_bba', 2); }
  
  // Study Pref Scoring
  const sPref = answers.study_pref;
  if (sPref === 'degree') { addScore('btech_cs', 3); addScore('bcom_bba', 3); addScore('law_ba_llb', 3); addScore('mbbs', 3); addScore('civil_services', 2); }
  if (sPref === 'diploma') { addScore('diploma_engg', 5); }
  if (sPref === 'vocational' || sPref === 'certification') { addScore('iti_trades', 5); }

  // Academic Stage Filtering
  if (answers.academic_stage === '10th') {
    // Penalize paths requiring 12th heavily to prioritize 10th specific paths
    addScore('btech_cs', -5); addScore('mbbs', -5); addScore('ca_cs', -5); addScore('law_ba_llb', -5);
    addScore('diploma_engg', 4); addScore('iti_trades', 4);
  }

  // Sort and select top recommendations
  scoredPaths.sort((a, b) => b.score - a.score);
  const primaryRecs = scoredPaths.slice(0, 2);
  const alternativeRecs = scoredPaths.slice(2, 4);

  // 2. Profile Summary Generation
  const interestMap: Record<string, string> = { software: 'Software & Tech', ai: 'Artificial Intelligence', commerce: 'Commerce', finance: 'Finance', trades: 'Skilled Trades', healthcare: 'Healthcare' };
  const prefMap: Record<string, string> = { salary: 'high earning potential', govt: 'government service', fast: 'quick employment', stability: 'long-term stability' };
  
  const summary = `You show strong interest in ${interestMap[int] || int} with a preference for ${prefMap[cPref] || cPref} and ${sPref}-based education.`;

  // 3. Reasoning
  const reasoning = `Based on your academic stage (${answers.academic_stage} completed) and strong inclination towards ${interestMap[int] || int}, a ${primaryRecs[0].title} is an optimal starting point. This aligns well with your goal of achieving ${prefMap[cPref] || cPref}.`;

  return {
    summary,
    reasoning,
    primaryRecs,
    alternativeRecs,
    allExams: Array.from(new Set(primaryRecs.flatMap(r => r.entranceExams))),
    collegeKeywords: Array.from(new Set(primaryRecs.flatMap(r => r.collegeKeywords))),
    scholarshipKeywords: Array.from(new Set(primaryRecs.flatMap(r => r.scholarshipKeywords)))
  };
};
