import { useEffect, useState } from 'react';
import { Youtube, Play, ExternalLink } from 'lucide-react';
import {
  UPLOADED_RITUAL_VIDEOS,
  VERIFIED_CONTACT,
  type LanguageMode,
} from '../data/purohitData';

interface YouTubeSectionProps {
  language: LanguageMode;
}

interface VideoItem {
  id: string;
  title: string;
  category: string;
  isShort: boolean;
  publishedLabel: string;
}

const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: 'td2dO6vAYBI',
    title: 'ನಾರಾಯಣಬಲಿ, ಕುಂಭ ವಿವಾಹ , ಕದಲಿ ವಿವಾಹ , ಹಾಗೂ ಎಲ್ಲಾ ರೀತಿಯ ಶುಭ ಕಾರ್ಯಕ್ರಮಗಳು... ಗೃಹಪ್ರವೇಶ..',
    category: 'Vedic Rituals · ವೈದಿಕ ವಿಧಿ',
    isShort: true,
    publishedLabel: '@srirangapatna',
  },
  {
    id: 'ZIuCnYFj7Wg',
    title: 'ಎಲ್ಲಾ ರೀತಿಯ ಪೂಜೆಗಳಿಗೆ ಸಂಪರ್ಕಿಸಿ: 9880328388',
    category: 'Enquiry · ಸಂಪರ್ಕ',
    isShort: true,
    publishedLabel: '@srirangapatna',
  },
  {
    id: 'p9YyAm_-IBs',
    title: 'Srirangapatna Pooja · ಶ್ರೀರಂಗಪಟ್ಟಣ ಪೂಜಾ ಸೇವೆ',
    category: 'Temple Rituals · ಪೂಜೆ',
    isShort: true,
    publishedLabel: '@srirangapatna',
  },
  {
    id: '9qJsGdTA2F0',
    title: 'Jai Sri Ram — Devotional Chants & Sankalpa',
    category: 'Devotional · ಭಕ್ತಿ',
    isShort: true,
    publishedLabel: '@srirangapatna',
  },
  {
    id: 'cTyWFVfZJEE',
    title: 'Jai Shree Ram — Sacred Offerings at Srirangapatna',
    category: 'Devotional · ಭಕ್ತಿ',
    isShort: true,
    publishedLabel: '@srirangapatna',
  },
  {
    id: '9ogv9DEs1FI',
    title: 'ಜೈ ಶ್ರೀ ರಾಮ್.... — Spiritual Darshana & Prayer',
    category: 'Devotional · ಭಕ್ತಿ',
    isShort: true,
    publishedLabel: '@srirangapatna',
  },
];

