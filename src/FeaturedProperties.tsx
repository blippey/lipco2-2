import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Expand, MapPin, MessageSquare, X } from 'lucide-react';
import { COMPANY_ASSETS, type AssetSource } from './assets';
import AssetImage from './AssetImage';

interface FeaturedPropertiesProps {
  onSelectPropertyInquiry?: (inquiryContext: string) => void;
}

interface GalleryItem {
  readonly id: string;
  readonly label: string;
  readonly alt: string;
  readonly source: AssetSource;
}

const PROPERTY_GALLERY: readonly GalleryItem[] = [
  {
    id: 'exterior',
    label: 'Exterior Elevation',
    alt: '1803 N San Fernando Rd industrial property exterior elevation in Los Angeles, CA',
    source: COMPANY_ASSETS.sanFernandoExterior,
  },
  {
    id: 'view-2',
    label: 'Facility View',
    alt: '1803 N San Fernando Rd industrial facility perspective in Los Angeles, CA',
    source: COMPANY_ASSETS.sanFernandoInterior,
  },
];

const PROPERTY_SPECS = [
  { label: 'Offering Status', value: 'Available For Lease' },
  { label: 'Building Area', value: '33,000 sq. ft.' },
  { label: 'Zoning', value: 'MR1-1 Industrial / Commercial' },
  { label: 'Corridor Access', value: 'Central LA · Near I-5 & SR-2' },
  { label: 'Listing Reference', value: 'LoopNet Listing ID: 39147361' },
] as const;

const LOOPNET_URL =
  'https://www.loopnet.com/Listing/1803-N-San-Fernando-Rd-Los-Angeles-CA/39147361/';

const FeaturedProperties: React.FC<FeaturedPropertiesProps> = ({
  onSelectPropertyInquiry,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen]);

  const activePhoto = PROPERTY_GALLERY[activeIndex] ?? PROPERTY_GALLERY[0];

  const handleInquiryClick = () => {
    if (onSelectPropertyInquiry) {
      onSelectPropertyInquiry('1803 N San Fernando Rd, Los Angeles, CA 90065');
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="properties" className="py-20 md:py-28 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F4C81] mb-3">
              Current Availability · Central Los Angeles
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#0B192C] tracking-tight">
              Featured Property For Lease
            </h2>
          </div>
          <p className="text-sm md:text-base text-slate-600 max-w-md leading-relaxed">
            33,000 sq. ft. MR1-1 zoned industrial and commercial facility positioned directly off the I-5 and SR-2 interchange.
          </p>
        </div>

        {/* Structured Property Dossier Card */}
        <article className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Media Column */}
            <div className="lg:col-span-7 flex flex-col bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden bg-[#0B192C] group">
                <AssetImage
                  source={activePhoto.source}
                  alt={activePhoto.alt}
                  fallbackLabel="1803 N San Fernando Rd, Los Angeles"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Inspect full-size property photograph"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-[#0B192C]/85 hover:bg-[#0B192C] text-white text-xs font-medium px-3.5 py-2 rounded-md transition-colors duration-150 backdrop-blur-sm"
                >
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Inspect Photo</span>
                </button>
              </div>

              {/* Dual-Photo Selector Bar */}
              <div className="grid grid-cols-2 divide-x divide-slate-200 bg-white border-t border-slate-200">
                {PROPERTY_GALLERY.map((photo, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isActive}
                      className={`flex items-center gap-3.5 p-4 text-left transition-colors duration-150 ${
                        isActive
                          ? 'bg-slate-50 text-[#0B192C]'
                          : 'bg-white text-slate-500 hover:bg-slate-50/70 hover:text-slate-800'
                      }`}
                    >
                      <div className="w-16 h-11 rounded overflow-hidden shrink-0 border border-slate-200 bg-slate-100">
                        <AssetImage
                          source={photo.source}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-mono text-slate-400 tabular-nums">
                          0{index + 1} / 0{PROPERTY_GALLERY.length}
                        </p>
                        <p className="text-sm font-semibold truncate">
                          {photo.label}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Structured Data & Actions Column */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-3">
                  <span className="text-[#0F4C81] font-semibold">For Lease</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">33,000 sq. ft.</span>
                  <span aria-hidden="true">·</span>
                  <span>MR1-1 Zoning</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B192C] tracking-tight mb-2">
                  1803 N San Fernando Rd
                </h3>

                <p className="inline-flex items-center gap-1.5 text-sm text-slate-600 mb-6">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                  <span>Los Angeles, CA 90065</span>
                </p>

                <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed mb-8">
                  Offering 33,000 sq. ft. under flexible MR1-1 industrial/commercial zoning, this central Los Angeles property delivers high-visibility frontage along N San Fernando Rd with immediate access to the I-5 and SR-2 freeways for regional distribution, warehousing, or light manufacturing.
                </p>

                {/* Structured Key-Value Specification Ledger */}
                <dl className="border-t border-slate-200 divide-y divide-slate-200 mb-8">
                  {PROPERTY_SPECS.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3 flex items-baseline justify-between gap-4 text-sm"
                    >
                      <dt className="text-slate-500 shrink-0">{spec.label}</dt>
                      <dd className="text-slate-900 font-medium text-right tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 pt-2">
                <a
                  href={LOOPNET_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0F4C81] hover:bg-[#0A375E] text-white text-sm font-semibold px-6 py-3 rounded-md transition-colors duration-150 whitespace-nowrap flex-1"
                >
                  <span>View Full Lease Listing</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleInquiryClick}
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#0B192C] border border-slate-300 text-sm font-semibold px-5 py-3 rounded-md transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-slate-500" aria-hidden="true" />
                  <span>Request Details</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Lightbox Modal for High-Resolution Inspection */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="1803 N San Fernando Rd property photography"
          className="fixed inset-0 z-50 bg-[#071220]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col bg-[#0B192C] border border-white/15 rounded-xl overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
              <div>
                <p className="text-sm font-semibold text-white">
                  1803 N San Fernando Rd — {activePhoto.label}
                </p>
                <p className="text-xs text-slate-400">
                  Los Angeles, CA 90065 · 33,000 sq. ft. · MR1-1 Zoning
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close photo preview"
                className="inline-flex items-center justify-center w-10 h-10 text-slate-300 hover:text-white hover:bg-white/10 rounded-md transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 min-h-0 bg-black flex items-center justify-center overflow-hidden">
              <AssetImage
                source={activePhoto.source}
                alt={activePhoto.alt}
                className="w-full h-full max-h-[65vh] object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-white/10 bg-[#071220] shrink-0">
              <div className="flex items-center gap-2">
                {PROPERTY_GALLERY.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      index === activeIndex
                        ? 'bg-[#0F4C81] text-white'
                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {photo.label}
                  </button>
                ))}
              </div>
              <a
                href={LOOPNET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Open on LoopNet</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturedProperties;
