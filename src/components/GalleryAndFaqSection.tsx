import { useState } from 'react';
import { ChevronDown, X, Maximize2 } from 'lucide-react';
import {
  FAQ_ITEMS,
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
  type LanguageMode,
} from '../data/purohitData';

interface GalleryAndFaqSectionProps {
  language: LanguageMode;
}

const CATEGORY_LABELS: Record<GalleryCategory, { en: string; kn: string }> = {
  All: { en: 'All Photos', kn: 'ಎಲ್ಲಾ ಚಿತ್ರಗಳು' },
  'Purohit & Pooja': { en: 'Purohit & Pooja', kn: 'ಪುರೋಹಿತರು ಮತ್ತು ಪೂಜೆ' },
  'Deity & Darshana': { en: 'Deity & Darshana', kn: 'ದೇವರು ಮತ್ತು ದರ್ಶನ' },
  'Banners & Emblems': { en: 'Banners & Emblems', kn: 'ಮಾಹಿತಿ ಫಲಕ' },
  'Temple & Ghat': { en: 'Temple & Ghat', kn: 'ಕ್ಷೇತ್ರ ಮತ್ತು ಘಟ್ಟ' },
};

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Purohit & Pooja',
  'Deity & Darshana',
  'Banners & Emblems',
  'Temple & Ghat',
];

