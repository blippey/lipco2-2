import React from 'react';
import { ArrowRight } from 'lucide-react';

const CAPABILITIES = [
  {
    number: '01',
    title: 'Warehouse & Distribution Leasing',
    scope: 'Logistics & Fulfillment',
    description:
      'Industrial buildings equipped with dock-high and ground-level loading, functional clear heights, dedicated trailer staging, and direct access to the I-5, SR-118, and I-405 corridors.',
  },
  {
    number: '02',
    title: 'Manufacturing & Flex Placement',
    scope: 'Industrial Production',
    description:
      'Facilities configured with heavy 3-phase power infrastructure, M1, M2, and MR1 zoning compliance, and practical office-to-warehouse ratios suited for fabrication, assembly, and technical operations.',
  },
  {
    number: '03',
    title: 'In-House Facility Operations',
    scope: 'Preventive Maintenance',
    description:
      'Scheduled roof, HVAC, and paving maintenance programs paired with direct owner-managed CAM administration and rapid internal dispatch whenever building issues arise.',
  },
  {
    number: '04',
    title: 'Lease Structuring & Tenant Expansion',
    scope: 'Direct Principal Terms',
    description:
      'Direct principal negotiation with transparent NNN and industrial gross lease structures, alongside portfolio expansion options for growing operators seeking larger footprints.',
  },
] as const;

const SECTORS_SERVED = [
  'Regional Distribution & Warehousing',
  'Precision & Light Manufacturing',
  'Commercial Storage & Freight Staging',
  'Flex Industrial & Technical Operations',
] as const;

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Marquee Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#0F4C81] mb-3">
              Core Capabilities · Operational Standards
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#0B192C] tracking-tight mb-6">
              Industrial Leasing &amp; Facility Standards
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              We focus exclusively on industrial properties—matching businesses with spaces evaluated for loading geometry, electrical capacity, zoning utility, and regional freight connectivity.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed mb-8">
              Every lease is backed by direct owner-managed operations, transparent expense accounting, and disciplined preventive maintenance.
            </p>

            {/* Operational Sectors Summary */}
            <div className="border-t border-slate-200 pt-6 mb-8">
              <p className="text-xs font-semibold text-slate-500 mb-3">
                Operational Sectors Supported
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm font-medium text-[#0B192C]">
                {SECTORS_SERVED.map((sector) => (
                  <li key={sector} className="flex items-center gap-2.5">
                    <span className="text-[#0F4C81] font-mono text-xs" aria-hidden="true">
                      —
                    </span>
                    <span>{sector}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F4C81] hover:text-[#0A375E] transition-colors"
            >
              <span>Discuss Your Space Requirements</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Right Structured Capability Matrix */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="divide-y divide-slate-200">
              {CAPABILITIES.map((capability) => (
                <div key={capability.number} className="p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-mono text-sm font-medium text-[#0F4C81] tabular-nums shrink-0">
                        {capability.number}.
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#0B192C]">
                        {capability.title}
                      </h3>
                    </div>
                    <span className="hidden sm:inline text-xs font-medium text-slate-400 shrink-0">
                      {capability.scope}
                    </span>
                  </div>
                  <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed sm:pl-9">
                    {capability.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;