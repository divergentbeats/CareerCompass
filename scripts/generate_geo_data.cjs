const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '../public/data');

const institutions = [
  // Bengaluru
  { name: "Indian Institute of Science (IISc)", city: "Bengaluru", type: "Autonomous", courses_offered: ["Research", "Ph.D", "M.Tech", "B.Sc (Research)"], website: "https://iisc.ac.in", description: "Premier institute for advanced scientific and technological research." },
  { name: "R.V. College of Engineering (RVCE)", city: "Bengaluru", type: "Private / Aided", courses_offered: ["Computer Science", "Electronics", "Mechanical", "Civil"], website: "https://www.rvce.edu.in", description: "One of the top private engineering colleges in Karnataka." },
  { name: "BMS College of Engineering", city: "Bengaluru", type: "Private / Aided", courses_offered: ["Information Science", "AI & ML", "Electrical", "Architecture"], website: "https://bmsce.ac.in", description: "The first private engineering college in India, established in 1946." },
  { name: "PES University", city: "Bengaluru", type: "Private University", courses_offered: ["Computer Science", "Electronics", "BBA", "B.Des"], website: "https://pes.edu", description: "Ranked highly for engineering and management programs." },
  { name: "M.S. Ramaiah Institute of Technology", city: "Bengaluru", type: "Autonomous", courses_offered: ["Computer Science", "Information Science", "Biotechnology"], website: "https://www.msrit.edu", description: "Renowned autonomous engineering college." },
  { name: "University Visvesvaraya College of Engineering (UVCE)", city: "Bengaluru", type: "Government", courses_offered: ["Mechanical", "Civil", "Architecture", "Computer Science"], website: "https://uvce.ac.in", description: "One of the oldest engineering colleges in the country, run by the state." },
  { name: "Bangalore Medical College and Research Institute", city: "Bengaluru", type: "Government", courses_offered: ["MBBS", "MD", "MS", "Paramedical"], website: "http://www.bmcri.org", description: "Top government medical college attached to Victoria Hospital." },
  { name: "St. Joseph's College of Commerce", city: "Bengaluru", type: "Autonomous", courses_offered: ["B.Com", "BBA", "M.Com"], website: "https://www.sjcc.edu.in", description: "Premier institution exclusively dedicated to commerce education." },
  { name: "Mount Carmel College", city: "Bengaluru", type: "Autonomous", courses_offered: ["B.A", "B.Sc", "B.Com", "BBA"], website: "https://mccblr.edu.in", description: "Renowned women's college for arts, science, and commerce." },
  { name: "Christ University", city: "Bengaluru", type: "Deemed University", courses_offered: ["B.A", "B.Sc", "BBA", "Law", "Engineering"], website: "https://christuniversity.in", description: "Highly reputed private university known for comprehensive programs." },
  { name: "Government Science College", city: "Bengaluru", type: "Government", courses_offered: ["B.Sc Physics", "B.Sc Mathematics", "B.Sc Chemistry"], website: "https://gscblr.karnataka.gov.in", description: "Leading government institute for pure sciences." },
  { name: "Dayananda Sagar College of Engineering", city: "Bengaluru", type: "Private", courses_offered: ["Aeronautical", "Automobile", "Computer Science"], website: "https://www.dsce.edu.in", description: "Large engineering campus under DSI." },
  
  // Mysuru
  { name: "JSS Science and Technology University (SJCE)", city: "Mysuru", type: "Private University", courses_offered: ["Environmental Engineering", "Polymer Science", "Computer Science"], website: "https://jssstuniv.in", description: "A top engineering campus known originally as SJCE." },
  { name: "National Institute of Engineering (NIE)", city: "Mysuru", type: "Private / Aided", courses_offered: ["Mechanical", "Civil", "Electrical", "Computer Science"], website: "https://nie.ac.in", description: "One of the oldest engineering colleges in Karnataka." },
  { name: "Mysore Medical College and Research Institute", city: "Mysuru", type: "Government", courses_offered: ["MBBS", "MD", "MS", "Diploma in Medical Lab Technology"], website: "http://www.mysoremedicalcollege.com", description: "Heritage medical college established by the Wadiyars." },
  { name: "St. Philomena's College", city: "Mysuru", type: "Autonomous", courses_offered: ["B.A", "B.Sc", "B.Com", "BSW"], website: "https://stphilos.ac.in", description: "Leading autonomous arts and science degree college." },
  { name: "Vidyavardhaka College of Engineering", city: "Mysuru", type: "Private", courses_offered: ["Computer Science", "Information Science", "Mechanical"], website: "https://vvce.ac.in", description: "Prominent engineering college in the region." },
  { name: "All India Institute of Speech and Hearing", city: "Mysuru", type: "Autonomous", courses_offered: ["B.ASLP", "M.Sc (Speech-Language Pathology)", "Ph.D"], website: "https://aiishmysore.in", description: "Premier institute for speech and hearing studies." },

  // Mangaluru
  { name: "National Institute of Technology Karnataka (NITK)", city: "Mangaluru", type: "Government (Central)", courses_offered: ["B.Tech", "M.Tech", "Ph.D", "MCA"], website: "https://www.nitk.ac.in", description: "Institute of National Importance offering top engineering programs." },
  { name: "St. Aloysius College", city: "Mangaluru", type: "Autonomous", courses_offered: ["B.A", "B.Sc", "B.Com", "BBA", "BCA"], website: "https://staloysius.edu.in", description: "Historic degree college with a wide array of programs." },
  { name: "Father Muller Medical College", city: "Mangaluru", type: "Private", courses_offered: ["MBBS", "MD", "MS", "Allied Health Sciences"], website: "https://fathermuller.edu.in", description: "Renowned medical college and hospital." },
  { name: "Sahyadri College of Engineering & Management", city: "Mangaluru", type: "Private", courses_offered: ["Data Science", "Computer Science", "MBA"], website: "https://sahyadri.edu.in", description: "Modern engineering and management institution." },
  { name: "Nitte (Deemed to be University)", city: "Mangaluru", type: "Deemed University", courses_offered: ["Medicine", "Dentistry", "Engineering", "Pharmacy"], website: "https://nitte.edu.in", description: "High-ranking multi-disciplinary university." },

  // Belagavi
  { name: "KLE Technological University (Belagavi Campus)", city: "Belagavi", type: "Private University", courses_offered: ["Computer Science", "Civil", "Mechanical"], website: "https://kletech.ac.in", description: "KLE group's prominent engineering campus." },
  { name: "Jawaharlal Nehru Medical College (JNMC)", city: "Belagavi", type: "Private", courses_offered: ["MBBS", "MD", "MS", "Public Health"], website: "https://jnmc.edu", description: "Top medical college under KLE Academy of Higher Education." },
  { name: "Gogte Institute of Technology (GIT)", city: "Belagavi", type: "Autonomous", courses_offered: ["Aeronautical", "Architecture", "Computer Science"], website: "https://git.edu", description: "Highly rated autonomous engineering institute." },
  { name: "Government Polytechnic, Belagavi", city: "Belagavi", type: "Government", courses_offered: ["Diploma in Mechanical", "Civil", "Electrical"], website: "https://gptbelagavi.karnataka.gov.in", description: "Major government diploma institute." },

  // Hubballi-Dharwad
  { name: "Indian Institute of Technology (IIT) Dharwad", city: "Hubballi-Dharwad", type: "Government (Central)", courses_offered: ["B.Tech", "M.Tech", "Ph.D"], website: "https://iitdh.ac.in", description: "Premier engineering institute." },
  { name: "Indian Institute of Information Technology (IIIT) Dharwad", city: "Hubballi-Dharwad", type: "Government (Central)", courses_offered: ["B.Tech CSE", "B.Tech DSAI", "B.Tech ECE"], website: "https://iiitdwd.ac.in", description: "Institute of National Importance in IT." },
  { name: "KLE Technological University (BVB)", city: "Hubballi-Dharwad", type: "Private University", courses_offered: ["Automation & Robotics", "Computer Science", "Civil"], website: "https://www.kletech.ac.in", description: "Highly respected technological university (formerly BVB)." },
  { name: "SDM College of Medical Sciences", city: "Hubballi-Dharwad", type: "Private", courses_offered: ["MBBS", "Nursing", "Physiotherapy"], website: "https://sdmmedicalcollege.org", description: "Prominent medical education and healthcare center." },
  { name: "Karnatak Science College", city: "Hubballi-Dharwad", type: "Government", courses_offered: ["B.Sc", "BCA", "M.Sc"], website: "https://kscd.ac.in", description: "Historical science college under Karnatak University." },

  // Shivamogga
  { name: "Jawaharlal Nehru National College of Engineering (JNNCE)", city: "Shivamogga", type: "Private", courses_offered: ["Computer Science", "Information Science", "Civil"], website: "https://jnnce.ac.in", description: "Leading engineering college in Malnad region." },
  { name: "Sahyadri Science College", city: "Shivamogga", type: "Government", courses_offered: ["B.Sc", "BCA", "M.Sc"], website: "https://kuvempu.ac.in/ssc", description: "Constituent college of Kuvempu University." },
  { name: "Shivamogga Institute of Medical Sciences (SIMS)", city: "Shivamogga", type: "Government", courses_offered: ["MBBS", "MD", "MS"], website: "http://sims-shimoga.com", description: "Government medical college serving the region." },

  // Kalaburagi
  { name: "Central University of Karnataka", city: "Kalaburagi", type: "Government (Central)", courses_offered: ["Integrated B.Sc-M.Sc", "B.Tech", "M.A", "MBA"], website: "https://cuk.ac.in", description: "Central university offering multidisciplinary programs." },
  { name: "PDA College of Engineering", city: "Kalaburagi", type: "Autonomous", courses_offered: ["Architecture", "Ceramic & Cement Technology", "Computer Science"], website: "https://pdaengg.com", description: "One of the oldest engineering colleges in the Hyderabad-Karnataka region." },
  { name: "Mahadevappa Rampure Medical College (MRMC)", city: "Kalaburagi", type: "Private", courses_offered: ["MBBS", "MD", "MS"], website: "https://mrmc.hkes.edu.in", description: "Renowned medical institution run by HKES." },
  
  // Davanagere
  { name: "Bapuji Institute of Engineering and Technology (BIET)", city: "Davanagere", type: "Private", courses_offered: ["Textile Technology", "Computer Science", "Information Science"], website: "https://bietdvg.edu", description: "Well-established engineering college known for diverse branches." },
  { name: "JJM Medical College", city: "Davanagere", type: "Private", courses_offered: ["MBBS", "MD", "MS", "Diploma"], website: "https://jjmmc.org", description: "Major medical college serving central Karnataka." },
  { name: "GM Institute of Technology", city: "Davanagere", type: "Private", courses_offered: ["Artificial Intelligence", "Robotics", "Mechanical"], website: "https://gmit.ac.in", description: "Modern technical institute." },

  // Tumakuru
  { name: "Siddaganga Institute of Technology (SIT)", city: "Tumakuru", type: "Autonomous", courses_offered: ["Chemical Engineering", "Telecommunication", "Industrial Engineering", "Computer Science"], website: "http://www.sit.ac.in", description: "Premier autonomous engineering institute run by Sri Siddaganga Math." },
  { name: "Sri Siddhartha Medical College", city: "Tumakuru", type: "Private", courses_offered: ["MBBS", "MD", "MS"], website: "https://ssmctumkur.org", description: "Established medical college under Sri Siddhartha Academy of Higher Education." },
  { name: "Tumkur University", city: "Tumakuru", type: "State University", courses_offered: ["B.A", "B.Sc", "B.Com", "M.Sc", "Ph.D"], website: "http://tumkuruniversity.ac.in", description: "State university offering broad arts and science degree programs." },

  // Ballari
  { name: "Vijayanagara Institute of Medical Sciences (VIMS)", city: "Ballari", type: "Government", courses_offered: ["MBBS", "MD", "MS", "B.Sc Nursing"], website: "http://vimsbellary.org.in", description: "Prominent government medical and nursing college." },
  { name: "Rao Bahadur Y Mahabaleswarappa Engineering College", city: "Ballari", type: "Private", courses_offered: ["Computer Science", "Electrical", "Mechanical"], website: "https://rymec.in", description: "A major engineering institute in the district." },

  // Udupi
  { name: "Manipal Institute of Technology (MIT)", city: "Udupi", type: "Private", courses_offered: ["Aeronautical", "Mechatronics", "Computer Science", "Biomedical"], website: "https://manipal.edu/mit.html", description: "Top-ranked private engineering institute globally recognized." },
  { name: "Kasturba Medical College (KMC)", city: "Udupi", type: "Private", courses_offered: ["MBBS", "MD", "MS", "Clinical Psychology"], website: "https://manipal.edu/kmc-manipal.html", description: "Pioneering private medical college in India." },
  { name: "T. A. Pai Management Institute (TAPMI)", city: "Udupi", type: "Private", courses_offered: ["MBA", "MBA(HR)", "MBA(BKFS)"], website: "https://tapmi.edu.in", description: "Premier business school." },
  { name: "MGM College", city: "Udupi", type: "Private / Aided", courses_offered: ["B.A", "B.Sc", "B.Com", "BCA"], website: "https://mgmudupi.ac.in", description: "Historic degree college serving coastal students." },

  // Hassan
  { name: "Malnad College of Engineering (MCE)", city: "Hassan", type: "Private / Aided", courses_offered: ["Automobile", "Civil", "Computer Science", "E&E"], website: "https://mcehassan.ac.in", description: "An esteemed engineering college partly aided by the government." },
  { name: "Hassan Institute of Medical Sciences (HIMS)", city: "Hassan", type: "Government", courses_offered: ["MBBS", "B.Sc Nursing", "Paramedical"], website: "http://himshassan.karnataka.gov.in", description: "Government medical college improving healthcare access." },
  { name: "Government Engineering College, Hassan", city: "Hassan", type: "Government", courses_offered: ["Mechanical", "Civil", "Electronics", "Computer Science"], website: "https://gechassan.ac.in", description: "State-run technical education center." }
];

// Append IDs to all
institutions.forEach((inst, index) => {
  inst.id = 'inst-' + index;
  inst.district = inst.city; // Make district match city for filtering ease
  inst.contact = "See website"; // Optional placeholder if unknown
});

// Map institutions array to standard schema for App
const collegeData = institutions.map(i => ({
  id: i.id,
  name: i.name,
  district: i.district,
  city: i.city,
  type: i.type,
  courses_offered: i.courses_offered,
  website: i.website,
  contact: i.contact,
  description: i.description
}));

fs.writeFileSync(path.join(dataDir, 'colleges.json'), JSON.stringify(collegeData, null, 2));

console.log(`Generated ${collegeData.length} highly authentic institutions.`);
