import React from 'react';
import { ArrowRight } from 'lucide-react';

const CAPABILITIES = [
  {
    number: '01',
    title: 'Warehouse & Distribution Leasing',
    scope: 'Logistics & Fulfillment',
    description:
      'Matching regional distributors and logistics operators with functional warehouse facilities across the San Fernando Valley and central Los Angeles corridors.',
  },
  {
    number: '02',
    title: 'Manufacturing Facility Placement',
    scope: 'Industrial Production',
    description:
      'Securing properly zoned manufacturing and light-industrial buildings engineered to support equipment infrastructure, power requirements, and efficient floor workflows.',
  },
  {
    number: '03',
    title: 'Direct Property Operations & Maintenance',
    scope: 'In-House Stewardship',
    description:
      'Hands-on building care led by our Vice President of Operations, delivering preventive maintenance and responsive support directly from ownership.',
  },
  {
    number: '04',
    title: 'Long-Term Lease Advisory & Expansion',
    scope: 'Tenant Continuity',
    description:
      'Straightforward lease structuring, renewal planning, and expansion guidance grounded in more than seven decades of Southern California commercial experience.',
  },
] as const;

const SECTORS_SERVED = [
  'Regional Distribution & Warehousing',
  'Light & Precision Manufacturing',
  'Commercial Storage & Fulfillment',
  'Flex Industrial & Trade Operations',
] as const;

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Marquee Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#0F4C81] mb-3">
              Core Capabilities · Industrial Specialization
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#0B192C] tracking-tight mb-6">
              Specializing in Industrial Leasing
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              The Lippey Company focuses exclusively on industrial leasing and direct property operations, connecting businesses with warehouse, manufacturing, and distribution spaces that support operational efficiency across greater Los Angeles.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed mb-8">
              Our specialized focus ensures every lease negotiation, space evaluation, and ongoing facility request is handled with practical industrial market expertise.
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