export default function GalleryAndFaqSection({ language }: GalleryAndFaqSectionProps) {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const showEn = language === 'both' || language === 'en';
  const showKn = language === 'both' || language === 'kn';

  const filteredPhotos = GALLERY_PHOTOS.filter((item) =>
    category === 'All' ? true : item.category === category,
  );

  return (
    <>
      {/* Photo Gallery Section */}
      <section
        id="gallery"
        className="bg-[linear-gradient(180deg,#091610_0%,#0E1B15_100%)] text-[#F7F2E8] border-b border-[#DFB24C]/25 py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#DFB24C]/25">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C66B]">
                {language === 'kn' ? 'ಪವಿತ್ರ ಪರಂಪರೆ · ಚಿತ್ರ ಸಂಗ್ರಹ' : 'Sacred Heritage · Photo Archive'}
              </p>
              {showEn && (
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FBF7EE]">
                  Srirangapatna Temple, Purohit &amp; Ritual Gallery
                </h2>
              )}
              {showKn && (
                <h2
                  className={`font-kannada-display font-semibold ${
                    language === 'kn' ? 'text-2xl sm:text-4xl text-[#FBF7EE]' : 'text-xl sm:text-2xl text-[#E8C66B]'
                  }`}
                >
                  ಶ್ರೀರಂಗಪಟ್ಟಣ ದೇವಾಲಯ, ಪುರೋಹಿತರು ಹಾಗೂ ಪೂಜಾ ವಿಧಿಗಳ ಚಿತ್ರಮಾಲಿಕೆ
                </h2>
              )}
              <p className="text-base text-[#D6CFC2] leading-relaxed">
                {language === 'kn'
                  ? 'ದೇವರ ದರ್ಶನ, ಪೂಜಾ ವಿಧಿವಿಧಾನಗಳು, ಕಾವೇರಿ ಘಟ್ಟ ಹಾಗೂ ಮಾಹಿತಿ ಫಲಕಗಳ ಸಂಪೂರ್ಣ ಚಿತ್ರ ಸಂಗ್ರಹ.'
                  : 'Authentic photographs of Srinivasa Sharma Jeeyar Purohit, sacred deity darshana, Pitru Karya rituals, and Srirangapatna heritage.'}
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter gallery photos"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-black/45 border border-[#DFB24C]/30 rounded-lg self-start lg:self-auto backdrop-blur-sm"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    category === cat
                      ? 'bg-gradient-to-b from-[#F0CE75] to-[#C28F29] text-[#1A1308]'
                      : 'text-[#D6CFC2] hover:text-white'
                  }`}
                >
                  {language === 'kn'
                    ? CATEGORY_LABELS[cat].kn
                    : CATEGORY_LABELS[cat].en}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((photo) => {
              const failed = failedImages[photo.id];
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className="group text-left rounded-xl overflow-hidden border border-[#DFB24C]/25 bg-black/30 hover:border-[#E8C66B]/75 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66B]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#120D09]">
                    {!failed ? (
                      <img
                        src={photo.image}
                        alt={`${photo.title.en} – Srirangapatna Purohit Gallery`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className={`w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ${
                          photo.objectPosition === 'top' ? 'object-top' : 'object-center'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#140D07] text-[#FBF7EE] p-6 text-center">
                        <span className="font-display text-base">
                          {language === 'kn' ? photo.title.kn : photo.title.en}
                        </span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-md bg-black/65 border border-[#DFB24C]/35 text-[#E8C66B] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs font-medium text-[#E8C66B]">
                      {language === 'kn'
                        ? photo.categoryKn
                        : language === 'en'
                          ? photo.category
                          : `${photo.category} · ${photo.categoryKn}`}
                    </p>
                    {showEn && (
                      <h3 className="font-editorial text-lg font-semibold text-[#FBF7EE] group-hover:text-[#E8C66B] transition-colors">
                        {photo.title.en}
                      </h3>
                    )}
                    {showKn && (
                      <p
                        className={`font-kannada font-semibold ${
                          language === 'kn' ? 'text-lg text-[#FBF7EE]' : 'text-sm text-[#E8C66B]/90'
                        }`}
                      >
                        {photo.title.kn}
                      </p>
                    )}
                    <p className="text-sm text-[#CFC6B8] leading-relaxed">
                      {language === 'kn' ? photo.caption.kn : photo.caption.en}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title.en}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0D1A14] text-[#F7F2E8] rounded-xl overflow-hidden border border-[#DFB24C]/50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/75 border border-[#DFB24C]/45 text-[#E8C66B] hover:bg-black flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-black max-h-[75vh] flex items-center justify-center">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title.en}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 sm:p-6 space-y-1 border-t border-[#DFB24C]/25">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8C66B]">
                {selectedPhoto.category} · {selectedPhoto.categoryKn}
              </p>
              <h3 className="font-editorial text-xl font-semibold text-[#FBF7EE]">
                {selectedPhoto.title.en} — {selectedPhoto.title.kn}
              </h3>
              <p className="text-sm text-[#D6CFC2]">{selectedPhoto.caption.en}</p>
              <p className="text-sm font-kannada text-[#CEC5B6]">{selectedPhoto.caption.kn}</p>
            </div>
          </div>
        </div>
      )}

      {/* Frequently Asked Questions Section */}
      <section
        id="faq"
        className="bg-[linear-gradient(180deg,#121712_0%,#0B1913_100%)] text-[#F7F2E8] border-b border-[#DFB24C]/25 py-16 lg:py-24"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 pb-10 border-b border-[#DFB24C]/25">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C66B]">
              {language === 'kn' ? 'ಭಕ್ತರ ಮಾರ್ಗದರ್ಶನ · ಪ್ರಶ್ನೋತ್ತರಗಳು' : 'Devotee Guidance · Questions & Preparation'}
            </p>
            {showEn && (
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FBF7EE]">
                Frequently Asked Questions
              </h2>
            )}
            {showKn && (
              <h2
                className={`font-kannada-display font-semibold ${
                  language === 'kn' ? 'text-2xl sm:text-4xl text-[#FBF7EE]' : 'text-xl sm:text-2xl text-[#E8C66B]'
                }`}
              >
                ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು ಹಾಗೂ ಉತ್ತರಗಳು
              </h2>
            )}
            <p className="text-base text-[#D6CFC2] max-w-2xl mx-auto">
              {language === 'kn'
                ? 'ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ಪೂಜಾ ಬುಕಿಂಗ್, ಸಾಮಗ್ರಿ ಹಾಗೂ ಸಮಯದ ಕುರಿತು ಉಪಯುಕ್ತ ಮಾಹಿತಿ.'
                : 'Helpful answers regarding Srirangapatna ritual bookings, samagri, arrival timings, and Vedic traditions.'}
            </p>
          </div>

          <div className="divide-y divide-[#DFB24C]/20">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C66B]"
                  >
                    <div className="space-y-1">
                      {showEn && (
                        <span className="block font-editorial text-base sm:text-lg font-semibold text-[#FBF7EE]">
                          {item.question.en}
                        </span>
                      )}
                      {showKn && (
                        <span
                          className={`block font-kannada font-semibold ${
                            language === 'kn'
                              ? 'text-base sm:text-lg text-[#FBF7EE]'
                              : 'text-sm text-[#E8C66B]'
                          }`}
                        >
                          {item.question.kn}
                        </span>
                      )}
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#E8C66B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="mt-3 space-y-2 pr-8">
                      {showEn && (
                        <p className="text-base text-[#D6CFC2] leading-relaxed">
                          {item.answer.en}
                        </p>
                      )}
                      {showKn && (
                        <p className="font-kannada text-[15px] text-[#CEC5B6] leading-relaxed">
                          {item.answer.kn}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
