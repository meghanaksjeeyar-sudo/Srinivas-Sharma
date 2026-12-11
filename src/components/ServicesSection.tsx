import { useState } from 'react';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import {
  RITUAL_SERVICES,
  VERIFIED_CONTACT,
  type LanguageMode,
  type RitualService,
} from '../data/purohitData';

interface ServicesSectionProps {
  language: LanguageMode;
  onEnquireService: (serviceName: string) => void;
  onNavigate?: (path: string, fallbackHash?: string) => void;
}

const SERVICE_SEO_PATHS: Record<string, string> = {
  'narayana-bali': '/services/narayana-bali',
  'pitru-karya': '/services/pitru-karya',
  shraddha: '/services/shraddha',
  tarpana: '/services/tarpana',
  'pinda-pradana': '/services/pinda-pradana',
  'shubha-karyas-vedic-rituals': '/services/vedic-ceremonies',
};

type ServiceFilter = 'all' | 'ancestral' | 'auspicious';

function renderTwoToneTitle(title: string) {
  const parts = title.trim().split(' ');
  if (parts.length <= 1) {
    return <span>{title}</span>;
  }
  const first = parts.slice(0, -1).join(' ');
  const last = parts[parts.length - 1];
  return (
    <>
      <span>{first} </span>
      <span className="italic font-semibold text-[#E8C66B]">{last}</span>
    </>
  );
}

