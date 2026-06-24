import fs from 'fs';
import path from 'path';

const pages = ['Home', 'After10th', 'After12th', 'Scholarships', 'Schemes', 'Colleges', 'About', 'PolytechnicITI', 'Roadmaps'];

const pagesDir = path.join(process.cwd(), 'src', 'pages');
if (!fs.existsSync(pagesDir)) fs.mkdirSync(pagesDir, { recursive: true });

pages.forEach(page => {
  const content = `import React from 'react';\n\nexport const ${page} = () => {\n  return (\n    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">\n      <h1 className="text-3xl font-bold text-slate-900 mb-6">${page}</h1>\n      <p className="text-slate-600">Content for ${page} is coming soon...</p>\n    </div>\n  );\n};\n`;
  fs.writeFileSync(path.join(pagesDir, `${page}.tsx`), content);
});

const dataDir = path.join(process.cwd(), 'public', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

// Gen 30 scholarships
const scholarships = Array.from({length: 30}).map((_, i) => ({
  id: `sch-${i+1}`,
  name: `Sample Scholarship ${i+1}`,
  provider: i % 2 === 0 ? 'State Govt' : 'Central Govt',
  eligibility: 'Above 75% in previous exam',
  amount_benefits: `₹${(i+1)*1000} per year`,
  deadline: '2026-12-31',
  application_link: '#',
  tags: ['Merit', 'Minority']
}));
fs.writeFileSync(path.join(dataDir, 'scholarships.json'), JSON.stringify(scholarships, null, 2));

// Gen 15 schemes
const schemes = Array.from({length: 15}).map((_, i) => ({
  id: `schm-${i+1}`,
  name: `Student Welfare Scheme ${i+1}`,
  provider: 'Govt of Karnataka',
  eligibility: 'All college students',
  amount_benefits: 'Free Laptop / Bus Pass',
  deadline: 'Ongoing',
  application_link: '#',
  tags: ['Welfare']
}));
fs.writeFileSync(path.join(dataDir, 'schemes.json'), JSON.stringify(schemes, null, 2));

// Gen 50 colleges
const colleges = Array.from({length: 50}).map((_, i) => ({
  id: `col-${i+1}`,
  name: `Karnataka Degree College ${i+1}`,
  district: ['Bangalore', 'Mysore', 'Hubli', 'Mangalore'][i%4],
  type: i % 3 === 0 ? 'Govt' : 'Private',
  courses_offered: ['B.Sc', 'B.Com', 'B.A'],
  website: '#',
  contact: '080-12345678'
}));
fs.writeFileSync(path.join(dataDir, 'colleges.json'), JSON.stringify(colleges, null, 2));

// Pathways 10th
const pathways10th = [
  { id: '1', title: 'PUC (Pre-University)', description: '2-year course (Science, Commerce, Arts)', duration: '2 Years', eligibility: '10th Pass', career_options: ['Engineering', 'Medical', 'Degree'], next_steps_urls: [] },
  { id: '2', title: 'Diploma (Polytechnic)', description: '3-year engineering diploma', duration: '3 Years', eligibility: '10th Pass', career_options: ['Junior Engineer', 'Lateral Entry to B.Tech'], next_steps_urls: [] },
  { id: '3', title: 'ITI (Industrial Training)', description: 'Vocational training for technical trades', duration: '1-2 Years', eligibility: '10th Pass', career_options: ['Technician', 'Mechanic'], next_steps_urls: [] }
];
fs.writeFileSync(path.join(dataDir, 'pathways-10th.json'), JSON.stringify(pathways10th, null, 2));

// Pathways 12th
const pathways12th = [
  { id: '1', title: 'B.E. / B.Tech', description: 'Engineering Degree', duration: '4 Years', eligibility: '12th Science (PCM)', career_options: ['Software Engineer', 'Civil Engineer'], next_steps_urls: [] },
  { id: '2', title: 'MBBS / BDS', description: 'Medical Degree', duration: '5.5 Years', eligibility: '12th Science (PCB) + NEET', career_options: ['Doctor', 'Dentist'], next_steps_urls: [] },
  { id: '3', title: 'B.Com / BBA', description: 'Commerce & Management', duration: '3 Years', eligibility: '12th Commerce/Science', career_options: ['Accountant', 'Manager', 'CA'], next_steps_urls: [] }
];
fs.writeFileSync(path.join(dataDir, 'pathways-12th.json'), JSON.stringify(pathways12th, null, 2));

// Polytechnic ITI
const polyIti = Array.from({length: 20}).map((_, i) => ({
  id: `poly-${i+1}`,
  name: `Govt Polytechnic Institute ${i+1}`,
  district: ['Bangalore', 'Mysore'][i%2],
  type: 'Govt',
  courses_offered: ['Computer Science', 'Mechanical', 'Civil'],
  website: '#',
  contact: '080-87654321'
}));
fs.writeFileSync(path.join(dataDir, 'polytechnic-iti.json'), JSON.stringify(polyIti, null, 2));

console.log('Setup script completed.');
