import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY_ASSETS } from './assets';
import AssetImage from './AssetImage';

const INSTITUTIONAL_METRICS = [
  {
    value: '1947',
    label: 'Year Established',
    detail: 'Southern California industrial market',
  },
  {
    value: '75+ Years',
    label: 'Regional Stewardship',
    detail: 'Long-term commercial & industrial ownership',
  },
  {
    value: '40+ Years',
    label: 'Brokerage Leadership',
    detail: 'Principal-led California real estate guidance',
  },
  {
    value: 'Greater LA',
    label: 'Core Footprint',
    detail: 'San Fernando Valley & Metro corridors',
  },
] as const;

const Hero: React.FC = () => {
  return (
    <section className="relative bg-[#0B192C] text-white pt-20 overflow-hidden">
      {/* Full-bleed Architectural Backdrop with Measured Scrim */}
      <div className="absolute inset-0">
        <AssetImage
          source={COMPANY_ASSETS.heroFacility}
          alt="Industrial warehouse and commercial real estate facility in Los Angeles"
          loading="eager"
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071220]/95 via-[#0B192C]/85 to-[#0B192C]/60"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#071220] via-transparent to-[#071220]/40"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-20 md:pt-28 md:pb-24">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5 text-sm text-slate-300 tracking-wide mb-6">
            <span>The Lippey Company</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span>Greater Los Angeles Industrial Real Estate</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span className="tabular-nums">Est. 1947</span>
          </div>

          <h1 className="font-serif font-semibold text-white tracking-tight leading-[1.08] text-[clamp(2.5rem,4.6vw,4.25rem)] mb-6">
            Principal-Owned Industrial &amp; Commercial Properties
          </h1>

          <p className="text-lg md:text-xl text-slate-200 leading-relaxed max-w-2xl mb-10 font-normal">
            Your dedicated partner for industrial leasing, warehouse facilities, and direct property stewardship across the greater Los Angeles area.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#properties"
              className="inline-flex items-center gap-2.5 bg-[#0F4C81] hover:bg-[#165B96] text-white text-sm font-semibold px-7 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>View Available Property</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white border border-white/25 hover:border-white/50 px-6 py-3.5 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Connect With Leasing</span>
            </a>
          </div>
        </div>
      </div>

      {/* Full-Width Anchored Institutional Metric Strip */}
      <div className="relative border-t border-white/15 bg-[#071220]/75 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {INSTITUTIONAL_METRICS.map((metric) => (
              <div key={metric.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <p className="font-serif text-2xl md:text-3xl font-semibold text-white tabular-nums tracking-tight">
                  {metric.value}
                </p>
                <p className="text-sm font-semibold text-slate-200 mt-1">
                  {metric.label}
                </p>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
