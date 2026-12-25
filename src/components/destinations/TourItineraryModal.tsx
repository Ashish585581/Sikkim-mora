import React, { useEffect, useRef } from 'react';
import { X, Clock, MapPin, Moon, AlertTriangle, CalendarDays } from 'lucide-react';
import type { HolidayPackage } from '../../data/holidayPackages';
import { buildHolidayPackageInquiryUrl } from '../../utils/whatsapp';
import { Badge } from '../common/Badge';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

interface TourItineraryModalProps {
  pkg: HolidayPackage | null;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export const TourItineraryModal: React.FC<TourItineraryModalProps> = ({
  pkg,
  onClose,
  triggerRef
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pkg) return;

    const previousOverflow = document.body.style.overflow;
    const triggerEl = triggerRef?.current;
    document.body.style.overflow = 'hidden';

    // Focus the close button for immediate keyboard accessibility
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      triggerEl?.focus();
    };
  }, [pkg, onClose, triggerRef]);

  if (!pkg) return null;

  const titleId = `itinerary-modal-title-${pkg.id}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Card */}
      <div
        ref={dialogRef}
        className="relative w-full max-w-2xl bg-[#F9F6F0] rounded-2xl shadow-2xl border border-[#E3DAC9] overflow-hidden z-10 max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200"
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#E3DAC9] bg-[#16382C] text-[#F9F6F0]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="gold" size="sm">
                <Clock className="w-3 h-3 text-[#1F2937]" />
                {pkg.duration}
              </Badge>
              <span className="text-[11px] font-semibold text-[#F5E8D0]/85 uppercase tracking-wider">
                Package {pkg.code} • Complete Itinerary
              </span>
            </div>
            <h3
              id={titleId}
              className="text-xl sm:text-2xl font-bold text-[#F9F6F0] tracking-tight leading-snug"
            >
              {pkg.name}
            </h3>
            <p className="mt-1.5 flex items-start gap-1.5 text-xs text-[#F5E8D0]/90 leading-relaxed">
              <MapPin className="w-3.5 h-3.5 text-[#D2A14E] shrink-0 mt-0.5" />
              <span>{pkg.destinationsCovered}</span>
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#F5E8D0] hover:text-[#16382C] hover:bg-[#D2A14E] transition-colors cursor-pointer shrink-0 focus:outline-none focus:ring-2 focus:ring-[#D2A14E]"
            aria-label="Close itinerary modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5 flex-1">
          {/* Day-by-Day Itinerary */}
          <div>
            <h4 className="text-xs font-bold text-[#1F2937] uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <CalendarDays className="w-4 h-4 text-[#596F59]" />
              Day-by-Day Itinerary
            </h4>

            <div className="space-y-3">
              {pkg.itinerary.map((day) => (
                <div
                  key={day.day}
                  className="bg-white rounded-xl p-4 border border-[#E3DAC9] shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#596F59] text-white text-[11px] font-bold shrink-0">
                        Day {day.day}
                      </span>
                      {day.title && (
                        <span className="text-sm font-bold text-[#1F2937] leading-snug">
                          {day.title}
                        </span>
                      )}
                    </div>

                    {day.overnight && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#16382C] bg-[#F5E8D0] border border-[#D2A14E]/50 px-2.5 py-0.5 rounded-full">
                        <Moon className="w-3 h-3 text-[#16382C]" />
                        Overnight: {day.overnight}
                      </span>
                    )}
                  </div>

                  {day.route && (
                    <p className="text-xs sm:text-sm font-medium text-[#1F2937] mt-1">
                      {day.route}
                    </p>
                  )}

                  {day.summary && (
                    <p className="text-xs text-[#4B5563] mt-1.5 font-medium">
                      {day.summary}
                    </p>
                  )}

                  {day.activities.length > 0 && (
                    <ul className="mt-2 space-y-1.5">
                      {day.activities.map((activity, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-[#4B5563] leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D2A14E] shrink-0 mt-1.5" />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {day.sections && day.sections.length > 0 && (
                    <div className="mt-2.5 space-y-2.5">
                      {day.sections.map((section, sIdx) => (
                        <div key={sIdx}>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#596F59] block mb-1">
                            {section.label}:
                          </span>
                          <ul className="space-y-1">
                            {section.items.map((item, iIdx) => (
                              <li
                                key={iIdx}
                                className="flex items-start gap-2 text-xs text-[#4B5563] leading-relaxed"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#D2A14E] shrink-0 mt-1.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {day.note && (
                    <p className="mt-2.5 text-[11px] text-[#4B5563] bg-[#F9F6F0] border border-[#E3DAC9] rounded-lg px-3 py-2 leading-relaxed">
                      {day.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Applicable Permit, Weather & Road Condition Notes */}
          {pkg.restrictions && pkg.restrictions.length > 0 && (
            <div className="bg-[#F5E8D0]/60 rounded-xl p-4 border border-[#D2A14E]/60">
              <h4 className="text-xs font-bold text-[#16382C] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-[#16382C] shrink-0" />
                Permits, Weather &amp; Road Condition Notes
              </h4>
              <ul className="space-y-1.5">
                {pkg.restrictions.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-[#1F2937] leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16382C] shrink-0 mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Fixed Footer Actions */}
        <div className="p-4 sm:px-6 bg-[#F1ECE1] border-t border-[#E3DAC9] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-[#E3DAC9] bg-white text-xs font-semibold text-[#4B5563] hover:text-[#1F2937] transition-colors cursor-pointer"
          >
            Close
          </button>
          <a
            href={buildHolidayPackageInquiryUrl(pkg.name, pkg.duration)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#22A657] hover:bg-[#1B8A48] text-white border border-[#1B8A48] px-5 py-2.5 rounded-xl font-bold text-xs shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 cursor-pointer group"
          >
            <WhatsAppIcon className="w-4 h-4 text-white group-hover:scale-105 transition-transform" />
            <span>WhatsApp Inquiry</span>
          </a>
        </div>
      </div>
    </div>
  );
};
