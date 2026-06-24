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
    <div className="min-h-screen flex flex-col bg-slate-50">
      <div className="flex-grow flex flex-col">
        <header className="bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 shadow-sm">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="w-full h-16 flex items-center gap-8">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-2 flex-shrink-0">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600">
                  <Compass className="h-5 w-5 text-white" strokeWidth={2.5} />
                </div>
                <div className="flex flex-col -gap-0.5">
                  <span className="text-base font-extrabold leading-none font-heading text-slate-900">Career<span className="text-indigo-600">Compass</span></span>
                  <span className="text-[9px] font-bold tracking-widest uppercase text-slate-500 leading-none mt-0.5">Karnataka NSS Initiative</span>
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
                        className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                          location.pathname.startsWith(link.href)
                            ? 'text-indigo-600 bg-indigo-50'
                            : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                        }`}
                      >
                        {link.name}
                        <ChevronDown className="w-4 h-4 opacity-60" />
                      </button>
                      {openDropdown === link.name && (
                        <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-card border border-slate-200 py-1.5 z-50">
                          {link.children.map(child => (
                            <Link
                              key={child.href}
                              to={child.href}
                              className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                                isActive(child.href) ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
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
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                        isActive(link.href)
                          ? 'text-indigo-600 bg-indigo-50'
                          : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                      }`}
                    >
                      {link.icon && <span className="text-indigo-600 text-xs">{link.icon}</span>}
                      {link.name}
                    </Link>
                  )
                ))}
              </div>

              {/* Search + CTA */}
              <div className="hidden lg:flex items-center gap-3 ml-auto">
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-500 hover:border-indigo-600 hover:text-indigo-600 transition-all text-sm font-medium shadow-subtle"
                >
                  <Search className="w-4 h-4" />
                  <span>Search anything...</span>
                  <kbd className="hidden md:inline-flex items-center justify-center bg-white border border-slate-200 rounded px-1.5 py-0.5 text-[10px] font-mono text-slate-400 font-bold ml-1">Ctrl K</kbd>
                </button>

                <Link
                  to="/wizard"
                  className="btn-primary"
                >
                  Explore
                </Link>
              </div>

              {/* Mobile */}
              <div className="flex items-center gap-2 lg:hidden ml-auto">
                <button onClick={() => setIsSearchOpen(true)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                  <Search className="h-5 w-5" />
                </button>
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
                  {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
              <div className="py-4 border-t border-slate-200 lg:hidden grid grid-cols-2 gap-2 pb-4">
                {navigation.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-sm font-semibold p-3 rounded-xl transition-colors ${
                      isActive(link.href) ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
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

        <footer className="bg-white border-t border-slate-200 py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <div className="flex justify-center items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600">
                <Compass className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-base font-extrabold font-heading text-slate-900">
                Career<span className="text-indigo-600">Compass</span>
              </span>
            </div>

            <p className="text-sm max-w-prose mx-auto text-slate-500">
              An educational initiative to guide students towards better academic pathways.
              <br />
              <span className="text-xs text-slate-400 block mt-2">
                Disclaimer: Information is compiled from publicly available educational and government resources. Users should verify critical information through official sources.
              </span>
            </p>

            <div className="flex justify-center gap-6 text-sm font-semibold text-indigo-600">
              <Link to="/about" className="hover:underline">About</Link>
              <Link to="/sources" className="hover:underline">Data Sources</Link>
              <Link to="/dashboard" className="hover:underline">Insights</Link>
            </div>

            <div className="pt-4 text-xs text-slate-400 font-medium">
              © {new Date().getFullYear()} Career Compass · Karnataka NSS Initiative · Educational purposes only.
            </div>
          </div>
        </footer>
      </div>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
};
