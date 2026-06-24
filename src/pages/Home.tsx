import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen, GraduationCap, Award, Landmark, Building2, Route,
  ArrowRight, ArrowUpRight, Activity, Search, ChevronRight
} from 'lucide-react';

const FloatingCard = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-2xl p-4 shadow-card border border-[#E8E4F8] ${className}`}>
    {children}
  </div>
);

const IconBox = ({
  icon, color, bg
}: { icon: React.ReactNode; color: string; bg: string }) => (
  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
    style={{ background: bg, color }}>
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
      bg: 'rgba(108,92,231,0.12)', color: '#6C5CE7',
    },
    {
      title: 'After 12th',
      desc: 'Discover degree courses and career options',
      href: '/after-12th',
      icon: <GraduationCap className="w-5 h-5" />,
      bg: 'rgba(0,184,169,0.12)', color: '#00B8A9',
    },
    {
      title: 'Scholarships',
      desc: 'Find financial support for your education',
      href: '/scholarships',
      icon: <Award className="w-5 h-5" />,
      bg: 'rgba(233,30,140,0.12)', color: '#E91E8C',
    },
    {
      title: 'Colleges',
      desc: 'Browse colleges and institutions in Karnataka',
      href: '/colleges',
      icon: <Building2 className="w-5 h-5" />,
      bg: 'rgba(74,144,217,0.12)', color: '#4A90D9',
    },
  ];

  return (
    <div style={{ background: '#F4F2FF' }} className="min-h-screen">

      {/* ══ HERO SECTION ══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left: Text */}
          <div>
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-[#D4C8FF] bg-white text-[#6C5CE7] text-xs font-semibold tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6C5CE7]" />
              Karnataka NSS Initiative
            </div>

            <h1
              className="text-4xl md:text-5xl font-extrabold leading-tight mb-5"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', letterSpacing: '-0.03em', color: '#1A1A2E' }}
            >
              Navigate your<br />
              educational{' '}
              <span className="text-gradient">future.</span>
            </h1>

            <p className="text-[#6B6B8A] text-base leading-relaxed mb-8 max-w-[46ch]">
              A centralized, verified registry for Karnataka students to discover structured academic pathways, financial aid, and institutional opportunities after 10th and 12th standards.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Link
                to="/wizard"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all"
                style={{ background: 'linear-gradient(135deg,#6C5CE7,#A78BFA)', boxShadow: '0 4px 20px rgba(108,92,231,0.40)' }}
              >
                Launch Career Wizard <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#4A4A6A] bg-white border border-[#E8E4F8] hover:border-[#6C5CE7] hover:text-[#6C5CE7] transition-all shadow-subtle"
              >
                View Insights <ArrowUpRight className="w-4 h-4 opacity-60" />
              </Link>
            </div>

            <div className="flex items-center gap-3 text-sm text-[#8B8BAA]">
              <div className="flex -space-x-2">
                {['#6C5CE7','#E91E8C','#00B8A9'].map((c, i) => (
                  <div key={i} className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold" style={{ background: c }}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span className="font-medium text-[#6B6B8A]">Trusted by students across Karnataka</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#E8F5E9] text-[#2E7D32] text-xs font-semibold rounded-full border border-[#C8E6C9]">
                ✓ NSS Verified
              </span>
            </div>
          </div>

          {/* Right: Floating Cards Grid */}
          <div className="relative grid grid-cols-2 gap-4">
            {/* Card 1: Career Pathways */}
            <FloatingCard className="col-span-2 flex items-center gap-4">
              <IconBox icon={<BookOpen className="w-5 h-5" />} color="#6C5CE7" bg="rgba(108,92,231,0.12)" />
              <div className="flex-grow">
                <p className="font-bold text-[#1A1A2E] text-sm">Career Pathways</p>
                <p className="text-xs text-[#8B8BAA]">Explore options after 10th & 12th</p>
              </div>
              <div className="flex gap-2">
                <IconBox icon={<GraduationCap className="w-4 h-4" />} color="#E91E8C" bg="rgba(233,30,140,0.12)" />
                <IconBox icon={<Award className="w-4 h-4" />} color="#00B8A9" bg="rgba(0,184,169,0.12)" />
              </div>
            </FloatingCard>

            {/* Card 2: Scholarships */}
            <FloatingCard>
              <div className="flex items-center gap-2 mb-3">
                <IconBox icon={<Award className="w-4 h-4" />} color="#00B8A9" bg="rgba(0,184,169,0.12)" />
                <div>
                  <p className="font-bold text-[#1A1A2E] text-sm">Scholarships</p>
                  <p className="text-[10px] text-[#8B8BAA]">Find financial aid opportunities</p>
                </div>
              </div>
              <p className="text-2xl font-extrabold text-[#6C5CE7]" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                ₹ {stats.scholarships > 0 ? `${stats.scholarships}+` : '85+'}
              </p>
              <p className="text-xs text-[#8B8BAA] mt-0.5">Total Scholarships Available</p>
            </FloatingCard>

            {/* Card 3: Institutions */}
            <FloatingCard>
              <div className="flex items-center gap-2 mb-3">
                <IconBox icon={<Building2 className="w-4 h-4" />} color="#F7B731" bg="rgba(247,183,49,0.12)" />
                <div>
                  <p className="font-bold text-[#1A1A2E] text-sm">Institutions</p>
                  <p className="text-[10px] text-[#8B8BAA]">Discover colleges & institutes</p>
                </div>
              </div>
              <p className="text-2xl font-extrabold text-[#F7B731]" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                {stats.colleges > 0 ? `${stats.colleges}+` : '20+'}
              </p>
              <p className="text-xs text-[#8B8BAA] mt-0.5">Verified Institutions</p>
            </FloatingCard>

            {/* Card 4: Government Schemes */}
            <FloatingCard className="col-span-2">
              <div className="flex items-center gap-3">
                <IconBox icon={<Landmark className="w-5 h-5" />} color="#4A90D9" bg="rgba(74,144,217,0.12)" />
                <div className="flex-grow">
                  <p className="font-bold text-[#1A1A2E] text-sm">Government Schemes</p>
                  <p className="text-xs text-[#8B8BAA]">Explore govt. schemes & benefits</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#4A90D9]" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                    {stats.schemes > 0 ? `${stats.schemes}+` : '15+'}
                  </p>
                  <p className="text-xs text-[#8B8BAA]">Active Schemes</p>
                </div>
              </div>
            </FloatingCard>

            {/* Card 5: Search bar */}
            <div
              className="col-span-2 flex items-center gap-3 bg-white rounded-2xl px-4 py-3 border border-[#E8E4F8] shadow-card cursor-pointer group"
              onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))}
            >
              <Search className="w-4 h-4 text-[#A78BFA]" />
              <span className="flex-grow text-sm text-[#B0B0CC]">Search scholarships, colleges, courses...</span>
              <button
                className="px-4 py-1.5 rounded-lg text-white text-xs font-semibold"
                style={{ background: 'linear-gradient(135deg,#6C5CE7,#A78BFA)' }}
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══ METRICS BAR ══ */}
      <section className="bg-white border-y border-[#E8E4F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-0">
            <div className="flex items-start gap-3 sm:pr-10 sm:border-r border-[#E8E4F8]">
              <Activity className="w-5 h-5 text-[#6C5CE7] mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#6C5CE7]">Indexed Metrics</p>
                <p className="text-xs text-[#8B8BAA]">Live data tracking</p>
                <p className="text-[10px] text-[#B0B0CC]">Updated daily</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:pl-10 w-full">
              {[
                { icon: <Award className="w-5 h-5" />, color: '#6C5CE7', bg: 'rgba(108,92,231,0.1)', val: `${stats.scholarships || 85}+`, label: 'Scholarships' },
                { icon: <Landmark className="w-5 h-5" />, color: '#00B8A9', bg: 'rgba(0,184,169,0.1)', val: `${stats.schemes || 15}+`, label: 'Government Schemes' },
                { icon: <Building2 className="w-5 h-5" />, color: '#F7B731', bg: 'rgba(247,183,49,0.1)', val: `${stats.colleges || 120}+`, label: 'Colleges & Institutes' },
                { icon: <Route className="w-5 h-5" />, color: '#4A90D9', bg: 'rgba(74,144,217,0.1)', val: '50+', label: 'Career Pathways' },
              ].map((m, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: m.bg, color: m.color }}>
                    {m.icon}
                  </div>
                  <div>
                    <p className="text-xl font-extrabold text-[#1A1A2E] leading-tight" style={{ fontFamily: 'Plus Jakarta Sans' }}>{m.val}</p>
                    <p className="text-xs text-[#8B8BAA] font-medium">{m.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ BROWSE BY CATEGORY ══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-extrabold text-[#1A1A2E]" style={{ fontFamily: 'Plus Jakarta Sans' }}>Browse by Category</h2>
            <p className="text-sm text-[#8B8BAA] mt-1">Find the right opportunities for your academic journey</p>
          </div>
          <Link
            to="/dashboard"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[#6C5CE7] hover:underline"
          >
            View All Categories <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat, i) => (
            <Link
              key={i}
              to={cat.href}
              className="group bg-white rounded-2xl p-5 border border-[#E8E4F8] hover:border-[#6C5CE7] hover:shadow-elevated transition-all duration-200 flex items-start justify-between"
            >
              <div className="flex items-start gap-3 flex-grow">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                  style={{ background: cat.bg, color: cat.color }}>
                  {cat.icon}
                </div>
                <div>
                  <p className="font-bold text-[#1A1A2E] text-sm mb-1">{cat.title}</p>
                  <p className="text-xs text-[#8B8BAA] leading-relaxed">{cat.desc}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#C8C0E8] group-hover:text-[#6C5CE7] group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-1" />
            </Link>
          ))}
        </div>
      </section>

      {/* ══ CTA SECTION ══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div
          className="relative overflow-hidden rounded-3xl p-10 md:p-14 text-center"
          style={{ background: 'linear-gradient(135deg, #6C5CE7 0%, #A78BFA 50%, #E91E8C 100%)' }}
        >
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)', transform: 'translate(30%,-30%)' }} />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)', transform: 'translate(-30%,30%)' }} />

          <div className="relative z-10">
            <p className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-3">Career Evaluation Engine</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4" style={{ fontFamily: 'Plus Jakarta Sans' }}>
              Uncertain of your next step?
            </h2>
            <p className="text-white/80 text-base mb-8 max-w-xl mx-auto leading-relaxed">
              Our rules-based decision engine maps your qualifications and interests to concrete academic roadmaps in under 2 minutes.
            </p>
            <Link
              to="/wizard"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white rounded-xl text-sm font-bold text-[#6C5CE7] hover:bg-[#F4F2FF] transition-all shadow-lg"
            >
              Start Evaluation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
