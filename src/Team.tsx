import React from 'react';
import { Mail } from 'lucide-react';
import { COMPANY_ASSETS } from './assets';
import AssetImage from './AssetImage';

const INSTITUTIONAL_PILLARS = [
  {
    index: '01',
    title: 'Direct Owner Decision-Making',
    description:
      'Tenants negotiate directly with company principals rather than working through third-party brokerage layers, enabling fast answers on lease structure, tenant improvements, and occupancy schedules.',
  },
  {
    index: '02',
    title: 'Chatsworth Headquarters & Local Oversight',
    description:
      'Operating from our Chatsworth office keeps ownership close to every building we manage, allowing regular site walks, direct vendor supervision, and immediate operational accountability.',
  },
  {
    index: '03',
    title: 'Long-Term Tenant Retention',
    description:
      'We structure our portfolio around durable tenant relationships—supporting renewals, adjacent space growth, and predictable building operations that keep established businesses in place.',
  },
] as const;

const Team: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Company Overview Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-slate-200">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#0F4C81] mb-3">
              Company Overview · Chatsworth Headquarters
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#0B192C] tracking-tight mb-6">
              A Principal-Owned Industrial Portfolio Built for Tenant Stability
            </h2>
            <div className="space-y-4 text-base text-slate-600 leading-relaxed max-w-xl">
              <p>
                Headquartered in Chatsworth, The Lippey Company owns and manages an industrial and commercial portfolio across greater Los Angeles. Every leasing decision, capital upgrade, and tenant request is handled directly by ownership without third-party brokerage layers or out-of-market asset managers.
              </p>
              <p>
                That principal-owned operating model prioritizes long-term tenant retention—giving industrial operators clear terms, straightforward renewals, and direct access to the decision-makers responsible for their building.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {INSTITUTIONAL_PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-6 flex gap-5">
                  <span className="font-mono text-sm font-medium text-[#0F4C81] tabular-nums pt-0.5 shrink-0">
                    {pillar.index}.
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#0B192C] mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Executive Leadership Block */}
        <div className="pt-20">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#0F4C81] mb-3">
              Executive Leadership
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#0B192C] tracking-tight">
              Principal Accountability &amp; Operations
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Mike Hartt */}
            <article className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch">
              <div className="sm:col-span-5 bg-[#0B192C] min-h-[280px] sm:min-h-full overflow-hidden">
                <AssetImage
                  source={COMPANY_ASSETS.mikeHartt}
                  alt="Mike Hartt, President of The Lippey Company"
                  variant="portrait"
                  fallbackLabel="Mike Hartt"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-[#0F4C81]">President</span>
                    <span aria-hidden="true">·</span>
                    <span>Licensed Real Estate Broker</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B192C] mb-4">
                    Mike Hartt
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    As President and licensed California real estate broker, Mike Hartt leads portfolio strategy, direct lease negotiations, and long-term capital planning across The Lippey Company&apos;s holdings.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    His principal-first approach gives prospective and existing tenants transparent terms, disciplined regional underwriting, and direct executive alignment on every transaction.
                  </p>
                </div>
                <div className="pt-5 mt-6 border-t border-slate-200 text-xs text-slate-500">
                  Principal Brokerage · Leasing &amp; Portfolio Strategy
                </div>
              </div>
            </article>

            {/* Bill Hunter */}
            <article className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch">
              <div className="sm:col-span-5 bg-[#0B192C] min-h-[280px] sm:min-h-full overflow-hidden">
                <AssetImage
                  source={COMPANY_ASSETS.billHunter}
                  alt="Bill Hunter, Vice President of Operations at The Lippey Company"
                  variant="portrait"
                  fallbackLabel="Bill Hunter"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-[#0F4C81]">VP of Operations</span>
                    <span aria-hidden="true">·</span>
                    <span>Tenant &amp; Facility Care</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B192C] mb-4">
                    Bill Hunter
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    Bill Hunter serves as the primary operational point of contact for tenants, overseeing preventive building maintenance, vendor coordination, and site standards across every facility.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    With rapid response times and hands-on oversight, Bill keeps roofs, mechanical systems, and yards performing reliably so tenant businesses operate without disruption.
                  </p>
                </div>
                <div className="pt-5 mt-6 border-t border-slate-200">
                  <a
                    href="mailto:whunter@lipco.us?cc=blippey@lipco.us"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F4C81] hover:text-[#0A375E] transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>whunter@lipco.us</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;