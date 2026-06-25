export interface WizardQuestion {
  id: string;
  question: string;
  options: { id: string; label: string; domain?: string }[];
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
    id: 'domain_interest',
    question: "Which primary field interests you the most?",
    options: [
      { id: 'software_tech', label: 'Software & Technology' },
      { id: 'mechanical_systems', label: 'Mechanical & Hardware Systems' },
      { id: 'healthcare', label: 'Healthcare & Medicine' },
      { id: 'commerce_finance', label: 'Commerce, Finance & Business' },
      { id: 'arts_law', label: 'Arts, Law & Humanities' },
      { id: 'civil_infra', label: 'Civil & Infrastructure' }
    ]
  },
  {
    id: 'educational_route',
    question: "What is your preferred educational route after 10th?",
    options: [
      { id: 'puc_science', label: 'PUC Science (PCM/PCB)' },
      { id: 'puc_commerce', label: 'PUC Commerce' },
      { id: 'puc_arts', label: 'PUC Arts' },
      { id: 'diploma', label: 'Diploma (Polytechnic)' },
      { id: 'iti', label: 'ITI / Vocational' }
    ]
  },
  {
    id: 'study_pref',
    question: "What is your preferred final qualification?",
    options: [
      { id: 'degree4', label: 'Professional Degree (4+ Years)' },
      { id: 'degree3', label: 'Bachelor\'s Degree (3 Years)' },
      { id: 'diploma_final', label: 'Diploma (2-3 Years)' },
      { id: 'vocational', label: 'Vocational/ITI (< 2 Years)' }
    ]
  },
  {
    id: 'career_pref',
    question: "What is your primary career priority?",
    options: [
      { id: 'salary', label: 'High Earning Potential' },
      { id: 'govt', label: 'Government & Public Service' },
      { id: 'entrepreneur', label: 'Entrepreneurship / Own Practice' },
      { id: 'stability', label: 'Job Stability & Security' },
      { id: 'research', label: 'Research & Innovation' },
      { id: 'fast', label: 'Fast Employment / Skill Based' }
    ]
  }
];

export interface Pathway {
  id: string;
  title: string;
  description: string;
  educationLevel: string;
  duration: string;
  eligibility: string[]; 
  requiredRoutes: string[]; // ['puc_science', 'diploma']
  entranceExams: string[];
  outcomes: string;
  salary: string;
  roadmap: { step: string; desc: string }[];
  collegeKeywords: string[];
  scholarshipKeywords: string[];
  prefMatch: {
    study_pref: string[];
    career_pref: string[];
  };
}

export interface DomainCatalogue {
  domainId: string;
  domainName: string;
  pathways: Pathway[];
}

