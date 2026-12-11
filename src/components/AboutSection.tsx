import { useState } from 'react';
import { Phone } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import {
  ABOUT_IMAGE,
  ABOUT_SECONDARY_IMAGE,
  CREST_EMBLEM_IMAGE,
  VERIFIED_CONTACT,
  type LanguageMode,
} from '../data/purohitData';

interface AboutSectionProps {
  language: LanguageMode;
}

export default function AboutSection({ language }: AboutSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [secondaryError, setSecondaryError] = useState(false);

  const showEn = language === 'both' || language === 'en';
  const showKn = language === 'both' || language === 'kn';

  return (
    <section
      id="about"
      className="bg-[radial-gradient(ellipse_at_22%_25%,rgba(223,178,76,0.10),transparent_52%),linear-gradient(180deg,#0A1812_0%,#0E1D16_100%)] text-[#F7F2E8] border-b border-[#DFB24C]/25 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Authentic Purohit Portraits */}
          <div className="lg:col-span-5 space-y-5">
            <figure className="space-y-3">
              <div className="rounded-xl overflow-hidden border border-[#DFB24C]/45 bg-black/40 p-1 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
                <div className="rounded-[9px] overflow-hidden aspect-[4/5] bg-[#120D09]">
                  {!imgError ? (
                    <img
                      src={ABOUT_IMAGE}
                      alt="Srinivas Sharma Jeeyar – Purohit in Srirangapatna seated beside the adorned Perumal sanctum"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#1B120D] to-[#0B1712] text-[#F7F2E8]">
                      <span className="font-kannada text-2xl text-[#E8C66B] mb-2">
                        ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್
                      </span>
                      <p className="font-display text-base">Srinivasa Sharma Jeeyar Purohit</p>
                    </div>
                  )}
                </div>
              </div>
              <figcaption className="text-xs italic text-[#B9B1A2]">
                {showEn &&
                  'Srinivasa Sharma Jeeyar Purohit offering prayers at the sacred sanctum in Srirangapatna.'}
                {showEn && showKn && ' '}
                {showKn && (
                  <span className="font-kannada not-italic text-[#E8C66B]/90">
                    (ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ — ಶ್ರೀರಂಗಪಟ್ಟಣ ಸನ್ನಿಧಿ)
                  </span>
                )}
              </figcaption>
            </figure>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden border border-[#DFB24C]/30 bg-black/35 aspect-[4/3]">
                {!secondaryError && (
                  <img
                    src={ABOUT_SECONDARY_IMAGE}
                    alt="Srinivas Sharma Jeeyar at the Sri Ranganatha puja mandapam in Srirangapatna"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setSecondaryError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
              <div className="rounded-xl overflow-hidden border border-[#DFB24C]/40 bg-[#140D07] aspect-[4/3]">
                <img
                  src={CREST_EMBLEM_IMAGE}
                  alt="Garuda-Narayana emblem of Srinivas Sharma Jeeyar – Srirangapatna Purohit"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C66B]">
                {showEn && 'About Srinivasa Sharma Jeeyar Purohit'}
                {showEn && showKn && ' · '}
                {showKn && (
                  <span className="font-kannada normal-case tracking-normal text-sm">
                    ಪುರೋಹಿತರ ಪರಿಚಯ
                  </span>
                )}
              </p>

              {showEn && (
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FBF7EE] leading-tight">
                  Devoted Stewardship of Vedic Tradition in Adi Ranga Kshetra
                </h2>
              )}
              {showKn && (
                <h2
                  className={`font-kannada-display font-semibold leading-snug ${
                    language === 'kn' ? 'text-2xl sm:text-3xl text-[#FBF7EE]' : 'text-xl sm:text-2xl text-[#E8C66B]'
                  }`}
                >
                  ಆದಿ ರಂಗ ಕ್ಷೇತ್ರ ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ಶಾಸ್ತ್ರೋಕ್ತ ವೈದಿಕ ಸೇವೆ ಹಾಗೂ ಪರಂಪರೆ
                </h2>
              )}
            </div>

            <div className="space-y-4 text-base text-[#D6CFC2] leading-relaxed max-w-2xl">
              {showEn && (
                <>
                  <p className="first-letter:text-5xl first-letter:font-editorial first-letter:font-semibold first-letter:text-[#E8C66B] first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                    Situated on an island formed by the sacred Kaveri River, Srirangapatna has
                    been revered for centuries as Adi Ranga Kshetra—one of the holiest centres
                    for Vaishnava devotion, Vedic learning, and ancestral rites (Pitru Karya).
                  </p>
                  <p>
                    As a trusted <strong className="text-[#F6D782]">Purohit in Srirangapatna</strong>{' '}
                    (<strong className="text-[#F6D782]">Srirangapatna Purohit</strong>),{' '}
                    <strong className="text-[#F6D782]">Srinivas Sharma Jeeyar</strong> serves
                    devotees and visiting families with authentic, unhurried Vedic purohit
                    guidance and{' '}
                    <strong className="text-[#F6D782]">Hindu Religious Services Srirangapatna</strong>.
                    Every ritual—from solemn ancestral ceremonies like{' '}
                    <strong className="text-[#F6D782]">Narayana Bali Srirangapatna</strong>,{' '}
                    <strong className="text-[#F6D782]">Pitru Karya Srirangapatna</strong>,
                    Mahalaya and Varshika Shraddha, Tila Tarpana, and Pinda Pradana to auspicious
                    Shubha Karyas such as Kumbha Vivaha, Kadali Vivaha, and Grihapravesha—is
                    performed strictly according to Shastraic injunctions.
                  </p>
                </>
              )}

              {showKn && (
                <div className="font-kannada space-y-3 text-[15px] text-[#DED5C7] leading-relaxed pt-1">
                  <p>
                    ಪವಿತ್ರ ಕಾವೇರಿ ನದಿಯಿಂದ ಸುತ್ತುವರಿದಿರುವ ಶ್ರೀರಂಗಪಟ್ಟಣವು ಶತಮಾನಗಳಿಂದಲೂ
                    &apos;ಆದಿ ರಂಗ ಕ್ಷೇತ್ರ&apos;ವೆಂದು ಪ್ರಸಿದ್ಧವಾಗಿದ್ದು, ವೈಷ್ಣವ ಭಕ್ತಿ, ವೇದಾಧ್ಯಯನ
                    ಹಾಗೂ ಪಿತೃ ಕಾರ್ಯಗಳಿಗೆ ಅತ್ಯಂತ ಪುಣ್ಯಪ್ರದವಾದ ಕ್ಷೇತ್ರವಾಗಿದೆ.
                  </p>
                  <p>
                    <strong className="text-[#F6D782]">ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ಪುರೋಹಿತರು</strong>{' '}
                    (<strong className="text-[#F6D782]">ಶ್ರೀರಂಗಪಟ್ಟಣ ಪುರೋಹಿತರು</strong>) ಆಗಿರುವ{' '}
                    <strong className="text-[#F6D782]">ಶ್ರೀನಿವಾಸ್ ಶರ್ಮಾ ಜೀಯರ್</strong> (ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್) ಅವರು
                    ಭಕ್ತರಿಗೆ ಹಾಗೂ ದೂರದ ಊರುಗಳಿಂದ ಬರುವ ಕುಟುಂಬಗಳಿಗೆ ಶಾಸ್ತ್ರೋಕ್ತ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ{' '}
                    <strong className="text-[#F6D782]">ನಾರಾಯಣ ಬಲಿ ಶ್ರೀರಂಗಪಟ್ಟಣ</strong>,{' '}
                    <strong className="text-[#F6D782]">ಪಿತೃ ಕಾರ್ಯ ಶ್ರೀರಂಗಪಟ್ಟಣ</strong>,
                    ಮಹಾಲಯ ಮತ್ತು ವಾರ್ಷಿಕ ಶ್ರಾದ್ಧ, ತಿಲ ತರ್ಪಣ, ಪಿಂಡ ಪ್ರದಾನ, ಕುಂಭ ವಿವಾಹ,
                    ಕದಲಿ ವಿವಾಹ ಹಾಗೂ ಗೃಹಪ್ರವೇಶದಂತಹ ಎಲ್ಲಾ{' '}
                    <strong className="text-[#F6D782]">ಧಾರ್ಮಿಕ ಪೂಜಾ ಸೇವೆಗಳು</strong> ಹಾಗೂ ಶುಭ-ಅಪರ ಕಾರ್ಯಗಳನ್ನು ಭಕ್ತಿಪೂರ್ವಕವಾಗಿ
                    ನೆರವೇರಿಸಿಕೊಡುತ್ತಾರೆ.
                  </p>
                </div>
              )}
            </div>

            {/* Clean Hairline Pillars */}
            <div className="pt-6 border-t border-[#DFB24C]/25 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <h3 className="font-editorial text-base font-semibold text-[#FBF7EE]">
                  {showEn && 'Shastraic Purity'}
                  {showEn && showKn && ' · '}
                  {showKn && (
                    <span className="font-kannada text-sm block mt-0.5 text-[#E8C66B]">
                      ಶಾಸ್ತ್ರೋಕ್ತ ಶುದ್ಧತೆ
                    </span>
                  )}
                </h3>
                <p className="text-sm text-[#B9B1A2] mt-1.5 leading-relaxed">
                  {language === 'kn'
                    ? 'ವೇದೋಕ್ತ ವಿಧಿ, ಗೋತ್ರ ಸಂಕಲ್ಪ ಮತ್ತು ಶುಭ ಮುಹೂರ್ತದ ನಿಖರ ಪಾಲನೆ.'
                    : 'Complete adherence to traditional Vedic vidhi, Gotra sankalpa, and sacred timings.'}
                </p>
              </div>
              <div>
                <h3 className="font-editorial text-base font-semibold text-[#FBF7EE]">
                  {showEn && 'Complete Samagri'}
                  {showEn && showKn && ' · '}
                  {showKn && (
                    <span className="font-kannada text-sm block mt-0.5 text-[#E8C66B]">
                      ಪೂಜಾ ಸಾಮಗ್ರಿ ವ್ಯವಸ್ಥೆ
                    </span>
                  )}
                </h3>
                <p className="text-sm text-[#B9B1A2] mt-1.5 leading-relaxed">
                  {language === 'kn'
                    ? 'ಕಲಶ, ದರ್ಭೆ, ಕಪ್ಪು ಎಳ್ಳು ಹಾಗೂ ಎಲ್ಲಾ ಪೂಜಾ ಸಾಮಗ್ರಿಗಳ ಸಂಪೂರ್ಣ ವ್ಯವಸ್ಥೆ.'
                    : 'Authentic brass vessels, darbha grass, black sesame, and ritual articles arranged smoothly.'}
                </p>
              </div>
              <div>
                <h3 className="font-editorial text-base font-semibold text-[#FBF7EE]">
                  {showEn && 'Bilingual Guidance'}
                  {showEn && showKn && ' · '}
                  {showKn && (
                    <span className="font-kannada text-sm block mt-0.5 text-[#E8C66B]">
                      ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಮಾರ್ಗದರ್ಶನ
                    </span>
                  )}
                </h3>
                <p className="text-sm text-[#B9B1A2] mt-1.5 leading-relaxed">
                  {language === 'kn'
                    ? 'ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಅರ್ಥವಾಗುವಂತೆ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸರಳ ವಿವರಣೆ.'
                    : 'Step-by-step instructions in Kannada and English so every family participates with peace.'}
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`tel:${VERIFIED_CONTACT.secondaryPhoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#1A1308] bg-gradient-to-b from-[#F0CE75] to-[#C28F29] hover:brightness-105 rounded-full transition-all whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">{VERIFIED_CONTACT.secondaryPhoneDisplay}</span>
              </a>
              <a
                href={`tel:${VERIFIED_CONTACT.phoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F7F2E8] bg-black/35 hover:bg-black/55 border border-[#DFB24C]/45 rounded-full transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#E8C66B]" aria-hidden="true" />
                <span className="tabular-nums">{VERIFIED_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={`${VERIFIED_CONTACT.whatsappBase}?text=${encodeURIComponent(
                  'Namaskara Srinivas Sharma Jeeyar, I would like to enquire about a ritual in Srirangapatna.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F7F2E8] bg-black/35 hover:bg-black/55 border border-[#4ADE80]/45 rounded-full transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#4ADE80]" />
                <span>{language === 'kn' ? 'ವಾಟ್ಸಾಪ್ ಸಂದೇಶ' : 'WhatsApp Message'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
