import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CREST_EMBLEM_IMAGE, type LanguageMode } from '../data/purohitData';

interface NavbarProps {
  language: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  onBookClick: () => void;
  onNavigate: (path: string, fallbackHash?: string) => void;
}

const NAV_ITEMS = [
  { labelEn: 'Home', labelKn: 'ಮುಖಪುಟ', href: '/', hash: '#home' },
  { labelEn: 'Services', labelKn: 'ಪೂಜಾ ಸೇವೆಗಳು', href: '/services', hash: '#services' },
  { labelEn: 'Gallery', labelKn: 'ಚಿತ್ರಮಾಲಿಕೆ', href: '/gallery', hash: '#gallery' },
  { labelEn: 'Feedback', labelKn: 'ಅಭಿಪ್ರಾಯ', href: '/feedback', hash: '#feedback' },
  { labelEn: 'Contact', labelKn: 'ಸಂಪರ್ಕಿಸಿ', href: '/contact', hash: '#contact' },
];

export default function Navbar({
  language,
  onLanguageChange,
  onBookClick,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  const brandText =
    language === 'kn' ? 'ಶ್ರೀರಂಗಪಟ್ಟಣ ಪೂಜಾ ಸೇವೆಗಳು' : 'Srirangapatna Pooja Services';
  const ctaText = language === 'kn' ? 'ಸಂಪರ್ಕ / ಬುಕಿಂಗ್' : 'Book Consultation';

  return (
    <header className="sticky top-0 z-40 bg-[#08140F]/95 backdrop-blur-md border-b border-[#DFB24C]/25 text-[#F7F2E8]">
      <div className="temple-border-top w-full" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark with Official Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/', '#home')}
          className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-semibold tracking-wide text-[#F7F2E8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFB24C]"
        >
          <img
            src={CREST_EMBLEM_IMAGE}
            alt="Srinivas Sharma Jeeyar – Srirangapatna Purohit Logo"
            loading="eager"
            decoding="async"
            className="w-9 h-9 rounded-full object-cover border border-[#DFB24C]/75 shrink-0"
          />
          <span>{brandText}</span>
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D6CFC2]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href, item.hash)}
              className="relative py-1 hover:text-[#DFB24C] transition-colors duration-200 whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#DFB24C] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFB24C]"
            >
              {language === 'kn' ? item.labelKn : item.labelEn}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-[#1A1308] bg-gradient-to-b from-[#E5BC5E] to-[#C28F29] hover:brightness-105 rounded-md transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFB24C]"
          >
            {ctaText}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#DFB24C] hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#DFB24C]/25 bg-[#0D1A14] px-4 py-4 space-y-2 text-[#F7F2E8]">
          <div className="flex items-center gap-1 p-1 bg-black/30 border border-[#DFB24C]/25 rounded-lg mb-2">
            {(
              [
                { id: 'both', label: 'ಕನ್ನಡ + EN' },
                { id: 'kn', label: 'ಕನ್ನಡ' },
                { id: 'en', label: 'English' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onLanguageChange(opt.id)}
                className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  language === opt.id
                    ? 'bg-[#DFB24C] text-[#1A1308]'
                    : 'text-[#D6CFC2] hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href, item.hash)}
              className="block w-full text-left px-3 py-3 text-sm font-medium text-[#F7F2E8] hover:bg-white/10 hover:text-[#DFB24C] rounded-md transition-colors cursor-pointer"
            >
              {language === 'kn'
                ? item.labelKn
                : language === 'en'
                  ? item.labelEn
                  : `${item.labelEn} · ${item.labelKn}`}
            </a>
          ))}
          <a
            href="/about"
            onClick={(e) => handleLinkClick(e, '/about', '#about')}
            className="block w-full text-left px-3 py-3 text-sm font-medium text-[#F7F2E8] hover:bg-white/10 hover:text-[#DFB24C] rounded-md transition-colors"
          >
            {language === 'kn' ? 'ಪರಿಚಯ' : 'About Us · ಪರಿಚಯ'}
          </a>
          <a
            href="#videos"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-left px-3 py-3 text-sm font-medium text-[#F7F2E8] hover:bg-white/10 hover:text-[#DFB24C] rounded-md transition-colors"
          >
            {language === 'kn' ? 'ಯೂಟ್ಯೂಬ್ ವೀಡಿಯೊಗಳು' : 'YouTube Videos · ವೀಡಿಯೊಗಳು'}
          </a>
          <a
            href="/faq"
            onClick={(e) => handleLinkClick(e, '/faq', '#faq')}
            className="block w-full text-left px-3 py-3 text-sm font-medium text-[#F7F2E8] hover:bg-white/10 hover:text-[#DFB24C] rounded-md transition-colors"
          >
            {language === 'kn' ? 'ಪ್ರಶ್ನೋತ್ತರಗಳು' : 'FAQ · ಪ್ರಶ್ನೋತ್ತರ'}
          </a>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-[#1A1308] bg-gradient-to-b from-[#E5BC5E] to-[#C28F29] rounded-md transition-all cursor-pointer"
            >
              {ctaText}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
