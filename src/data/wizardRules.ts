export interface DecisionRule {
  qualification: '10th' | '12th';
  interest: 'Technology' | 'Healthcare' | 'Commerce' | 'Arts' | 'Government Jobs' | 'Skilled Trades';
  preference: 'Degree' | 'Diploma' | 'Vocational' | 'Short-Term Skill Programs';
  recommendation: {
    title: string;
    pathway: string[];
    description: string;
    courses: string[];
    scholarshipKeywords: string[];
    institutionType: 'college' | 'polytechnic_iti' | 'both';
    institutionKeywords: string[];
  };
}

export const wizardRules: DecisionRule[] = [
  // --- 10th Technology ---
  {
    qualification: '10th',
    interest: 'Technology',
    preference: 'Diploma',
    recommendation: {
      title: 'Diploma in Computer Science & Engineering',
      description: 'A 3-year technical education program after 10th focusing on computer programming, database administration, and hardware.',
      pathway: ['10th Std', 'Diploma in CS (3 Years)', 'Lateral Entry to B.E./B.Tech (Optional)', 'Software / IT Profession'],
      courses: ['Computer Science & Engineering', 'Information Technology', 'Electronics & Communication'],
      scholarshipKeywords: ['Minority', 'Merit'],
      institutionType: 'polytechnic_iti',
      institutionKeywords: ['Computer Science', 'Electronics']
    }
  },
  {
    qualification: '10th',
    interest: 'Technology',
    preference: 'Degree',
    recommendation: {
      title: 'Pre-University (Science) to Engineering Degree',
      description: 'Strong foundation for a standard Bachelor of Engineering (B.E.) or B.Tech route by taking PUC Science.',
      pathway: ['10th Std', 'PUC Science (PCM)', 'Engineering Entrance (KCET/COMEDK)', 'B.E. / B.Tech Computer Science'],
      courses: ['Computer Science Engineering', 'Artificial Intelligence', 'Data Science'],
      scholarshipKeywords: ['Merit', 'Science'],
      institutionType: 'college',
      institutionKeywords: ['Degree College', 'B.Sc']
    }
  },
  {
    qualification: '10th',
    interest: 'Technology',
    preference: 'Vocational',
    recommendation: {
      title: 'ITI Computer Operator & Programming Assistant (COPA)',
      description: 'Short vocational path for immediate entry-level jobs in office automation, data entry, and basic networking.',
      pathway: ['10th Std', 'ITI COPA (1 Year)', 'Apprenticeship in Industry', 'Computer Operator/Office Asst'],
      courses: ['COPA', 'Desktop Publishing', 'Database Management'],
      scholarshipKeywords: ['Minority', 'Welfare'],
      institutionType: 'polytechnic_iti',
      institutionKeywords: ['ITI', 'Computer Science']
    }
  },

  // --- 10th Skilled Trades ---
  {
    qualification: '10th',
    interest: 'Skilled Trades',
    preference: 'Diploma',
    recommendation: {
      title: 'Diploma in Mechanical or Civil Engineering',
      description: 'Hands-on engineering diploma emphasizing practical machinery, construction design, and field operations.',
      pathway: ['10th Std', 'Diploma in Mechanical/Civil (3 Years)', 'Junior Engineer in PWD/KPTCL', 'Private Contractor / Lateral B.E.'],
      courses: ['Mechanical Engineering', 'Civil Engineering', 'Electrical & Electronics'],
      scholarshipKeywords: ['Welfare', 'OBC'],
      institutionType: 'polytechnic_iti',
      institutionKeywords: ['Mechanical', 'Civil', 'Electrical']
    }
  },
  {
    qualification: '10th',
    interest: 'Skilled Trades',
    preference: 'Vocational',
    recommendation: {
      title: 'ITI Fitter / Electrician / Welder',
      description: 'Industrial training trade courses focused on machinery installation, household/commercial wiring, and structural welding.',
      pathway: ['10th Std', 'ITI Electrician/Fitter (2 Years)', 'Apprenticeship/NTC Certification', 'Technician / Railway Jobs'],
      courses: ['Electrician', 'Fitter', 'Welder', 'Motor Mechanic'],
      scholarshipKeywords: ['Welfare', 'SC/ST'],
      institutionType: 'polytechnic_iti',
      institutionKeywords: ['ITI', 'Technical']
    }
  },

  // --- 12th Technology ---
  {
    qualification: '12th',
    interest: 'Technology',
    preference: 'Degree',
    recommendation: {
      title: 'Bachelor of Engineering (B.E.) / B.Tech in CS / IT',
      description: 'Professional 4-year degree focusing on computational theory, programming languages, system architecture, and machine learning.',
      pathway: ['12th Science', 'KCET / JEE Main Exam', 'B.Tech/B.E in Computer Science', 'Software Engineer / Architect'],
      courses: ['Computer Science', 'Information Science', 'Software Engineering'],
      scholarshipKeywords: ['Merit', 'Tech'],
      institutionType: 'college',
      institutionKeywords: ['Engineering', 'B.E', 'B.Tech']
    }
  },
  {
    qualification: '12th',
    interest: 'Technology',
    preference: 'Short-Term Skill Programs',
    recommendation: {
      title: 'Full Stack Development / Cloud Computing Bootcamp',
      description: 'Rigorous 3 to 6-month specialized bootcamps focusing purely on practical coding languages (React, Node, AWS).',
      pathway: ['12th Std', 'Full-Stack Web Development Course', 'Project Portfolio Building', 'Junior Frontend/Backend Developer'],
      courses: ['Web Development', 'UI/UX Design', 'Cloud Operations'],
      scholarshipKeywords: ['Minority', 'Welfare'],
      institutionType: 'both',
      institutionKeywords: ['Training', 'Vocation']
    }
  },

  // --- 12th Healthcare ---
  {
    qualification: '12th',
    interest: 'Healthcare',
    preference: 'Degree',
    recommendation: {
      title: 'MBBS / BDS / Allied Health Sciences',
      description: 'Standard medical route or allied health science degree (BPT, Nursing, B.Pharm) to enter the clinical workforce.',
      pathway: ['12th Science (PCB)', 'NEET Entrance Exam', 'MBBS / B.Pharm / B.Sc Nursing', 'Doctor / Pharmacist / Nurse'],
      courses: ['General Medicine', 'Pharmacy', 'Nursing', 'Physiotherapy'],
      scholarshipKeywords: ['Merit', 'Medical'],
      institutionType: 'college',
      institutionKeywords: ['Medical', 'Pharmacy', 'Science']
    }
  },
  {
    qualification: '12th',
    interest: 'Healthcare',
    preference: 'Diploma',
    recommendation: {
      title: 'Diploma in Medical Laboratory Technology (DMLT)',
      description: '2 to 3-year diploma training students in conducting diagnostic tests, laboratory safety, and operating lab machinery.',
      pathway: ['12th Science/General', 'DMLT course', 'Lab Technician Internship', 'Pathology Lab Assistant'],
      courses: ['DMLT', 'X-Ray Technology', 'Health Inspector'],
      scholarshipKeywords: ['Welfare'],
      institutionType: 'both',
      institutionKeywords: ['Hospital', 'Technical']
    }
  },

  // --- 12th Commerce ---
  {
    qualification: '12th',
    interest: 'Commerce',
    preference: 'Degree',
    recommendation: {
      title: 'Bachelor of Commerce (B.Com) / BBA',
      description: '3-year undergraduate degree focusing on finance, accounting, taxation, marketing, and business administration.',
      pathway: ['12th Commerce', 'B.Com / BBA Degree', 'CA/CS Foundation (Optional)', 'Accountant / Financial Analyst'],
      courses: ['B.Com (General)', 'B.Com (Finance)', 'BBA (Marketing)'],
      scholarshipKeywords: ['Merit', 'Minority'],
      institutionType: 'college',
      institutionKeywords: ['Commerce', 'Degree']
    }
  },

  // --- 12th Arts ---
  {
    qualification: '12th',
    interest: 'Arts',
    preference: 'Degree',
    recommendation: {
      title: 'Bachelor of Arts (B.A.) / Fine Arts',
      description: '3-year liberal arts degree enabling careers in literature, social work, journalism, design, and teaching.',
      pathway: ['12th Arts/Science/Commerce', 'B.A. / BVA (Bachelor of Visual Arts)', 'Post-Grad / B.Ed', 'Teacher / Content Writer / Designer'],
      courses: ['English Literature', 'Journalism', 'Psychology', 'Graphic Design'],
      scholarshipKeywords: ['Minority', 'Welfare'],
      institutionType: 'college',
      institutionKeywords: ['Arts', 'Degree']
    }
  },

  // --- Government Jobs ---
  {
    qualification: '12th',
    interest: 'Government Jobs',
    preference: 'Degree',
    recommendation: {
      title: "Bachelor's Degree with UPSC/KPSC coaching",
      description: 'Graduation is the minimum qualification for state (KPSC) and central (UPSC) administrative services exams.',
      pathway: ['12th Std', 'B.A. / B.Sc / B.Com Degree', 'Civil Services Preparation', 'IAS / KAS officer'],
      courses: ['Public Administration', 'History', 'Political Science'],
      scholarshipKeywords: ['Merit', 'SC/ST'],
      institutionType: 'college',
      institutionKeywords: ['Degree', 'Government']
    }
  },
  {
    qualification: '10th',
    interest: 'Government Jobs',
    preference: 'Vocational',
    recommendation: {
      title: 'ITI to Railway / Defense Technician',
      description: 'Technical ITI certification unlocks direct entry eligibility for junior technical grades in Indian Railways (ALP) and defense.',
      pathway: ['10th Std', 'ITI Trade Certification', 'Apprenticeship training', 'Railway/Defense Assistant Loco Pilot'],
      courses: ['Fitter', 'Diesel Mechanic', 'Electrician'],
      scholarshipKeywords: ['Welfare'],
      institutionType: 'polytechnic_iti',
      institutionKeywords: ['ITI', 'Technical']
    }
  }
];

export const defaultRecommendation = {
  title: 'General Higher Education & Degree Course',
  description: "A traditional Pre-University (PUC) or Bachelor's Degree program provides the widest baseline of opportunities and flexibility to choose specialized fields later.",
  pathway: ['Current School Level', 'Higher Secondary Education', 'General Bachelor\'s Degree', 'Diverse Career Sectors'],
  courses: ['General Science', 'Business Administration', 'Humanities'],
  scholarshipKeywords: ['Minority', 'Welfare'],
  institutionType: 'college' as const,
  institutionKeywords: ['Degree', 'General']
};
