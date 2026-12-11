export const SITE_BASE_URL =
  'https://srinivas-sharma-jeeyar-srirangapatna-purohit-366100572500.asia-southeast1.run.app';

export const DEFAULT_OG_IMAGE_PATH = '/images/srirangapatna-garuda-narayana-crest.png';

export interface SeoRouteMeta {
  path: string;
  title: string;
  description: string;
  keywords: string;
  htmlLang: 'en-IN' | 'en' | 'kn';
  ogLocale: string;
  languageMode?: 'both' | 'en' | 'kn';
  scrollTarget?: string;
  serviceSelection?: string;
  priority: string;
  changefreq: 'weekly' | 'monthly';
}

export const SEO_ROUTES: SeoRouteMeta[] = [
  {
    path: '/',
    title: 'Srinivas Sharma Jeeyar | Srirangapatna Purohit | Hindu Religious Services',
    description:
      'Srinivas Sharma Jeeyar – Srirangapatna Purohit. Explore Hindu religious services, Narayana Bali, Pitru Karya, Shraddha, Tarpana and traditional Vedic rituals in Srirangapatna. Contact us for enquiries.',
    keywords:
      'Srirangapatna Purohit, Srinivas Sharma Jeeyar, Purohit in Srirangapatna, Narayana Bali Srirangapatna, Pitru Karya Srirangapatna, Hindu Religious Services Srirangapatna, ಶ್ರೀರಂಗಪಟ್ಟಣ ಪುರೋಹಿತರು, ಶ್ರೀನಿವಾಸ್ ಶರ್ಮಾ ಜೀಯರ್, ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ಪುರೋಹಿತರು, ನಾರಾಯಣ ಬಲಿ ಶ್ರೀರಂಗಪಟ್ಟಣ, ಪಿತೃ ಕಾರ್ಯ ಶ್ರೀರಂಗಪಟ್ಟಣ, ಧಾರ್ಮಿಕ ಪೂಜಾ ಸೇವೆಗಳು',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    languageMode: 'both',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/en',
    title: 'Srirangapatna Purohit | Srinivas Sharma Jeeyar | Vedic Rituals (English)',
    description:
      'Trusted Purohit in Srirangapatna. Book Narayana Bali, Pitru Karya, Shraddha, Tila Tarpana, Pinda Pradana, and auspicious Hindu religious services with Srinivas Sharma Jeeyar.',
    keywords:
      'Srirangapatna Purohit, Srinivas Sharma Jeeyar, Purohit in Srirangapatna, Narayana Bali Srirangapatna, Pitru Karya Srirangapatna, Hindu Religious Services Srirangapatna',
    htmlLang: 'en',
    ogLocale: 'en_IN',
    languageMode: 'en',
    priority: '0.95',
    changefreq: 'weekly',
  },
  {
    path: '/kn',
    title: 'ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ | ಶ್ರೀರಂಗಪಟ್ಟಣ ಪುರೋಹಿತರು | ಧಾರ್ಮಿಕ ಪೂಜಾ ಸೇವೆಗಳು',
    description:
      'ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ಪುರೋಹಿತರು ಶ್ರೀನಿವಾಸ್ ಶರ್ಮಾ ಜೀಯರ್ (ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್). ನಾರಾಯಣ ಬಲಿ ಶ್ರೀರಂಗಪಟ್ಟಣ, ಪಿತೃ ಕಾರ್ಯ ಶ್ರೀರಂಗಪಟ್ಟಣ, ಶ್ರಾದ್ಧ, ತರ್ಪಣ ಹಾಗೂ ಧಾರ್ಮಿಕ ಪೂಜಾ ಸೇವೆಗಳಿಗಾಗಿ ಸಂಪರ್ಕಿಸಿ.',
    keywords:
      'ಶ್ರೀರಂಗಪಟ್ಟಣ ಪುರೋಹಿತರು, ಶ್ರೀನಿವಾಸ್ ಶರ್ಮಾ ಜೀಯರ್, ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್, ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ಪುರೋಹಿತರು, ನಾರಾಯಣ ಬಲಿ ಶ್ರೀರಂಗಪಟ್ಟಣ, ಪಿತೃ ಕಾರ್ಯ ಶ್ರೀರಂಗಪಟ್ಟಣ, ಧಾರ್ಮಿಕ ಪೂಜಾ ಸೇವೆಗಳು',
    htmlLang: 'kn',
    ogLocale: 'kn_IN',
    languageMode: 'kn',
    priority: '0.95',
    changefreq: 'weekly',
  },
  {
    path: '/about',
    title: 'About Srinivas Sharma Jeeyar | Purohit in Srirangapatna',
    description:
      'Know about Srinivas Sharma Jeeyar (ಶ್ರೀನಿವಾಸ್ ಶರ್ಮಾ ಜೀಯರ್), traditional Vedic Purohit serving devotees along the sacred Kaveri River ghats and Triveni Sangama in Srirangapatna.',
    keywords:
      'Srinivas Sharma Jeeyar, Purohit in Srirangapatna, Srirangapatna Purohit, Adi Ranga Kshetra, ಶ್ರೀನಿವಾಸ್ ಶರ್ಮಾ ಜೀಯರ್, ಶ್ರೀರಂಗಪಟ್ಟಣ ಪುರೋಹಿತರು',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    scrollTarget: '#about',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/services',
    title: 'Hindu Religious Services Srirangapatna | Srirangapatna Pooja Services',
    description:
      'Explore all Hindu religious services in Srirangapatna: Narayana Bali, Pitru Karya, Shraddha, Tila Tarpana, Pinda Pradana, Kumbha Vivaha, Kadali Vivaha, and Grihapravesha.',
    keywords:
      'Hindu Religious Services Srirangapatna, Srirangapatna Pooja Services, Narayana Bali Srirangapatna, Pitru Karya Srirangapatna, ಧಾರ್ಮಿಕ ಪೂಜಾ ಸೇವೆಗಳು',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    scrollTarget: '#services',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/services/narayana-bali',
    title: 'Narayana Bali Srirangapatna | Srinivas Sharma Jeeyar Purohit',
    description:
      'Perform authentic Narayana Bali Srirangapatna (ನಾರಾಯಣ ಬಲಿ ಶ್ರೀರಂಗಪಟ್ಟಣ) at the sacred Kaveri River ghats with complete Vedic samagri and guidance by Srinivas Sharma Jeeyar.',
    keywords:
      'Narayana Bali Srirangapatna, ನಾರಾಯಣ ಬಲಿ ಶ್ರೀರಂಗಪಟ್ಟಣ, Pitru Dosha Parihara Srirangapatna, Srirangapatna Purohit',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    scrollTarget: '#service-narayana-bali',
    serviceSelection: 'Narayana Bali',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/services/pitru-karya',
    title: 'Pitru Karya Srirangapatna | Ancestral Rites at Triveni Sangama',
    description:
      'Shastraic Pitru Karya Srirangapatna (ಪಿತೃ ಕಾರ್ಯ ಶ್ರೀರಂಗಪಟ್ಟಣ) and ancestral offerings performed along the sacred Kaveri riverbanks guided in Kannada, Sanskrit, and English.',
    keywords:
      'Pitru Karya Srirangapatna, ಪಿತೃ ಕಾರ್ಯ ಶ್ರೀರಂಗಪಟ್ಟಣ, Triveni Sangama Srirangapatna, Purohit in Srirangapatna',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    scrollTarget: '#service-pitru-karya',
    serviceSelection: 'Pitru Karya',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/services/shraddha',
    title: 'Shraddha Karma Srirangapatna | Varshika & Mahalaya Shraddha Purohit',
    description:
      'Perform Varshika Shraddha, Mahalaya Shraddha, and Tripindi Shraddha in Srirangapatna strictly according to your Gotra and Tithi with Srinivas Sharma Jeeyar.',
    keywords:
      'Shraddha Srirangapatna, Mahalaya Shraddha Srirangapatna, Varshika Shraddha Purohit, ಶ್ರಾದ್ಧ ಕರ್ಮ ಶ್ರೀರಂಗಪಟ್ಟಣ',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    scrollTarget: '#service-shraddha',
    serviceSelection: 'Shraddha',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/services/tarpana',
    title: 'Tila Tarpana Srirangapatna | Kaveri River Ghat Tarpana Purohit',
    description:
      'Guided Tila Tarpana in Srirangapatna on Amavasya, Pitru Paksha, Sankramana, and eclipses beside the holy Kaveri waters with Srinivas Sharma Jeeyar.',
    keywords:
      'Tarpana Srirangapatna, Tila Tarpana Kaveri River, Amavasya Tarpana Srirangapatna, ತಿಲ ತರ್ಪಣ ಶ್ರೀರಂಗಪಟ್ಟಣ',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    scrollTarget: '#service-tarpana',
    serviceSelection: 'Tarpana',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/services/pinda-pradana',
    title: 'Pinda Pradana Srirangapatna | Triveni Sangama Pitru Rites',
    description:
      'Authentic Pinda Pradana and Apara Karya offerings along Triveni Sangama and Kaveri riverbanks in Srirangapatna with complete ritual arrangement.',
    keywords:
      'Pinda Pradana Srirangapatna, Apara Karya Srirangapatna, ಪಿಂಡ ಪ್ರದಾನ ಶ್ರೀರಂಗಪಟ್ಟಣ, Srirangapatna Purohit',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    scrollTarget: '#service-pinda-pradana',
    serviceSelection: 'Pinda Pradana',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/services/vedic-ceremonies',
    title: 'Kumbha Vivaha, Kadali Vivaha & Grihapravesha | Srirangapatna Purohit',
    description:
      'Book Kumbha Vivaha, Kadali Vivaha, Grihapravesha, Ganapati Homam, Navagraha Shanti, and Satyanarayana Swamy Puja in Srirangapatna.',
    keywords:
      'Kumbha Vivaha Srirangapatna, Kadali Vivaha Srirangapatna, Grihapravesha Purohit Srirangapatna, ಶುಭ ಕಾರ್ಯಗಳು ಶ್ರೀರಂಗಪಟ್ಟಣ',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    scrollTarget: '#service-shubha-karyas-vedic-rituals',
    serviceSelection: 'Vedic Ceremonies & Shubha Karyas',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/gallery',
    title: 'Srirangapatna Temple, Purohit & Ritual Photo Gallery',
    description:
      'Browse authentic photos and ceremony videos of Srinivas Sharma Jeeyar, Lord Venkateshwara darshana, Kalasha puja, and Kaveri ghat rituals in Srirangapatna.',
    keywords:
      'Srirangapatna Pooja Photos, Srinivas Sharma Jeeyar Gallery, Srirangapatna Purohit Videos',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    scrollTarget: '#gallery',
    priority: '0.75',
    changefreq: 'monthly',
  },
  {
    path: '/faq',
    title: 'Frequently Asked Questions | Srirangapatna Purohit Ritual Guide',
    description:
      'Answers on booking Narayana Bali, Pitru Karya, Shraddha, Tarpana, puja samagri preparation, languages, and morning timings in Srirangapatna.',
    keywords:
      'Srirangapatna Pooja Booking FAQ, Narayana Bali Preparation Srirangapatna, Pitru Karya Timings',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    scrollTarget: '#faq',
    priority: '0.75',
    changefreq: 'monthly',
  },
  {
    path: '/feedback',
    title: 'Devotee Feedback & Experiences | Srinivas Sharma Jeeyar Srirangapatna',
    description:
      'Read devotee feedback and share your family experience of performing Narayana Bali, Pitru Karya, Shraddha, and Vedic rituals in Srirangapatna.',
    keywords:
      'Srirangapatna Purohit Reviews, Srinivas Sharma Jeeyar Devotee Feedback, ಭಕ್ತರ ಅಭಿಪ್ರಾಯ',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    scrollTarget: '#feedback',
    priority: '0.75',
    changefreq: 'weekly',
  },
  {
    path: '/contact',
    title: 'Contact Srinivas Sharma Jeeyar | Srirangapatna Purohit Booking',
    description:
      'Contact Srinivas Sharma Jeeyar – Srirangapatna Purohit directly at +91 91648 00900 or +91 98803 28388 via call, WhatsApp, or online enquiry form.',
    keywords:
      'Contact Srirangapatna Purohit, Srinivas Sharma Jeeyar Phone Number, +91 91648 00900, +91 98803 28388',
    htmlLang: 'en-IN',
    ogLocale: 'en_IN',
    scrollTarget: '#contact',
    priority: '0.9',
    changefreq: 'monthly',
  },
];

export function normalizeSeoPath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0];
  if (!clean || clean === '/') return '/';
  return clean.endsWith('/') ? clean.slice(0, -1) : clean;
}

export function getSeoMetaForPath(rawPath: string): SeoRouteMeta {
  const normalized = normalizeSeoPath(rawPath);
  return SEO_ROUTES.find((r) => r.path === normalized) || SEO_ROUTES[0];
}
