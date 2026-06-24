export interface RoadmapNode {
  title: string;
  duration: string;
  description: string;
  details?: string[];
  salaryRange?: string;
  branches?: string[];
}

export interface RoadmapJourney {
  id: string;
  title: string;
  category: 'After 10th' | 'After 12th';
  duration: string;
  salaryOutlook: string;
  outcomes: string[];
  nodes: RoadmapNode[];
}

export const roadmapsData: RoadmapJourney[] = [
  // --- AFTER 10TH ---
  {
    id: 'puc-science',
    title: 'PUC Science',
    category: 'After 10th',
    duration: '2 Years',
    salaryOutlook: '₹4L - ₹15L per year (After subsequent degrees)',
    outcomes: ['Engineering Specialist', 'Medical Practitioner', 'Research Scientist', 'Data Analyst'],
    nodes: [
      {
        title: 'PUC Class 11 & 12 (Science)',
        duration: '2 Years',
        description: 'Focuses on core sciences. Popular combinations are PCMB (Bio) or PCMC (Comp Sci).',
        details: [
          'Choose PCMB if interested in medical/clinical fields.',
          'Choose PCMC if interested in engineering/computer science.',
          'Prepare concurrently for national/state level entrance exams.'
        ]
      },
      {
        title: 'Entrance Examinations',
        duration: '6 Months',
        description: 'Competitive exams defining college admissions based on your interest.',
        branches: ['KCET (Karnataka Engineering)', 'COMEDK (Private Engg)', 'NEET (Medical)', 'JEE Main/Advanced (IITs/NITs)']
      },
      {
        title: 'Higher Education Degrees',
        duration: '3 - 5 Years',
        description: 'Undergraduate professional courses that build specialization.',
        branches: ['B.E. / B.Tech (4 Years)', 'MBBS / BDS (5.5 Years)', 'B.Sc / BCA (3-4 Years)', 'B.Pharm / Pharm.D']
      }
    ]
  },
  {
    id: 'puc-commerce',
    title: 'PUC Commerce',
    category: 'After 10th',
    duration: '2 Years',
    salaryOutlook: '₹3L - ₹12L per year (After subsequent degrees)',
    outcomes: ['Chartered Accountant', 'Financial Analyst', 'Investment Banker', 'Corporate Manager'],
    nodes: [
      {
        title: 'PUC Class 11 & 12 (Commerce)',
        duration: '2 Years',
        description: 'Covers business, accounting, economics, and finance foundation.',
        details: [
          'Core subjects: Accountancy, Business Studies, Economics.',
          'Electives include Computer Science (CEBA) or Basic Mathematics (MEBA).',
          'Good for students strong in numbers, auditing, and corporate affairs.'
        ]
      },
      {
        title: 'Undergraduate Coursework',
        duration: '3 Years',
        description: 'Higher studies in business administration or commerce streams.',
        branches: ['B.Com (General / Honors)', 'BBA (Management)', 'BMS (Management Studies)', 'BCA (IT / FinTech)']
      },
      {
        title: 'Professional Certifications',
        duration: '3 - 5 Years',
        description: 'Highly valued, industry-standard certifications often completed alongside/after degree.',
        branches: ['Chartered Accountant (CA)', 'Company Secretary (CS)', 'Cost & Management Accountant (CMA)', 'MBA (Finance/HR)']
      }
    ]
  },
  {
    id: 'puc-arts',
    title: 'PUC Arts',
    category: 'After 10th',
    duration: '2 Years',
    salaryOutlook: '₹2.5L - ₹8L per year',
    outcomes: ['Journalist', 'Lawyer / Legal Advisor', 'Civil Servant', 'Psychologist'],
    nodes: [
      {
        title: 'PUC Class 11 & 12 (Arts/Humanities)',
        duration: '2 Years',
        description: 'Liberal arts foundation covering social sciences, history, and languages.',
        details: [
          'Core combinations include History, Economics, Political Science, Sociology (HEPS).',
          'Develops strong critical thinking, writing, and analytical skills.',
          'Provides excellent grounding for competitive administrative exams.'
        ]
      },
      {
        title: 'Undergraduate Degrees',
        duration: '3 - 5 Years',
        description: 'Specialization degrees in languages, arts, social sciences, or law.',
        branches: ['Bachelor of Arts (B.A.)', 'Integrated Law (BA LLB - 5 Yrs)', 'Bachelor of Fine Arts (BFA)', 'Journalism & Mass Comm']
      },
      {
        title: 'Career Outcomes',
        duration: 'Ongoing',
        description: 'Vibrant fields of professional service, public administration, and creative arts.',
        branches: ['Civil Services (UPSC/KPSC)', 'Social Work / NGO Management', 'Graphic Design & Creative Writing', 'Teaching & Academia']
      }
    ]
  },
  {
    id: 'polytechnic-10th',
    title: 'Polytechnic (Diploma)',
    category: 'After 10th',
    duration: '3 Years',
    salaryOutlook: '₹2.5L - ₹6L per year',
    outcomes: ['Junior Engineer (JE)', 'Maintenance Supervisor', 'Technical Contractor', 'Higher Technical Education'],
    nodes: [
      {
        title: 'Diploma Course (State Board of Tech Education)',
        duration: '3 Years',
        description: 'Highly practical and industry-aligned technical engineering education.',
        details: [
          'Choose trades like Mechanical, Civil, Computer Science, or Electrical.',
          'Includes industrial training, workshop practice, and laboratory modules.',
          'Minimum eligibility: 10th Pass with Science and Math.'
        ]
      },
      {
        title: 'Next Phase Choice',
        duration: 'Immediate',
        description: 'Decide whether to step directly into the job market or pursue advanced academic engineering.',
        branches: ['Lateral Entry B.Tech (Direct 2nd Yr)', 'Govt Junior Engineer Exams', 'Private Sector Placement']
      }
    ]
  },
  {
    id: 'iti-10th',
    title: 'ITI (Industrial Training)',
    category: 'After 10th',
    duration: '1 - 2 Years',
    salaryOutlook: '₹1.8L - ₹4L per year',
    outcomes: ['Industrial Technician', 'Loco Pilot Asst', 'Factory Operator', 'Licensed Electrician'],
    nodes: [
      {
        title: 'ITI Trade Training',
        duration: '1 - 2 Years',
        description: 'Vocational trade training focused on manual engineering and crafts.',
        details: [
          'Engineering trades: Electrician, Fitter, Turner, Machinist.',
          'Non-engineering trades: COPA (Computers), Fashion Design.',
          'Approved by NCVT (National Council for Vocational Training).'
        ]
      },
      {
        title: 'National Apprenticeship Certificate (NAC)',
        duration: '1 Year',
        description: 'On-the-job training in recognized public/private industries to earn a national certificate.',
        details: [
          'Mandatory or highly recommended for government technical openings.',
          'Offers practical experience and a monthly stipend.'
        ]
      },
      {
        title: 'Job Placement',
        duration: 'Immediate',
        description: 'Entry-level technician roles in major infrastructure, manufacturing, and transport grids.',
        branches: ['Indian Railways (ALP/Tech)', 'BMRCL (Metro Tech)', 'HAL / BEL / BHEL', 'Private Factory Operator']
      }
    ]
  },

  // --- AFTER 12TH ---
  {
    id: 'engineering-12th',
    title: 'Engineering',
    category: 'After 12th',
    duration: '4 Years',
    salaryOutlook: '₹4L - ₹20L+ per year',
    outcomes: ['Software Engineer', 'Data Engineer', 'Core mechanical Designer', 'Site Engineer'],
    nodes: [
      {
        title: 'B.E. / B.Tech Program',
        duration: '4 Years',
        description: 'Undergraduate professional degree in engineering specialties.',
        details: [
          'Year 1: General Engineering sciences foundation.',
          'Year 2 & 3: In-depth branch theory and lab coursework.',
          'Year 4: Final project, industrial seminar, and internships.'
        ]
      },
      {
        title: 'Core Branches',
        duration: 'Specialization',
        description: 'Choose your engineering stream based on interests and rank.',
        branches: ['Computer Science (CSE / ISE)', 'Electronics & Comm (ECE)', 'Mechanical Engineering', 'Civil Engineering']
      },
      {
        title: 'Career Trajectories',
        duration: 'Post Grad',
        description: 'Career entry methods upon completing engineering.',
        branches: ['Software Placements (MNCs)', 'GATE Exam (M.Tech / PSUs)', 'MS Abroad (Higher Studies)', 'Entrepreneurship']
      }
    ]
  },
  {
    id: 'medical-12th',
    title: 'Medical',
    category: 'After 12th',
    duration: '5.5 Years',
    salaryOutlook: '₹6L - ₹25L+ per year',
    outcomes: ['General Surgeon', 'Physician', 'Dentist', 'Clinical Research Director'],
    nodes: [
      {
        title: 'NEET UG Exam & College Admission',
        duration: '1 Year Prep',
        description: 'National level eligibility cum entrance test for medical seats.',
        details: [
          'Mandatory for MBBS, BDS, AYUSH courses.',
          'Requires 12th Physics, Chemistry, Biology (PCB) background.'
        ]
      },
      {
        title: 'MBBS / BDS Coursework & Internship',
        duration: '5.5 Years',
        description: 'Academic medical learning split into pre-clinical, para-clinical, and clinical years, plus a compulsory rotating internship.',
        details: [
          '4.5 Years of academic study.',
          '1 Year compulsory medical internship in teaching hospitals.'
        ]
      },
      {
        title: 'Specialization (NEET PG)',
        duration: '3 Years',
        description: 'Post-graduate specialization to become a Consultant Doctor.',
        branches: ['Doctor of Medicine (MD)', 'Master of Surgery (MS)', 'Diplomate of National Board (DNB)']
      }
    ]
  },
  {
    id: 'bca-12th',
    title: 'BCA (Computer Applications)',
    category: 'After 12th',
    duration: '3 Years',
    salaryOutlook: '₹3L - ₹10L per year',
    outcomes: ['Web Developer', 'Systems Administrator', 'Database Admin', 'App Developer'],
    nodes: [
      {
        title: 'BCA Undergraduate Course',
        duration: '3 Years',
        description: 'Bachelor of Computer Applications focusing on software development, databases, and IT networks.',
        details: [
          'Core subjects: Java, C++, Database Management (DBMS), Operating Systems, Software Engineering.',
          'Requires basic math or computer science awareness in 12th.'
        ]
      },
      {
        title: 'Skills Development & Certifications',
        duration: 'Concurrent',
        description: 'Add-on practical certifications to boost resume suitability.',
        branches: ['Full Stack Development', 'Cloud Practitioner (AWS/Azure)', 'Data Analytics', 'Mobile App Development']
      },
      {
        title: 'Next Step Choice',
        duration: 'Post Grad',
        description: 'Enter the workforce directly or seek professional specialization degrees.',
        branches: ['Master of Computer Apps (MCA - 2 Yrs)', 'Software Engineer (Placements)', 'IT Consultant']
      }
    ]
  },
  {
    id: 'bsc-12th',
    title: 'BSc (Pure Sciences)',
    category: 'After 12th',
    duration: '3 Years',
    salaryOutlook: '₹2.5L - ₹7L per year',
    outcomes: ['Research Associate', 'Quality Control Analyst', 'Biotechnologist', 'High School Teacher'],
    nodes: [
      {
        title: 'B.Sc. Degree Course',
        duration: '3 Years',
        description: 'Undergraduate science course focused on theoretical and practical science concepts.',
        branches: ['B.Sc PCM (Phys, Chem, Math)', 'B.Sc CBZ (Chem, Bot, Zoo)', 'B.Sc Biotechnology / Genetics', 'B.Sc Physics/Math Honors']
      },
      {
        title: 'Postgraduate Study (M.Sc)',
        duration: '2 Years',
        description: 'Master of Science to build specialized research and lab skills.',
        details: [
          'Crucial for research jobs, R&D labs, and university lecturer posts.',
          'Students often clear exams like IIT JAM to get into top central universities.'
        ]
      },
      {
        title: 'Career Avenues',
        duration: 'Ongoing',
        description: 'Fields for science graduates to enter.',
        branches: ['PhD / R&D Scientist', 'Pharmaceutical QC Analyst', 'B.Ed (School Teaching)', 'Forensic Lab Assistant']
      }
    ]
  },
  {
    id: 'commerce-12th',
    title: 'Commerce (B.Com/BBA)',
    category: 'After 12th',
    duration: '3 Years',
    salaryOutlook: '₹3L - ₹15L per year',
    outcomes: ['Financial Accountant', 'Bank Manager', 'Auditor', 'Investment Consultant'],
    nodes: [
      {
        title: 'B.Com / BBA Degree',
        duration: '3 Years',
        description: 'Commerce, business operations, and financial auditing coursework.',
        details: [
          'Subjects: Corporate Accounting, Income Tax, Auditing, Marketing.',
          'BBA is more management-oriented; B.Com is more finance and numerical.'
        ]
      },
      {
        title: 'Higher Certifications',
        duration: '3 Years',
        description: 'Highly competitive professional courses that vastly improve career scale.',
        branches: ['Chartered Accountancy (CA)', 'Company Secretary (CS)', 'MBA (Finance/Marketing)', 'Chartered Financial Analyst (CFA)']
      }
    ]
  },
  {
    id: 'govt-exams-12th',
    title: 'Government Exams',
    category: 'After 12th',
    duration: '1 - 2 Years Prep',
    salaryOutlook: '₹3L - ₹9L per year (Secure Govt pay scales)',
    outcomes: ['Police Sub-Inspector', 'Bank Clerk / PO', 'FDA / SDA (State Depts)', 'Central SSC Assistant'],
    nodes: [
      {
        title: 'Academic Base (PUC / Graduation)',
        duration: 'Min Qualification',
        description: 'Establish the educational benchmark required for state/central government notifications.',
        details: [
          'SSC CHSL, NDA, and Police constable require 12th/PUC pass.',
          'IAS, KAS, Bank PO, and FDA require a completed Bachelor\'s Degree.'
        ]
      },
      {
        title: 'Competitive Exam Preparation',
        duration: '1 - 2 Years',
        description: 'Rigorous preparation in quantitative aptitude, logical reasoning, general studies, and languages.',
        details: [
          'Solve previous years papers.',
          'Focus on speed and accuracy for computer-based tests (CBT).'
        ]
      },
      {
        title: 'Exam Boards',
        duration: 'Testing Phase',
        description: 'Appear for recruitments conducted by official staffing agencies.',
        branches: ['KPSC (Karnataka State Gov)', 'SSC (Central Staff Selection)', 'IBPS (Public Sector Banks)', 'RRB (Railways Recruitment)']
      }
    ]
  }
];
