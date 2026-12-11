import { useCallback, useEffect, useRef, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import InstagramSection from './components/InstagramSection';
import YouTubeSection from './components/YouTubeSection';
import GalleryAndFaqSection from './components/GalleryAndFaqSection';
import FeedbackSection from './components/FeedbackSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingQuickActions from './components/FloatingQuickActions';
import { DEVOTIONAL_AUDIO_URL, type LanguageMode } from './data/purohitData';
import {
  DEFAULT_OG_IMAGE_PATH,
  SITE_BASE_URL,
  getSeoMetaForPath,
  normalizeSeoPath,
} from './seo/seoRoutes';

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export default function App() {
  const initialRoute =
    typeof window !== 'undefined' ? getSeoMetaForPath(window.location.pathname) : getSeoMetaForPath('/');

  const [currentPath, setCurrentPath] = useState<string>(initialRoute.path);
  const [selectedService, setSelectedService] = useState<string>(
    initialRoute.serviceSelection || 'Narayana Bali',
  );
  const [language, setLanguage] = useState<LanguageMode>(initialRoute.languageMode || 'both');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [awaitingGesture, setAwaitingGesture] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const mapsApiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const scrollToSection = useCallback((selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Scroll to section if initial URL corresponds to a dedicated public SEO route (e.g. /services/narayana-bali)
  useEffect(() => {
    const meta = getSeoMetaForPath(window.location.pathname);
    if (meta.scrollTarget) {
      const target = meta.scrollTarget;
      const timer = window.setTimeout(() => {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 180);
      return () => window.clearTimeout(timer);
    }
  }, []);

  // Keep browser back/forward navigation synced with SEO metadata and scroll position
  useEffect(() => {
    const onPopState = () => {
      const meta = getSeoMetaForPath(window.location.pathname);
      setCurrentPath(meta.path);
      if (meta.languageMode) {
        setLanguage(meta.languageMode);
      }
      if (meta.serviceSelection) {
        setSelectedService(meta.serviceSelection);
      }
      if (meta.scrollTarget) {
        scrollToSection(meta.scrollTarget);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToSection]);

  // Synchronize document <title>, canonical, lang, keywords, and Open Graph metadata
  useEffect(() => {
    const meta = getSeoMetaForPath(currentPath);
    const canonicalUrl = `${SITE_BASE_URL}${meta.path === '/' ? '/' : meta.path}`;
    const ogImageUrl = `${SITE_BASE_URL}${DEFAULT_OG_IMAGE_PATH}`;

    const effectiveLang =
      language === 'kn' ? 'kn' : language === 'en' && meta.path === '/en' ? 'en' : meta.htmlLang;
    document.documentElement.lang = effectiveLang;
    document.title = meta.title;

    upsertMetaTag('name', 'description', meta.description);
    upsertMetaTag('name', 'keywords', meta.keywords);
    upsertCanonicalLink(canonicalUrl);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:locale', language === 'kn' ? 'kn_IN' : meta.ogLocale);
    upsertMetaTag('property', 'og:title', meta.title);
    upsertMetaTag('property', 'og:description', meta.description);
    upsertMetaTag('property', 'og:image', ogImageUrl);
    upsertMetaTag('name', 'twitter:title', meta.title);
    upsertMetaTag('name', 'twitter:description', meta.description);
  }, [currentPath, language]);

  const navigateToPath = useCallback(
    (rawPath: string, fallbackHash?: string) => {
      const normalized = normalizeSeoPath(rawPath);
      const meta = getSeoMetaForPath(normalized);
      setCurrentPath(meta.path);
      if (meta.serviceSelection) {
        setSelectedService(meta.serviceSelection);
      }
      if (window.location.pathname !== meta.path) {
        window.history.pushState({}, '', meta.path);
      }
      const target = meta.scrollTarget || fallbackHash;
      if (target) {
        scrollToSection(target);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [scrollToSection],
  );

  const handleLanguageChange = useCallback(
    (mode: LanguageMode) => {
      setLanguage(mode);
      if (currentPath === '/' || currentPath === '/en' || currentPath === '/kn') {
        const nextPath = mode === 'kn' ? '/kn' : mode === 'en' ? '/en' : '/';
        setCurrentPath(nextPath);
        if (window.location.pathname !== nextPath) {
          window.history.pushState({}, '', nextPath);
        }
      }
    },
    [currentPath],
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.4;

    const tryAutoplay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
        setAwaitingGesture(false);
      } catch {
        setAwaitingGesture(true);
      }
    };

    tryAutoplay();

    const unlockOnFirstInteraction = async () => {
      if (!audioRef.current) return;
      try {
        if (audioRef.current.paused) {
          await audioRef.current.play();
          setIsPlaying(true);
          setAwaitingGesture(false);
        }
      } catch {
        // User can use Play Chant button directly
      }
      window.removeEventListener('pointerdown', unlockOnFirstInteraction);
      window.removeEventListener('keydown', unlockOnFirstInteraction);
    };

    window.addEventListener('pointerdown', unlockOnFirstInteraction, { passive: true });
    window.addEventListener('keydown', unlockOnFirstInteraction, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockOnFirstInteraction);
      window.removeEventListener('keydown', unlockOnFirstInteraction);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
        setAwaitingGesture(false);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const handleEnquireService = (serviceName: string) => {
    setSelectedService(serviceName);
    navigateToPath('/contact', '#contact');
  };

  const pageContent = (
    <div className="min-h-screen flex flex-col bg-[#08140F] text-[#F7F2E8] pb-16 sm:pb-0">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <audio
        ref={audioRef}
        src={DEVOTIONAL_AUDIO_URL}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <Navbar
        language={language}
        onLanguageChange={handleLanguageChange}
        onBookClick={() => navigateToPath('/contact', '#contact')}
        onNavigate={navigateToPath}
      />

      <main className="flex-1">
        <HeroSection
          language={language}
          onLanguageChange={handleLanguageChange}
          onEnquireClick={() => navigateToPath('/contact', '#contact')}
          onExploreServices={() => navigateToPath('/services', '#services')}
          isAudioPlaying={isPlaying}
          onToggleAudio={togglePlay}
        />
        <AboutSection language={language} />
        <ServicesSection
          language={language}
          onEnquireService={handleEnquireService}
          onNavigate={navigateToPath}
        />
        <InstagramSection language={language} />
        <YouTubeSection language={language} />
        <GalleryAndFaqSection language={language} />
        <FeedbackSection language={language} />
        <ContactSection
          language={language}
          selectedService={selectedService}
          hasMapsApiKey={Boolean(mapsApiKey)}
        />
      </main>

      <Footer
        language={language}
        onLanguageChange={handleLanguageChange}
        onNavigate={navigateToPath}
      />
      <FloatingQuickActions
        language={language}
        isPlaying={isPlaying}
        isMuted={isMuted}
        awaitingGesture={awaitingGesture}
        onTogglePlay={togglePlay}
        onToggleMute={toggleMute}
      />
    </div>
  );

  return mapsApiKey ? (
    <APIProvider apiKey={mapsApiKey} region="IN" language="en">
      {pageContent}
    </APIProvider>
  ) : (
    pageContent
  );
}
