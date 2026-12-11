import React from 'react';
import { COMPANY_ASSETS } from './assets';
import AssetImage from './AssetImage';

const FOOTER_LINKS = [
  { label: 'Featured Property', href: '#properties' },
  { label: 'Company Overview', href: '#about' },
  { label: 'Capabilities', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Submit Inquiry', href: '#contact' },
] as const;

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B192C] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Headquarters */}
          <div className="md:col-span-5">
            <a href="#" aria-label="Back to top" className="inline-block mb-5">
              <AssetImage
                source={COMPANY_ASSETS.logo}
                alt="The Lippey Company"
                variant="logo"
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm mb-4">
              Commercial and industrial real estate specialists serving businesses across the greater Los Angeles basin since 1947.
            </p>
            <p className="text-xs text-slate-400">
              9660 Cozycroft Ave, Chatsworth, CA 91311
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-white mb-4">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-white mb-4">Direct Contacts</p>
            <ul className="space-y-3 text-sm">
              <li>
                <span className="block text-xs text-slate-500">Office Telephone</span>
                <a
                  href="tel:747-202-3500"
                  className="text-slate-200 hover:text-white transition-colors tabular-nums"
                >
                  747-202-3500
                </a>
              </li>
              <li>
                <span className="block text-xs text-slate-500">Leasing &amp; General Inquiries</span>
                <a
                  href="mailto:info@lipco.us"
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  info@lipco.us
                </a>
              </li>
              <li>
                <span className="block text-xs text-slate-500">Operations (Bill Hunter)</span>
                <a
                  href="mailto:whunter@lipco.us?cc=blippey@lipco.us"
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  whunter@lipco.us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p className="tabular-nums">
            &copy; 1947 – {currentYear} The Lippey Company. All Rights Reserved.
          </p>
          <p>Greater Los Angeles Industrial &amp; Commercial Real Estate</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;