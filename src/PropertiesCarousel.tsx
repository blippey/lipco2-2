import React from 'react';
import { COMPANY_ASSETS, type AssetSource } from './assets';
import AssetImage from './AssetImage';

interface PortfolioAsset {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly categoryLabel: string;
  readonly region: string;
  readonly summary: string;
  readonly source: AssetSource;
}

const PORTFOLIO_ASSETS: readonly PortfolioAsset[] = [
  {
    id: 'asset-01',
    code: 'Asset 01',
    title: 'Central Los Angeles Distribution Facility',
    categoryLabel: 'Distribution & Logistics',
    region: 'Central Los Angeles, CA',
    summary:
      'High-clearance regional distribution warehouse configured for wholesale fulfillment, combining dock-high and ground-level loading with a dedicated trailer staging apron near the I-5 and SR-2 corridors.',
    source: COMPANY_ASSETS.portfolio[0],
  },
  {
    id: 'asset-02',
    code: 'Asset 02',
    title: 'Chatsworth Precision Manufacturing Complex',
    categoryLabel: 'Manufacturing',
    region: 'Chatsworth, CA',
    summary:
      'Heavy-utility West Valley manufacturing plant built for CNC machining, fabrication, and industrial assembly, featuring distributed 3-phase power, M2 zoning, and a fenced rear equipment yard.',
    source: COMPANY_ASSETS.portfolio[1],
  },
  {
    id: 'asset-03',
    code: 'Asset 03',
    title: 'Chatsworth Clear-Span Commercial Facility',
    categoryLabel: 'Distribution & Logistics',
    region: 'Chatsworth, CA',
    summary:
      'High-utility West Valley industrial building positioned in the Chatsworth business corridor near SR-118, offering clear-span floorplate flexibility, dual ground-level roll-up doors, and abundant striped parking.',
    source: COMPANY_ASSETS.portfolio[2],
  },
  {
    id: 'asset-04',
    code: 'Asset 04',
    title: 'Chatsworth Commercial Flex Industrial Building',
    categoryLabel: 'Flex Industrial',
    region: 'Chatsworth, CA',
    summary:
      'Adaptable flex industrial facility pairing clean rear storage and light assembly bays with climate-controlled front offices, ground-level truck access, and generous visitor and staff parking.',
    source: COMPANY_ASSETS.portfolio[3],
  },
  {
    id: 'asset-05',
    code: 'Asset 05',
    title: 'Central Los Angeles Production & Industrial Facility',
    categoryLabel: 'Manufacturing',
    region: 'Central Los Angeles, CA',
    summary:
      'Freestanding industrial production and studio-grade facility along the Northeast / Central Los Angeles corridor, featuring reinforced concrete slabs, drive-through roll-up access, secured perimeter parking, and immediate access to I-5 and SR-2.',
    source: COMPANY_ASSETS.portfolio[4],
  },
];

const PropertiesCarousel: React.FC = () => {
  return (
    <section id="portfolio" className="py-20 md:py-28 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#0F4C81] mb-3">
            Representative Portfolio · Managed Industrial Assets
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#0B192C] tracking-tight mb-4">
            Our Industrial Portfolio
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Selected warehouse, manufacturing, and flex industrial properties across Chatsworth, the San Fernando Valley, and Central Los Angeles.
          </p>
        </div>

        {/* Structured Property Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_ASSETS.map((asset) => (
            <article
              key={asset.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B192C]">
                <AssetImage
                  source={asset.source}
                  alt={`${asset.title} in ${asset.region}`}
                  fallbackLabel={asset.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2.5">
                  <span className="font-mono tabular-nums text-slate-400">
                    {asset.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#0F4C81]">
                    {asset.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{asset.region}</span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#0B192C] leading-snug mb-3">
                  {asset.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {asset.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertiesCarousel;