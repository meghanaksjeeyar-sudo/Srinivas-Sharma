import { Phone, Volume2, VolumeX, Play, Pause } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { VERIFIED_CONTACT, type LanguageMode } from '../data/purohitData';

interface FloatingQuickActionsProps {
  language: LanguageMode;
  isPlaying: boolean;
  isMuted: boolean;
  awaitingGesture: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

export default function FloatingQuickActions({
  language,
  isPlaying,
  isMuted,
  awaitingGesture,
  onTogglePlay: togglePlay,
  onToggleMute: toggleMute,
}: FloatingQuickActionsProps) {
  const whatsappHref = `${VERIFIED_CONTACT.whatsappSecondary}?text=${encodeURIComponent(
    'Namaskara Srinivas Sharma Jeeyar, I would like to enquire about a Vedic ritual / pooja in Srirangapatna.',
  )}`;

  return (
    <>
      {/* Bottom-Left Sacred Audio Control */}
      <div className="fixed bottom-4 left-4 z-40 flex items-center gap-1.5 bg-[#08140F]/95 text-[#F7F2E8] border border-[#DFB24C]/45 rounded-lg px-2.5 py-2 shadow-xl backdrop-blur-md">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause devotional audio' : 'Play Om Namo Venkatesaya audio'}
          className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium text-[#FBF7EE] hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 text-[#E8C66B]" aria-hidden="true" />
          ) : (
            <Play className="w-3.5 h-3.5 text-[#E8C66B] fill-current" aria-hidden="true" />
          )}
          <span className="font-display tracking-wide text-[11px] sm:text-xs">
            {isPlaying
              ? language === 'kn'
                ? 'ಓಂ ನಮೋ ವೆಂಕಟೇಶಾಯ'
                : 'Om Namo Venkatesaya'
              : awaitingGesture
                ? language === 'kn'
                  ? 'ಮಂತ್ರ ಆಲಿಸಿ'
                  : 'Play Mantra Audio'
                : language === 'kn'
                  ? 'ಮಂತ್ರ ಪ್ಲೇ ಮಾಡಿ'
                  : 'Play Audio'}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          className="p-1.5 rounded text-[#E8C66B] hover:bg-white/10 transition-colors cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Bottom-Right Direct Call & WhatsApp Action Buttons */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end sm:flex-row sm:items-center gap-2">
        <div className="flex items-center gap-1.5">
          <a
            href={`tel:${VERIFIED_CONTACT.secondaryPhoneRaw}`}
            aria-label={`Call ${VERIFIED_CONTACT.secondaryPhoneDisplay}`}
            title={`Call ${VERIFIED_CONTACT.secondaryPhoneDisplay}`}
            className="inline-flex items-center justify-center gap-1.5 h-10 sm:h-11 px-3 sm:px-3.5 rounded-full bg-[#08140F]/95 hover:bg-[#10241C] text-[#FBF7EE] border border-[#DFB24C]/55 shadow-xl backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66B]"
          >
            <Phone className="w-4 h-4 text-[#E8C66B] shrink-0" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-semibold tabular-nums whitespace-nowrap">
              91648 00900
            </span>
          </a>

          <a
            href={`tel:${VERIFIED_CONTACT.phoneRaw}`}
            aria-label={`Call ${VERIFIED_CONTACT.phoneDisplay}`}
            title={`Call ${VERIFIED_CONTACT.phoneDisplay}`}
            className="inline-flex items-center justify-center gap-1.5 h-10 sm:h-11 px-3 sm:px-3.5 rounded-full bg-[#08140F]/95 hover:bg-[#10241C] text-[#FBF7EE] border border-[#DFB24C]/55 shadow-xl backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66B]"
          >
            <Phone className="w-4 h-4 text-[#E8C66B] shrink-0" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-semibold tabular-nums whitespace-nowrap">
              98803 28388
            </span>
          </a>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message on WhatsApp"
          title="Direct WhatsApp Message"
          className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-full bg-gradient-to-b from-[#F4D57F] via-[#DFB24C] to-[#BC8823] hover:brightness-105 text-[#1A1308] shadow-xl transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66B]"
        >
          <WhatsAppIcon className="w-5 h-5 text-[#0F5132]" />
          <span className="text-xs font-semibold whitespace-nowrap">
            {language === 'kn' ? 'ವಾಟ್ಸಾಪ್' : 'WhatsApp'}
          </span>
        </a>
      </div>
    </>
  );
}
