import { useEffect, useState } from 'react';
import { Phone, MapPin, Send, CheckCircle2, ExternalLink, AlertCircle } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import SrirangapatnaMap from './SrirangapatnaMap';
import { RITUAL_SERVICES, VERIFIED_CONTACT, type LanguageMode } from '../data/purohitData';

interface ContactSectionProps {
  language: LanguageMode;
  selectedService: string;
  hasMapsApiKey?: boolean;
}

export default function ContactSection({
  language,
  selectedService,
  hasMapsApiKey = false,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(selectedService || 'Narayana Bali');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId: string;
    whatsappUrl: string;
  } | null>(null);

  const showEn = language === 'both' || language === 'en';
  const showKn = language === 'both' || language === 'kn';

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.'
          : 'Please enter your full name.',
      );
      return;
    }

    const digits = trimmedPhone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      setErrorMsg(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಮೊಬೈಲ್ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.'
          : 'Please enter a valid 10-digit mobile or WhatsApp number.',
      );
      return;
    }

    if (trimmedMessage.length < 5) {
      setErrorMsg(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ಪೂಜೆ ಅಥವಾ ದಿನಾಂಕದ ಕುರಿತು ಸಂಕ್ಷಿಪ್ತ ಮಾಹಿತಿ ಬರೆಯಿರಿ.'
          : 'Please enter a brief message about the ritual or date.',
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          service,
          preferredDate,
          message: trimmedMessage,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            'Could not submit enquiry. Please call +91 91648 00900 or +91 98803 28388.',
        );
        return;
      }

      setSubmittedResult({
        referenceId: data.referenceId,
        whatsappUrl: data.whatsappUrl,
      });
      setName('');
      setPhone('');
      setPreferredDate('');
      setMessage('');
    } catch {
      setErrorMsg(
        'Network error. You can reach Srinivasa Sharma Jeeyar Purohit directly at +91 98803 28388 or +91 91648 00900.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[radial-gradient(ellipse_at_76%_30%,rgba(223,178,76,0.14),transparent_55%),linear-gradient(180deg,#18110C_0%,#0B1913_100%)] text-[#F7F2E8] py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Verified Contact & Location Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C66B]">
                {language === 'kn' ? 'ಸಂಪರ್ಕ ಮತ್ತು ಪೂಜಾ ವಿಚಾರಣೆ' : 'Contact & Ritual Enquiries · ಸಂಪರ್ಕಿಸಿ'}
              </p>
              {showEn && (
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FBF7EE]">
                  Arrange Your Sacred Ceremony
                </h2>
              )}
              {showKn && (
                <h2
                  className={`font-kannada-display font-semibold ${
                    language === 'kn' ? 'text-2xl sm:text-4xl text-[#FBF7EE]' : 'text-xl sm:text-2xl text-[#E8C66B]'
                  }`}
                >
                  ಪೂಜೆ ಹಾಗೂ ವೈದಿಕ ಕಾರ್ಯಗಳಿಗಾಗಿ ಸಂಪರ್ಕಿಸಿ
                </h2>
              )}
              <p className="text-base text-[#D6CFC2] leading-relaxed">
                {showEn &&
                  'Reach out directly by phone, WhatsApp, or the enquiry form to discuss muhurta dates, samagri preparation, and Kaveri ghat arrangements in Srirangapatna.'}
                {showKn && (
                  <span className="font-kannada block mt-1.5 text-[15px] text-[#CEC5B6]">
                    ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ಶುಭ ಮುಹೂರ್ತ, ಪೂಜಾ ಸಾಮಗ್ರಿ ಮತ್ತು ಕಾವೇರಿ ಘಟ್ಟದ ವ್ಯವಸ್ಥೆಗಳಿಗಾಗಿ ಫೋನ್, ವಾಟ್ಸಾಪ್ ಅಥವಾ ಕೆಳಗಿನ ಅರ್ಜಿಯ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.
                  </span>
                )}
              </p>
            </div>

            <div className="space-y-6 pt-2 border-t border-[#DFB24C]/25">
              <div className="flex items-start gap-4 pt-4">
                <div className="w-10 h-10 rounded-lg bg-black/40 border border-[#DFB24C]/35 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#E8C66B]" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B9B1A2]">
                    {language === 'kn' ? 'ಫೋನ್ ಮತ್ತು ವಾಟ್ಸಾಪ್' : 'Phone & WhatsApp · ದೂರವಾಣಿ'}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={`tel:${VERIFIED_CONTACT.secondaryPhoneRaw}`}
                      className="font-display text-xl font-semibold text-[#F6D782] hover:text-white transition-colors tabular-nums"
                    >
                      {VERIFIED_CONTACT.secondaryPhoneDisplay}
                    </a>
                    <span className="text-[#DFB24C]/55" aria-hidden="true">/</span>
                    <a
                      href={`tel:${VERIFIED_CONTACT.phoneRaw}`}
                      className="font-display text-xl font-semibold text-[#F6D782] hover:text-white transition-colors tabular-nums"
                    >
                      {VERIFIED_CONTACT.phoneDisplay}
                    </a>
                  </div>
                  <p className="text-sm text-[#D6CFC2]">
                    {language === 'kn'
                      ? `${VERIFIED_CONTACT.purohitNameKn} · ${VERIFIED_CONTACT.brandSubtitleKn}`
                      : `Srinivasa Sharma Jeeyar Purohit · ${VERIFIED_CONTACT.purohitNameKn}`}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-black/40 border border-[#DFB24C]/35 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#E8C66B]" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B9B1A2]">
                    {language === 'kn' ? 'ಸ್ಥಳದ ವಿವರ' : 'Verified Kshetra Location · ಸ್ಥಳ'}
                  </p>
                  <p className="font-display text-lg font-semibold text-[#FBF7EE]">
                    {language === 'kn'
                      ? VERIFIED_CONTACT.locationShortKn
                      : `${VERIFIED_CONTACT.locationShort} · ${VERIFIED_CONTACT.locationShortKn}`}
                  </p>
                  {showEn && (
                    <p className="text-sm text-[#CFC6B8] leading-relaxed">
                      {VERIFIED_CONTACT.locationDetail.en}
                    </p>
                  )}
                  {showKn && (
                    <p className="font-kannada text-sm text-[#CFC6B8] leading-relaxed">
                      {VERIFIED_CONTACT.locationDetail.kn}
                    </p>
                  )}
                  <a
                    href={VERIFIED_CONTACT.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8C66B] hover:text-white underline underline-offset-4 pt-1"
                  >
                    <span>
                      {language === 'kn'
                        ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್‌ನಲ್ಲಿ ಶ್ರೀರಂಗಪಟ್ಟಣ ನೋಡಿ'
                        : 'View Srirangapatna on Google Maps'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Phone & WhatsApp Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`tel:${VERIFIED_CONTACT.secondaryPhoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1A1308] bg-gradient-to-b from-[#F4D57F] via-[#DFB24C] to-[#BC8823] hover:brightness-105 rounded-full transition-all whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{language === 'kn' ? 'ಕರೆ ಮಾಡಿ (9164800900)' : 'Call 91648 00900'}</span>
              </a>
              <a
                href={`tel:${VERIFIED_CONTACT.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F7F2E8] bg-black/40 hover:bg-black/60 border border-[#DFB24C]/45 rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#E8C66B]" aria-hidden="true" />
                <span>{language === 'kn' ? 'ಕರೆ ಮಾಡಿ (9880328388)' : 'Call 98803 28388'}</span>
              </a>
              <a
                href={`${VERIFIED_CONTACT.whatsappSecondary}?text=${encodeURIComponent(
                  'Namaskara Srinivas Sharma Jeeyar, I would like to enquire about a pooja / Vedic ritual in Srirangapatna.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F7F2E8] bg-black/40 hover:bg-black/60 border border-[#4ADE80]/45 rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#4ADE80]" />
                <span>{language === 'kn' ? 'ವಾಟ್ಸಾಪ್ (9164800900)' : 'WhatsApp 91648 00900'}</span>
              </a>
              <a
                href={`${VERIFIED_CONTACT.whatsappBase}?text=${encodeURIComponent(
                  'Namaskara Srinivas Sharma Jeeyar, I would like to enquire about a pooja / Vedic ritual in Srirangapatna.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F7F2E8] bg-black/40 hover:bg-black/60 border border-[#4ADE80]/45 rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#4ADE80]" />
                <span>{language === 'kn' ? 'ವಾಟ್ಸಾಪ್ (9880328388)' : 'WhatsApp 98803 28388'}</span>
              </a>
            </div>
          </div>

          {/* Right Secure Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-black/40 rounded-xl border border-[#DFB24C]/30 p-6 sm:p-8 lg:p-10 backdrop-blur-sm">
              <h3 className="font-editorial text-2xl font-semibold text-[#FBF7EE]">
                {language === 'kn'
                  ? 'ಪೂಜಾ ವಿಚಾರಣೆ ಅರ್ಜಿ'
                  : 'Send a Ritual Enquiry · ಪೂಜಾ ವಿಚಾರಣೆ'}
              </h3>
              <p className="text-sm text-[#CFC6B8] mt-1">
                {language === 'kn'
                  ? 'ನಿಮ್ಮ ವಿವರಗಳು ಮತ್ತು ಪೂಜಾ ಅಗತ್ಯವನ್ನು ನಮೂದಿಸಿ. ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಲಾಗುವುದು.'
                  : 'Share your details and ceremony requirements. We will respond promptly.'}
              </p>

              {submittedResult ? (
                <div
                  role="status"
                  className="mt-6 p-6 rounded-lg bg-[#0F291D] border border-[#4ADE80]/40 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#4ADE80] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <h4 className="font-editorial text-lg font-semibold text-[#FBF7EE]">
                        {language === 'kn'
                          ? 'ನಿಮ್ಮ ವಿಚಾರಣೆ ಯಶಸ್ವಿಯಾಗಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ'
                          : 'Enquiry Received Successfully · ವಿಚಾರಣೆ ಸ್ವೀಕೃತವಾಗಿದೆ'}
                      </h4>
                      <p className="text-sm text-[#D6CFC2] leading-relaxed">
                        {language === 'kn' ? 'ನಿಮ್ಮ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ:' : 'Reference ID:'}{' '}
                        <strong className="text-[#F6D782] tabular-nums">
                          {submittedResult.referenceId}
                        </strong>
                        .{' '}
                        {language === 'kn'
                          ? 'ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ ಅವರು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಲಿದ್ದಾರೆ.'
                          : 'Srinivasa Sharma Jeeyar Purohit will get in touch with you shortly.'}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={submittedResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#1A1308] bg-gradient-to-b from-[#F4D57F] to-[#C28F29] rounded-full transition-all"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>
                        {language === 'kn'
                          ? 'ವಾಟ್ಸಾಪ್ ಮೂಲಕವೂ ಕಳುಹಿಸಿ'
                          : 'Also Share via WhatsApp'}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedResult(null)}
                      className="px-4 py-2.5 text-xs font-semibold text-[#E8C66B] hover:text-white underline underline-offset-4 cursor-pointer"
                    >
                      {language === 'kn' ? 'ಮತ್ತೊಂದು ವಿಚಾರಣೆ ಕಳುಹಿಸಿ' : 'Submit Another Enquiry'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website-field">Website</label>
                    <input
                      id="website-field"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#E8C66B] mb-1.5"
                      >
                        {language === 'kn' ? 'ಪೂರ್ಣ ಹೆಸರು *' : 'Full Name / ಹೆಸರು *'}
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        maxLength={100}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={language === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರು' : 'Enter your name / ನಿಮ್ಮ ಹೆಸರು'}
                        className="w-full px-3.5 py-2.5 text-sm text-[#FBF7EE] placeholder:text-[#8A8275] bg-[#08130E] border border-[#DFB24C]/30 rounded-md focus:outline-none focus:border-[#E8C66B] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#E8C66B] mb-1.5"
                      >
                        {language === 'kn'
                          ? 'ದೂರವಾಣಿ / ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ *'
                          : 'Phone Number / ದೂರವಾಣಿ ಸಂಖ್ಯೆ *'}
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        maxLength={25}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3.5 py-2.5 text-sm text-[#FBF7EE] placeholder:text-[#8A8275] bg-[#08130E] border border-[#DFB24C]/30 rounded-md focus:outline-none focus:border-[#E8C66B] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-service"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#E8C66B] mb-1.5"
                      >
                        {language === 'kn' ? 'ಪೂಜೆ / ಸೇವೆ' : 'Ritual / ಪೂಜಾ ಸೇವೆ'}
                      </label>
                      <select
                        id="enquiry-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm text-[#FBF7EE] bg-[#08130E] border border-[#DFB24C]/30 rounded-md focus:outline-none focus:border-[#E8C66B] transition-colors [color-scheme:dark]"
                      >
                        {RITUAL_SERVICES.map((item) => (
                          <option key={item.id} value={item.name}>
                            {item.name} ({item.kannadaName})
                          </option>
                        ))}
                        <option value="Kumbha Vivaha / Kadali Vivaha">
                          Kumbha Vivaha / Kadali Vivaha (ಕುಂಭ / ಕದಲಿ ವಿವಾಹ)
                        </option>
                        <option value="Grihapravesha / Homam">
                          Grihapravesha / Homam (ಗೃಹಪ್ರವೇಶ / ಹೋಮ)
                        </option>
                        <option value="Other Vedic Ritual">
                          Other Vedic Ritual (ಇತರೆ ವೈದಿಕ ಪೂಜೆ)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#E8C66B] mb-1.5"
                      >
                        {language === 'kn'
                          ? 'ಅಪೇಕ್ಷಿತ ದಿನಾಂಕ (ಐಚ್ಛಿಕ)'
                          : 'Preferred Date / ದಿನಾಂಕ'}
                      </label>
                      <input
                        id="enquiry-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm text-[#FBF7EE] bg-[#08130E] border border-[#DFB24C]/30 rounded-md focus:outline-none focus:border-[#E8C66B] transition-colors [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#E8C66B] mb-1.5"
                    >
                      {language === 'kn' ? 'ಸಂದೇಶ / ವಿವರಗಳು *' : 'Message / ಸಂದೇಶ *'}
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      required
                      maxLength={1500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        language === 'kn'
                          ? 'ತಿಥಿ, ದಿನಾಂಕ ಅಥವಾ ಪೂಜೆಯ ಕುರಿತು ವಿವರಗಳನ್ನು ಬರೆಯಿರಿ...'
                          : 'Share preferred tithi/dates, family details, or any questions... / ಪೂಜೆಯ ವಿವರಗಳನ್ನು ಬರೆಯಿರಿ'
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-[#FBF7EE] placeholder:text-[#8A8275] bg-[#08130E] border border-[#DFB24C]/30 rounded-md focus:outline-none focus:border-[#E8C66B] transition-colors"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3 rounded-md bg-red-950/70 border border-red-400/40 text-sm text-red-200"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-[#1A1308] bg-gradient-to-b from-[#F4D57F] via-[#DFB24C] to-[#BC8823] hover:brightness-105 disabled:opacity-60 rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C66B]"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {submitting
                          ? 'Submitting…'
                          : language === 'kn'
                            ? 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ'
                            : 'Submit Enquiry · ಸಲ್ಲಿಸಿ'}
                      </span>
                    </button>
                    <span className="text-xs text-[#B9B1A2]">
                      {language === 'kn'
                        ? 'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಗೌಪ್ಯವಾಗಿ ಇಡಲಾಗುತ್ತದೆ.'
                        : 'Your contact details are kept strictly private.'}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <SrirangapatnaMap language={language} hasMapsApiKey={hasMapsApiKey} />
      </div>
    </section>
  );
}
