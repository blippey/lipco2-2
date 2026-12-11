import React, { useState, useEffect } from 'react';
import { ArrowRight, Expand, X } from 'lucide-react';
import { COMPANY_ASSETS, type AssetSource } from './assets';
import AssetImage from './AssetImage';

type AssetCategory = 'all' | 'distribution' | 'manufacturing' | 'flex';

interface PortfolioAsset {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly category: Exclude<AssetCategory, 'all'>;
  readonly categoryLabel: string;
  readonly region: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly source: AssetSource;
}

interface PropertiesCarouselProps {
  onSelectPropertyInquiry?: (inquiryContext: string) => void;
}

const PORTFOLIO_ASSETS: readonly PortfolioAsset[] = [
  {
    id: 'asset-01',
    code: 'Asset 01',
    title: 'San Fernando Valley Distribution Facility',
    category: 'distribution',
    categoryLabel: 'Distribution & Logistics',
    region: 'San Fernando Valley, CA',
    summary:
      'High-clearance regional distribution warehouse configured for wholesale fulfillment, combining dock-high and ground-level loading with a dedicated trailer staging apron near the I-5 and SR-118 corridors.',
    highlights: [
      'Dock-high & grade-level loading bays',
      'Wide trailer staging & truck turnaround',
      'Minutes from I-5 & SR-118 interchanges',
    ],
    source: COMPANY_ASSETS.portfolio[0],
  },
  {
    id: 'asset-02',
    code: 'Asset 02',
    title: 'Chatsworth Precision Manufacturing Complex',
    category: 'manufacturing',
    categoryLabel: 'Manufacturing',
    region: 'Chatsworth, CA',
    summary:
      'Heavy-utility West Valley manufacturing plant built for CNC machining, fabrication, and industrial assembly, featuring distributed 3-phase power, M2 zoning, and a fenced rear equipment yard.',
    highlights: [
      'Heavy 3-phase electrical distribution',
      'M2 industrial zoning & fenced yard',
      'Integrated engineering & shop offices',
    ],
    source: COMPANY_ASSETS.portfolio[1],
  },
  {
    id: 'asset-03',
    code: 'Asset 03',
    title: 'Central Los Angeles Infill Logistics Center',
    category: 'distribution',
    categoryLabel: 'Distribution & Logistics',
    region: 'Central Los Angeles, CA',
    summary:
      'Infill last-mile warehousing facility positioned close to downtown Los Angeles and the I-5 / SR-2 corridors, offering clear-span racking capacity, dual roll-up doors, and striped fleet parking.',
    highlights: [
      'Central LA last-mile reach near I-5 & SR-2',
      'Clear-span floorplate for pallet racking',
      'Dual ground-level doors & fleet parking',
    ],
    source: COMPANY_ASSETS.portfolio[2],
  },
  {
    id: 'asset-04',
    code: 'Asset 04',
    title: 'Chatsworth Commercial Flex Industrial Building',
    category: 'flex',
    categoryLabel: 'Flex Industrial',
    region: 'Chatsworth, CA',
    summary:
      'Adaptable flex industrial facility pairing clean rear storage and light assembly bays with climate-controlled front offices, ground-level truck access, and generous visitor and staff parking.',
    highlights: [
      'Balanced office-to-warehouse floorplan',
      'Dedicated staff & customer parking ratio',
      'Grade-level rear loading with HVAC offices',
    ],
    source: COMPANY_ASSETS.portfolio[3],
  },
  {
    id: 'asset-05',
    code: 'Asset 05',
    title: 'Valley Production & Industrial Storage Facility',
    category: 'manufacturing',
    categoryLabel: 'Manufacturing',
    region: 'San Fernando Valley, CA',
    summary:
      'Freestanding industrial production and inventory facility featuring reinforced concrete slabs, drive-through roll-up access, secured perimeter parking, and direct access to I-405.',
    highlights: [
      'Reinforced slab for heavy shop equipment',
      'Drive-through loading & secured parking',
      'Convenient access to I-405 & SR-118',
    ],
    source: COMPANY_ASSETS.portfolio[4],
  },
];

const FILTER_OPTIONS: readonly { value: AssetCategory; label: string }[] = [
  { value: 'all', label: 'All Portfolio Assets' },
  { value: 'distribution', label: 'Distribution & Logistics' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'flex', label: 'Flex Industrial' },
];

const PropertiesCarousel: React.FC<PropertiesCarouselProps> = ({
  onSelectPropertyInquiry,
}) => {
  const [activeFilter, setActiveFilter] = useState<AssetCategory>('all');
  const [selectedAsset, setSelectedAsset] = useState<PortfolioAsset | null>(null);

  useEffect(() => {
    if (!selectedAsset) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedAsset(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedAsset]);

  const visibleAssets =
    activeFilter === 'all'
      ? PORTFOLIO_ASSETS
      : PORTFOLIO_ASSETS.filter((asset) => asset.category === activeFilter);

  const handleRequestSimilar = (asset: PortfolioAsset) => {
    setSelectedAsset(null);
    if (onSelectPropertyInquiry) {
      onSelectPropertyInquiry(
        `${asset.code} — ${asset.title} (${asset.region})`
      );
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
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

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter portfolio by asset category"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start lg:self-end"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setActiveFilter(option.value)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-white text-[#0B192C] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B192C]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Structured Property Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleAssets.map((asset) => (
            <article
              key={asset.id}
              className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-colors duration-150 hover:border-slate-300"
            >
              <button
                type="button"
                onClick={() => setSelectedAsset(asset)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B192C] text-left focus-visible:outline-none"
                aria-label={`Inspect ${asset.title}`}
              >
                <AssetImage
                  source={asset.source}
                  alt={`${asset.title} in ${asset.region}`}
                  fallbackLabel={asset.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#071220]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  aria-hidden="true"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#0B192C]/85 text-white text-xs font-medium px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Inspect</span>
                </span>
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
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

                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {asset.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => handleRequestSimilar(asset)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C81] hover:text-[#0A375E] transition-colors whitespace-nowrap"
                  >
                    <span>Asset Overview</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-slate-400 whitespace-nowrap">
                    Managed Portfolio
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Asset Detail Modal */}
      {selectedAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedAsset.title}
          className="fixed inset-0 z-50 bg-[#071220]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedAsset(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Pinned Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono tabular-nums">{selectedAsset.code}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#0F4C81]">
                  {selectedAsset.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedAsset.region}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAsset(null)}
                aria-label="Close asset detail"
                className="inline-flex items-center justify-center w-9 h-9 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto min-h-0 flex-1">
              <div className="h-52 sm:h-64 md:h-72 w-full bg-[#0B192C] overflow-hidden">
                <AssetImage
                  source={selectedAsset.source}
                  alt={`${selectedAsset.title} in ${selectedAsset.region}`}
                  fallbackLabel={selectedAsset.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B192C] mb-2.5">
                  {selectedAsset.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-5">
                  {selectedAsset.summary}
                </p>

                <div className="border-t border-slate-200 pt-4">
                  <p className="text-xs font-semibold text-slate-500 mb-2.5">
                    Operational Highlights
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-slate-700">
                    {selectedAsset.highlights.map((item) => (
                      <li key={item} className="leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Pinned Footer Actions */}
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleRequestSimilar(selectedAsset)}
                className="inline-flex items-center gap-2 bg-[#0F4C81] hover:bg-[#0A375E] text-white text-sm font-semibold px-6 py-2.5 rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <span>Inquire About Similar Space</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedAsset(null)}
                className="text-sm font-medium text-slate-600 hover:text-slate-900 px-4 py-2 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PropertiesCarousel;