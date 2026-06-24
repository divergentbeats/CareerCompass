import React, { useState, useEffect } from 'react';
import { Award, Landmark, Building2, Wrench, GraduationCap, Users, BookOpen, BarChart3, TrendingUp, ShieldAlert } from 'lucide-react';

interface MetricStats {
  scholarships: number;
  colleges: number;
  polytechnics: number;
  itis: number;
  schemes: number;
}

interface CategoryCount {
  name: string;
  count: number;
  percentage: number;
  color: string;
}

interface CityCount {
  name: string;
  count: number;
  percentage: number;
}

interface TypeCount {
  govt: number;
  private: number;
}

export const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<MetricStats>({ scholarships: 0, colleges: 0, polytechnics: 0, itis: 0, schemes: 0 });
  const [scholarshipCats, setScholarshipCats] = useState<CategoryCount[]>([]);
  const [cityDist, setCityDist] = useState<CityCount[]>([]);
  const [instTypes, setInstTypes] = useState<TypeCount>({ govt: 0, private: 0 });
  const [pathDist, setPathDist] = useState<CategoryCount[]>([]);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch('/data/scholarships.json').then(res => res.json()).catch(() => []),
      fetch('/data/colleges.json').then(res => res.json()).catch(() => []),
      fetch('/data/polytechnic-iti.json').then(res => res.json()).catch(() => []),
      fetch('/data/schemes.json').then(res => res.json()).catch(() => [])
    ]).then(([scholarships, colleges, polyIti, schemes]) => {
      const totalScholarships = scholarships.length;
      const totalColleges = colleges.length;
      
      const polytechnicsList = polyIti.filter((item: any) => item.id.startsWith('poly-'));
      const itisList = polyIti.filter((item: any) => item.id.startsWith('iti-'));
      
      const totalPoly = polytechnicsList.length;
      const totalItis = itisList.length;
      const totalSchemes = schemes.length;

      setStats({
        scholarships: totalScholarships,
        colleges: totalColleges,
        polytechnics: totalPoly,
        itis: totalItis,
        schemes: totalSchemes
      });

      const categoriesMap: Record<string, number> = {};
      scholarships.forEach((s: any) => {
        const cat = s.category || 'General';
        categoriesMap[cat] = (categoriesMap[cat] || 0) + 1;
      });

      const colorsMap: Record<string, string> = {
        'Merit': 'bg-black',
        'Minority': 'bg-gray-800',
        'General': 'bg-gray-600',
        'Disability': 'bg-gray-400',
        'Sports': 'bg-gray-300'
      };

      const schCats: CategoryCount[] = Object.keys(categoriesMap).map(key => ({
        name: key,
        count: categoriesMap[key],
        percentage: Math.round((categoriesMap[key] / totalScholarships) * 100),
        color: colorsMap[key] || 'bg-gray-500'
      }));
      setScholarshipCats(schCats);

      const citiesMap: Record<string, number> = {};
      colleges.forEach((c: any) => {
        const city = c.district || 'Other';
        citiesMap[city] = (citiesMap[city] || 0) + 1;
      });
      polyIti.forEach((pi: any) => {
        const city = pi.district || 'Other';
        citiesMap[city] = (citiesMap[city] || 0) + 1;
      });

      const totalInsts = totalColleges + polyIti.length;

      const sortedCities: CityCount[] = Object.keys(citiesMap)
        .map(key => ({
          name: key,
          count: citiesMap[key],
          percentage: Math.round((citiesMap[key] / totalInsts) * 100)
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);
      setCityDist(sortedCities);

      let govtCount = 0;
      let privateCount = 0;

      colleges.forEach((c: any) => {
        if (c.type?.toLowerCase().includes('govt') || c.type === 'Government') {
          govtCount++;
        } else {
          privateCount++;
        }
      });
      polyIti.forEach((pi: any) => {
        if (pi.type?.toLowerCase().includes('govt') || pi.type === 'Govt') {
          govtCount++;
        } else {
          privateCount++;
        }
      });

      setInstTypes({ govt: govtCount, private: privateCount });

      const pathsMap = {
        'PUC Science / Engineering': 0,
        'PUC Commerce / B.Com': 0,
        'PUC Arts / Humanities': 0,
        'Technical Polytechnic': 0,
        'Skilled ITI Trades': 0
      };

      colleges.forEach((c: any) => {
        c.courses_offered?.forEach((course: string) => {
          const lCourse = course.toLowerCase();
          if (lCourse.includes('computer') || lCourse.includes('engineering') || lCourse.includes('science')) {
            pathsMap['PUC Science / Engineering'] += 1;
          } else if (lCourse.includes('commerce') || lCourse.includes('b.com') || lCourse.includes('business')) {
            pathsMap['PUC Commerce / B.Com'] += 1;
          } else if (lCourse.includes('arts') || lCourse.includes('journalism') || lCourse.includes('literature')) {
            pathsMap['PUC Arts / Humanities'] += 1;
          }
        });
      });

      pathsMap['Technical Polytechnic'] += totalPoly * 2;
      pathsMap['Skilled ITI Trades'] += totalItis * 2;

      const totalPathWeights = Object.values(pathsMap).reduce((a, b) => a + b, 0);

      const computedPaths = Object.keys(pathsMap).map((key, idx) => {
        const colors = ['bg-black', 'bg-gray-800', 'bg-gray-600', 'bg-gray-400', 'bg-gray-300'];
        const val = pathsMap[key as keyof typeof pathsMap];
        return {
          name: key,
          count: val,
          percentage: totalPathWeights ? Math.round((val / totalPathWeights) * 100) : 0,
          color: colors[idx]
        };
      }).sort((a, b) => b.count - a.count);

      setPathDist(computedPaths);
      setLoading(false);
    });
  }, []);

  const totalTypes = instTypes.govt + instTypes.private;
  const govtPct = totalTypes ? Math.round((instTypes.govt / totalTypes) * 100) : 0;
  const privatePct = totalTypes ? Math.round((instTypes.private / totalTypes) * 100) : 0;

  return (
    <div className="bg-[#fafafa] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 flex items-center gap-4">
          <div className="w-10 h-10 bg-black text-white rounded-md flex items-center justify-center shadow-subtle">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1>
              Educational Insights
            </h1>
            <p className="text-gray-500 text-sm mt-1 leading-relaxed">
              Derived statistics and visual breakdowns from Karnataka's scholarship, college, and ITI datasets.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-black"></div>
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in">
            
            {/* Metrics cards grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              
              {/* Card 1 */}
              <div className="bg-white p-5 rounded-lg border border-soft shadow-subtle flex flex-col justify-between hover-card">
                <div className="w-8 h-8 border border-soft rounded flex items-center justify-center text-black mb-4">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-black tracking-tight">{stats.scholarships}</span>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase tracking-wider mt-1">Scholarships</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-5 rounded-lg border border-soft shadow-subtle flex flex-col justify-between hover-card">
                <div className="w-8 h-8 border border-soft rounded flex items-center justify-center text-black mb-4">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-black tracking-tight">{stats.colleges}</span>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase tracking-wider mt-1">Colleges</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white p-5 rounded-lg border border-soft shadow-subtle flex flex-col justify-between hover-card">
                <div className="w-8 h-8 border border-soft rounded flex items-center justify-center text-black mb-4">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-black tracking-tight">{stats.polytechnics}</span>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase tracking-wider mt-1">Polytechnics</span>
                </div>
              </div>

              {/* Card 4 */}
              <div className="bg-white p-5 rounded-lg border border-soft shadow-subtle flex flex-col justify-between hover-card">
                <div className="w-8 h-8 border border-soft rounded flex items-center justify-center text-black mb-4">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-black tracking-tight">{stats.itis}</span>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase tracking-wider mt-1">ITI Trades</span>
                </div>
              </div>

              {/* Card 5 */}
              <div className="bg-white p-5 rounded-lg border border-soft shadow-subtle flex flex-col justify-between hover-card col-span-2 md:col-span-1">
                <div className="w-8 h-8 border border-soft rounded flex items-center justify-center text-black mb-4">
                  <Landmark className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-black tracking-tight">{stats.schemes}</span>
                  <span className="text-[10px] text-gray-500 font-bold block uppercase tracking-wider mt-1">Govt Schemes</span>
                </div>
              </div>

            </div>

            {/* Visualizations row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Donut Segment: Institution Types (Govt vs Private) */}
              <div className="bg-white rounded-lg border border-soft p-6 shadow-subtle">
                <h3 className="text-sm font-bold text-black mb-6 flex items-center gap-2 uppercase tracking-wider">
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                  Institution Affiliation
                </h3>

                <div className="space-y-6">
                  {/* Visual segment bar */}
                  <div className="w-full h-6 rounded overflow-hidden flex border border-soft bg-gray-100">
                    <div 
                      className="bg-black flex items-center justify-center text-white text-[10px] font-bold transition-all" 
                      style={{ width: `${govtPct}%` }}
                      title={`Government: ${instTypes.govt}`}
                    >
                      {govtPct > 15 && `${govtPct}%`}
                    </div>
                    <div 
                      className="bg-gray-300 flex items-center justify-center text-black text-[10px] font-bold transition-all" 
                      style={{ width: `${privatePct}%` }}
                      title={`Private: ${instTypes.private}`}
                    >
                      {privatePct > 15 && `${privatePct}%`}
                    </div>
                  </div>

                  {/* Legends and counts */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-[#fafafa] p-4 rounded-md border border-soft flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                          <span className="w-2 h-2 bg-black rounded-sm" />
                          Government
                        </div>
                        <span className="text-xl font-bold text-black mt-1 block">{instTypes.govt}</span>
                      </div>
                    </div>

                    <div className="bg-[#fafafa] p-4 rounded-md border border-soft flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                          <span className="w-2 h-2 bg-gray-300 rounded-sm" />
                          Private / Aided
                        </div>
                        <span className="text-xl font-bold text-black mt-1 block">{instTypes.private}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bar list: College/Inst Distribution by City */}
              <div className="bg-white rounded-lg border border-soft p-6 shadow-subtle">
                <h3 className="text-sm font-bold text-black mb-6 flex items-center gap-2 uppercase tracking-wider">
                  <Building2 className="w-4 h-4 text-gray-400" />
                  Institute Hubs
                </h3>
                <div className="space-y-5">
                  {cityDist.map((city, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-semibold">
                        <span className="text-black">{city.name}</span>
                        <span className="text-gray-500">{city.count} ({city.percentage}%)</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded h-1.5 overflow-hidden">
                        <div 
                          className="bg-black h-full rounded transition-all duration-500"
                          style={{ width: `${city.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Visualizations row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Bar list: Scholarship Categories */}
              <div className="bg-white rounded-lg border border-soft p-6 shadow-subtle">
                <h3 className="text-sm font-bold text-black mb-6 flex items-center gap-2 uppercase tracking-wider">
                  <Award className="w-4 h-4 text-gray-400" />
                  Scholarship Allocation
                </h3>
                <div className="space-y-5">
                  {scholarshipCats.map((cat, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-semibold">
                        <span className="text-black">{cat.name}</span>
                        <span className="text-gray-500">{cat.count} ({cat.percentage}%)</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded h-1.5 overflow-hidden">
                        <div 
                          className={`${cat.color} h-full rounded transition-all duration-500`}
                          style={{ width: `${cat.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bar list: Education Path Distribution */}
              <div className="bg-white rounded-lg border border-soft p-6 shadow-subtle">
                <h3 className="text-sm font-bold text-black mb-6 flex items-center gap-2 uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4 text-gray-400" />
                  Pathway Interest Matrix
                </h3>
                <div className="space-y-5">
                  {pathDist.map((path, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between items-center text-xs font-semibold">
                        <span className="text-black">{path.name}</span>
                        <span className="text-gray-500">{path.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded h-1.5 overflow-hidden">
                        <div 
                          className={`${path.color} h-full rounded transition-all duration-500`}
                          style={{ width: `${path.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
