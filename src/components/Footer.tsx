import { Instagram, Youtube, Phone, MapPin } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import {
  CREST_EMBLEM_IMAGE,
  RITUAL_SERVICES,
  VERIFIED_CONTACT,
  type LanguageMode,
} from '../data/purohitData';

interface FooterProps {
  language: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  onNavigate: (path: string, fallbackHash?: string) => void;
}

const SERVICE_SEO_PATHS: Record<string, string> = {
  'narayana-bali': '/services/narayana-bali',
  'pitru-karya': '/services/pitru-karya',
  shraddha: '/services/shraddha',
  tarpana: '/services/tarpana',
  'pinda-pradana': '/services/pinda-pradana',
  'shubha-karyas-vedic-rituals': '/services/vedic-ceremonies',
};

export default function Footer({ language, onLanguageChange, onNavigate }: FooterProps) {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer className="bg-[#060F0B] text-[#F7F2E8] border-t border-[#DFB24C]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#DFB24C]/20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src={CREST_EMBLEM_IMAGE}
                alt="Srinivas Sharma Jeeyar – Srirangapatna Purohit Official Logo"
                loading="lazy"
                decoding="async"
                className="w-14 h-16 rounded-lg object-cover border border-[#DFB24C]/65 shrink-0"
              />
              <div>
                <p className="font-kannada text-xs text-[#E8C66B]">
                  ॐ नमो रङ्गनाथाय नमः · ಓಂ ನಮೋ ರಂಗನಾಥಾಯ ನಮಃ
                </p>
                <h2 className="font-editorial text-lg font-semibold text-[#FBF7EE] mt-1">
                  Srirangapatna Pooja Services
                </h2>
                <p className="text-xs font-medium text-[#F6D782]">
                  Srinivas Sharma Jeeyar · Srirangapatna Purohit
                </p>
                <p className="font-kannada text-xs text-[#D6CFC2] mt-0.5">
                  ಶ್ರೀರಂಗಪಟ್ಟಣ ಪೂಜಾ ಸೇವೆಗಳು · ಶ್ರೀನಿವಾಸ್ ಶರ್ಮಾ ಜೀಯರ್ (ಶ್ರೀರಂಗಪಟ್ಟಣ ಪುರೋಹಿತರು)
                </p>
              </div>
            </div>
            <p className="text-sm text-[#CFC6B8] leading-relaxed max-w-sm">
              {language === 'kn'
                ? 'ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ಪುರೋಹಿತರು ಶ್ರೀನಿವಾಸ್ ಶರ್ಮಾ ಜೀಯರ್: ನಾರಾಯಣ ಬಲಿ ಶ್ರೀರಂಗಪಟ್ಟಣ, ಪಿತೃ ಕಾರ್ಯ ಶ್ರೀರಂಗಪಟ್ಟಣ, ಶ್ರಾದ್ಧ, ತರ್ಪಣ, ಪಿಂಡ ಪ್ರದಾನ ಹಾಗೂ ಎಲ್ಲಾ ಧಾರ್ಮಿಕ ಪೂಜಾ ಸೇವೆಗಳು.'
                : 'Srinivas Sharma Jeeyar – trusted Purohit in Srirangapatna for Hindu Religious Services Srirangapatna including Narayana Bali Srirangapatna, Pitru Karya Srirangapatna, Shraddha, Tarpana, Pinda Pradana, and auspicious Vedic ceremonies.'}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={VERIFIED_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Srinivas Sharma Jeeyar on Instagram"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-black/45 hover:bg-black/70 border border-[#DFB24C]/30 text-xs font-medium text-[#FBF7EE] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#E8C66B]" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={VERIFIED_CONTACT.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe to Srirangapatna YouTube channel"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-black/45 hover:bg-black/70 border border-[#DFB24C]/30 text-xs font-medium text-[#FBF7EE] transition-colors"
              >
                <Youtube className="w-4 h-4 text-[#FF4E45]" aria-hidden="true" />
                <span>YouTube</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#E8C66B]">
              {language === 'kn' ? 'ತ್ವರಿತ ಕೊಂಡಿಗಳು' : 'Quick Links'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC6B8]">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/', '#home')}
                  className="hover:text-[#E8C66B] transition-colors"
                >
                  {language === 'kn' ? 'ಮುಖಪುಟ' : 'Home · ಮುಖಪುಟ'}
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLinkClick(e, '/about', '#about')}
                  className="hover:text-[#E8C66B] transition-colors"
                >
                  {language === 'kn' ? 'ಪರಿಚಯ' : 'About Us · ಪರಿಚಯ'}
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleLinkClick(e, '/services', '#services')}
                  className="hover:text-[#E8C66B] transition-colors"
                >
                  {language === 'kn' ? 'ಪೂಜಾ ಸೇವೆಗಳು' : 'Services · ಸೇವೆಗಳು'}
                </a>
              </li>
              <li>
                <a
                  href="/gallery"
                  onClick={(e) => handleLinkClick(e, '/gallery', '#gallery')}
                  className="hover:text-[#E8C66B] transition-colors"
                >
                  {language === 'kn' ? 'ಚಿತ್ರಮಾಲಿಕೆ' : 'Photo Gallery'}
                </a>
              </li>
              <li>
                <a href="#videos" className="hover:text-[#E8C66B] transition-colors">
                  {language === 'kn' ? 'ವೀಡಿಯೊಗಳು' : 'Video Gallery'}
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  onClick={(e) => handleLinkClick(e, '/faq', '#faq')}
                  className="hover:text-[#E8C66B] transition-colors"
                >
                  {language === 'kn' ? 'ಪ್ರಶ್ನೋತ್ತರ' : 'FAQ'}
                </a>
              </li>
              <li>
                <a
                  href="/feedback"
                  onClick={(e) => handleLinkClick(e, '/feedback', '#feedback')}
                  className="hover:text-[#E8C66B] transition-colors"
                >
                  {language === 'kn' ? 'ಅಭಿಪ್ರಾಯ' : 'Feedback · ಅಭಿಪ್ರಾಯ'}
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact', '#contact')}
                  className="hover:text-[#E8C66B] transition-colors"
                >
                  {language === 'kn' ? 'ಸಂಪರ್ಕಿಸಿ' : 'Contact · ಸಂಪರ್ಕ'}
                </a>
              </li>
            </ul>
          </div>

          {/* Religious Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#E8C66B]">
              {language === 'kn' ? 'ಪೂಜಾ ಸೇವೆಗಳು' : 'Religious Services'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CFC6B8]">
              {RITUAL_SERVICES.map((service) => {
                const servicePath = SERVICE_SEO_PATHS[service.id] || '/services';
                return (
                  <li key={service.id}>
                    <a
                      href={servicePath}
                      onClick={(e) =>
                        handleLinkClick(e, servicePath, `#service-${service.id}`)
                      }
                      className="hover:text-[#E8C66B] transition-colors"
                    >
                      {language === 'kn'
                        ? service.kannadaName
                        : language === 'en'
                          ? service.name
                          : `${service.name} (${service.kannadaName})`}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Information + Language Mode */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#E8C66B]">
              {language === 'kn' ? 'ಸಂಪರ್ಕ ಮಾಹಿತಿ' : 'Contact Information'}
            </h3>
            <div className="space-y-3 text-sm text-[#CFC6B8]">
              <a
                href={`tel:${VERIFIED_CONTACT.secondaryPhoneRaw}`}
                className="flex items-center gap-2.5 hover:text-[#E8C66B] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E8C66B] shrink-0" aria-hidden="true" />
                <span>{VERIFIED_CONTACT.secondaryPhoneDisplay}</span>
              </a>
              <a
                href={`tel:${VERIFIED_CONTACT.phoneRaw}`}
                className="flex items-center gap-2.5 hover:text-[#E8C66B] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E8C66B] shrink-0" aria-hidden="true" />
                <span>{VERIFIED_CONTACT.phoneDisplay}</span>
              </a>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={`${VERIFIED_CONTACT.whatsappSecondary}?text=${encodeURIComponent(
                    'Namaskara Srinivas Sharma Jeeyar, I would like to enquire about a pooja in Srirangapatna.',
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-black/45 hover:bg-black/70 border border-[#4ADE80]/45 text-xs font-medium text-[#FBF7EE] transition-colors tabular-nums"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ADE80]" />
                  <span>91648 00900</span>
                </a>
                <a
                  href={`${VERIFIED_CONTACT.whatsappBase}?text=${encodeURIComponent(
                    'Namaskara Srinivas Sharma Jeeyar, I would like to enquire about a pooja in Srirangapatna.',
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-black/45 hover:bg-black/70 border border-[#4ADE80]/45 text-xs font-medium text-[#FBF7EE] transition-colors tabular-nums"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#4ADE80]" />
                  <span>98803 28388</span>
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E8C66B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {language === 'kn'
                    ? `${VERIFIED_CONTACT.locationShortKn} — ಕಾವೇರಿ ನದಿ ಘಟ್ಟಗಳು ಹಾಗೂ ತ್ರಿವೇಣಿ ಸಂಗಮ`
                    : `${VERIFIED_CONTACT.locationShort} — Kaveri River Ghats & Triveni Sangama`}
                </span>
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <p className="text-xs text-[#B9B1A2]">Language / ಭಾಷೆ</p>
              <div className="inline-flex items-center gap-1 p-1 bg-black/45 border border-[#DFB24C]/25 rounded-md">
                {(
                  [
                    { id: 'both', label: 'ಕನ್ನಡ + EN', href: '/' },
                    { id: 'kn', label: 'ಕನ್ನಡ', href: '/kn' },
                    { id: 'en', label: 'English', href: '/en' },
                  ] as const
                ).map((opt) => (
                  <a
                    key={opt.id}
                    href={opt.href}
                    hrefLang={opt.id === 'kn' ? 'kn-IN' : opt.id === 'en' ? 'en-IN' : undefined}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                      e.preventDefault();
                      onLanguageChange(opt.id);
                    }}
                    className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                      language === opt.id
                        ? 'bg-gradient-to-b from-[#F0CE75] to-[#C28F29] text-[#1A1308] font-semibold'
                        : 'text-[#CFC6B8] hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B9B1A2]">
          <p>
            © {new Date().getFullYear()} Srirangapatna Pooja Services by Srinivas Sharma Jeeyar – Srirangapatna Purohit.
          </p>
          <p>Srirangapatna, Karnataka · ಶ್ರೀರಂಗಪಟ್ಟಣ, ಕರ್ನಾಟಕ</p>
        </div>
      </div>
    </footer>
  );
}
