import { mockRoadmaps } from '../data/mockRoadmaps';

export interface SearchItem {
  id: string;
  type: 'scholarship' | 'scheme' | 'college' | 'polytechnic_iti' | 'pathway_10th' | 'pathway_12th' | 'roadmap';
  title: string;
  description: string;
  eligibility?: string;
  location?: string;
  tags?: string[];
  link: string;
  keywords?: string[];
}

export async function fetchSearchIndex(): Promise<SearchItem[]> {
  try {
    const [scholarships, schemes, colleges, polyIti, pathways10th, pathways12th] = await Promise.all([
      fetch('/data/scholarships.json').then(r => r.json()).catch(() => []),
      fetch('/data/schemes.json').then(r => r.json()).catch(() => []),
      fetch('/data/colleges.json').then(r => r.json()).catch(() => []),
      fetch('/data/polytechnic-iti.json').then(r => r.json()).catch(() => []),
      fetch('/data/pathways-10th.json').then(r => r.json()).catch(() => []),
      fetch('/data/pathways-12th.json').then(r => r.json()).catch(() => [])
    ]);

    const items: SearchItem[] = [];

    // 1. Scholarships
    scholarships.forEach((s: any) => {
      items.push({
        id: s.id,
        type: 'scholarship',
        title: s.name,
        description: `Provider: ${s.provider}. Amount: ${s.amount_benefits}. Deadline: ${s.deadline}`,
        eligibility: s.eligibility,
        tags: s.tags,
        link: `/scholarships`
      });
    });

    // 2. Schemes
    schemes.forEach((s: any) => {
      items.push({
        id: s.id,
        type: 'scheme',
        title: s.name,
        description: `Provider: ${s.provider}. Benefits: ${s.amount_benefits}`,
        eligibility: s.eligibility,
        tags: s.tags,
        link: `/schemes`
      });
    });

    // 3. Colleges
    colleges.forEach((c: any) => {
      items.push({
        id: c.id,
        type: 'college',
        title: c.name,
        description: `Type: ${c.type}. Courses: ${c.courses_offered.join(', ')}`,
        location: c.district,
        keywords: c.courses_offered,
        link: `/colleges`
      });
    });

    // 4. Polytechnic & ITI
    polyIti.forEach((p: any) => {
      items.push({
        id: p.id,
        type: 'polytechnic_iti',
        title: p.name,
        description: `Type: ${p.type}. Courses/Trades: ${p.courses_offered.join(', ')}`,
        location: p.district,
        keywords: p.courses_offered,
        link: `/polytechnic-iti`
      });
    });

    // 5. Pathways 10th
    pathways10th.forEach((p: any) => {
      items.push({
        id: p.id,
        type: 'pathway_10th',
        title: p.title,
        description: p.description,
        eligibility: p.eligibility,
        keywords: p.career_options,
        link: `/after-10th`
      });
    });

    // 6. Pathways 12th
    pathways12th.forEach((p: any) => {
      items.push({
        id: p.id,
        type: 'pathway_12th',
        title: p.title,
        description: p.description,
        eligibility: p.eligibility,
        keywords: p.career_options,
        link: `/after-12th`
      });
    });

    // 7. Roadmaps
    mockRoadmaps.forEach((r: any) => {
      items.push({
        id: r.id,
        type: 'roadmap',
        title: r.title,
        description: `Category: ${r.category}. Steps: ${r.steps.map((s: any) => s.title).join(' -> ')}`,
        link: `/roadmaps`
      });
    });

    return items;
  } catch (err) {
    console.error('Failed to load search index', err);
    return [];
  }
}

export function searchIndex(items: SearchItem[], query: string): SearchItem[] {
  if (!query.trim()) return [];
  const normalizedQuery = query.toLowerCase().trim();

  return items.filter(item => {
    const inTitle = item.title.toLowerCase().includes(normalizedQuery);
    const inDesc = item.description.toLowerCase().includes(normalizedQuery);
    const inElig = item.eligibility?.toLowerCase().includes(normalizedQuery);
    const inLoc = item.location?.toLowerCase().includes(normalizedQuery);
    const inTags = item.tags?.some(tag => tag.toLowerCase().includes(normalizedQuery));
    const inKeywords = item.keywords?.some(kw => kw.toLowerCase().includes(normalizedQuery));

    return inTitle || inDesc || inElig || inLoc || inTags || inKeywords;
  });
}
