import React, { useState, useRef } from 'react';
import { holidayPackages } from '../../data/holidayPackages';
import type { HolidayPackage } from '../../data/holidayPackages';
import { SectionHeading } from '../common/SectionHeading';
import { Badge } from '../common/Badge';
import { MapPin, Clock, ChevronDown, ChevronUp, FileText, ArrowRight } from 'lucide-react';
import { buildHolidayPackageInquiryUrl } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { TourItineraryModal } from './TourItineraryModal';

export const DestinationsSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<HolidayPackage | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const displayedPackages = showAll ? holidayPackages : holidayPackages.slice(0, 6);

  const handleTogglePackages = () => {
    if (showAll && sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    setShowAll((prev) => !prev);
  };

  const handleOpenItinerary = (pkg: HolidayPackage, btn: HTMLButtonElement) => {
    triggerRef.current = btn;
    setSelectedPackage(pkg);
  };

  return (
    <section ref={sectionRef} id="destinations" className="py-16 md:py-24 bg-[#F9F6F0] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badgeText="Holiday Tour Packages"
          title="Explore Our Sikkim & Darjeeling Tour Packages"
          subtitle="Discover carefully curated Himalayan journeys, from short mountain escapes to complete Sikkim, Darjeeling and Kalimpong experiences."
        />

        {/* Packages Grid: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayedPackages.map((pkg: HolidayPackage, index: number) => {
            // Show 6 initially on tablet/desktop, 3 initially on mobile
            const visibilityClass = !showAll && index >= 3 ? 'hidden md:flex' : 'flex';

            return (
              <div
                key={pkg.id}
                className={`${visibilityClass} bg-white rounded-2xl overflow-hidden border border-[#E3DAC9] hover:border-[#22A657] shadow-2xs hover:shadow-xl transition-all duration-300 flex-col h-full group`}
              >
                {pkg.image && (
                  <div className="w-full aspect-video overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={`${pkg.name} — ${pkg.duration}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Top Row: Duration & Package Code */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <Badge variant="gold" size="sm">
                        <Clock className="w-3 h-3 text-[#1F2937]" />
                        {pkg.duration}
                      </Badge>
                      <span className="inline-flex items-center text-[11px] font-bold text-[#596F59] bg-[#F1ECE1] px-2.5 py-0.5 rounded-full border border-[#E3DAC9]">
                        Package {pkg.code}
                      </span>
                    </div>

                    {/* Package Name */}
                    <h3 className="text-lg sm:text-xl font-bold text-[#1F2937] group-hover:text-[#16382C] tracking-tight leading-snug">
                      {pkg.name}
                    </h3>

                    {/* Destinations Covered */}
                    <div className="mt-2.5 flex items-start gap-2 py-2 px-3 rounded-xl bg-[#F9F6F0] border border-[#E3DAC9] text-xs font-medium text-[#1F2937] leading-relaxed">
                      <MapPin className="w-3.5 h-3.5 text-[#D2A14E] shrink-0 mt-0.5" />
                      <span>{pkg.destinationsCovered}</span>
                    </div>

                    {/* Key Sightseeing Highlights */}
                    <div className="mt-4 space-y-2">
                      <span className="text-[10px] font-bold uppercase text-[#1F2937] tracking-wider block">
                        Key Sightseeing Highlights:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {pkg.highlights.map((highlight, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] bg-[#F1ECE1] px-2.5 py-1 rounded-md border border-[#E3DAC9] text-[#4B5563]"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom CTA Area */}
                  <div className="mt-6 pt-4 border-t border-[#E3DAC9] flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                    <button
                      type="button"
                      onClick={(e) => handleOpenItinerary(pkg, e.currentTarget)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#F1ECE1] hover:bg-[#E3DAC9] text-[#16382C] border border-[#E3DAC9] px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#596F59]" />
                      <span>View Itinerary</span>
                    </button>

                    <a
                      href={buildHolidayPackageInquiryUrl(pkg.name, pkg.duration)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#22A657] hover:bg-[#1B8A48] text-white border border-[#1B8A48] px-3.5 py-2.5 rounded-xl text-xs font-bold shadow-2xs hover:shadow-xs transition-all duration-200 active:scale-95 group/btn cursor-pointer"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-white" />
                      <span>WhatsApp Inquiry</span>
                      <ArrowRight className="w-3 h-3 text-white transform group-hover/btn:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Expand / Collapse Toggle Button */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={handleTogglePackages}
            aria-expanded={showAll}
            className="inline-flex items-center justify-center gap-2 bg-[#16382C] hover:bg-[#0F261E] text-[#F9F6F0] border border-[#D2A14E]/60 px-7 py-3 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <span>{showAll ? 'Show Fewer Packages' : `View All ${holidayPackages.length} Packages`}</span>
            {showAll ? (
              <ChevronUp className="w-4 h-4 text-[#D2A14E]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#D2A14E]" />
            )}
          </button>
        </div>
      </div>

      {/* Complete Itinerary Modal */}
      <TourItineraryModal
        pkg={selectedPackage}
        onClose={() => setSelectedPackage(null)}
        triggerRef={triggerRef}
      />
    </section>
  );
};
