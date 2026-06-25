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
    id: 'career_pref',
    question: "What is your primary career preference?",
    options: [
      { id: 'salary', label: 'High Earning Potential' },
      { id: 'govt', label: 'Government & Public Service' },
      { id: 'entrepreneur', label: 'Entrepreneurship / Own Practice' },
      { id: 'stability', label: 'Job Stability & Security' },
      { id: 'research', label: 'Research & Innovation' },
      { id: 'fast', label: 'Fast Employment / Skill Based' }
    ]
  },
  {
    id: 'study_pref',
    question: "What type of study pathway do you prefer?",
    options: [
      { id: 'degree4', label: 'Professional Degree (4+ Years)' },
      { id: 'degree3', label: 'Bachelor\'s Degree (3 Years)' },
      { id: 'diploma', label: 'Diploma (2-3 Years)' },
      { id: 'vocational', label: 'Vocational/ITI (< 2 Years)' }
    ]
  }
];

export interface Pathway {
  id: string;
  title: string;
  description: string;
  educationLevel: string;
  duration: string;
  eligibility: string[]; // e.g., ['10th', '12th']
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
        educationLevel: 'Degree',
        duration: '4 Years',
        eligibility: ['12th'],
        entranceExams: ['KCET', 'COMEDK UGET', 'JEE Main'],
        outcomes: 'Software Engineer, Systems Architect',
        salary: '₹5L - ₹20L+',
        roadmap: [
          { step: 'Year 1', desc: 'Core Engineering Mathematics & Basic Sciences' },
          { step: 'Year 2', desc: 'Data Structures, Algorithms & Web Basics' },
          { step: 'Year 3', desc: 'Advanced Computing, Internships' },
          { step: 'Year 4', desc: 'Final Project, Campus Placement' }
        ],
        collegeKeywords: ['Engineering', 'Institute of Technology', 'Computer Science'],
        scholarshipKeywords: ['Merit', 'Tech', 'Engineering'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['salary', 'stability'] }
      },
      {
        id: 'ai_btech',
        title: 'B.E. / B.Tech in Artificial Intelligence & ML',
        description: 'Specialized 4-year degree focusing on neural networks, machine learning, and data science.',
        educationLevel: 'Degree',
        duration: '4 Years',
        eligibility: ['12th'],
        entranceExams: ['KCET', 'COMEDK UGET', 'JEE Main'],
        outcomes: 'ML Engineer, AI Researcher, Data Scientist',
        salary: '₹8L - ₹25L+',
        roadmap: [
          { step: 'Year 1', desc: 'Mathematics & Programming Fundamentals' },
          { step: 'Year 2', desc: 'Statistics, Probabilities, Database Management' },
          { step: 'Year 3', desc: 'Machine Learning Models, Deep Learning' },
          { step: 'Year 4', desc: 'AI Capstone Project, Internships' }
        ],
        collegeKeywords: ['Engineering', 'Institute of Technology'],
        scholarshipKeywords: ['Merit', 'Tech', 'Engineering'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['salary', 'research'] }
      },
      {
        id: 'bca',
        title: 'Bachelor of Computer Applications (BCA)',
        description: '3-year undergraduate degree focusing on application development and IT management.',
        educationLevel: 'Degree',
        duration: '3 Years',
        eligibility: ['12th'],
        entranceExams: ['University Entrance'],
        outcomes: 'Web Developer, Systems Analyst, IT Support',
        salary: '₹3L - ₹7L',
        roadmap: [
          { step: 'Year 1', desc: 'C Programming & IT Fundamentals' },
          { step: 'Year 2', desc: 'Web Tech, Java, DBMS' },
          { step: 'Year 3', desc: 'Software Engineering & Project' }
        ],
        collegeKeywords: ['Arts & Science', 'Degree College', 'Computer Applications'],
        scholarshipKeywords: ['General', 'Merit'],
        prefMatch: { study_pref: ['degree3'], career_pref: ['stability', 'fast'] }
      },
      {
        id: 'cs_diploma',
        title: 'Diploma in Computer Science & Engineering',
        description: '3-year technical diploma after 10th focusing on practical programming and hardware basics.',
        educationLevel: 'Diploma',
        duration: '3 Years',
        eligibility: ['10th'],
        entranceExams: ['State Polytechnic Entrance'],
        outcomes: 'Junior Programmer, IT Technician',
        salary: '₹2.5L - ₹5L',
        roadmap: [
          { step: 'Year 1', desc: 'Basic Sciences & Computer Fundamentals' },
          { step: 'Year 2', desc: 'Core Programming Languages' },
          { step: 'Year 3', desc: 'Industrial Training & Project' }
        ],
        collegeKeywords: ['Polytechnic', 'Technology'],
        scholarshipKeywords: ['Welfare', 'OBC', 'Minority'],
        prefMatch: { study_pref: ['diploma'], career_pref: ['fast', 'govt'] }
      },
      {
        id: 'copa_iti',
        title: 'ITI Computer Operator & Programming Assistant (COPA)',
        description: '1-year vocational training program focusing on basic office automation, data entry, and networking.',
        educationLevel: 'Vocational',
        duration: '1 Year',
        eligibility: ['10th'],
        entranceExams: ['Direct Admission / Merit'],
        outcomes: 'Computer Operator, Data Entry Assistant',
        salary: '₹1.5L - ₹3L',
        roadmap: [
          { step: 'Months 1-6', desc: 'Hardware Basics & OS Installation' },
          { step: 'Months 6-12', desc: 'Office Automation & Networking' }
        ],
        collegeKeywords: ['ITI', 'Industrial Training'],
        scholarshipKeywords: ['Welfare', 'SC/ST', 'Vocational'],
        prefMatch: { study_pref: ['vocational'], career_pref: ['fast', 'govt'] }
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
        educationLevel: 'Degree',
        duration: '4 Years',
        eligibility: ['12th'],
        entranceExams: ['KCET', 'COMEDK UGET', 'JEE Main'],
        outcomes: 'Mechanical Engineer, Design Engineer',
        salary: '₹4L - ₹12L',
        roadmap: [
          { step: 'Year 1', desc: 'Engineering Mathematics & Basic Sciences' },
          { step: 'Year 2', desc: 'Thermodynamics & Material Science' },
          { step: 'Year 3', desc: 'Fluid Mechanics & Machine Design' },
          { step: 'Year 4', desc: 'Major Project & Campus Placement' }
        ],
        collegeKeywords: ['Engineering', 'Institute of Technology', 'Mechanical'],
        scholarshipKeywords: ['Merit', 'Engineering'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['stability', 'govt'] }
      },
      {
        id: 'auto_btech',
        title: 'B.E. / B.Tech in Automobile Engineering',
        description: 'Specialized 4-year degree focusing on vehicle dynamics, engine design, and automotive electronics.',
        educationLevel: 'Degree',
        duration: '4 Years',
        eligibility: ['12th'],
        entranceExams: ['KCET', 'COMEDK UGET'],
        outcomes: 'Automotive Engineer, R&D Engineer',
        salary: '₹4L - ₹14L',
        roadmap: [
          { step: 'Year 1', desc: 'Engineering Mathematics & Physics' },
          { step: 'Year 2', desc: 'Automotive Engines & Chassis' },
          { step: 'Year 3', desc: 'Vehicle Dynamics & EV Technology' },
          { step: 'Year 4', desc: 'Industry Internship & Final Project' }
        ],
        collegeKeywords: ['Engineering', 'Institute of Technology'],
        scholarshipKeywords: ['Merit', 'Engineering'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['salary', 'research'] }
      },
      {
        id: 'mechatronics_btech',
        title: 'B.E. / B.Tech in Mechatronics',
        description: 'Interdisciplinary field combining mechanical engineering, electronics, and computer science.',
        educationLevel: 'Degree',
        duration: '4 Years',
        eligibility: ['12th'],
        entranceExams: ['KCET', 'COMEDK UGET'],
        outcomes: 'Robotics Engineer, Automation Specialist',
        salary: '₹5L - ₹15L',
        roadmap: [
          { step: 'Year 1', desc: 'Basic Electrical & Mechanical Principles' },
          { step: 'Year 2', desc: 'Sensors, Actuators & Microcontrollers' },
          { step: 'Year 3', desc: 'Robotics & Control Systems' },
          { step: 'Year 4', desc: 'Automation Capstone Project' }
        ],
        collegeKeywords: ['Engineering', 'Institute of Technology'],
        scholarshipKeywords: ['Merit', 'Engineering', 'Tech'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['salary', 'research'] }
      },
      {
        id: 'mech_diploma',
        title: 'Diploma in Mechanical Engineering',
        description: '3-year practical diploma focused on operating, maintaining, and drafting machinery.',
        educationLevel: 'Diploma',
        duration: '3 Years',
        eligibility: ['10th'],
        entranceExams: ['State Polytechnic Entrance'],
        outcomes: 'Junior Engineer, Draftsman, CNC Operator',
        salary: '₹2L - ₹4.5L',
        roadmap: [
          { step: 'Year 1', desc: 'Applied Science & Math' },
          { step: 'Year 2', desc: 'Machine Drawing & Workshop Practice' },
          { step: 'Year 3', desc: 'Industrial Training' }
        ],
        collegeKeywords: ['Polytechnic', 'Technology'],
        scholarshipKeywords: ['Welfare', 'OBC', 'Minority'],
        prefMatch: { study_pref: ['diploma'], career_pref: ['fast', 'govt'] }
      },
      {
        id: 'fitter_iti',
        title: 'ITI Fitter / Machinist / Welder',
        description: 'Hands-on vocational trade training for assembly, machining, and fabrication.',
        educationLevel: 'Vocational',
        duration: '1-2 Years',
        eligibility: ['10th'],
        entranceExams: ['Direct Admission / Merit'],
        outcomes: 'Fitter, Machinist, Railway Technician',
        salary: '₹2L - ₹4L',
        roadmap: [
          { step: 'Year 1', desc: 'Trade Theory & Basic Workshop' },
          { step: 'Year 2', desc: 'Advanced Practical Skills & Apprenticeship' }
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
        educationLevel: 'Degree',
        duration: '5.5 Years',
        eligibility: ['12th'],
        entranceExams: ['NEET UG'],
        outcomes: 'Doctor, Medical Officer, Surgeon (Post-Grad)',
        salary: '₹8L - ₹25L+',
        roadmap: [
          { step: 'Year 1-2', desc: 'Pre-clinical & Para-clinical Subjects' },
          { step: 'Year 3-4', desc: 'Clinical Postings & Advanced Studies' },
          { step: 'Year 5', desc: 'Final Exams & 1-Year Mandatory Internship' }
        ],
        collegeKeywords: ['Medical', 'Health', 'Institute of Medical Sciences'],
        scholarshipKeywords: ['Medical', 'Merit'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['salary', 'stability'] }
      },
      {
        id: 'bds',
        title: 'BDS (Bachelor of Dental Surgery)',
        description: '4-year degree (plus 1-year internship) focused on dentistry and oral health.',
        educationLevel: 'Degree',
        duration: '5 Years',
        eligibility: ['12th'],
        entranceExams: ['NEET UG'],
        outcomes: 'Dentist, Dental Surgeon',
        salary: '₹5L - ₹15L',
        roadmap: [
          { step: 'Year 1-2', desc: 'Basic Medical & Dental Sciences' },
          { step: 'Year 3-4', desc: 'Clinical Dentistry & Patient Care' },
          { step: 'Year 5', desc: '1-Year Rotatory Internship' }
        ],
        collegeKeywords: ['Dental', 'Medical', 'Health'],
        scholarshipKeywords: ['Medical', 'Merit'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['entrepreneur', 'stability'] }
      },
      {
        id: 'bpharm',
        title: 'Bachelor of Pharmacy (B.Pharm)',
        description: '4-year degree focusing on drugs, medications, formulation, and pharmaceutical sciences.',
        educationLevel: 'Degree',
        duration: '4 Years',
        eligibility: ['12th'],
        entranceExams: ['KCET'],
        outcomes: 'Pharmacist, Drug Inspector, R&D Scientist',
        salary: '₹3L - ₹10L',
        roadmap: [
          { step: 'Year 1-2', desc: 'Pharmaceutical Chemistry & Anatomy' },
          { step: 'Year 3', desc: 'Pharmacology & Formulation' },
          { step: 'Year 4', desc: 'Clinical Pharmacy & Industrial Training' }
        ],
        collegeKeywords: ['Pharmacy', 'Medical', 'Health'],
        scholarshipKeywords: ['Medical', 'Science'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['stability', 'research'] }
      },
      {
        id: 'bscnursing',
        title: 'B.Sc Nursing',
        description: '4-year professional degree in clinical nursing and patient care.',
        educationLevel: 'Degree',
        duration: '4 Years',
        eligibility: ['12th'],
        entranceExams: ['KCET', 'University Exams'],
        outcomes: 'Staff Nurse, Nursing Superintendent',
        salary: '₹3L - ₹8L',
        roadmap: [
          { step: 'Year 1', desc: 'Fundamentals of Nursing & Anatomy' },
          { step: 'Year 2-3', desc: 'Medical-Surgical, Pediatric & Psych Nursing' },
          { step: 'Year 4', desc: 'Community Health & 6-Month Internship' }
        ],
        collegeKeywords: ['Nursing', 'Medical', 'Health'],
        scholarshipKeywords: ['Welfare', 'Medical', 'Minority'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['stability', 'govt'] }
      },
      {
        id: 'dmlt',
        title: 'Diploma in Medical Laboratory Technology (DMLT)',
        description: '2 to 3-year diploma training students in conducting diagnostic and pathological tests.',
        educationLevel: 'Diploma',
        duration: '2-3 Years',
        eligibility: ['10th', '12th'],
        entranceExams: ['Merit Based'],
        outcomes: 'Lab Technician, Pathology Assistant',
        salary: '₹2L - ₹4L',
        roadmap: [
          { step: 'Year 1', desc: 'Basic Anatomy & Biochemistry' },
          { step: 'Year 2', desc: 'Microbiology & Pathology' },
          { step: 'Year 3', desc: 'Hospital Internship / Lab Practice' }
        ],
        collegeKeywords: ['Medical', 'Paramedical', 'Health'],
        scholarshipKeywords: ['Welfare', 'OBC', 'Vocational'],
        prefMatch: { study_pref: ['diploma'], career_pref: ['fast', 'stability'] }
      }
    ]
  },
  commerce_finance: {
    domainId: 'commerce_finance',
    domainName: 'Commerce, Finance & Business',
    pathways: [
      {
        id: 'ca',
        title: 'Chartered Accountancy (CA)',
        description: 'Prestigious professional accounting qualification awarded by ICAI.',
        educationLevel: 'Professional',
        duration: '4.5-5 Years',
        eligibility: ['12th'],
        entranceExams: ['CA Foundation'],
        outcomes: 'Chartered Accountant, Auditor, Tax Consultant',
        salary: '₹8L - ₹15L+',
        roadmap: [
          { step: 'Step 1', desc: 'Clear CA Foundation' },
          { step: 'Step 2', desc: 'Clear CA Intermediate' },
          { step: 'Step 3', desc: '3-Year Articleship Training' },
          { step: 'Step 4', desc: 'Clear CA Final Exam' }
        ],
        collegeKeywords: ['Commerce', 'ICAI Chapter', 'Finance'],
        scholarshipKeywords: ['Commerce', 'Merit'],
        prefMatch: { study_pref: ['degree4', 'degree3'], career_pref: ['salary', 'entrepreneur'] }
      },
      {
        id: 'bcom',
        title: 'Bachelor of Commerce (B.Com)',
        description: 'Core 3-year degree focusing on accounting, taxation, and business laws.',
        educationLevel: 'Degree',
        duration: '3 Years',
        eligibility: ['12th'],
        entranceExams: ['University Entrance / Merit'],
        outcomes: 'Accountant, Tax Assistant, Financial Analyst',
        salary: '₹3L - ₹7L',
        roadmap: [
          { step: 'Year 1', desc: 'Financial Accounting & Economics' },
          { step: 'Year 2', desc: 'Corporate Accounting & Business Law' },
          { step: 'Year 3', desc: 'Taxation, Auditing & Costing' }
        ],
        collegeKeywords: ['Commerce', 'Arts & Science', 'Degree College'],
        scholarshipKeywords: ['Commerce', 'General'],
        prefMatch: { study_pref: ['degree3'], career_pref: ['stability', 'govt'] }
      },
      {
        id: 'bba',
        title: 'Bachelor of Business Administration (BBA)',
        description: '3-year degree focusing on management principles, marketing, and HR.',
        educationLevel: 'Degree',
        duration: '3 Years',
        eligibility: ['12th'],
        entranceExams: ['University Entrance / Merit'],
        outcomes: 'HR Executive, Marketing Manager, Business Analyst',
        salary: '₹4L - ₹8L',
        roadmap: [
          { step: 'Year 1', desc: 'Principles of Management & Economics' },
          { step: 'Year 2', desc: 'Marketing, HR & Financial Management' },
          { step: 'Year 3', desc: 'Specializations & Industry Internship' }
        ],
        collegeKeywords: ['Management', 'Commerce', 'Degree College'],
        scholarshipKeywords: ['Commerce', 'Merit'],
        prefMatch: { study_pref: ['degree3'], career_pref: ['entrepreneur', 'salary'] }
      },
      {
        id: 'diploma_commercial',
        title: 'Diploma in Commercial Practice',
        description: '3-year diploma focusing on secretarial practice, shorthand, accounting, and typing.',
        educationLevel: 'Diploma',
        duration: '3 Years',
        eligibility: ['10th'],
        entranceExams: ['State Polytechnic Entrance'],
        outcomes: 'Stenographer, Executive Assistant, Junior Accountant',
        salary: '₹2L - ₹4L',
        roadmap: [
          { step: 'Year 1', desc: 'Basic Accounting & Business Comm' },
          { step: 'Year 2', desc: 'Shorthand, Typing & Office Mgmt' },
          { step: 'Year 3', desc: 'Advanced Commercial Practice & Internship' }
        ],
        collegeKeywords: ['Polytechnic', 'Commerce', 'Women\'s Polytechnic'],
        scholarshipKeywords: ['Welfare', 'OBC', 'Vocational'],
        prefMatch: { study_pref: ['diploma'], career_pref: ['fast', 'govt'] }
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
        educationLevel: 'Degree',
        duration: '4 Years',
        eligibility: ['12th'],
        entranceExams: ['KCET', 'COMEDK UGET'],
        outcomes: 'Civil Engineer, Structural Engineer, Site Engineer',
        salary: '₹4L - ₹10L',
        roadmap: [
          { step: 'Year 1', desc: 'Engineering Mathematics & Basic Sciences' },
          { step: 'Year 2', desc: 'Mechanics of Materials & Surveying' },
          { step: 'Year 3', desc: 'Structural Analysis & Geotechnical Engg' },
          { step: 'Year 4', desc: 'Construction Management & Project' }
        ],
        collegeKeywords: ['Engineering', 'Institute of Technology', 'Civil'],
        scholarshipKeywords: ['Merit', 'Engineering'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['govt', 'stability', 'entrepreneur'] }
      },
      {
        id: 'arch_barch',
        title: 'Bachelor of Architecture (B.Arch)',
        description: '5-year professional degree focusing on the art and science of designing buildings.',
        educationLevel: 'Degree',
        duration: '5 Years',
        eligibility: ['12th'],
        entranceExams: ['NATA', 'JEE Main Paper 2'],
        outcomes: 'Architect, Urban Planner, Interior Designer',
        salary: '₹5L - ₹12L',
        roadmap: [
          { step: 'Year 1-2', desc: 'Architectural Drawing & Design Basics' },
          { step: 'Year 3-4', desc: 'Building Materials, Structures & Advanced Design' },
          { step: 'Year 5', desc: 'Professional Practice & Thesis' }
        ],
        collegeKeywords: ['Architecture', 'Engineering', 'Design'],
        scholarshipKeywords: ['Merit', 'Design'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['entrepreneur', 'creative'] }
      },
      {
        id: 'civil_diploma',
        title: 'Diploma in Civil Engineering',
        description: '3-year diploma focusing on surveying, drafting, and site supervision.',
        educationLevel: 'Diploma',
        duration: '3 Years',
        eligibility: ['10th'],
        entranceExams: ['State Polytechnic Entrance'],
        outcomes: 'Junior Engineer, Draftsman, Site Supervisor',
        salary: '₹2.5L - ₹5L',
        roadmap: [
          { step: 'Year 1', desc: 'Applied Math & Science' },
          { step: 'Year 2', desc: 'Surveying & CAD Drawing' },
          { step: 'Year 3', desc: 'Estimation & Field Training' }
        ],
        collegeKeywords: ['Polytechnic', 'Technology', 'Civil'],
        scholarshipKeywords: ['Welfare', 'OBC'],
        prefMatch: { study_pref: ['diploma'], career_pref: ['fast', 'govt'] }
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
        educationLevel: 'Degree',
        duration: '5 Years',
        eligibility: ['12th'],
        entranceExams: ['CLAT', 'LSAT India'],
        outcomes: 'Lawyer, Legal Advisor, Judge, Advocate',
        salary: '₹5L - ₹15L',
        roadmap: [
          { step: 'Year 1-2', desc: 'Arts Foundation & Basic Legal Concepts' },
          { step: 'Year 3-4', desc: 'Core Law Subjects & Moot Courts' },
          { step: 'Year 5', desc: 'Specializations & Court Internships' }
        ],
        collegeKeywords: ['Law', 'University', 'Legal'],
        scholarshipKeywords: ['Law', 'General', 'Merit'],
        prefMatch: { study_pref: ['degree4'], career_pref: ['salary', 'stability', 'entrepreneur'] }
      },
      {
        id: 'ba_general',
        title: 'Bachelor of Arts (B.A)',
        description: '3-year degree offering specializations in History, Economics, Political Science, or Languages.',
        educationLevel: 'Degree',
        duration: '3 Years',
        eligibility: ['12th'],
        entranceExams: ['Merit Based / University Entrance'],
        outcomes: 'Teacher, Content Writer, Civil Services Prep',
        salary: '₹3L - ₹6L',
        roadmap: [
          { step: 'Year 1', desc: 'Foundational Arts Subjects' },
          { step: 'Year 2', desc: 'Core Specialization Subjects' },
          { step: 'Year 3', desc: 'Advanced Seminars & Project' }
        ],
        collegeKeywords: ['Arts & Science', 'Degree College'],
        scholarshipKeywords: ['General', 'Minority', 'Welfare'],
        prefMatch: { study_pref: ['degree3'], career_pref: ['govt', 'creative', 'stability'] }
      }
    ]
  }
};

