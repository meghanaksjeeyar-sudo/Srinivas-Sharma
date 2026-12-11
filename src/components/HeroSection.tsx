import { useState } from 'react';
import { Phone, ArrowRight, Instagram, Youtube, Languages, Play, Pause } from 'lucide-react';
import { motion } from 'motion/react';
import WhatsAppIcon from './WhatsAppIcon';
import {
  ABOUT_IMAGE,
  CREST_EMBLEM_IMAGE,
  VERIFIED_CONTACT,
  type LanguageMode,
} from '../data/purohitData';

interface HeroSectionProps {
  language: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  onEnquireClick: () => void;
  onExploreServices: () => void;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
}

export default function HeroSection({
  language,
  onLanguageChange,
  onEnquireClick,
  onExploreServices,
  isAudioPlaying,
  onToggleAudio,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const showEn = language === 'both' || language === 'en';
  const showKn = language === 'both' || language === 'kn';

  const whatsappPrimaryHref = `${VERIFIED_CONTACT.whatsappSecondary}?text=${encodeURIComponent(
    'Namaskara Srinivas Sharma Jeeyar, I would like to enquire about a pooja in Srirangapatna.',
  )}`;
  const whatsappSecondaryHref = `${VERIFIED_CONTACT.whatsappBase}?text=${encodeURIComponent(
    'Namaskara Srinivas Sharma Jeeyar, I would like to enquire about a pooja in Srirangapatna.',
  )}`;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#DFB24C]/35 bg-[radial-gradient(ellipse_at_78%_44%,rgba(223,178,76,0.24),transparent_52%),radial-gradient(ellipse_at_14%_18%,rgba(16,58,40,0.68),transparent_52%),linear-gradient(128deg,#06110C_0%,#0B1B14_42%,#21120D_78%,#2B120C_100%)] text-[#F7F2E8]"
    >
      {/* Intricate Dravidian Temple Gopuram & Sacred Mandala Architecture Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-end justify-center opacity-[0.12]"
      >
        <svg
          viewBox="0 0 800 500"
          className="w-[620px] sm:w-[780px] lg:w-[880px] h-auto text-[#DFB24C]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          {/* Sacred Mandala Halo Behind Crest Area */}
          <circle cx="610" cy="240" r="155" strokeDasharray="3 6" opacity="0.65" />
          <circle cx="610" cy="240" r="122" opacity="0.5" />
          <circle cx="610" cy="240" r="88" strokeDasharray="2 4" opacity="0.45" />

          {/* Central Srirangapatna Temple Gopuram Silhouette */}
          <line x1="400" y1="36" x2="400" y2="74" />
          <line x1="366" y1="54" x2="366" y2="82" />
          <line x1="434" y1="54" x2="434" y2="82" />
          <circle cx="400" cy="34" r="3" fill="currentColor" />
          <circle cx="366" cy="52" r="2.2" fill="currentColor" />
          <circle cx="434" cy="52" r="2.2" fill="currentColor" />
          <path d="M342 98 C372 64 428 64 458 98 Z" />
          <rect x="316" y="106" width="168" height="44" />
          <rect x="282" y="150" width="236" height="54" />
          <rect x="242" y="204" width="316" height="62" />
          <rect x="196" y="266" width="408" height="70" />
          <rect x="148" y="336" width="504" height="82" />
          <rect x="100" y="418" width="600" height="82" />
          {/* Sanctum Arch */}
          <path d="M362 500 V402 C362 374 438 374 438 402 V500" opacity="0.8" />
        </svg>
      </div>

      {/* Subtle Top Corner Sanctum Frame Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DFB24C]/45 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10 lg:pt-6 lg:pb-14">
        {/* Top Sacred Invocation & Bilingual Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-7 lg:mb-9 border-b border-[#DFB24C]/20">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {/* Subtle Tiruman / Namam Heritage Mark */}
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-[#E8C66B] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M6 5 C6 15 9 19 12 19 C15 19 18 15 18 5" />
              <line x1="12" y1="6" x2="12" y2="16" stroke="#D96B27" strokeWidth="2" />
            </svg>
            <span className="font-devanagari text-base sm:text-lg text-[#E8C66B] tracking-wide">
              ॐ नमो वेंकटेशाय
            </span>
            {showKn && (
              <>
                <span aria-hidden="true" className="text-[#DFB24C]/50">·</span>
                <span className="font-kannada text-sm sm:text-base text-[#E8C66B]/95">
                  ಓಂ ನಮೋ ವೆಂಕಟೇಶಾಯ
                </span>
              </>
            )}
          </div>

          <div
            role="group"
            aria-label="Language Preference"
            className="inline-flex items-center gap-1 p-1 bg-black/45 border border-[#DFB24C]/30 rounded-lg backdrop-blur-sm"
          >
            <span className="pl-2 pr-1 text-[#DFB24C]" aria-hidden="true">
              <Languages className="w-3.5 h-3.5" />
            </span>
            {(
              [
                { id: 'both', label: 'ಕನ್ನಡ + English' },
                { id: 'kn', label: 'ಕನ್ನಡ' },
                { id: 'en', label: 'English' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onLanguageChange(opt.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === opt.id
                    ? 'bg-gradient-to-b from-[#F0CE75] to-[#C28F29] text-[#1A1308]'
                    : 'text-[#D6CFC2] hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Hero Split: Editorial Sanctum Column + Large Gold-Framed Crest */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 md:order-1 md:col-span-7 space-y-5 lg:space-y-6"
          >
            {/* Royal Front-Style Headline Lockup */}
            <div className="space-y-2.5">
              {showEn && (
                <p className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#DFB24C]">
                  Welcome to
                </p>
              )}

              {showEn && (
                <h1 className="font-editorial font-bold leading-[1.06] tracking-tight text-[#FBF7EE] whitespace-nowrap text-[clamp(1.24rem,4.5vw,2.35rem)] md:text-[clamp(1.55rem,3.05vw,3.2rem)] lg:text-[clamp(1.95rem,3.15vw,3.4rem)]">
                  <span>Srirangapatna </span>
                  <span className="italic font-semibold text-[#E8C66B]">Pooja Services</span>
                </h1>
              )}

              {showKn && (
                <p
                  className={`font-kannada-display font-semibold ${
                    language === 'kn'
                      ? 'text-[clamp(1.15rem,4vw,1.95rem)] md:text-[clamp(1.3rem,2.4vw,2.45rem)] text-[#FBF7EE] leading-tight'
                      : 'text-[clamp(0.8rem,2.8vw,1.1rem)] md:text-[clamp(0.88rem,1.28vw,1.22rem)] text-[#E8C66B]/95'
                  }`}
                >
                  ಶ್ರೀರಂಗಪಟ್ಟಣ <span className="text-[#E8C66B]">ಪೂಜಾ ಸೇವೆಗಳು</span>{' '}
                  <span className="text-[#E5DDD0] font-normal">
                    · ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ ಪುರೋಹಿತರು
                  </span>
                </p>
              )}
            </div>

            {/* Purohit Signature Plaque: Portrait Next to By Srinivasa Sharma Jeeyar Purohit */}
            <div className="flex items-center gap-4 sm:gap-5 p-3.5 sm:p-4 rounded-xl bg-black/30 border border-[#DFB24C]/30 backdrop-blur-sm max-w-xl">
              <div className="w-[74px] h-[92px] sm:w-[88px] sm:h-[108px] rounded-lg overflow-hidden border border-[#E8C66B]/85 ring-1 ring-[#DFB24C]/25 ring-offset-2 ring-offset-[#101C16] bg-[#1B1813] shadow-[0_10px_28px_rgba(0,0,0,0.55)] shrink-0">
                <img
                  src={ABOUT_IMAGE}
                  alt="Srinivas Sharma Jeeyar – Srirangapatna Purohit offering prayers at the sanctum"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#D7CEBE]">
                  <svg
                    viewBox="0 0 28 20"
                    className="w-4 h-3.5 text-[#E8C66B] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M14 3 C16.5 7 16.5 12 14 16 C11.5 12 11.5 7 14 3 Z" />
                    <path d="M14 16 C10 14 7 10 6 6 C9 7 12 10 14 16 Z" />
                    <path d="M14 16 C18 14 21 10 22 6 C19 7 16 10 14 16 Z" />
                    <path d="M4 13 C8 16 12 17 14 16 C16 17 20 16 24 13" />
                  </svg>
                  <span className="truncate">
                    {language === 'kn'
                      ? 'ಶಾಸ್ತ್ರೋಕ್ತ ವೈದಿಕ ಹಾಗೂ ಪಿತೃ ಕಾರ್ಯ ಸೇವೆಗಳು'
                      : 'Traditional Hindu Religious Services'}
                  </span>
                </div>

                <p className="font-editorial text-xl sm:text-[24px] font-semibold text-[#F6D782] leading-tight">
                  {language === 'kn'
                    ? 'ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ ಪುರೋಹಿತರು'
                    : 'By Srinivasa Sharma Jeeyar Purohit'}
                </p>

                <p className="text-xs sm:text-[13px] text-[#DED5C7]/90 leading-snug">
                  {language === 'both' ? (
                    <>
                      <span className="font-kannada">ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ ಪುರೋಹಿತರು</span>
                      <span aria-hidden="true" className="mx-1.5 text-[#DFB24C]/55">·</span>
                      <span>Kaveri Ghat &amp; Triveni Sangama</span>
                    </>
                  ) : language === 'kn' ? (
                    'ಆದಿ ರಂಗ ಕ್ಷೇತ್ರ · ಕಾವೇರಿ ನದಿ ತೀರ, ಶ್ರೀರಂಗಪಟ್ಟಣ'
                  ) : (
                    'Kaveri River Ghat & Triveni Sangama · Srirangapatna'
                  )}
                </p>
              </div>
            </div>

            {/* Editorial Quote (Clean Hairline Ornament) */}
            <div className="space-y-2.5 max-w-xl">
              <div className="w-14 h-px bg-gradient-to-r from-[#DFB24C] to-transparent" aria-hidden="true" />
              {showEn && (
                <p className="font-editorial text-base sm:text-[17px] text-[#EDE5D9] leading-relaxed">
                  &ldquo;Experience traditional Hindu rituals and spiritual services with
                  devotion and Vedic traditions.&rdquo;
                </p>
              )}
              {showKn && (
                <p className="font-kannada text-sm sm:text-[15px] text-[#CEC5B6] leading-relaxed">
                  &ldquo;ಪವಿತ್ರ ಕಾವೇರಿ ತೀರದ ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ಶಾಸ್ತ್ರೋಕ್ತ ವೈದಿಕ ಪೂಜೆಗಳು,
                  ನಾರಾಯಣ ಬಲಿ, ಪಿತೃ ಕಾರ್ಯ ಹಾಗೂ ಶ್ರಾದ್ಧ ಕರ್ಮಗಳನ್ನು ಭಕ್ತಿಪೂರ್ವಕವಾಗಿ ನೆರವೇರಿಸಿ.&rdquo;
                </p>
              )}
            </div>

            {/* Executive Primary CTAs + Dual-Number Direct Contacts */}
            <div className="space-y-3.5 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${VERIFIED_CONTACT.secondaryPhoneRaw}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-sm font-semibold text-[#1A1308] bg-gradient-to-b from-[#F4D57F] via-[#DFB24C] to-[#BC8823] hover:brightness-105 rounded-full shadow-[0_12px_32px_rgba(223,178,76,0.30)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66B]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span className="tabular-nums">
                    {language === 'kn' ? 'ಕರೆ ಮಾಡಿ' : 'Call Now'} · 91648 00900
                  </span>
                </a>

                <a
                  href={whatsappPrimaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#F7F2E8] bg-black/35 hover:bg-black/55 border border-[#E8C66B]/55 hover:border-[#E8C66B] rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66B]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#4ADE80]" />
                  <span>{language === 'kn' ? 'ವಾಟ್ಸಾಪ್ ಸಂದೇಶ' : 'WhatsApp Message'}</span>
                </a>
              </div>

              {/* Clean Architectural Secondary Links (Includes 2nd Number Call + WhatsApp) */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm pt-0.5">
                <a
                  href={`tel:${VERIFIED_CONTACT.phoneRaw}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#E8C66B] hover:text-white transition-colors tabular-nums whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{VERIFIED_CONTACT.phoneDisplay}</span>
                </a>

                <span aria-hidden="true" className="text-[#DFB24C]/35">·</span>

                <a
                  href={whatsappSecondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#D6E8DA] hover:text-[#4ADE80] transition-colors tabular-nums whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ADE80]" />
                  <span>WhatsApp 98803 28388</span>
                </a>

                <span aria-hidden="true" className="text-[#DFB24C]/35">·</span>

                <button
                  type="button"
                  onClick={onEnquireClick}
                  className="inline-flex items-center gap-1 font-medium text-[#EAE2D6] hover:text-[#E8C66B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{language === 'kn' ? 'ಆನ್‌ಲೈನ್ ವಿಚಾರಣೆ' : 'Enquire Online'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E8C66B]" aria-hidden="true" />
                </button>

                <span aria-hidden="true" className="text-[#DFB24C]/35">·</span>

                <button
                  type="button"
                  onClick={onExploreServices}
                  className="font-medium text-[#CFC6B8] hover:text-[#E8C66B] underline underline-offset-4 decoration-[#DFB24C]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {language === 'kn' ? 'ಪೂಜಾ ಸೇವೆಗಳು' : 'Explore Services'}
                </button>
              </div>
            </div>

            {/* Unified Audio Chant Bar & Social Channels */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#DFB24C]/20">
              <button
                type="button"
                onClick={onToggleAudio}
                className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-black/40 hover:bg-black/60 border border-[#E8C66B]/45 hover:border-[#E8C66B] transition-colors cursor-pointer"
              >
                <span
                  className={`w-8 h-8 rounded-full border border-[#E8C66B]/70 flex items-center justify-center text-[#E8C66B] ${
                    isAudioPlaying ? 'bg-[#E8C66B]/20' : ''
                  }`}
                >
                  {isAudioPlaying ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                  )}
                </span>
                <span className="text-left">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E8C66B]">
                    {isAudioPlaying
                      ? language === 'kn'
                        ? 'ಮಂತ್ರ ಪ್ರಸಾರವಾಗುತ್ತಿದೆ'
                        : 'PLAYING CHANT'
                      : language === 'kn'
                        ? 'ಮಂತ್ರ ಆಲಿಸಿ'
                        : 'PLAY CHANT'}
                  </span>
                  <span className="block text-xs text-[#EAE2D6]">
                    Om Namo Venkatesaya
                  </span>
                </span>
                {isAudioPlaying && (
                  <span className="inline-flex items-end gap-0.5 h-3.5 ml-1" aria-hidden="true">
                    <span className="w-0.5 h-2 bg-[#E8C66B] animate-pulse rounded-full" />
                    <span className="w-0.5 h-3.5 bg-[#E8C66B] animate-pulse rounded-full" />
                    <span className="w-0.5 h-2.5 bg-[#E8C66B] animate-pulse rounded-full" />
                  </span>
                )}
              </button>

              <div className="flex items-center gap-5">
                <a
                  href={VERIFIED_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5DDD0] hover:text-[#E8C66B] transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-4 h-4 text-[#E8C66B]" aria-hidden="true" />
                  <span>{VERIFIED_CONTACT.instagramHandle}</span>
                </a>
                <a
                  href={VERIFIED_CONTACT.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5DDD0] hover:text-[#E8C66B] transition-colors whitespace-nowrap"
                >
                  <Youtube className="w-4 h-4 text-[#FF4E45]" aria-hidden="true" />
                  <span>{VERIFIED_CONTACT.youtubeHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Prominent Gold-Framed Garuda-Narayana Crest */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 md:order-2 md:col-span-5 flex justify-center md:justify-end relative"
          >
            {/* Warm Temple Lamp Sanctuary Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(232,198,107,0.28)_0%,rgba(200,90,23,0.12)_50%,transparent_75%)] blur-2xl"
            />

            {/* Outer Brushed Gold Temple Frame */}
            <div className="relative w-full max-w-[340px] sm:max-w-[385px] lg:max-w-[425px] p-[5px] rounded-2xl bg-gradient-to-br from-[#F7E29C] via-[#CFA038] to-[#6E4D12] shadow-[0_30px_80px_rgba(0,0,0,0.82)] transition-transform duration-500 hover:-translate-y-0.5">
              {/* Recessed Obsidian Mat & Hairline Inner Gold Ring */}
              <div className="rounded-[12px] p-1 bg-[#140D07] border border-[#F2D37E]/30">
                <div className="rounded-[9px] overflow-hidden bg-[#1A120B]">
                  {!imgError ? (
                    <img
                      src={CREST_EMBLEM_IMAGE}
                      alt="Official Royal Garuda-Narayana Emblem of Srinivas Sharma Jeeyar — Srirangapatna Purohit"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-auto block object-contain"
                    />
                  ) : (
                    <div className="w-full aspect-[9/16] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-maroon to-maroon-deep text-cream">
                      <span className="font-devanagari text-3xl text-[#E8C66B] mb-2">
                        ॐ नमो नारायणाय
                      </span>
                      <p className="font-display text-lg">Srinivas Sharma Jeeyar</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Architectural Heritage & Verified Contact Strip */}
        <div className="mt-10 px-5 py-5 bg-black/25 backdrop-blur-sm rounded-xl border border-[#DFB24C]/25 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-[#DFB24C]/20">
          <div className="lg:pr-6">
            <p className="text-[11px] uppercase tracking-wider text-[#B9B1A2] font-medium">
              {language === 'kn' ? 'ಪವಿತ್ರ ಕ್ಷೇತ್ರ' : 'Sacred Kshetra · ಪುಣ್ಯಕ್ಷೇತ್ರ'}
            </p>
            <p className="font-display text-sm sm:text-base font-semibold text-[#F7F2E8] mt-1">
              {showEn && 'Srirangapatna, Karnataka'}
              {showEn && showKn && ' · '}
              {showKn && <span className="font-kannada text-sm text-[#E8C66B]">ಶ್ರೀರಂಗಪಟ್ಟಣ</span>}
            </p>
          </div>
          <div className="lg:px-6">
            <p className="text-[11px] uppercase tracking-wider text-[#B9B1A2] font-medium">
              {language === 'kn' ? 'ಪ್ರಮುಖ ವಿಧಿಗಳು' : 'Primary Rites · ಪ್ರಮುಖ ಸೇವೆ'}
            </p>
            <p className="font-display text-sm sm:text-base font-semibold text-[#F7F2E8] mt-1">
              {showEn && 'Narayana Bali & Pitru Karya'}
              {showEn && showKn && ' · '}
              {showKn && <span className="font-kannada text-sm text-[#E8C66B]">ನಾರಾಯಣ ಬಲಿ</span>}
            </p>
          </div>
          <div className="lg:px-6">
            <p className="text-[11px] uppercase tracking-wider text-[#B9B1A2] font-medium">
              {language === 'kn' ? 'ಪಿತೃ ಸೇವೆಗಳು' : 'Ancestral Offerings · ಪಿತೃ ಸೇವೆ'}
            </p>
            <p className="font-display text-sm sm:text-base font-semibold text-[#F7F2E8] mt-1">
              {showEn && 'Shraddha, Tarpana & Pinda'}
              {showEn && showKn && ' · '}
              {showKn && <span className="font-kannada text-sm text-[#E8C66B]">ಶ್ರಾದ್ಧ, ತರ್ಪಣ</span>}
            </p>
          </div>
          <div className="lg:pl-6">
            <p className="text-[11px] uppercase tracking-wider text-[#B9B1A2] font-medium">
              {language === 'kn' ? 'ನೇರ ಸಂಪರ್ಕ' : 'Direct Assistance · ನೇರ ಸಂಪರ್ಕ'}
            </p>
            <p className="font-display text-sm sm:text-base font-semibold text-[#E8C66B] mt-1 tabular-nums flex flex-wrap items-center gap-x-2">
              <a
                href={`tel:${VERIFIED_CONTACT.secondaryPhoneRaw}`}
                className="hover:text-white transition-colors"
              >
                {VERIFIED_CONTACT.secondaryPhoneDisplay}
              </a>
              <span aria-hidden="true" className="text-[#DFB24C]/45">·</span>
              <a
                href={`tel:${VERIFIED_CONTACT.phoneRaw}`}
                className="hover:text-white transition-colors"
              >
                {VERIFIED_CONTACT.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