export default function ServicesSection({
  language,
  onEnquireService,
  onNavigate,
}: ServicesSectionProps) {
  const [filter, setFilter] = useState<ServiceFilter>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const showEn = language === 'both' || language === 'en';
  const showKn = language === 'both' || language === 'kn';

  const visibleServices = RITUAL_SERVICES.filter((service) => {
    if (filter === 'all') return true;
    if (filter === 'auspicious') return service.id === 'shubha-karyas-vedic-rituals';
    return service.id !== 'shubha-karyas-vedic-rituals';
  });

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_78%_20%,rgba(223,178,76,0.16),transparent_55%),radial-gradient(ellipse_at_14%_75%,rgba(16,58,40,0.45),transparent_55%),linear-gradient(128deg,#06110C_0%,#0B1B14_45%,#21120D_82%,#2B120C_100%)] text-[#F7F2E8] border-b border-[#DFB24C]/30 py-16 lg:py-24"
    >
      {/* Subtle Temple Gopuram Line-Art Watermark Matching Front Style */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 flex justify-center opacity-[0.07]"
      >
        <svg
          viewBox="0 0 800 500"
          className="w-[620px] sm:w-[780px] h-auto text-[#DFB24C]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <line x1="400" y1="36" x2="400" y2="74" />
          <path d="M342 98 C372 64 428 64 458 98 Z" />
          <rect x="316" y="106" width="168" height="44" />
          <rect x="282" y="150" width="236" height="54" />
          <rect x="242" y="204" width="316" height="62" />
          <rect x="196" y="266" width="408" height="70" />
          <rect x="148" y="336" width="504" height="82" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DFB24C]/25">
          <div className="space-y-3 max-w-2xl">
            <p className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#DFB24C]">
              {showEn && 'Srirangapatna Pooja Services'}
              {showEn && showKn && ' · '}
              {showKn && (
                <span className="font-kannada normal-case tracking-normal text-sm text-[#E8C66B]">
                  ಶ್ರೀರಂಗಪಟ್ಟಣ ಪೂಜಾ ಸೇವೆಗಳು
                </span>
              )}
            </p>
            {showEn && (
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#FBF7EE] leading-tight">
                Religious Ceremonies &amp;{' '}
                <span className="italic font-semibold text-[#E8C66B]">Ancestral Rites</span>
              </h2>
            )}
            {showKn && (
              <h2
                className={`font-kannada-display font-semibold leading-snug ${
                  language === 'kn' ? 'text-2xl sm:text-4xl text-[#FBF7EE]' : 'text-xl sm:text-2xl text-[#E8C66B]'
                }`}
              >
                ಧಾರ್ಮಿಕ ಪೂಜಾ ಸೇವೆಗಳು ಹಾಗೂ ಪಿತೃ ಕಾರ್ಯ ವಿಧಿಗಳು
              </h2>
            )}
            <p className="text-base text-[#D6CFC2] leading-relaxed">
              {language === 'kn'
                ? 'ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ ಪುರೋಹಿತರ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ನೆರವೇರಿಸುವ ಪ್ರತಿಯೊಂದು ವೈದಿಕ ಸೇವೆಯ ವಿವರ ಹಾಗೂ ಮಹತ್ವ.'
                : 'Individual ritual sections by Srinivasa Sharma Jeeyar Purohit outlining the Vedic description, spiritual purpose, and significance of each ceremony in Srirangapatna.'}
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter religious services"
            className="inline-flex items-center gap-1 p-1 bg-black/45 border border-[#DFB24C]/30 rounded-lg self-start lg:self-auto backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-gradient-to-b from-[#F0CE75] to-[#C28F29] text-[#1A1308]'
                  : 'text-[#D6CFC2] hover:text-white'
              }`}
            >
              {language === 'kn' ? 'ಎಲ್ಲಾ ಸೇವೆಗಳು' : 'All · ಎಲ್ಲಾ'}
            </button>
            <button
              type="button"
              onClick={() => setFilter('ancestral')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'ancestral'
                  ? 'bg-gradient-to-b from-[#F0CE75] to-[#C28F29] text-[#1A1308]'
                  : 'text-[#D6CFC2] hover:text-white'
              }`}
            >
              {language === 'kn' ? 'ಪಿತೃ ಕಾರ್ಯ' : 'Pitru Rites · ಪಿತೃ'}
            </button>
            <button
              type="button"
              onClick={() => setFilter('auspicious')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'auspicious'
                  ? 'bg-gradient-to-b from-[#F0CE75] to-[#C28F29] text-[#1A1308]'
                  : 'text-[#D6CFC2] hover:text-white'
              }`}
            >
              {language === 'kn' ? 'ಶುಭ ಕಾರ್ಯಗಳು' : 'Shubha Karyas · ಶುಭ'}
            </button>
          </div>
        </div>

        {/* Individual Service Sections */}
        <div className="divide-y divide-[#DFB24C]/20">
          {visibleServices.map((service: RitualService, idx: number) => {
            const isReversed = idx % 2 === 1;
            const imgFailed = failedImages[service.id];

            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className="py-12 lg:py-16 scroll-mt-24"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                  {/* Gold-Framed Photograph Column Matching Front Crest */}
                  <div
                    className={`lg:col-span-5 relative ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="h-full min-h-[260px] p-[4px] rounded-2xl bg-gradient-to-br from-[#F7E29C] via-[#CFA038] to-[#6E4D12] shadow-[0_22px_55px_rgba(0,0,0,0.65)]">
                      <div className="h-full w-full rounded-[12px] p-1 bg-[#140D07] border border-[#F2D37E]/25">
                        <div className="h-full w-full rounded-[9px] overflow-hidden bg-[#1A120B]">
                          {!imgFailed ? (
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              onError={() => handleImageError(service.id)}
                              className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
                            />
                          ) : (
                            <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1B120D] to-[#0B1712] text-[#F7F2E8]">
                              <span className="font-kannada text-2xl text-[#E8C66B] mb-1">
                                {service.kannadaName}
                              </span>
                              <p className="font-display text-lg">{service.name}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`lg:col-span-7 flex flex-col justify-between space-y-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#B9B1A2]">
                        <span className="font-semibold text-[#E8C66B] tabular-nums">
                          {service.index}.
                        </span>
                        <span className="font-devanagari text-sm text-[#F6D782]">
                          {service.sanskritName}
                        </span>
                        <span aria-hidden="true" className="text-[#DFB24C]/50">·</span>
                        <span>
                          {language === 'kn'
                            ? service.locationContext.kn
                            : service.locationContext.en}
                        </span>
                      </div>

                      <div className="space-y-1">
                        {showEn && (
                          <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#FBF7EE]">
                            <a
                              href={SERVICE_SEO_PATHS[service.id] || '/services'}
                              onClick={(e) => {
                                if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                                e.preventDefault();
                                onNavigate(SERVICE_SEO_PATHS[service.id] || '/services', `#service-${service.id}`);
                              }}
                              className="hover:text-[#F6D782] transition-colors"
                            >
                              {renderTwoToneTitle(service.name)}
                            </a>
                          </h3>
                        )}
                        {showKn && (
                          <p
                            className={`font-kannada-display font-semibold ${
                              language === 'kn'
                                ? 'text-2xl sm:text-3xl text-[#FBF7EE]'
                                : 'text-xl text-[#E8C66B]'
                            }`}
                          >
                            {service.kannadaName}
                          </p>
                        )}
                      </div>

                      <div className="space-y-4 pt-1">
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E8C66B]/85 mb-1.5">
                            {language === 'kn' ? 'ವಿವರಣೆ' : 'Description · ವಿವರಣೆ'}
                          </h4>
                          {showEn && (
                            <p className="font-editorial text-base text-[#EDE5D9] leading-relaxed">
                              {service.description.en}
                            </p>
                          )}
                          {showKn && (
                            <p className="font-kannada text-[15px] text-[#CEC5B6] leading-relaxed mt-1.5">
                              {service.description.kn}
                            </p>
                          )}
                        </div>

                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E8C66B]/85 mb-1.5">
                            {language === 'kn'
                              ? 'ಉದ್ದೇಶ ಮತ್ತು ಮಹತ್ವ'
                              : 'Purpose & Significance · ಉದ್ದೇಶ ಮತ್ತು ಮಹತ್ವ'}
                          </h4>
                          {showEn && (
                            <p className="text-base text-[#D6CFC2] leading-relaxed">
                              {service.purposeAndSignificance.en}
                            </p>
                          )}
                          {showKn && (
                            <p className="font-kannada text-[15px] text-[#CEC5B6] leading-relaxed mt-1.5">
                              {service.purposeAndSignificance.kn}
                            </p>
                          )}
                        </div>
                      </div>

                      <ul className="pt-2 space-y-2">
                        {service.traditionNotes.map((note) => (
                          <li
                            key={note.en}
                            className="flex items-start gap-2.5 text-sm text-[#D6CFC2]"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#E8C66B] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>
                              {language === 'kn'
                                ? note.kn
                                : language === 'en'
                                  ? note.en
                                  : `${note.en} (${note.kn})`}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#DFB24C]/20 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onEnquireService(service.name)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#1A1308] bg-gradient-to-b from-[#F4D57F] via-[#DFB24C] to-[#BC8823] hover:brightness-105 rounded-full shadow-[0_10px_28px_rgba(223,178,76,0.22)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66B]"
                      >
                        <span>
                          {language === 'kn'
                            ? `${service.kannadaName}ಗಾಗಿ ವಿಚಾರಿಸಿ`
                            : `Enquire for ${service.name} · ವಿಚಾರಿಸಿ`}
                        </span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <a
                        href={`tel:${VERIFIED_CONTACT.secondaryPhoneRaw}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F7F2E8] bg-black/35 hover:bg-black/55 border border-[#DFB24C]/40 hover:border-[#E8C66B] rounded-full transition-colors whitespace-nowrap shrink-0 tabular-nums"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#E8C66B]" aria-hidden="true" />
                        <span>{VERIFIED_CONTACT.secondaryPhoneDisplay}</span>
                      </a>

                      <a
                        href={`tel:${VERIFIED_CONTACT.phoneRaw}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F7F2E8] bg-black/35 hover:bg-black/55 border border-[#DFB24C]/40 hover:border-[#E8C66B] rounded-full transition-colors whitespace-nowrap shrink-0 tabular-nums"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#E8C66B]" aria-hidden="true" />
                        <span>{VERIFIED_CONTACT.phoneDisplay}</span>
                      </a>

                      <a
                        href={`${VERIFIED_CONTACT.whatsappBase}?text=${encodeURIComponent(
                          `Namaskara Srinivas Sharma Jeeyar, I would like to enquire about ${service.name} in Srirangapatna.`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp enquiry for ${service.name}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F7F2E8] bg-black/35 hover:bg-black/55 border border-[#4ADE80]/45 hover:border-[#4ADE80] rounded-full transition-colors whitespace-nowrap shrink-0"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ADE80]" />
                        <span>{language === 'kn' ? 'ವಾಟ್ಸಾಪ್' : 'WhatsApp'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
