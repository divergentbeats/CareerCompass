import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Compass, Menu, X, Search, ChevronDown } from 'lucide-react';
import { SearchModal } from '../common/SearchModal';

export const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Career Wizard', href: '/wizard', icon: '✦' },
    { name: 'Insights', href: '/dashboard' },
    {
      name: 'After 10th',
      href: '/after-10th',
      children: [
        { name: 'Pathways After 10th', href: '/after-10th' },
        { name: 'Polytechnic & ITI', href: '/polytechnic-iti' },
      ],
    },
    {
      name: 'After 12th',
      href: '/after-12th',
      children: [
        { name: 'Pathways After 12th', href: '/after-12th' },
        { name: 'Career Roadmaps', href: '/roadmaps' },
      ],
    },
    { name: 'Scholarships', href: '/scholarships' },
    { name: 'Govt Schemes', href: '/schemes' },
    { name: 'Colleges', href: '/colleges' },
    { name: 'About', href: '/about' },
  ];

  const isActive = (path: string) => location.pathname === path;
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#F4F2FF' }}>
      <header className="bg-white/90 backdrop-blur-md border-b border-[#E8E4F8] sticky top-0 z-40 shadow-[0_1px_8px_rgba(108,92,231,0.07)]">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full py-3 flex items-center gap-8">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl" style={{ background: 'linear-gradient(135deg,#6C5CE7,#A78BFA)' }}>
                <Compass className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col -gap-0.5">
                <span className="text-base font-bold leading-none" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#6C5CE7' }}>Career<span style={{ color: '#1A1A2E' }}>Compass</span></span>
                <span className="text-[9px] font-semibold tracking-widest uppercase text-[#A78BFA] leading-none mt-0.5">Karnataka NSS Initiative</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:gap-1 flex-1">
              {navigation.map((link) => (
                link.children ? (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(link.name)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        location.pathname.startsWith(link.href)
                          ? 'text-[#6C5CE7] bg-[#F4F2FF]'
                          : 'text-[#4A4A6A] hover:text-[#6C5CE7] hover:bg-[#F4F2FF]'
                      }`}
                    >
                      {link.name}
                      <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                    </button>
                    {openDropdown === link.name && (
                      <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-card border border-[#E8E4F8] py-1.5 z-50">
                        {link.children.map(child => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                              isActive(child.href) ? 'text-[#6C5CE7] bg-[#F4F2FF]' : 'text-[#4A4A6A] hover:text-[#6C5CE7] hover:bg-[#F4F2FF]'
                            }`}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive(link.href)
                        ? 'text-[#6C5CE7] bg-[#F4F2FF] font-semibold'
                        : 'text-[#4A4A6A] hover:text-[#6C5CE7] hover:bg-[#F4F2FF]'
                    }`}
                  >
                    {link.icon && <span className="text-[#6C5CE7] text-xs">{link.icon}</span>}
                    {link.name}
                  </Link>
                )
              ))}
            </div>

            {/* Search + CTA */}
            <div className="hidden lg:flex items-center gap-3 ml-auto">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#E8E4F8] bg-[#F4F2FF] text-[#8B7EC8] hover:border-[#6C5CE7] hover:text-[#6C5CE7] transition-all text-sm font-medium cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Search anything...</span>
                <kbd className="hidden md:inline-flex items-center justify-center bg-white border border-[#E8E4F8] rounded-md px-1.5 py-0.5 text-[10px] font-mono text-[#A78BFA] ml-1">Ctrl K</kbd>
              </button>

              <Link
                to="/wizard"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all"
                style={{ background: 'linear-gradient(135deg,#6C5CE7,#A78BFA)', boxShadow: '0 2px 12px rgba(108,92,231,0.35)' }}
              >
                Explore
              </Link>
            </div>

            {/* Mobile */}
            <div className="flex items-center gap-2 lg:hidden ml-auto">
              <button onClick={() => setIsSearchOpen(true)} className="p-2 text-[#6C5CE7] hover:bg-[#F4F2FF] rounded-lg transition-colors">
                <Search className="h-5 w-5" />
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-[#4A4A6A] hover:bg-[#F4F2FF] rounded-lg transition-colors">
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          {isMenuOpen && (
            <div className="py-4 border-t border-[#E8E4F8] lg:hidden grid grid-cols-2 gap-2 pb-4">
              {navigation.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-sm font-medium p-3 rounded-xl transition-colors ${
                    isActive(link.href) ? 'bg-[#F4F2FF] text-[#6C5CE7] font-semibold' : 'text-[#4A4A6A] hover:bg-[#F4F2FF] hover:text-[#6C5CE7]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          )}
        </nav>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-[#E8E4F8] py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="flex justify-center items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl" style={{ background: 'linear-gradient(135deg,#6C5CE7,#A78BFA)' }}>
              <Compass className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-base font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', color: '#6C5CE7' }}>
              Career<span style={{ color: '#1A1A2E' }}>Compass</span>
            </span>
          </div>

          <p className="text-sm max-w-2xl mx-auto leading-relaxed text-[#8B8BAA]">
            An educational initiative to guide students towards better academic pathways.
            <br />
            <span className="text-xs text-[#B0B0CC] block mt-2">
              Disclaimer: Information is compiled from publicly available educational and government resources. Users should verify critical information through official sources.
            </span>
          </p>

          <div className="flex justify-center gap-6 text-sm font-medium text-[#6C5CE7]">
            <Link to="/about" className="hover:underline">About</Link>
            <Link to="/sources" className="hover:underline">Data Sources</Link>
            <Link to="/dashboard" className="hover:underline">Insights</Link>
          </div>

          <div className="pt-4 text-xs text-[#B0B0CC]">
            © {new Date().getFullYear()} Career Compass · Karnataka NSS Initiative · Educational purposes only.
          </div>
        </div>
      </footer>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
};
