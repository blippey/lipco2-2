import React from 'react';
import { Mail } from 'lucide-react';
import { COMPANY_ASSETS } from './assets';
import AssetImage from './AssetImage';

const INSTITUTIONAL_PILLARS = [
  {
    index: '01',
    title: 'Direct Principal Representation',
    description:
      'Decades of Southern California industrial ownership and licensed brokerage experience ensure clear communication, direct decision-making, and lease structures aligned with tenant operations.',
  },
  {
    index: '02',
    title: 'Proactive Facility Stewardship',
    description:
      'Every building in our portfolio is actively maintained with preventive oversight and rapid operational response so businesses stay focused on production and fulfillment.',
  },
  {
    index: '03',
    title: 'Multi-Decade Market Continuity',
    description:
      'Operating continuously since 1947, our deep roots across Chatsworth, the San Fernando Valley, and metro Los Angeles provide dependable stability across every market cycle.',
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
              Company Overview · Established 1947
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#0B192C] tracking-tight mb-6">
              Decades of Trusted Experience in Southern California Real Estate
            </h2>
            <div className="space-y-4 text-base text-slate-600 leading-relaxed max-w-xl">
              <p>
                Since 1947, The Lippey Company has been a pillar in the Southern California commercial and industrial real estate market. Headquartered in Chatsworth, we provide informed market guidance, direct property ownership oversight, and personalized representation.
              </p>
              <p>
                Rather than operating as a high-turnover brokerage, we build enduring tenant relationships grounded in operational reliability, transparent terms, and hands-on stewardship of every industrial facility we represent.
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
                  alt="Mike Hartt, President and CEO of The Lippey Company"
                  variant="portrait"
                  fallbackLabel="Mike Hartt"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-[#0F4C81]">President &amp; CEO</span>
                    <span aria-hidden="true">·</span>
                    <span>Licensed Real Estate Broker</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0B192C] mb-4">
                    Mike Hartt
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    Our President, Mike Hartt, is a licensed California real estate broker with over 40 years of dedicated commercial and industrial market experience.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Under his leadership, The Lippey Company has upheld a reputation for integrity, deep regional market knowledge, and consistently strong results for industrial tenants and partners.
                  </p>
                </div>
                <div className="pt-5 mt-6 border-t border-slate-200 text-xs text-slate-500 tabular-nums">
                  40+ Years Industrial Brokerage Experience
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
                    Bill Hunter serves as the primary point of contact for all tenant needs, meticulously overseeing property maintenance to ensure every facility operates at peak efficiency.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    With a focus on proactive care and rapid response, Bill ensures every business housed across our portfolio thrives without facility disruptions.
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