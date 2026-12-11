import { useEffect, useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle2, AlertCircle } from 'lucide-react';
import { RITUAL_SERVICES, type LanguageMode } from '../data/purohitData';

interface FeedbackSectionProps {
  language: LanguageMode;
}

interface FeedbackItem {
  id: string;
  name: string;
  city: string;
  service: string;
  rating: number;
  comment: string;
  submittedAt: string;
}

export default function FeedbackSection({ language }: FeedbackSectionProps) {
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState('Narayana Bali');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedOk, setSubmittedOk] = useState(false);

  const showEn = language === 'both' || language === 'en';
  const showKn = language === 'both' || language === 'kn';

  useEffect(() => {
    let cancelled = false;
    fetch('/api/feedback')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && Array.isArray(data.items)) {
          setItems(data.items);
        }
      })
      .catch(() => {
        // Keep empty verified list if offline
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const paddedCount = String(items.length).padStart(2, '0');
  const avgRating =
    items.length > 0
      ? (items.reduce((acc, item) => acc + item.rating, 0) / items.length).toFixed(1)
      : '0.0';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmittedOk(false);

    const trimmedName = name.trim();
    const trimmedComment = comment.trim();

    if (trimmedName.length < 2) {
      setErrorMsg(
        language === 'kn' ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.' : 'Please enter your name.',
      );
      return;
    }

    if (trimmedComment.length < 5) {
      setErrorMsg(
        language === 'kn'
          ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅನುಭವದ ಕುರಿತು ಸಂಕ್ಷಿಪ್ತವಾಗಿ ಬರೆಯಿರಿ.'
          : 'Please write a brief feedback message.',
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          city: city.trim(),
          service,
          rating,
          comment: trimmedComment,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not save feedback. Please try again.');
        return;
      }

      if (data.item) {
        setItems((prev) => [data.item as FeedbackItem, ...prev]);
      }
      setName('');
      setCity('');
      setComment('');
      setRating(5);
      setSubmittedOk(true);
    } catch {
      setErrorMsg(
        language === 'kn'
          ? 'ನೆಟ್‌ವರ್ಕ್ ದೋಷ ಉಂಟಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
          : 'Network error while submitting feedback. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="feedback"
      className="bg-[radial-gradient(ellipse_at_24%_20%,rgba(223,178,76,0.11),transparent_55%),linear-gradient(180deg,#0A1812_0%,#131510_100%)] text-[#F7F2E8] border-b border-[#DFB24C]/25 py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header + Live Counter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DFB24C]/25">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C66B]">
              {language === 'kn' ? 'ಭಕ್ತರ ಅಭಿಪ್ರಾಯ' : 'Devotee Feedback · ಭಕ್ತರ ಅನಿಸಿಕೆಗಳು'}
            </p>
            {showEn && (
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FBF7EE]">
                Devotee Experiences &amp; Feedback
              </h2>
            )}
            {showKn && (
              <h2
                className={`font-kannada-display font-semibold ${
                  language === 'kn' ? 'text-2xl sm:text-4xl text-[#FBF7EE]' : 'text-xl sm:text-2xl text-[#E8C66B]'
                }`}
              >
                ಭಕ್ತರ ಅಭಿಪ್ರಾಯಗಳು ಹಾಗೂ ಅನುಭವ ಹಂಚಿಕೆ
              </h2>
            )}
            <p className="text-base text-[#D6CFC2] leading-relaxed">
              {showEn &&
                'Share your experience of performing Narayana Bali, Pitru Karya, Shraddha, Tarpana, or auspicious ceremonies in Srirangapatna with Srinivasa Sharma Jeeyar Purohit.'}
              {showKn && (
                <span className="font-kannada block mt-1.5 text-[15px] text-[#CEC5B6]">
                  ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ ಅವರ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ನೆರವೇರಿಸಿದ ಪೂಜೆ ಹಾಗೂ ಪಿತೃ ಕಾರ್ಯಗಳ ಕುರಿತು ನಿಮ್ಮ ಅಭಿಪ್ರಾಯವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-5 p-4 rounded-xl bg-black/35 border border-[#DFB24C]/30 self-start md:self-auto backdrop-blur-sm">
            <div className="pr-5 border-r border-[#DFB24C]/25">
              <p className="font-display text-3xl font-bold text-[#F6D782] tabular-nums">
                {paddedCount}
              </p>
              <p className="text-xs font-medium text-[#B9B1A2]">
                {language === 'kn' ? 'ಭಕ್ತರ ಪ್ರತಿಕ್ರಿಯೆ' : 'Verified Feedback'}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <Star className="w-5 h-5 text-[#E8C66B] fill-[#E8C66B]" aria-hidden="true" />
                <span className="font-display text-2xl font-bold text-[#FBF7EE] tabular-nums">
                  {avgRating}
                </span>
              </div>
              <p className="text-xs font-medium text-[#B9B1A2]">
                {language === 'kn' ? 'ಸರಾಸರಿ ರೇಟಿಂಗ್' : 'Average Rating'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Devotee Feedback List */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-xl font-semibold text-[#FBF7EE]">
                {language === 'kn'
                  ? `ಪ್ರಕಟಿತ ಅಭಿಪ್ರಾಯಗಳು (${paddedCount})`
                  : `Submitted Devotee Feedback (${paddedCount})`}
              </h3>
            </div>

            {loading ? (
              <div className="p-8 rounded-xl bg-black/30 border border-[#DFB24C]/25 text-sm text-[#B9B1A2]">
                {language === 'kn' ? 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...' : 'Loading devotee feedback…'}
              </div>
            ) : items.length === 0 ? (
              <div className="p-8 sm:p-10 rounded-xl bg-black/30 border border-[#DFB24C]/25 text-center space-y-3">
                <p className="font-display text-4xl font-bold text-[#E8C66B] tabular-nums">00</p>
                <h4 className="font-editorial text-xl font-semibold text-[#FBF7EE]">
                  {language === 'kn'
                    ? 'ಇನ್ನೂ ಯಾವುದೇ ಅಭಿಪ್ರಾಯ ದಾಖಲಾಗಿಲ್ಲ'
                    : '00 Feedback Recorded So Far'}
                </h4>
                <p className="text-sm text-[#CFC6B8] max-w-md mx-auto leading-relaxed">
                  {language === 'kn'
                    ? 'ಮೊದಲ ಭಕ್ತರಾಗಿ ನಿಮ್ಮ ಪೂಜಾ ಅನುಭವ ಮತ್ತು ಅನಿಸಿಕೆಯನ್ನು ಪಕ್ಕದ ಫಾರ್ಮ್ ಮೂಲಕ ಹಂಚಿಕೊಳ್ಳಿ.'
                    : 'Be the first family to share your experience using the feedback form.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="p-6 rounded-xl bg-black/30 border border-[#DFB24C]/25 hover:border-[#E8C66B]/60 transition-colors space-y-3.5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <h4 className="font-editorial text-lg font-semibold text-[#FBF7EE]">
                            {item.name}
                          </h4>
                          {item.city && (
                            <span className="text-xs text-[#B9B1A2]">
                              · {item.city}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#B9B1A2]">
                          <span className="font-semibold text-[#E8C66B]">{item.service}</span>
                          <span aria-hidden="true" className="text-[#DFB24C]/45">·</span>
                          <span>
                            {new Date(item.submittedAt).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        </div>
                      </div>

                      <div
                        className="flex items-center gap-0.5 pt-0.5 shrink-0"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className={`w-4 h-4 ${
                              idx < item.rating
                                ? 'text-[#E8C66B] fill-[#E8C66B]'
                                : 'text-[#3A352C]'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#E8E0D4] leading-relaxed">
                      &ldquo;{item.comment}&rdquo;
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Right: Interactive Submit Feedback Form */}
          <div className="lg:col-span-5">
            <div className="bg-black/40 rounded-xl border border-[#DFB24C]/30 p-6 sm:p-8 space-y-5 backdrop-blur-sm">
              <div className="flex items-center gap-2.5">
                <MessageSquarePlus className="w-5 h-5 text-[#E8C66B] shrink-0" aria-hidden="true" />
                <h3 className="font-editorial text-xl font-semibold text-[#FBF7EE]">
                  {language === 'kn' ? 'ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಬರೆಯಿರಿ' : 'Share Your Feedback · ಅಭಿಪ್ರಾಯ'}
                </h3>
              </div>

              {submittedOk && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#0F291D] border border-[#4ADE80]/40 text-sm text-[#DCFCE7]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#4ADE80] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {language === 'kn'
                      ? 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಅಭಿಪ್ರಾಯವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ.'
                      : 'Dhanyavadagalu! Your feedback has been published.'}
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="fb-website">Website</label>
                  <input
                    id="fb-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="fb-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#E8C66B] mb-1.5"
                  >
                    {language === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರು *' : 'Your Name / ಹೆಸರು *'}
                  </label>
                  <input
                    id="fb-name"
                    type="text"
                    required
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={language === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರು' : 'Enter your name'}
                    className="w-full px-3.5 py-2.5 text-sm text-[#FBF7EE] placeholder:text-[#8A8275] bg-[#08130E] border border-[#DFB24C]/30 rounded-md focus:outline-none focus:border-[#E8C66B] transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="fb-city"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#E8C66B] mb-1.5"
                    >
                      {language === 'kn' ? 'ಊರು / ನಗರ' : 'City / Place · ಊರು'}
                    </label>
                    <input
                      id="fb-city"
                      type="text"
                      maxLength={80}
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={language === 'kn' ? 'ಉದಾ: ಬೆಂಗಳೂರು / ಮೈಸೂರು' : 'e.g. Bengaluru, Mysuru'}
                      className="w-full px-3.5 py-2.5 text-sm text-[#FBF7EE] placeholder:text-[#8A8275] bg-[#08130E] border border-[#DFB24C]/30 rounded-md focus:outline-none focus:border-[#E8C66B] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="fb-service"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#E8C66B] mb-1.5"
                    >
                      {language === 'kn' ? 'ಪೂಜೆ / ಸೇವೆ' : 'Ritual Performed'}
                    </label>
                    <select
                      id="fb-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#FBF7EE] bg-[#08130E] border border-[#DFB24C]/30 rounded-md focus:outline-none focus:border-[#E8C66B] transition-colors [color-scheme:dark]"
                    >
                      {RITUAL_SERVICES.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                      <option value="Other Vedic Ritual">Other Vedic Ritual</option>
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#E8C66B] mb-1.5">
                    {language === 'kn' ? 'ರೇಟಿಂಗ್ ನೀಡಿ' : 'Rating'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} out of 5 stars`}
                        className="p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E8C66B] rounded"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            star <= rating
                              ? 'text-[#E8C66B] fill-[#E8C66B]'
                              : 'text-[#3A352C] hover:text-[#E8C66B]/60'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="fb-comment"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#E8C66B] mb-1.5"
                  >
                    {language === 'kn' ? 'ನಿಮ್ಮ ಅನುಭವ / ಅಭಿಪ್ರಾಯ *' : 'Feedback Message *'}
                  </label>
                  <textarea
                    id="fb-comment"
                    rows={4}
                    required
                    maxLength={800}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={
                      language === 'kn'
                        ? 'ಪೂಜಾ ವ್ಯವಸ್ಥೆ ಹಾಗೂ ಮಾರ್ಗದರ್ಶನದ ಕುರಿತು ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಬರೆಯಿರಿ...'
                        : 'Share how the ritual and guidance went for your family...'
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#FBF7EE] placeholder:text-[#8A8275] bg-[#08130E] border border-[#DFB24C]/30 rounded-md focus:outline-none focus:border-[#E8C66B] transition-colors"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 p-3 rounded-md bg-red-950/70 border border-red-400/40 text-xs text-red-200"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 px-5 text-sm font-semibold text-[#1A1308] bg-gradient-to-b from-[#F4D57F] via-[#DFB24C] to-[#BC8823] hover:brightness-105 disabled:opacity-60 rounded-full transition-all cursor-pointer"
                >
                  {submitting
                    ? 'Submitting…'
                    : language === 'kn'
                      ? 'ಅಭಿಪ್ರಾಯ ಸಲ್ಲಿಸಿ'
                      : 'Submit Feedback · ಸಲ್ಲಿಸಿ'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
