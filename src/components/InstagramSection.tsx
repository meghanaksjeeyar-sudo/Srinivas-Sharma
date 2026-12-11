import { useState } from 'react';
import { Instagram, ExternalLink } from 'lucide-react';
import { INSTAGRAM_HIGHLIGHTS, VERIFIED_CONTACT, type LanguageMode } from '../data/purohitData';

interface InstagramSectionProps {
  language: LanguageMode;
}

export default function InstagramSection({ language }: InstagramSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const showEn = language === 'both' || language === 'en';
  const showKn = language === 'both' || language === 'kn';

  return (
    <section
      id="instagram"
      className="bg-[linear-gradient(180deg,#0A1812_0%,#08140F_100%)] text-[#F7F2E8] border-b border-[#DFB24C]/25 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DFB24C]/25">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C66B]">
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>{VERIFIED_CONTACT.instagramHandle}</span>
              <span aria-hidden="true" className="text-[#DFB24C]/50">·</span>
              <span>
                {language === 'kn' ? 'ದೈನಂದಿನ ದರ್ಶನ ಮತ್ತು ಪೂಜಾ ಮಾಹಿತಿ' : 'Daily Darshana & Ritual Updates'}
              </span>
            </div>

            {showEn && (
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FBF7EE]">
                Follow Us on Instagram
              </h2>
            )}
            {showKn && (
              <h2
                className={`font-kannada-display font-semibold ${
                  language === 'kn' ? 'text-2xl sm:text-4xl text-[#FBF7EE]' : 'text-xl sm:text-2xl text-[#E8C66B]'
                }`}
              >
                ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ನಲ್ಲಿ ನಮ್ಮನ್ನು ಅನುಸರಿಸಿ
              </h2>
            )}

            <p className="text-base text-[#D6CFC2] leading-relaxed">
              {showEn &&
                'Experience moments from sacred Srirangapatna temple traditions, Kaveri ghat prayers, Vedic sankalpas, and devotional inspirations shared on our official Instagram page.'}
              {showEn && showKn && ' '}
              {showKn && (
                <span className="font-kannada block mt-1.5 text-[15px] text-[#CEC5B6]">
                  ಶ್ರೀರಂಗಪಟ್ಟಣದ ಪವಿತ್ರ ದೇವಾಲಯ ಸಂಪ್ರದಾಯಗಳು, ಕಾವೇರಿ ಘಟ್ಟದ ಪ್ರಾರ್ಥನೆಗಳು ಹಾಗೂ ವೈದಿಕ ಪೂಜೆಗಳ ದೃಶ್ಯಗಳನ್ನು ನಮ್ಮ ಅಧಿಕೃತ ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ ಪುಟದಲ್ಲಿ ವೀಕ್ಷಿಸಿ.
                </span>
              )}
            </p>
          </div>

          <a
            href={VERIFIED_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#1A1308] bg-gradient-to-b from-[#F4D57F] via-[#DFB24C] to-[#BC8823] hover:brightness-105 rounded-full transition-all whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66B]"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'kn' ? 'ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ನಲ್ಲಿ ಫಾಲೋ ಮಾಡಿ' : 'Follow on Instagram'}
            </span>
            <ExternalLink className="w-3.5 h-3.5 opacity-85" aria-hidden="true" />
          </a>
        </div>

        {/* Instagram Highlights Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INSTAGRAM_HIGHLIGHTS.map((post) => {
            const hasImage = Boolean(post.image) && !failedImages[post.id];

            return (
              <a
                key={post.id}
                href={VERIFIED_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl overflow-hidden border border-[#DFB24C]/25 bg-black/30 hover:border-[#E8C66B]/75 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66B]"
              >
                {hasImage ? (
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#120D09]">
                    <img
                      src={post.image}
                      alt={`${post.title.en} – Srinivas Sharma Jeeyar Srirangapatna`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [post.id]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] bg-gradient-to-br from-[#2A130D] to-[#0B1B14] text-[#FBF7EE] p-6 flex flex-col items-center justify-center text-center border-b border-[#DFB24C]/20">
                    <span className="font-devanagari text-xl sm:text-2xl text-[#E8C66B] leading-relaxed">
                      {post.sanskritLine || 'ॐ नमो रङ्गनाथाय नमः'}
                    </span>
                    {post.transliteration && (
                      <p className="text-xs text-[#DED5C7] mt-3 font-display tracking-wide">
                        {post.transliteration}
                      </p>
                    )}
                  </div>
                )}

                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#B9B1A2]">
                    <span>
                      {language === 'kn' ? post.category.kn : post.category.en}
                    </span>
                    <span className="text-[#E8C66B] font-medium inline-flex items-center gap-1">
                      {language === 'kn' ? 'ಪ್ರೊಫೈಲ್ ನೋಡಿ' : 'View Profile'}
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                  {showEn && (
                    <h3 className="font-editorial text-lg font-semibold text-[#FBF7EE] group-hover:text-[#E8C66B] transition-colors">
                      {post.title.en}
                    </h3>
                  )}
                  {showKn && (
                    <p
                      className={`font-kannada font-semibold ${
                        language === 'kn' ? 'text-lg text-[#FBF7EE]' : 'text-sm text-[#E8C66B]/90'
                      }`}
                    >
                      {post.title.kn}
                    </p>
                  )}
                  <p className="text-sm text-[#CFC6B8] leading-relaxed">
                    {language === 'kn' ? post.caption.kn : post.caption.en}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