export const domainCatalogues: Record<string, DomainCatalogue> = {
  software_tech: {
    domainId: 'software_tech',
    domainName: 'Software & Technology',
    pathways: [
      {
        id: 'cs_btech',
        title: 'B.E. / B.Tech in Computer Science',
        description: 'Core 4-year degree focusing on software engineering, algorithms, and systems design.',
        educationLevel: 'Degree4',
        duration: '4 Years',
        eligibility: ['10th', '12th'],
        requiredRoutes: ['puc_science'],
        entranceExams: ['KCET', 'COMEDK UGET', 'JEE Main'],
        outcomes: 'Software Engineer, Systems Architect',
        salary: '₹5L - ₹20L+',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'PUC Science', desc: 'Physics, Chemistry, Maths (PCM)' },
          { step: 'Entrance', desc: 'KCET / JEE Main' },
          { step: 'B.E. Degree', desc: '4-Year Engineering Program' },
          { step: 'Career', desc: 'Software Engineer / Developer' }
        ],
        collegeKeywords: ['Engineering', 'Institute of Technology', 'Computer Science'],
        scholarshipKeywords: ['Merit', 'Tech', 'Engineering'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['salary', 'stability'] }
      },
      {
        id: 'bca',
        title: 'Bachelor of Computer Applications (BCA)',
        description: '3-year undergraduate degree focusing on application development and IT management.',
        educationLevel: 'Degree3',
        duration: '3 Years',
        eligibility: ['10th', '12th'],
        requiredRoutes: ['puc_science', 'puc_commerce', 'puc_arts'],
        entranceExams: ['University Entrance'],
        outcomes: 'Web Developer, Systems Analyst, IT Support',
        salary: '₹3L - ₹7L',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'PUC', desc: 'Any Stream (Science/Commerce/Arts)' },
          { step: 'Degree', desc: '3-Year BCA Program' },
          { step: 'Career', desc: 'Web Developer / IT Analyst' }
        ],
        collegeKeywords: ['Arts & Science', 'Degree College', 'Computer Applications'],
        scholarshipKeywords: ['General', 'Merit'],
        prefMatch: { study_pref: ['degree3'], career_pref: ['stability', 'fast'] }
      },
      {
        id: 'cs_diploma',
        title: 'Diploma in Computer Science',
        description: '3-year technical diploma after 10th focusing on practical programming and hardware basics.',
        educationLevel: 'Diploma',
        duration: '3 Years',
        eligibility: ['10th'],
        requiredRoutes: ['diploma'],
        entranceExams: ['State Polytechnic Entrance'],
        outcomes: 'Junior Programmer, IT Technician',
        salary: '₹2.5L - ₹5L',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'Diploma', desc: '3-Year Polytechnic in CS' },
          { step: 'Career/Higher Ed', desc: 'Junior Dev OR Lateral B.Tech' }
        ],
        collegeKeywords: ['Polytechnic', 'Technology'],
        scholarshipKeywords: ['Welfare', 'OBC', 'Minority'],
        prefMatch: { study_pref: ['diploma_final'], career_pref: ['fast', 'govt'] }
      }
    ]
  },
  mechanical_systems: {
    domainId: 'mechanical_systems',
    domainName: 'Mechanical & Hardware Systems',
    pathways: [
      {
        id: 'mech_btech',
        title: 'B.E. / B.Tech in Mechanical Engineering',
        description: 'Core 4-year degree covering thermodynamics, fluid mechanics, and machinery design.',
        educationLevel: 'Degree4',
        duration: '4 Years',
        eligibility: ['10th', '12th'],
        requiredRoutes: ['puc_science'],
        entranceExams: ['KCET', 'COMEDK UGET', 'JEE Main'],
        outcomes: 'Mechanical Engineer, Design Engineer',
        salary: '₹4L - ₹12L',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'PUC Science', desc: 'Physics, Chemistry, Maths (PCM)' },
          { step: 'Entrance', desc: 'KCET / JEE Main' },
          { step: 'B.E. Degree', desc: '4-Year Mechanical Program' },
          { step: 'Career', desc: 'Mechanical/Design Engineer' }
        ],
        collegeKeywords: ['Engineering', 'Institute of Technology', 'Mechanical'],
        scholarshipKeywords: ['Merit', 'Engineering'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['stability', 'govt'] }
      },
      {
        id: 'mech_diploma',
        title: 'Diploma in Mechanical Engineering',
        description: '3-year practical diploma focused on operating, maintaining, and drafting machinery.',
        educationLevel: 'Diploma',
        duration: '3 Years',
        eligibility: ['10th'],
        requiredRoutes: ['diploma'],
        entranceExams: ['State Polytechnic Entrance'],
        outcomes: 'Junior Engineer, Draftsman, CNC Operator',
        salary: '₹2L - ₹4.5L',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'Diploma', desc: '3-Year Polytechnic in Mechanical' },
          { step: 'Career/Higher Ed', desc: 'Junior Engineer OR Lateral B.Tech' }
        ],
        collegeKeywords: ['Polytechnic', 'Technology'],
        scholarshipKeywords: ['Welfare', 'OBC', 'Minority'],
        prefMatch: { study_pref: ['diploma_final'], career_pref: ['fast', 'govt'] }
      },
      {
        id: 'fitter_iti',
        title: 'ITI Fitter / Machinist / Welder',
        description: 'Hands-on vocational trade training for assembly, machining, and fabrication.',
        educationLevel: 'Vocational',
        duration: '1-2 Years',
        eligibility: ['10th'],
        requiredRoutes: ['iti'],
        entranceExams: ['Direct Admission / Merit'],
        outcomes: 'Fitter, Machinist, Railway Technician',
        salary: '₹2L - ₹4L',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'ITI', desc: '1-2 Year Vocational Training' },
          { step: 'Career', desc: 'Technician / Fitter' }
        ],
        collegeKeywords: ['ITI', 'Industrial Training'],
        scholarshipKeywords: ['Welfare', 'SC/ST', 'Vocational'],
        prefMatch: { study_pref: ['vocational'], career_pref: ['fast', 'govt'] }
      }
    ]
  },
  healthcare: {
    domainId: 'healthcare',
    domainName: 'Healthcare & Medicine',
    pathways: [
      {
        id: 'mbbs',
        title: 'MBBS (Bachelor of Medicine and Bachelor of Surgery)',
        description: 'Comprehensive 5.5-year medical degree to become a licensed physician.',
        educationLevel: 'Degree4',
        duration: '5.5 Years',
        eligibility: ['10th', '12th'],
        requiredRoutes: ['puc_science'],
        entranceExams: ['NEET UG'],
        outcomes: 'Doctor, Medical Officer, Surgeon',
        salary: '₹8L - ₹25L+',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'PUC Science', desc: 'Physics, Chemistry, Biology (PCB)' },
          { step: 'Entrance', desc: 'NEET UG' },
          { step: 'Degree', desc: '5.5 Year MBBS' },
          { step: 'Career', desc: 'Licensed Medical Doctor' }
        ],
        collegeKeywords: ['Medical', 'Health', 'Institute of Medical Sciences'],
        scholarshipKeywords: ['Medical', 'Merit'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['salary', 'stability'] }
      },
      {
        id: 'dmlt',
        title: 'Diploma in Medical Laboratory Technology',
        description: '2 to 3-year diploma training students in conducting diagnostic and pathological tests.',
        educationLevel: 'Diploma',
        duration: '3 Years',
        eligibility: ['10th'],
        requiredRoutes: ['diploma'],
        entranceExams: ['Merit Based'],
        outcomes: 'Lab Technician, Pathology Assistant',
        salary: '₹2L - ₹4L',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'Diploma', desc: '3-Year Paramedical Diploma' },
          { step: 'Career', desc: 'Lab Technician' }
        ],
        collegeKeywords: ['Medical', 'Paramedical', 'Health'],
        scholarshipKeywords: ['Welfare', 'OBC', 'Vocational'],
        prefMatch: { study_pref: ['diploma_final'], career_pref: ['fast', 'stability'] }
      }
    ]
  },
  commerce_finance: {
    domainId: 'commerce_finance',
    domainName: 'Commerce, Finance & Business',
    pathways: [
      {
        id: 'bcom',
        title: 'Bachelor of Commerce (B.Com) / CA',
        description: 'Core 3-year degree focusing on accounting, taxation, and business laws, often paired with CA.',
        educationLevel: 'Degree3',
        duration: '3 Years',
        eligibility: ['10th', '12th'],
        requiredRoutes: ['puc_commerce'],
        entranceExams: ['University Entrance / Merit'],
        outcomes: 'Accountant, Tax Assistant, Financial Analyst, CA',
        salary: '₹3L - ₹15L',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'PUC Commerce', desc: 'Accounts, Business Studies, Economics' },
          { step: 'Degree', desc: '3-Year B.Com + Professional Prep' },
          { step: 'Career', desc: 'Corporate Finance / CA' }
        ],
        collegeKeywords: ['Commerce', 'Arts & Science', 'Degree College'],
        scholarshipKeywords: ['Commerce', 'General'],
        prefMatch: { study_pref: ['degree3'], career_pref: ['stability', 'salary'] }
      },
      {
        id: 'diploma_commercial',
        title: 'Diploma in Commercial Practice',
        description: '3-year diploma focusing on secretarial practice, shorthand, accounting, and typing.',
        educationLevel: 'Diploma',
        duration: '3 Years',
        eligibility: ['10th'],
        requiredRoutes: ['diploma'],
        entranceExams: ['State Polytechnic Entrance'],
        outcomes: 'Stenographer, Executive Assistant',
        salary: '₹2L - ₹4L',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'Diploma', desc: '3-Year Polytechnic in Commerce' },
          { step: 'Career', desc: 'Executive Assistant / Stenographer' }
        ],
        collegeKeywords: ['Polytechnic', 'Commerce', 'Women\'s Polytechnic'],
        scholarshipKeywords: ['Welfare', 'OBC', 'Vocational'],
        prefMatch: { study_pref: ['diploma_final'], career_pref: ['fast', 'govt'] }
      }
    ]
  },
  arts_law: {
    domainId: 'arts_law',
    domainName: 'Arts, Law & Humanities',
    pathways: [
      {
        id: 'law_ballb',
        title: 'Integrated Law (BA LLB)',
        description: '5-year integrated law degree combining liberal arts with legal studies.',
        educationLevel: 'Degree4',
        duration: '5 Years',
        eligibility: ['10th', '12th'],
        requiredRoutes: ['puc_arts', 'puc_commerce', 'puc_science'],
        entranceExams: ['CLAT', 'LSAT India'],
        outcomes: 'Lawyer, Legal Advisor, Judge',
        salary: '₹5L - ₹15L',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'PUC', desc: 'Complete PUC in any stream' },
          { step: 'Entrance', desc: 'Clear CLAT/LSAT' },
          { step: 'Degree', desc: '5-Year Integrated BA LLB' },
          { step: 'Career', desc: 'Lawyer / Advocate' }
        ],
        collegeKeywords: ['Law', 'University', 'Legal'],
        scholarshipKeywords: ['Law', 'General', 'Merit'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['salary', 'stability', 'entrepreneur'] }
      }
    ]
  },
  civil_infra: {
    domainId: 'civil_infra',
    domainName: 'Civil & Infrastructure',
    pathways: [
      {
        id: 'civil_btech',
        title: 'B.E. / B.Tech in Civil Engineering',
        description: '4-year degree focusing on design, construction, and maintenance of physical infrastructure.',
        educationLevel: 'Degree4',
        duration: '4 Years',
        eligibility: ['10th', '12th'],
        requiredRoutes: ['puc_science'],
        entranceExams: ['KCET', 'COMEDK UGET'],
        outcomes: 'Civil Engineer, Structural Engineer',
        salary: '₹4L - ₹10L',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'PUC Science', desc: 'Physics, Chemistry, Maths (PCM)' },
          { step: 'Entrance', desc: 'KCET / JEE Main' },
          { step: 'B.E. Degree', desc: '4-Year Engineering Program' },
          { step: 'Career', desc: 'Civil / Structural Engineer' }
        ],
        collegeKeywords: ['Engineering', 'Institute of Technology', 'Civil'],
        scholarshipKeywords: ['Merit', 'Engineering'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['govt', 'stability'] }
      },
      {
        id: 'civil_diploma',
        title: 'Diploma in Civil Engineering',
        description: '3-year diploma focusing on surveying, drafting, and site supervision.',
        educationLevel: 'Diploma',
        duration: '3 Years',
        eligibility: ['10th'],
        requiredRoutes: ['diploma'],
        entranceExams: ['State Polytechnic Entrance'],
        outcomes: 'Junior Engineer, Draftsman',
        salary: '₹2.5L - ₹5L',
        roadmap: [
          { step: '10th', desc: 'Complete 10th Standard' },
          { step: 'Diploma', desc: '3-Year Polytechnic in Civil' },
          { step: 'Career', desc: 'Junior Engineer / Surveyor' }
        ],
        collegeKeywords: ['Polytechnic', 'Technology', 'Civil'],
        scholarshipKeywords: ['Welfare', 'OBC'],
        prefMatch: { study_pref: ['diploma_final'], career_pref: ['fast', 'govt'] }
      }
    ]
  }
};

