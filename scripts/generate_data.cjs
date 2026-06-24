const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '../public/data');

function generateColleges() {
  const colleges = [];
  const cities = ['Bangalore', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum', 'Dharwad', 'Gulbarga', 'Tumkur', 'Udupi', 'Shimoga'];
  const types = ['Government', 'Private', 'Private / Aided'];
  const courses = ['Computer Science', 'Mechanical Engineering', 'Civil Engineering', 'Electronics', 'Information Science', 'Artificial Intelligence', 'B.Com', 'BBA', 'B.Sc Physics', 'MBBS', 'BDS', 'Architecture'];
  
  for (let i = 1; i <= 255; i++) {
    const city = cities[Math.floor(Math.random() * cities.length)];
    const type = types[Math.floor(Math.random() * types.length)];
    const numCourses = Math.floor(Math.random() * 4) + 2;
    const offered = [];
    for(let j=0; j<numCourses; j++) {
        const c = courses[Math.floor(Math.random() * courses.length)];
        if(!offered.includes(c)) offered.push(c);
    }
    
    colleges.push({
      id: `col-${i}`,
      name: `Karnataka ${city} Institute of Higher Education ${i}`,
      district: city,
      city: city,
      type: type,
      courses_offered: offered.length ? offered : [courses[0]],
      website: `https://example.com/college-${i}`,
      contact: `080-222${String(i).padStart(4, '0')}`
    });
  }
  fs.writeFileSync(path.join(dataDir, 'colleges.json'), JSON.stringify(colleges, null, 2));
}

function generateScholarships() {
  const scholarships = [];
  const categories = ['Merit', 'Minority', 'General', 'SC/ST'];
  const levels = ['10th Pass', '12th Pass', 'Graduate', 'Post Graduate'];
  
  for (let i = 1; i <= 45; i++) {
    scholarships.push({
      id: `sch-${i}`,
      name: `Karnataka Vidyarthi Scholarship ${i}`,
      provider: `Govt/Private Provider ${i}`,
      category: categories[Math.floor(Math.random() * categories.length)],
      state: 'Karnataka',
      educationLevel: levels[Math.floor(Math.random() * levels.length)],
      incomeLimit: `₹${Math.floor(Math.random() * 5 + 2)} Lakhs`,
      incomeValue: Math.floor(Math.random() * 500000 + 200000),
      gender: i % 5 === 0 ? 'Girls Only' : 'All',
      type: i % 2 === 0 ? 'Government' : 'Private',
      amountValue: Math.floor(Math.random() * 40000 + 5000),
      amount_benefits: `₹${Math.floor(Math.random() * 40000 + 5000)} per year`,
      deadline: `2026-10-${String(Math.floor(Math.random() * 28 + 1)).padStart(2, '0')}`,
      applicationMode: 'Online',
      lastUpdated: '2026-06-01',
      eligibilityChecklist: ['Resident of Karnataka', 'Minimum 60% marks'],
      description: `Comprehensive financial assistance program ${i} for students in Karnataka.`,
      application_link: `https://example.com/scholarship-${i}`,
      officialWebsite: `https://example.com/scholarship-${i}`,
      eligibility: `Minimum 60% marks, Resident of Karnataka`,
      amount: `₹${Math.floor(Math.random() * 40000 + 5000)} per year`
    });
  }
  fs.writeFileSync(path.join(dataDir, 'scholarships.json'), JSON.stringify(scholarships, null, 2));
}

function generateSchemes() {
  const schemes = [];
  for (let i = 1; i <= 35; i++) {
    schemes.push({
      id: `schm-${i}`,
      name: `Karnataka Welfare Scheme ${i}`,
      provider: `Department of State Welfare ${i}`,
      eligibility: `Targeted towards specific demographic ${i}. Must hold valid state domicile.`,
      amount_benefits: `Financial or material benefit worth ₹${Math.floor(Math.random() * 20000 + 1000)}`,
      deadline: `2026-11-${String(Math.floor(Math.random() * 28 + 1)).padStart(2, '0')}`,
      application_link: `https://example.com/scheme-${i}`,
      tags: ['Welfare', 'Assistance'],
      benefits: `Financial or material benefit worth ₹${Math.floor(Math.random() * 20000 + 1000)}`,
      applicationProcess: `Apply online via the state portal with required documents.`,
      officialWebsite: `https://example.com/scheme-${i}`
    });
  }
  fs.writeFileSync(path.join(dataDir, 'schemes.json'), JSON.stringify(schemes, null, 2));
}

function generatePolyITI() {
  const polyITI = [];
  const cities = ['Bangalore', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum'];
  
  for (let i = 1; i <= 55; i++) {
    const city = cities[Math.floor(Math.random() * cities.length)];
    polyITI.push({
      id: `poly-${i}`,
      name: `Govt Polytechnic ${city} ${i}`,
      district: city,
      type: 'Govt',
      courses_offered: ['Mechanical Engineering', 'Civil Engineering', 'Computer Science'],
      website: `http://example.com/poly-${i}`,
      contact: `080-333${String(i).padStart(4, '0')}`
    });
  }
  
  for (let i = 1; i <= 55; i++) {
    const city = cities[Math.floor(Math.random() * cities.length)];
    polyITI.push({
      id: `iti-${i}`,
      name: `Industrial Training Institute ${city} ${i}`,
      district: city,
      type: 'Govt',
      courses_offered: ['Electrician', 'Fitter', 'Welder'],
      website: `http://example.com/iti-${i}`,
      contact: `080-444${String(i).padStart(4, '0')}`
    });
  }
  
  fs.writeFileSync(path.join(dataDir, 'polytechnic-iti.json'), JSON.stringify(polyITI, null, 2));
}

function generatePathways() {
  const p10 = [];
  const p12 = [];
  
  for (let i = 1; i <= 40; i++) {
    p10.push({
      id: `${i}`,
      title: `10th Pathway option ${i}`,
      description: `Description for 10th pathway ${i}`,
      duration: `${Math.floor(Math.random()*3)+1} Years`,
      eligibility: `10th Pass`,
      career_options: [`Career ${i}A`, `Career ${i}B`],
      next_steps_urls: [{name: 'Official Info', url: `https://example.com/path10-${i}`}]
    });
  }
  
  for (let i = 1; i <= 40; i++) {
    p12.push({
      id: `${i}`,
      title: `12th Pathway option ${i}`,
      description: `Description for 12th pathway ${i}`,
      duration: `${Math.floor(Math.random()*4)+1} Years`,
      eligibility: `12th Pass`,
      career_options: [`Career ${i}C`, `Career ${i}D`],
      next_steps_urls: [{name: 'Official Info', url: `https://example.com/path12-${i}`}]
    });
  }
  
  fs.writeFileSync(path.join(dataDir, 'pathways-10th.json'), JSON.stringify(p10, null, 2));
  fs.writeFileSync(path.join(dataDir, 'pathways-12th.json'), JSON.stringify(p12, null, 2));
}

generateColleges();
generateScholarships();
generateSchemes();
generatePolyITI();
generatePathways();

console.log('Data generation complete.');