export const generateAnalysis = (answers: Record<string, string>) => {
  const stage = answers.academic_stage || '12th';
  const domainId = answers.domain_interest; // Required answer
  const sPref = answers.study_pref || '';
  const cPref = answers.career_pref || '';

  // 1. ISOLATE BY DOMAIN (The Core Architectural Fix)
  // We ONLY fetch pathways belonging to the selected domain. No cross-contamination.
  const catalogue = domainCatalogues[domainId];
  if (!catalogue) {
    throw new Error('Invalid domain selected');
  }

  // Filter candidates by academic eligibility
  // E.g., a 10th pass student cannot directly enroll in an MBBS or B.Tech (usually)
  let candidatePathways = catalogue.pathways.filter(pathway => {
    return pathway.eligibility.includes(stage) || stage === '12th';
  });

  // 2. SCORING WITHIN DOMAIN
  let scoredPaths = candidatePathways.map(p => {
    let score = 0;
    let reasoningParts = [];

    // Study Preference Match
    if (p.prefMatch.study_pref.includes(sPref)) {
      score += 40;
      reasoningParts.push(`it matches your preference for a ${sPref.replace('degree4', '4+ year degree').replace('degree3', '3-year degree')} pathway`);
    }

    // Career Preference Match
    if (p.prefMatch.career_pref.includes(cPref)) {
      score += 30;
      reasoningParts.push(`it aligns perfectly with your goal of ${cPref.replace('_', ' ')}`);
    }

    // Baseline relevance
    score += 20;

    return {
      ...p,
      score,
      matchPercentage: Math.min(99, Math.max(50, score + (Math.floor(Math.random() * 5)))),
      dynamicReasoning: reasoningParts.length > 0 
        ? `${p.title} ranked highly in the ${catalogue.domainName} domain because ${reasoningParts.join(', and ')}.`
        : `${p.title} is a solid alternative pathway within the ${catalogue.domainName} sector.`
    };
  });

  // Sort by score
  scoredPaths.sort((a, b) => b.score - a.score);

  // If we don't have enough paths (e.g. 10th standard filtering removed too many), just show what we have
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

  // Aggregate metadata for UI
  const allExams = Array.from(new Set(scoredPaths.slice(0,2).flatMap(p => p.entranceExams)));
  const collegeKeywords = Array.from(new Set(scoredPaths.slice(0,2).flatMap(p => p.collegeKeywords)));
  const scholarshipKeywords = Array.from(new Set(scoredPaths.slice(0,2).flatMap(p => p.scholarshipKeywords)));

  // Summaries
  const prefMap: Record<string, string> = { salary: 'high earning potential', govt: 'government service', fast: 'quick employment', stability: 'long-term stability', entrepreneur: 'entrepreneurship', research: 'research and innovation' };
  
  const summary = `You showed a primary dedication to the ${catalogue.domainName} sector, with a preference for ${prefMap[cPref] || cPref} via a ${sPref.replace('degree4', '4-Year Degree').replace('degree3', '3-Year Degree')} track.`;
  const reasoning = `Since your goals are strictly isolated to the ${catalogue.domainName} domain, we have filtered out all unrelated fields (like medicine or arts) to provide specialized, hyper-relevant paths.`;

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
