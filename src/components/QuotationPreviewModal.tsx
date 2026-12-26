import React, { useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Printer,
  Share2,
  X,
  Phone,
  Calendar,
  MapPin,
} from 'lucide-react';
import { QuotationRecord, QuotationTemplateStyle } from '../types/studio';
import { STUDIO_INFO } from '../data/seedData';
import {
  formatINR,
  formatQuotationShareMessage,
  getWhatsAppShareUrl,
} from '../utils/studioStorage';

interface QuotationPreviewModalProps {
  quotation: QuotationRecord | null;
  onClose: () => void;
  onChangeTemplateStyle?: (style: QuotationTemplateStyle) => void;
}

export const QuotationPreviewModal: React.FC<QuotationPreviewModalProps> = ({
  quotation,
  onClose,
  onChangeTemplateStyle,
}) => {
  const [copied, setCopied] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [localStyle, setLocalStyle] = useState<QuotationTemplateStyle>(
    quotation?.templateStyle || 'Royal Ivory'
  );

  if (!quotation) return null;

  const activeStyle = onChangeTemplateStyle ? quotation.templateStyle : localStyle;
  const activeQuote: QuotationRecord = { ...quotation, templateStyle: activeStyle };
  const formattedText = formatQuotationShareMessage(activeQuote);

  const handleStyleSelect = (style: QuotationTemplateStyle) => {
    setLocalStyle(style);
    if (onChangeTemplateStyle) {
      onChangeTemplateStyle(style);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setShareFeedback('Select and copy manually if clipboard access is restricted.');
    }
  };

  const handleShareAnywhere = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${STUDIO_INFO.name} Quotation — ${activeQuote.customerName || activeQuote.quoteNumber}`,
          text: formattedText,
        });
        setShareFeedback('Shared successfully.');
        window.setTimeout(() => setShareFeedback(null), 2200);
        return;
      } catch {
        // User cancelled or share unsupported, fall back to copy
      }
    }
    await handleCopy();
    setShareFeedback('Quotation copied to clipboard — paste anywhere to share!');
    window.setTimeout(() => setShareFeedback(null), 2800);
  };

  const headerThemeClass =
    activeStyle === 'Classic Editorial'
      ? 'bg-[#1F1A17] text-[#FFFDF9]'
      : activeStyle === 'Minimalist Studio'
      ? 'bg-[#FFFDF9] text-[#1F1A17] border-b border-[#E5DACB]'
      : 'bg-[#F3ECE0] text-[#1F1A17] border-b border-[#D8CBB8]';

  return (
    <div
      className="print-modal-root fixed inset-0 z-50 bg-[#1F1A17]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Quotation Preview ${activeQuote.quoteNumber}`}
      onClick={onClose}
    >
      <div
        className="print-modal-card w-full max-w-4xl bg-[#FAF6EF] rounded-2xl border border-[#E5DACB] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action & Template Bar */}
        <div className="no-print px-4 sm:px-6 py-4 bg-[#FFFDF9] border-b border-[#E5DACB] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#5E5248] mr-1">Template:</span>
            {(['Royal Ivory', 'Classic Editorial', 'Minimalist Studio'] as QuotationTemplateStyle[]).map(
              (style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => handleStyleSelect(style)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeStyle === style
                      ? 'bg-[#1F1A17] text-[#FFFDF9]'
                      : 'bg-[#F3ECE0] text-[#5E5248] hover:text-[#1F1A17]'
                  }`}
                >
                  {style}
                </button>
              )
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quotation preview"
            className="w-9 h-9 rounded-full border border-[#E5DACB] hover:bg-[#F3ECE0] flex items-center justify-center text-[#1F1A17] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Quotation Sheet */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-8">
          <div className="print-only-sheet bg-[#FFFDF9] rounded-2xl border border-[#E5DACB] overflow-hidden">
            {/* Sheet Letterhead */}
            <div className={`px-6 sm:px-8 py-7 ${headerThemeClass}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p
                    className={`text-xs font-semibold tracking-wide ${
                      activeStyle === 'Classic Editorial' ? 'text-[#E5C58A]' : 'text-[#8B6B4A]'
                    }`}
                  >
                    Official Studio Quotation
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold mt-1">
                    {STUDIO_INFO.name}
                  </h2>
                  <p
                    className={`mt-1 text-xs ${
                      activeStyle === 'Classic Editorial' ? 'text-[#E5DACB]' : 'text-[#5E5248]'
                    }`}
                  >
                    {STUDIO_INFO.location}
                  </p>
                </div>

                <div className="sm:text-right space-y-1">
                  <p className="font-mono text-sm font-semibold tabular-nums">
                    Ref: {activeQuote.quoteNumber}
                  </p>
                  <p
                    className={`text-xs font-mono tabular-nums ${
                      activeStyle === 'Classic Editorial' ? 'text-[#E5DACB]' : 'text-[#5E5248]'
                    }`}
                  >
                    Contact: {STUDIO_INFO.contact} ({STUDIO_INFO.displayPhone})
                  </p>
                  <p
                    className={`text-xs ${
                      activeStyle === 'Classic Editorial' ? 'text-[#E5DACB]' : 'text-[#847568]'
                    }`}
                  >
                    Issued:{' '}
                    {new Date(activeQuote.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Client Details */}
            <div className="px-6 sm:px-8 py-5 bg-[#FAF6EF]/60 border-b border-[#E5DACB] grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-xs text-[#847568]">Prepared For</p>
                <p className="font-semibold text-[#1F1A17] mt-0.5">
                  {activeQuote.customerName || 'Valued Client'}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#847568]">Client Mobile</p>
                <p className="font-mono font-medium text-[#1F1A17] mt-0.5 tabular-nums">
                  {activeQuote.mobileNumber || 'Provided upon booking'}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#847568]">Total Events Covered</p>
                <p className="font-semibold text-[#1F1A17] mt-0.5 tabular-nums">
                  {activeQuote.events.length}{' '}
                  {activeQuote.events.length === 1 ? 'Event' : 'Events'}
                </p>
              </div>
            </div>

            {/* Events Breakdown */}
            <div className="px-6 sm:px-8 py-6 space-y-6">
              {activeQuote.events.map((ev, index) => {
                const includedFacilities = ev.facilities.filter((f) => f.included);
                const eventExtraFacilitiesTotal = includedFacilities.reduce(
                  (sum, f) => sum + (Number(f.price) || 0),
                  0
                );
                const eventTotal = (Number(ev.packageBasePrice) || 0) + eventExtraFacilitiesTotal;

                return (
                  <div
                    key={ev.id}
                    className="rounded-xl border border-[#E5DACB] bg-[#FAF6EF]/40 p-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[#E5DACB]">
                      <div>
                        <p className="text-xs font-semibold text-[#8B6B4A]">
                          0{index + 1}. {ev.categoryName} · {ev.packageTier} Package
                        </p>
                        <h3 className="font-editorial text-2xl font-semibold text-[#1F1A17] mt-0.5">
                          {ev.packageName}
                        </h3>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5E5248]">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#8B6B4A]" />
                            {ev.eventDate || 'Date TBD'}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#8B6B4A]" />
                            {ev.eventVenue || 'Venue TBD'}
                          </span>
                        </div>
                      </div>
                      <div className="sm:text-right">
                        <p className="text-xs text-[#847568]">Event Investment</p>
                        <p className="font-mono text-xl font-semibold text-[#1F1A17] tabular-nums">
                          {formatINR(eventTotal)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="text-xs font-semibold text-[#5E5248] mb-2">
                        Deliverables &amp; Facilities Included
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {includedFacilities.map((fac) => (
                          <div
                            key={fac.id}
                            className="flex items-center justify-between text-xs py-1 px-2.5 rounded-lg bg-[#FFFDF9] border border-[#E5DACB]/80"
                          >
                            <span className="inline-flex items-center gap-1.5 text-[#1F1A17]">
                              <Check className="w-3.5 h-3.5 text-[#8B6B4A] shrink-0" />
                              {fac.name}
                            </span>
                            {fac.price > 0 && (
                              <span className="font-mono text-[#5E5248] tabular-nums">
                                +{formatINR(fac.price)}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Additional Services, Album & Custom Charges */}
              {(activeQuote.additionalServices.length > 0 ||
                activeQuote.albumSelected ||
                activeQuote.customCharges.length > 0) && (
                <div className="rounded-xl border border-[#E5DACB] bg-[#FAF6EF]/40 p-5">
                  <p className="text-xs font-semibold text-[#8B6B4A] mb-3">
                    Additional Services, Albums &amp; Extras
                  </p>
                  <div className="space-y-2 text-sm">
                    {activeQuote.additionalServices.map((srv) => (
                      <div
                        key={srv.id}
                        className="flex items-center justify-between py-1.5 border-b border-[#E5DACB]/60 last:border-b-0"
                      >
                        <span className="text-[#1F1A17]">
                          {srv.name}{' '}
                          {srv.quantity > 1 && (
                            <span className="text-xs text-[#847568]">
                              (x{srv.quantity} · {srv.unit})
                            </span>
                          )}
                        </span>
                        <span className="font-mono font-medium text-[#1F1A17] tabular-nums">
                          {formatINR(srv.price * srv.quantity)}
                        </span>
                      </div>
                    ))}

                    {activeQuote.albumSelected && (
                      <div className="flex items-center justify-between py-1.5 border-b border-[#E5DACB]/60 last:border-b-0">
                        <span className="text-[#1F1A17]">
                          Heirloom Printed Photo Album{' '}
                          {activeQuote.albumQuantity > 1 && (
                            <span className="text-xs text-[#847568]">
                              (x{activeQuote.albumQuantity})
                            </span>
                          )}
                        </span>
                        <span className="font-mono font-medium text-[#1F1A17] tabular-nums">
                          {formatINR(activeQuote.albumPrice * activeQuote.albumQuantity)}
                        </span>
                      </div>
                    )}

                    {activeQuote.customCharges.map((chg) => (
                      <div
                        key={chg.id}
                        className="flex items-center justify-between py-1.5 border-b border-[#E5DACB]/60 last:border-b-0"
                      >
                        <span className="text-[#1F1A17]">{chg.label}</span>
                        <span className="font-mono font-medium text-[#1F1A17] tabular-nums">
                          {formatINR(chg.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Totals Breakdown */}
              <div className="rounded-xl bg-[#F3ECE0] border border-[#D8CBB8] p-5 sm:p-6">
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between text-[#5E5248]">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums">
                      {formatINR(activeQuote.subtotal)}
                    </span>
                  </div>
                  {activeQuote.discount > 0 && (
                    <div className="flex items-center justify-between text-[#2F6F4E]">
                      <span>Special Studio Discount</span>
                      <span className="font-mono tabular-nums">
                        -{formatINR(activeQuote.discount)}
                      </span>
                    </div>
                  )}
                  <div className="pt-2.5 border-t border-[#D8CBB8] flex items-center justify-between text-lg font-semibold text-[#1F1A17]">
                    <span className="font-editorial text-2xl">Final Quotation Amount</span>
                    <span className="font-mono text-2xl tabular-nums">
                      {formatINR(activeQuote.finalAmount)}
                    </span>
                  </div>
                  {activeQuote.advancePayment > 0 && (
                    <>
                      <div className="flex items-center justify-between text-[#5E5248] pt-1">
                        <span>Advance Booking Payment</span>
                        <span className="font-mono tabular-nums">
                          {formatINR(activeQuote.advancePayment)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between font-semibold text-[#8B6B4A]">
                        <span>Remaining Balance</span>
                        <span className="font-mono tabular-nums">
                          {formatINR(activeQuote.remainingAmount)}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {activeQuote.specialNotes.trim() && (
                <div className="text-xs text-[#5E5248] bg-[#FAF6EF] border border-[#E5DACB] rounded-xl p-4">
                  <p className="font-semibold text-[#1F1A17] mb-1">Special Notes &amp; Terms</p>
                  <p className="leading-relaxed whitespace-pre-line">{activeQuote.specialNotes}</p>
                </div>
              )}

              {/* Studio Footer Signature */}
              <div className="pt-4 border-t border-[#E5DACB] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5E5248]">
                <p className="font-semibold text-[#1F1A17]">
                  {STUDIO_INFO.name} · {STUDIO_INFO.location}
                </p>
                <p className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#8B6B4A] tabular-nums">
                  <Phone className="w-3.5 h-3.5" />
                  Booking &amp; Inquiries: {STUDIO_INFO.contact}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Share Toolbar */}
        <div className="no-print px-4 sm:px-6 py-4 bg-[#FFFDF9] border-t border-[#E5DACB] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#5E5248]">
            {shareFeedback ? (
              <span className="font-semibold text-[#2F6F4E]">{shareFeedback}</span>
            ) : (
              <span>
                Every shared message includes <strong>{STUDIO_INFO.name}</strong> &amp;{' '}
                <strong className="font-mono">{STUDIO_INFO.contact}</strong>.
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeQuote.mobileNumber.replace(/\D/g, '').length >= 10 && (
              <a
                href={getWhatsAppShareUrl(formattedText, activeQuote.mobileNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#256D4B] hover:bg-[#1E593D] text-[#FFFDF9] text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Client
              </a>
            )}

            <a
              href={getWhatsAppShareUrl(formattedText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2F6F4E] hover:bg-[#24573D] text-[#FFFDF9] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              Share on WhatsApp
            </a>

            <button
              type="button"
              onClick={handleShareAnywhere}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#8B6B4A] hover:bg-[#705437] text-[#FFFDF9] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Share2 className="w-4 h-4" />
              Share Anywhere
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] hover:bg-[#F3ECE0] text-[#1F1A17] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? <Check className="w-4 h-4 text-[#2F6F4E]" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] hover:bg-[#F3ECE0] text-[#1F1A17] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              Print / PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