export default function YouTubeSection({ language }: YouTubeSectionProps) {
  const [videos, setVideos] = useState<VideoItem[]>(INITIAL_VIDEOS);
  const [activeVideo, setActiveVideo] = useState<VideoItem>(INITIAL_VIDEOS[0]);
  const [thumbFailed, setThumbFailed] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState(true);

  const showEn = language === 'both' || language === 'en';
  const showKn = language === 'both' || language === 'kn';

  useEffect(() => {
    let cancelled = false;
    fetch('/api/youtube-videos')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && Array.isArray(data.videos) && data.videos.length > 0) {
          setVideos(data.videos);
          setActiveVideo(data.videos[0]);
        }
      })
      .catch(() => {
        // Keep verified fallback list
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="videos"
      className="bg-[radial-gradient(ellipse_at_50%_0%,rgba(223,178,76,0.13),transparent_55%),linear-gradient(180deg,#1B120D_0%,#0B1913_100%)] text-[#F7F2E8] border-b border-[#DFB24C]/25 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DFB24C]/25">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C66B]">
              <Youtube className="w-4 h-4 text-[#FF4E45]" aria-hidden="true" />
              <span>{VERIFIED_CONTACT.youtubeChannelTitle}</span>
              <span aria-hidden="true" className="text-[#DFB24C]/50">·</span>
              <span>{VERIFIED_CONTACT.youtubeHandle}</span>
            </div>

            {showEn && (
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FBF7EE]">
                Watch Our Spiritual Videos on YouTube
              </h2>
            )}
            {showKn && (
              <h2
                className={`font-kannada-display font-semibold ${
                  language === 'kn' ? 'text-2xl sm:text-4xl text-[#FBF7EE]' : 'text-xl sm:text-2xl text-[#E8C66B]'
                }`}
              >
                ಯೂಟ್ಯೂಬ್‌ನಲ್ಲಿ ನಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ವೀಡಿಯೊಗಳನ್ನು ವೀಕ್ಷಿಸಿ
              </h2>
            )}

            <p className="text-base text-[#D6CFC2] leading-relaxed">
              {showEn &&
                'Watch authentic ritual glimpses, sacred chants, and ceremony previews from our official YouTube channel directly below, or subscribe for new updates.'}
              {showKn && (
                <span className="font-kannada block mt-1.5 text-[15px] text-[#CEC5B6]">
                  ನಮ್ಮ ಅಧಿಕೃತ ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್‌ನ ಪೂಜಾ ವಿಧಿವಿಧಾನಗಳು, ಮಂತ್ರ ಘೋಷ ಹಾಗೂ ಆಧ್ಯಾತ್ಮಿಕ ವೀಡಿಯೊಗಳನ್ನು ಇಲ್ಲಿಯೇ ನೇರವಾಗಿ ವೀಕ್ಷಿಸಿ.
                </span>
              )}
            </p>
          </div>

          <a
            href={VERIFIED_CONTACT.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#1A1308] bg-gradient-to-b from-[#F4D57F] via-[#DFB24C] to-[#BC8823] hover:brightness-105 rounded-full transition-all whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66B]"
          >
            <Youtube className="w-5 h-5 text-[#991B1B]" aria-hidden="true" />
            <span>
              {language === 'kn' ? 'ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್ ಸಬ್‌ಸ್ಕ್ರೈಬ್ ಮಾಡಿ' : 'Subscribe on YouTube'}
            </span>
            <ExternalLink className="w-3.5 h-3.5 opacity-85" aria-hidden="true" />
          </a>
        </div>

        {/* Embedded Player + Video Gallery Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Active Embedded YouTube Player */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-video rounded-xl overflow-hidden border border-[#DFB24C]/40 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <iframe
                key={activeVideo.id}
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?rel=0`}
                title={activeVideo.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-[#E8C66B]">
                  {language === 'kn' ? 'ಈಗ ಪ್ರಸಾರವಾಗುತ್ತಿದೆ' : 'Now Playing'} · {activeVideo.publishedLabel}
                </p>
                <h3 className="font-editorial text-xl font-semibold text-[#FBF7EE]">
                  {activeVideo.title}
                </h3>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8C66B] hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>{language === 'kn' ? 'ಯೂಟ್ಯೂಬ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ' : 'Open on YouTube'}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Interactive Video Selection Gallery */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-lg font-semibold text-[#FBF7EE]">
                {language === 'kn' ? 'ಚಾನೆಲ್ ವೀಡಿಯೊ ಗ್ಯಾಲರಿ' : 'Channel Video Gallery · ವೀಡಿಯೊಗಳು'}
              </h3>
              <span className="text-xs text-[#B9B1A2] tabular-nums">
                {isLoading ? 'Syncing…' : `${videos.length} videos`}
              </span>
            </div>

            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
              {videos.map((video) => {
                const isSelected = activeVideo.id === video.id;
                const failed = thumbFailed[video.id];

                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className={`w-full text-left flex items-center gap-4 p-3 rounded-lg border transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66B] ${
                      isSelected
                        ? 'bg-[#E8C66B]/12 border-[#E8C66B]'
                        : 'bg-black/35 border-[#DFB24C]/20 hover:border-[#E8C66B]/60'
                    }`}
                  >
                    <div className="relative w-28 aspect-video rounded-md overflow-hidden shrink-0 bg-black border border-[#DFB24C]/25">
                      {!failed ? (
                        <img
                          src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                          alt={video.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setThumbFailed((prev) => ({ ...prev, [video.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#140D07] text-[#E8C66B]">
                          <Youtube className="w-6 h-6" aria-hidden="true" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                        <span className="w-7 h-7 rounded-full bg-black/75 border border-[#E8C66B]/40 text-[#E8C66B] flex items-center justify-center">
                          <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-xs text-[#E8C66B] font-medium">
                        {video.category} · {video.publishedLabel}
                      </p>
                      <p className="text-sm font-medium text-[#FBF7EE] line-clamp-2 leading-snug">
                        {video.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Uploaded Ritual Ceremony Videos */}
        <div className="pt-10 border-t border-[#DFB24C]/25 space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C66B]">
              {language === 'kn' ? 'ಪೂಜಾ ದೃಶ್ಯಗಳು' : 'Ceremony Reels · ಪೂಜಾ ವೀಡಿಯೊಗಳು'}
            </p>
            <h3 className="font-editorial text-2xl font-semibold text-[#FBF7EE]">
              {language === 'kn'
                ? 'ಶ್ರೀರಂಗಪಟ್ಟಣ ಪೂಜಾ ವಿಧಿವಿಧಾನಗಳ ನೇರ ದೃಶ್ಯಗಳು'
                : 'Srirangapatna Ritual Ceremony Clips'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {UPLOADED_RITUAL_VIDEOS.map((clip) => (
              <div
                key={clip.id}
                className="rounded-xl overflow-hidden border border-[#DFB24C]/25 bg-black/35 p-4 space-y-3"
              >
                <div className="rounded-lg overflow-hidden bg-black border border-[#DFB24C]/20 aspect-[9/14] max-h-[420px] mx-auto">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={clip.poster}
                    className="w-full h-full object-contain"
                  >
                    <source src={clip.src} type="video/mp4" />
                  </video>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-[#E8C66B] font-medium">
                    {language === 'kn' ? clip.category.kn : clip.category.en}
                  </p>
                  {showEn && (
                    <p className="font-editorial text-base font-semibold text-[#FBF7EE]">
                      {clip.title.en}
                    </p>
                  )}
                  {showKn && (
                    <p className="font-kannada text-sm text-[#D6CFC2]">{clip.title.kn}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
