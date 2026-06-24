export interface RoadmapStep {
  year: string;
  title: string;
  desc: string;
}

export interface Roadmap {
  id: string;
  title: string;
  category: string;
  steps: RoadmapStep[];
}

export const mockRoadmaps: Roadmap[] = [
  {
    id: 'engineering',
    title: 'Software Engineering',
    category: 'After 12th',
    steps: [
      { year: 'Year 1-4', title: 'B.Tech / B.E in Computer Science', desc: 'Core fundamentals: Data Structures, Algorithms, Databases.' },
      { year: 'Year 3', title: 'Internships', desc: 'Apply for summer internships at tech companies.' },
      { year: 'Year 4', title: 'Campus Placements', desc: 'Prepare for coding interviews and aptitude tests.' },
      { year: 'Post Grad', title: 'Entry-level SDE', desc: 'Start as a Junior Software Engineer.' }
    ]
  },
  {
    id: 'diploma',
    title: 'Junior Engineer (Civil)',
    category: 'After 10th',
    steps: [
      { year: 'Year 1-3', title: 'Diploma in Civil Engineering', desc: 'Polytechnic course covering surveying, construction.' },
      { year: 'Year 3', title: 'State Govt Exams', desc: 'Prepare for PWD, Water Board Junior Engineer exams.' },
      { year: 'Post Diploma', title: 'Lateral Entry (Optional)', desc: 'Join B.Tech 2nd year directly for higher studies.' }
    ]
  }
];
