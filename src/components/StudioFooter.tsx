import React from 'react';
import { Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/seedData';
import { getWhatsAppShareUrl } from '../utils/studioStorage';

interface StudioFooterProps {
  onOpenBuilder: () => void;
  onOpenAdmin: () => void;
}

export const StudioFooter: React.FC<StudioFooterProps> = ({
  onOpenBuilder,
  onOpenAdmin,
}) => {
  const quickInquiryMessage = `Hello ${STUDIO_INFO.name} (${STUDIO_INFO.contact}), I would like to inquire about photography & cinema packages for my upcoming event.`;

  return (
    <footer
      id="studio-contact"
      className="no-print bg-[#1F1A17] text-[#FAF6EF] pt-16 pb-10 border-t border-[#3A312B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#3A312B]">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#E5C58A]">
              Direct Studio Booking Desk
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold mt-2 text-balance">
              Reserve Your Dates with {STUDIO_INFO.name}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#D8CBB8] max-w-xl leading-relaxed">
              From intimate Haldi mornings and maternity sessions to multi-day palace weddings
              with 4K aerial drone cinema, our team crafts custom quotations tailored to your
              celebration.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`tel:${STUDIO_INFO.contact}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#B88B4A] hover:bg-[#9E7439] text-[#FFFDF9] text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call <span className="font-mono tabular-nums">{STUDIO_INFO.contact}</span>
              </a>

              <a
                href={getWhatsAppShareUrl(quickInquiryMessage, STUDIO_INFO.contact)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2F6F4E] hover:bg-[#24573D] text-[#FFFDF9] text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Studio
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-[#E5C58A]">Studio Workspace</p>
            <ul className="space-y-2.5 text-sm text-[#D8CBB8]">
              <li>
                <button
                  type="button"
                  onClick={onOpenBuilder}
                  className="inline-flex items-center gap-1 hover:text-[#FFFDF9] cursor-pointer"
                >
                  Custom Quotation Builder
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1 hover:text-[#FFFDF9] cursor-pointer"
                >
                  Studio Admin &amp; Pricing Master
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-semibold text-[#E5C58A]">Contact Details</p>
            <p className="text-sm font-semibold text-[#FFFDF9]">{STUDIO_INFO.name}</p>
            <p className="text-sm font-mono text-[#D8CBB8] tabular-nums">
              {STUDIO_INFO.displayPhone}
            </p>
            <p className="text-xs text-[#A99B8E]">{STUDIO_INFO.location}</p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A99B8E]">
          <p>
            © {new Date().getFullYear()} {STUDIO_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono tabular-nums">
            {STUDIO_INFO.name} · Contact {STUDIO_INFO.contact}
          </p>
        </div>
      </div>
    </footer>
  );
};