export const generateAnalysis = (answers: Record<string, string>) => {
  const stage = answers.academic_stage || '10th';
  const domainId = answers.domain_interest; 
  const route = answers.educational_route || '';
  const sPref = answers.study_pref || '';
  const cPref = answers.career_pref || '';

  const catalogue = domainCatalogues[domainId];
  if (!catalogue) throw new Error('Invalid domain selected');

  // STRICT RULE 1: Determine educational pathway and generate compatible careers ONLY
  // Treat route and final qualification as HARD filters.
  let candidatePathways = catalogue.pathways.filter(pathway => {
    // 10th graders must match the chosen route.
    if (stage === '10th' && route) {
      if (!pathway.requiredRoutes.includes(route)) return false;
    }
    // Final Qualification hard filter
    if (sPref === 'degree4' && pathway.educationLevel !== 'Degree4') return false;
    if (sPref === 'degree3' && pathway.educationLevel !== 'Degree3') return false;
    if (sPref === 'diploma_final' && pathway.educationLevel !== 'Diploma') return false;
    if (sPref === 'vocational' && pathway.educationLevel !== 'Vocational') return false;
    
    return pathway.eligibility.includes(stage);
  });

  // Ranking
  let scoredPaths = candidatePathways.map(p => {
    let score = 50; 
    let reasoningParts = [];

    if (p.prefMatch.career_pref.includes(cPref)) {
      score += 30;
      reasoningParts.push(`it aligns with your career goal of ${cPref.replace('_', ' ')}`);
    }

    return {
      ...p,
      score,
      matchPercentage: Math.min(99, score + (Math.floor(Math.random() * 5))),
      dynamicReasoning: reasoningParts.length > 0 
        ? `${p.title} perfectly matches your ${route.replace('_', ' ')} route and ${reasoningParts.join(' and ')}.`
        : `${p.title} is a direct continuation of your chosen ${route.replace('_', ' ')} academic pathway.`
    };
  });

  scoredPaths.sort((a, b) => b.score - a.score);

  const primaryRecs = scoredPaths.slice(0, 2).map(p => ({
    id: p.id,
    title: p.title,
    description: p.description,
    matchPercentage: p.matchPercentage,
    dynamicReasoning: p.dynamicReasoning,
    outlook: {
      duration: p.duration,
      demand: 'Varies',
      salary: p.salary,
      outcomes: p.outcomes
    },
    roadmap: p.roadmap
  }));

  const alternativeRecs = scoredPaths.slice(2, 4).map(p => ({
    title: p.title,
    outlook: { outcomes: p.outcomes }
  }));

  const allExams = Array.from(new Set(scoredPaths.slice(0,2).flatMap(p => p.entranceExams)));
  const collegeKeywords = Array.from(new Set(scoredPaths.slice(0,2).flatMap(p => p.collegeKeywords)));
  const scholarshipKeywords = Array.from(new Set(scoredPaths.slice(0,2).flatMap(p => p.scholarshipKeywords)));
  
  const summary = `Based on your selection, you are planning a ${route.toUpperCase().replace('_', ' ')} route in the ${catalogue.domainName} sector aiming for a ${sPref.replace('degree4', '4-Year Degree').replace('degree3', '3-Year Degree').replace('diploma_final', 'Diploma')}.`;
  const reasoning = `We have strictly filtered the career catalogue. The recommendations below reflect ONLY pathways that are academically possible via your chosen ${route.toUpperCase().replace('_', ' ')} route. For example, by selecting ${route}, unrelated routes like ITI or alternate degrees have been entirely excluded.`;

  return {
    summary,
    reasoning,
    primaryRecs,
    alternativeRecs,
    allExams,
    collegeKeywords,
    scholarshipKeywords
  };
};
