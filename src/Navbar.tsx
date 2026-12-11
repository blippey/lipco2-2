import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_ASSETS } from './assets';
import AssetImage from './AssetImage';

const NAV_LINKS = [
  { label: 'Properties', href: '#properties' },
  { label: 'Overview', href: '#about' },
  { label: 'Capabilities', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
] as const;

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#0B192C]/96 backdrop-blur-md border-b border-white/10 shadow-sm'
          : 'bg-[#0B192C]/90 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16 md:h-20">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#"
            aria-label="The Lippey Company Home"
            className="flex items-center shrink-0 whitespace-nowrap"
          >
            <AssetImage
              source={COMPANY_ASSETS.logo}
              alt="The Lippey Company"
              variant="logo"
              loading="eager"
              className="h-9 md:h-11 w-auto object-contain"
            />
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-sm font-medium text-slate-200 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-white after:transition-all after:duration-200 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-[#0F4C81] hover:bg-[#165B96] text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Submit Inquiry
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-slate-200 hover:text-white hover:bg-white/10 rounded-md transition-colors duration-150"
          >
            {isOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#0B192C] border-t border-white/10">
          <nav aria-label="Mobile Navigation" className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="py-3 text-base font-medium text-slate-200 hover:text-white border-b border-white/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center w-full bg-[#0F4C81] hover:bg-[#165B96] text-white text-sm font-semibold py-3 px-5 rounded-md transition-colors"
              >
                Submit Inquiry
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;