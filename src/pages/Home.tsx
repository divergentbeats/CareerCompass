import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen, GraduationCap, Award, Landmark, Building2, Route,
  ArrowRight, ArrowUpRight, Activity, Search, ChevronRight
} from 'lucide-react';

const FloatingCard = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-2xl p-4 shadow-card border border-slate-200 ${className}`}>
    {children}
  </div>
);

const IconBox = ({ icon, colorClass, bgClass }: { icon: React.ReactNode; colorClass: string; bgClass: string }) => (
  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${bgClass} ${colorClass}`}>
    {icon}
  </div>
);

export const Home = () => {
  const [stats, setStats] = useState({ scholarships: 0, schemes: 0, colleges: 0, pathways: 0 });

  useEffect(() => {
    Promise.all([
      fetch('/data/scholarships.json').then(r => r.json()),
      fetch('/data/schemes.json').then(r => r.json()),
      fetch('/data/colleges.json').then(r => r.json()),
    ]).then(([scholarships, schemes, colleges]) => {
      setStats({
        scholarships: scholarships.length,
        schemes: schemes.length,
        colleges: colleges.length,
        pathways: 50,
      });
    }).catch(console.error);
  }, []);

  const categories = [
    {
      title: 'After 10th',
      desc: 'Explore courses and pathways after 10th standard',
      href: '/after-10th',
      icon: <BookOpen className="w-5 h-5" />,
      colorClass: 'text-pathways', bgClass: 'bg-pathways-soft',
    },
    {
      title: 'After 12th',
      desc: 'Discover degree courses and career options',
      href: '/after-12th',
      icon: <GraduationCap className="w-5 h-5" />,
      colorClass: 'text-pathways', bgClass: 'bg-pathways-soft',
    },
    {
      title: 'Scholarships',
      desc: 'Find financial support for your education',
      href: '/scholarships',
      icon: <Award className="w-5 h-5" />,
      colorClass: 'text-scholarships', bgClass: 'bg-scholarships-soft',
    },
    {
      title: 'Colleges',
      desc: 'Browse colleges and institutions in Karnataka',
      href: '/colleges',
      icon: <Building2 className="w-5 h-5" />,
      colorClass: 'text-institutions', bgClass: 'bg-institutions-soft',
    },
  ];

  return (
    <div className="min-h-screen">

      {/* ══ HERO SECTION ══ */}
      <section className="section-spacing max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left: Text */}
          <div>
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-indigo-200 bg-indigo-50 text-indigo-700 text-xs font-bold tracking-wide uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              Karnataka NSS Initiative
            </div>

            <h1>
              Navigate your<br />
              educational{' '}
              <span className="text-gradient">future.</span>
            </h1>

            <p className="mb-8">
              A centralized, verified registry for Karnataka students to discover structured academic pathways, financial aid, and institutional opportunities after 10th and 12th standards.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link to="/wizard" className="btn-primary px-8 py-3.5 text-base">
                Launch Career Wizard <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link to="/dashboard" className="btn-secondary px-8 py-3.5 text-base">
                View Insights <ArrowUpRight className="w-4 h-4 opacity-60" />
              </Link>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold bg-indigo-600">A</div>
                <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold bg-scholarships">B</div>
                <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold bg-institutions">C</div>
              </div>
              <span className="font-medium text-slate-600">Trusted by students across Karnataka</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-200 uppercase tracking-wider">
                ✓ Verified
              </span>
            </div>
          </div>

          {/* Right: Floating Cards Grid */}
          <div className="relative grid grid-cols-2 gap-4">
            {/* Card 1: Career Pathways */}
            <FloatingCard className="col-span-2 flex items-center gap-4">
              <IconBox icon={<BookOpen className="w-5 h-5" />} colorClass="text-pathways" bgClass="bg-pathways-soft" />
              <div className="flex-grow">
                <h4 className="text-sm mb-0">Career Pathways</h4>
                <p className="text-xs text-slate-500">Explore options after 10th & 12th</p>
              </div>
              <div className="flex gap-2">
                <IconBox icon={<GraduationCap className="w-4 h-4" />} colorClass="text-pathways" bgClass="bg-pathways-soft" />
                <IconBox icon={<Route className="w-4 h-4" />} colorClass="text-pathways" bgClass="bg-pathways-soft" />
              </div>
            </FloatingCard>

            {/* Card 2: Scholarships */}
            <FloatingCard>
              <div className="flex items-center gap-2 mb-3">
                <IconBox icon={<Award className="w-4 h-4" />} colorClass="text-scholarships" bgClass="bg-scholarships-soft" />
                <div>
                  <h4 className="text-sm mb-0">Scholarships</h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Financial Aid</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-scholarships font-heading">
                {stats.scholarships > 0 ? `${stats.scholarships}+` : '85+'}
              </p>
              <p className="text-xs text-slate-500 mt-1 font-medium">Available Programs</p>
            </FloatingCard>

            {/* Card 3: Institutions */}
            <FloatingCard>
              <div className="flex items-center gap-2 mb-3">
                <IconBox icon={<Building2 className="w-4 h-4" />} colorClass="text-institutions" bgClass="bg-institutions-soft" />
                <div>
                  <h4 className="text-sm mb-0">Institutions</h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Colleges & ITIs</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-institutions font-heading">
                {stats.colleges > 0 ? `${stats.colleges}+` : '120+'}
              </p>
              <p className="text-xs text-slate-500 mt-1 font-medium">Verified Institutions</p>
            </FloatingCard>

            {/* Card 4: Government Schemes */}
            <FloatingCard className="col-span-2">
              <div className="flex items-center gap-3">
                <IconBox icon={<Landmark className="w-5 h-5" />} colorClass="text-schemes" bgClass="bg-schemes-soft" />
                <div className="flex-grow">
                  <h4 className="text-sm mb-0">Government Schemes</h4>
                  <p className="text-xs text-slate-500">Explore govt. schemes & benefits</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-schemes font-heading">
                    {stats.schemes > 0 ? `${stats.schemes}+` : '15+'}
                  </p>
                  <p className="text-xs text-slate-500 font-medium">Active Schemes</p>
                </div>
              </div>
            </FloatingCard>


          </div>
        </div>
      </section>

      {/* ══ METRICS BAR ══ */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-0">
            <div className="flex items-start gap-3 lg:pr-10 lg:border-r border-slate-200 min-w-max">
              <Activity className="w-5 h-5 text-indigo-600 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-0.5">Indexed Metrics</p>
                <p className="text-sm font-medium text-slate-600">Live data tracking</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:pl-10 w-full">
              {[
                { icon: <Award className="w-5 h-5" />, colorClass: 'text-scholarships', bgClass: 'bg-scholarships-soft', val: `${stats.scholarships || 85}+`, label: 'Scholarships' },
                { icon: <Landmark className="w-5 h-5" />, colorClass: 'text-schemes', bgClass: 'bg-schemes-soft', val: `${stats.schemes || 15}+`, label: 'Govt Schemes' },
                { icon: <Building2 className="w-5 h-5" />, colorClass: 'text-institutions', bgClass: 'bg-institutions-soft', val: `${stats.colleges || 120}+`, label: 'Institutions' },
                { icon: <Route className="w-5 h-5" />, colorClass: 'text-pathways', bgClass: 'bg-pathways-soft', val: '50+', label: 'Career Pathways' },
              ].map((m, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${m.bgClass} ${m.colorClass}`}>
                    {m.icon}
                  </div>
                  <div>
                    <h3 className="text-xl mb-0">{m.val}</h3>
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{m.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ BROWSE BY CATEGORY ══ */}
      <section className="section-spacing max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2>Browse by Category</h2>
            <p>Find the right opportunities for your academic journey</p>
          </div>
          <Link
            to="/dashboard"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            View All Categories <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <Link
              key={i}
              to={cat.href}
              className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-indigo-600 shadow-sm hover:shadow-elevated transition-all duration-300 flex flex-col items-start justify-between min-h-[200px]"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 mb-6 ${cat.bgClass} ${cat.colorClass}`}>
                {cat.icon}
              </div>
              <div className="w-full">
                <h4 className="text-lg mb-2">{cat.title}</h4>
                <p className="text-sm mb-4 line-clamp-2">{cat.desc}</p>
                <div className="flex items-center text-sm font-bold text-indigo-600 group-hover:text-indigo-700">
                  Explore <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ══ CTA SECTION ══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="relative overflow-hidden rounded-3xl p-12 lg:p-16 text-center bg-indigo-600 shadow-elevated">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />

          <div className="relative z-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
              Career Evaluation Engine
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-6 font-heading">
              Uncertain of your next step?
            </h2>
            <p className="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Our rules-based decision engine maps your qualifications and interests to concrete academic roadmaps in under 2 minutes.
            </p>
            <Link
              to="/wizard"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 hover:bg-slate-50 rounded-xl text-base font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Start Evaluation <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
