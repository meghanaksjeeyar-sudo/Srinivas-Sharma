export type LanguageMode = 'both' | 'en' | 'kn';

export interface BilingualText {
  en: string;
  kn: string;
}

export interface RitualService {
  id: string;
  index: string;
  name: string;
  kannadaName: string;
  sanskritName: string;
  locationContext: BilingualText;
  description: BilingualText;
  purposeAndSignificance: BilingualText;
  traditionNotes: BilingualText[];
  image: string;
  imageAlt: string;
}

export type GalleryCategory =
  | 'All'
  | 'Purohit & Pooja'
  | 'Deity & Darshana'
  | 'Temple & Ghat'
  | 'Banners & Emblems';

export interface GalleryPhoto {
  id: string;
  title: BilingualText;
  caption: BilingualText;
  category: Exclude<GalleryCategory, 'All'>;
  categoryKn: string;
  image: string;
  objectPosition?: 'top' | 'center';
}

export interface LocalRitualVideo {
  id: string;
  title: BilingualText;
  src: string;
  poster: string;
  category: BilingualText;
}

export interface InstagramHighlight {
  id: string;
  title: BilingualText;
  caption: BilingualText;
  category: BilingualText;
  image?: string;
  sanskritLine?: string;
  transliteration?: string;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const VERIFIED_CONTACT = {
  purohitName: 'Srinivas Sharma Jeeyar',
  purohitNameKn: 'ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್',
  brandSubtitle: 'Srirangapatna Purohit',
  brandSubtitleKn: 'ಶ್ರೀರಂಗಪಟ್ಟಣ ಪುರೋಹಿತರು',
  phoneDisplay: '+91 98803 28388',
  phoneRaw: '+919880328388',
  secondaryPhoneDisplay: '+91 91648 00900',
  secondaryPhoneRaw: '+919164800900',
  whatsappBase: 'https://wa.me/919880328388',
  whatsappSecondary: 'https://wa.me/919164800900',
  locationShort: 'Srirangapatna, Karnataka',
  locationShortKn: 'ಶ್ರೀರಂಗಪಟ್ಟಣ, ಕರ್ನಾಟಕ',
  locationDetail: {
    en: 'Srirangapatna, Mandya District, Karnataka — Rituals conducted along the sacred Kaveri River ghats, Triveni Sangama, and traditional mandapams.',
    kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣ, ಮಂಡ್ಯ ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ — ಪವಿತ್ರ ಕಾವೇರಿ ನದಿ ತೀರ, ತ್ರಿವೇಣಿ ಸಂಗಮ ಹಾಗೂ ಸಾಂಪ್ರದಾಯಿಕ ಮಂಟಪಗಳಲ್ಲಿ ಪೂಜಾ ವಿಧಿವಿಧಾನಗಳು ನೆರವೇರಿಸಲ್ಪಡುತ್ತವೆ.',
  },
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Srirangapatna+Karnataka+India',
  instagramUrl:
    'https://www.instagram.com/om_namo_ranganatha?jplx=OXd3cDhseTRrcTkw',
  instagramHandle: '@om_namo_ranganatha',
  youtubeUrl: 'https://youtube.com/@srirangapatna?si=UjcYwilCxL6OL1o5',
  youtubeHandle: '@srirangapatna',
  youtubeChannelTitle: 'Srirangapatna all pooja services',
};

export const DEVOTIONAL_AUDIO_URL = '/assets/aistudio/Om_Namo_Venkatesaya_379f453d.mp3';

export const HERO_IMAGE = '/src/assets/images/hero_srirangapatna_temple_1796976808748.jpg';
export const ABOUT_IMAGE = '/images/srinivas-sharma-jeeyar-srirangapatna-purohit.jpg';
export const ABOUT_SECONDARY_IMAGE = '/images/srirangapatna-purohit-ranganatha-shrine.jpg';
export const CREST_EMBLEM_IMAGE = '/images/srirangapatna-garuda-narayana-crest.png';

export const UPLOADED_RITUAL_VIDEOS: LocalRitualVideo[] = [
  {
    id: 'local-vid-1',
    title: {
      en: 'Narayana Bali, Kumbha Vivaha, Kadali Vivaha & Pitru Pooja Services — Srirangapatna',
      kn: 'ನಾರಾಯಣ ಬಲಿ, ಕುಂಭ ವಿವಾಹ, ಕದಲಿ ವಿವಾಹ ಮತ್ತು ಪಿತೃ ಪೂಜೆ — ಶ್ರೀರಂಗಪಟ್ಟಣ',
    },
    src: '/assets/aistudio/WhatsApp_Video_2026-09-28_at_1.40.22_AM_bfa01d79.mp4',
    poster: '/images/narayana-bali-agni-karya-srirangapatna.jpg',
    category: { en: 'Ritual Reel', kn: 'ಪೂಜಾ ದೃಶ್ಯ' },
  },
  {
    id: 'local-vid-2',
    title: {
      en: 'Apara Karyas, Pitru Dosha & Vedic Ceremonies at Srirangapatna',
      kn: 'ಅಪರ ಕಾರ್ಯಕ್ರಮಗಳು ಹಾಗೂ ಪಿತೃ ಪೂಜಾ ವಿಧಿವಿಧಾನಗಳು — ಶ್ರೀರಂಗಪಟ್ಟಣ',
    },
    src: '/assets/aistudio/WhatsApp_Video_2026-09-28_at_1.44.25_AM_dd671c5e.mp4',
    poster: '/images/apara-karya-pitru-pooja-srirangapatna.jpg',
    category: { en: 'Ritual Reel', kn: 'ಪೂಜಾ ದೃಶ್ಯ' },
  },
];

export const RITUAL_SERVICES: RitualService[] = [
  {
    id: 'narayana-bali',
    index: '01',
    name: 'Narayana Bali',
    kannadaName: 'ನಾರಾಯಣ ಬಲಿ ಪೂಜೆ',
    sanskritName: 'नारायण बलि',
    locationContext: {
      en: 'Kaveri River Ghat · Srirangapatna',
      kn: 'ಕಾವೇರಿ ನದಿ ತೀರ · ಶ್ರೀರಂಗಪಟ್ಟಣ',
    },
    description: {
      en: 'Narayana Bali is an elaborate Vedic ceremony prescribed in the Garuda Purana and Dharma Shastras, conducted with deep reverence in the holy Kshetra of Srirangapatna. Through Vishwaksena Aradhana, Punyahavachana, Kalasha Sthapana, and Vishnu invocation, prayers are offered to Lord Narayana for the peace and upliftment of departed ancestors.',
      kn: 'ಗರುಡ ಪುರಾಣ ಮತ್ತು ಧರ್ಮಶಾಸ್ತ್ರಗಳಲ್ಲಿ ಉಲ್ಲೇಖಿಸಿರುವಂತೆ ಪವಿತ್ರ ಶ್ರೀರಂಗಪಟ್ಟಣ ಕ್ಷೇತ್ರದಲ್ಲಿ ಅತ್ಯಂತ ಶ್ರದ್ಧಾಭಕ್ತಿಯಿಂದ ನೆರವೇರಿಸುವ ವೈದಿಕ ವಿಧಿಯೇ ನಾರಾಯಣ ಬಲಿ. ವಿಶ್ವಕ್ಸೇನ ಆರಾಧನೆ, ಪುಣ್ಯಾಹವಾಚನ, ಕಲಶ ಸ್ಥಾಪನೆ ಮತ್ತು ಶ್ರೀ ಮಹಾವಿಷ್ಣುವಿನ ಆವಾಹನೆಯ ಮೂಲಕ ಪಿತೃಗಳ ಆತ್ಮಶಾಂತಿ ಹಾಗೂ ಸದ್ಗತಿಗಾಗಿ ಪ್ರಾರ್ಥನೆ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ.',
    },
    purposeAndSignificance: {
      en: 'Performed to pacify restless ancestral energies, resolve Pitru Dosha, and pray for spiritual liberation (Sadgati) when customary rites were missed or disrupted. Families observe this ceremony to restore spiritual harmony, clarity, and ancestral grace across generations.',
      kn: 'ಪಿತೃ ದೋಷ ನಿವಾರಣೆ, ಅಕಾಲಿಕ ಮರಣ ಅಥವಾ ಅಪೂರ್ಣ ಅಂತ್ಯಕ್ರಿಯೆಗಳಿಂದ ಉಂಟಾದ ದೋಷಗಳ ಶಮನ ಹಾಗೂ ಪಿತೃಗಳಿಗೆ ಸದ್ಗತಿ ದೊರಕಿಸುವ ಸಲುವಾಗಿ ನಾರಾಯಣ ಬಲಿಯನ್ನು ಆಚರಿಸಲಾಗುತ್ತದೆ. ಕುಟುಂಬದಲ್ಲಿ ಶಾಂತಿ, ನೆಮ್ಮದಿ ಮತ್ತು ಪಿತೃ ಆಶೀರ್ವಾದ ಪಡೆಯಲು ಇದು ಅತ್ಯಂತ ಫಲಪ್ರದವಾಗಿದೆ.',
    },
    traditionNotes: [
      {
        en: 'Performed at auspicious morning muhurtas beside the sacred Kaveri',
        kn: 'ಪವಿತ್ರ ಕಾವೇರಿ ನದಿ ತೀರದಲ್ಲಿ ಶುಭ ಮುಹೂರ್ತದಲ್ಲಿ ನೆರವೇರಿಸಲಾಗುತ್ತದೆ',
      },
      {
        en: 'Includes Kalasha puja, Vedic mantra sankalpa, and Pinda offerings',
        kn: 'ಕಲಶ ಪೂಜೆ, ವೈದಿಕ ಮಂತ್ರ ಸಂಕಲ್ಪ ಹಾಗೂ ಪಿಂಡ ಪ್ರದಾನ ವಿಧಿಗಳನ್ನು ಒಳಗೊಂಡಿದೆ',
      },
      {
        en: 'Complete samagri guidance and schedule shared prior to arrival',
        kn: 'ಪೂಜಾ ಸಾಮಗ್ರಿ ಹಾಗೂ ಸಮಯದ ಸಂಪೂರ್ಣ ಮಾಹಿತಿಯನ್ನು ಮುಂಚಿತವಾಗಿ ನೀಡಲಾಗುತ್ತದೆ',
      },
    ],
    image: '/src/assets/images/ritual_narayana_bali_1796976809926.jpg',
    imageAlt:
      'Brass kalasha pot with mango leaves, coconut, darbha grass, and oil lamp beside the river ghat',
  },
  {
    id: 'pitru-karya',
    index: '02',
    name: 'Pitru Karya',
    kannadaName: 'ಪಿತೃ ಕಾರ್ಯ',
    sanskritName: 'पितृ कार्य',
    locationContext: {
      en: 'Triveni Sangama & Temple Mandapam',
      kn: 'ತ್ರಿವೇಣಿ ಸಂಗಮ ಹಾಗೂ ದೇವಾಲಯ ಮಂಟಪ',
    },
    description: {
      en: 'Pitru Karya encompasses the sacred duties owed to one’s lineage (Pitru Devatas). In Srirangapatna—revered as Adi Ranga Kshetra—devotees gather along the serene Kaveri waters to perform Sankalpa, Vishnu Smarana, and ancestral invocations guided step by step in pure Vedic tradition.',
      kn: 'ಪೂರ್ವಜರಿಗೆ (ಪಿತೃ ದೇವತೆಗಳಿಗೆ) ಸಲ್ಲಿಸಬೇಕಾದ ಪವಿತ್ರ ವೈದಿಕ ಕರ್ತವ್ಯಗಳೇ ಪಿತೃ ಕಾರ್ಯ. ಆದಿ ರಂಗ ಕ್ಷೇತ್ರವಾದ ಶ್ರೀರಂಗಪಟ್ಟಣದ ಕಾವೇರಿ ನದಿ ತೀರದಲ್ಲಿ ಸಂಕಲ್ಪ, ವಿಷ್ಣು ಸ್ಮರಣೆ ಹಾಗೂ ಶಾಸ್ತ್ರೋಕ್ತ ಮಂತ್ರೋಚ್ಚಾರಣೆಯೊಂದಿಗೆ ಹಿರಿಯರಿಗೆ ಭಕ್ತಿಪೂರ್ವಕ ನಮನ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ.',
    },
    purposeAndSignificance: {
      en: 'In Sanatana Dharma, honoring ancestors with gratitude (Pitru Rina) is fundamental to family well-being. Performing Pitru Karya in a Teertha Kshetra strengthens generational continuity, invokes protection, and removes obstacles attributed to unfulfilled ancestral obligations.',
      kn: 'ಸನಾತನ ಧರ್ಮದಲ್ಲಿ ಪಿತೃ ಋಣವನ್ನು ತೀರಿಸುವುದು ಕುಟುಂಬದ ಶ್ರೇಯಸ್ಸಿಗೆ ಅತ್ಯಂತ ಮುಖ್ಯವಾಗಿದೆ. ಪುಣ್ಯ ತೀರ್ಥ ಕ್ಷೇತ್ರದಲ್ಲಿ ಪಿತೃ ಕಾರ್ಯ ನೆರವೇರಿಸುವುದರಿಂದ ವಂಶಾಭಿವೃದ್ಧಿ, ಹಿರಿಯರ ಆಶೀರ್ವಾದ ಹಾಗೂ ಜೀವನದ ಅಡೆತಡೆಗಳ ನಿವಾರಣೆಯಾಗುತ್ತದೆ.',
    },
    traditionNotes: [
      {
        en: 'Conducted during Pitru Paksha, Amavasya, Sankramana, and annual dates',
        kn: 'ಪಿತೃ ಪಕ್ಷ, ಅಮಾವಾಸ್ಯೆ, ಸಂಕ್ರಮಣ ಹಾಗೂ ವಾರ್ಷಿಕ ತಿಥಿಗಳಲ್ಲಿ ನಡೆಸಲಾಗುತ್ತದೆ',
      },
      {
        en: 'Clear bilingual guidance in Kannada, Sanskrit, and English',
        kn: 'ಕನ್ನಡ, ಸಂಸ್ಕೃತ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶನ',
      },
      {
        en: 'Includes arrangement of traditional ritual articles and mandapam space',
        kn: 'ಸಾಂಪ್ರದಾಯಿಕ ಪೂಜಾ ಸಾಮಗ್ರಿ ಮತ್ತು ಮಂಟಪದ ವ್ಯವಸ್ಥೆ ಮಾಡಿಕೊಡಲಾಗುತ್ತದೆ',
      },
    ],
    image: '/images/pitru-karya-kalasha-puja-srirangapatna.jpg',
    imageAlt: 'Srinivas Sharma Jeeyar conducting Pitru Karya and Pitru Dosha Parihara ritual in Srirangapatna',
  },
  {
    id: 'shraddha',
    index: '03',
    name: 'Shraddha',
    kannadaName: 'ಶ್ರಾದ್ಧ ಕರ್ಮ',
    sanskritName: 'श्राद्ध कर्म',
    locationContext: {
      en: 'Srirangapatna Kshetra · Vedic Vidhi',
      kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣ ಕ್ಷೇತ್ರ · ಶಾಸ್ತ್ರೋಕ್ತ ವಿಧಿ',
    },
    description: {
      en: 'Shraddha (derived from Shraddha—unwavering faith and reverence) is the sacred memorial ceremony honoring departed parents and forefathers. Srinivas Sharma Jeeyar guides families through Varshika Shraddha, Mahalaya Shraddha, and Tripindi Shraddha strictly following traditional Shakha and Gotra customs.',
      kn: 'ಅಚಲವಾದ ಶ್ರದ್ಧೆ ಮತ್ತು ಭಕ್ತಿಯಿಂದ ಅಗಲಿದ ತಂದೆ-ತಾಯಿ ಹಾಗೂ ಪೂರ್ವಜರ ಸ್ಮರಣಾರ್ಥ ಮಾಡುವ ಪವಿತ್ರ ವಿಧಿಯೇ ಶ್ರಾದ್ಧ. ವಾರ್ಷಿಕ ಶ್ರಾದ್ಧ, ಮಹಾಲಯ ಶ್ರಾದ್ಧ ಹಾಗೂ ತ್ರಿಪಿಂಡಿ ಶ್ರಾದ್ಧಗಳನ್ನು ಕುಟುಂಬದ ಗೋತ್ರ, ಶಾಖೆ ಮತ್ತು ಸಂಪ್ರದಾಯಕ್ಕನುಗುಣವಾಗಿ ಶಾಸ್ತ್ರೋಕ್ತವಾಗಿ ನೆರವೇರಿಸಲಾಗುತ್ತದೆ.',
    },
    purposeAndSignificance: {
      en: 'Shraddha expresses enduring filial devotion beyond mortal life. Through Agni Mukha, Pinda Dana, and Brahmana Aradhana, the ceremony satisfies ancestral lineages and invites peace, health, and dharmic prosperity into the household.',
      kn: 'ಶ್ರಾದ್ಧ ಕರ್ಮವು ಪೂರ್ವಜರ ಮೇಲಿನ ಗೌರವ ಮತ್ತು ಕೃತಜ್ಞತೆಯ ಪ್ರತೀಕವಾಗಿದೆ. ಅಗ್ನಿಮುಖ, ಪಿಂಡದಾನ ಮತ್ತು ಬ್ರಾಹ್ಮಣ ಆರಾಧನೆಯ ಮೂಲಕ ಪಿತೃಗಳಿಗೆ ತೃಪ್ತಿ ಉಂಟಾಗಿ, ಕುಟುಂಬದಲ್ಲಿ ಆರೋಗ್ಯ, ಶಾಂತಿ ಮತ್ತು ಧಾರ್ಮಿಕ ಶ್ರೇಯಸ್ಸು ಲಭಿಸುತ್ತದೆ.',
    },
    traditionNotes: [
      {
        en: 'Tailored respectfully to your family Gotra, Nakshatra, and Tithi',
        kn: 'ನಿಮ್ಮ ಕುಟುಂಬದ ಗೋತ್ರ, ನಕ್ಷತ್ರ ಮತ್ತು ತಿಥಿಗೆ ಅನುಗುಣವಾಗಿ ಆಚರಣೆ',
      },
      {
        en: 'Supports Varshika, Masika, Mahalaya, and Tripindi Shraddha',
        kn: 'ವಾರ್ಷಿಕ, ಮಾಸಿಕ, ಮಹಾಲಯ ಹಾಗೂ ತ್ರಿಪಿಂಡಿ ಶ್ರಾದ್ಧ ಸೇವೆಗಳು ಲಭ್ಯ',
      },
      {
        en: 'Peaceful, unhurried pace with clear explanation of each sankalpa',
        kn: 'ಪ್ರತಿಯೊಂದು ಸಂಕಲ್ಪದ ಅರ್ಥವನ್ನು ಶಾಂತವಾಗಿ ವಿವರಿಸಿ ನಡೆಸಿಕೊಡಲಾಗುತ್ತದೆ',
      },
    ],
    image: '/src/assets/images/ritual_shraddha_tarpana_1796976810878.jpg',
    imageAlt:
      'Traditional Shraddha and Tarpana offerings arranged on a banana leaf with brass panchapatra and kusha grass',
  },
  {
    id: 'tarpana',
    index: '04',
    name: 'Tarpana',
    kannadaName: 'ತಿಲ ತರ್ಪಣ',
    sanskritName: 'तिल तर्पण',
    locationContext: {
      en: 'Kaveri Riverbank · Morning Sankalpa',
      kn: 'ಕಾವೇರಿ ನದಿ ತೀರ · ಪ್ರಾತಃಕಾಲ ಸಂಕಲ್ಪ',
    },
    description: {
      en: 'Tarpana means "offering that satisfies." Standing or seated beside the sacred Kaveri in Srirangapatna, the karta offers consecrated river water mixed with black sesame seeds (Tila) over darbha (kusha) grass held in the palm while chanting ancestral Gotra and nama mantras.',
      kn: 'ತರ್ಪಣ ಎಂದರೆ ಪಿತೃಗಳನ್ನು ತೃಪ್ತಿಪಡಿಸುವ ಪವಿತ್ರ ಜಲಾರ್ಪಣೆ. ಶ್ರೀರಂಗಪಟ್ಟಣದ ಕಾವೇರಿ ನದಿಯ ದಡದಲ್ಲಿ ದರ್ಭೆ ಮತ್ತು ಕಪ್ಪು ಎಳ್ಳಿನೊಂದಿಗೆ (ತಿಲ) ಮಂತ್ರಪೂರ್ವಕವಾಗಿ ಪವಿತ್ರ ಜಲವನ್ನು ಅರ್ಪಿಸುವ ಮೂಲಕ ಪಿತೃ ದೇವತೆಗಳಿಗೆ ಸಂತೃಪ್ತಿ ನೀಡಲಾಗುತ್ತದೆ.',
    },
    purposeAndSignificance: {
      en: 'Tila Tarpana is revered as one of the purest, most direct ways to offer gratitude to maternal and paternal lineages. Observed on Amavasya, eclipses, Uttarayana, Dakshinayana, and Pitru Paksha, it brings inner serenity and fulfills sacred ancestral duty.',
      kn: 'ಅಮಾವಾಸ್ಯೆ, ಗ್ರಹಣ, ಉತ್ತರಾಯಣ, ದಕ್ಷಿಣಾಯಣ ಹಾಗೂ ಪಿತೃ ಪಕ್ಷದಂದು ನೀಡುವ ತಿಲ ತರ್ಪಣವು ಮಾತೃ-ಪಿತೃ ವಂಶದ ಹಿರಿಯರಿಗೆ ಸಲ್ಲಿಸುವ ಅತ್ಯಂತ ಪವಿತ್ರ ಸೇವೆಯಾಗಿದೆ. ಇದು ಮನಸ್ಸಿಗೆ ನೆಮ್ಮದಿ ಮತ್ತು ಪಿತೃ ಕೃಪೆಯನ್ನು ತರುತ್ತದೆ.',
    },
    traditionNotes: [
      {
        en: 'Guided Gotra and three-generation ancestral Sankalpa recitation',
        kn: 'ಗೋತ್ರ ಮತ್ತು ಮೂರು ತಲೆಮಾರಿನ ಹಿರಿಯರ ನಾಮಸ್ಮರಣೆಯೊಂದಿಗೆ ಸಂಕಲ್ಪ',
      },
      {
        en: 'Performed at clean, accessible ghats along the Kaveri river',
        kn: 'ಕಾವೇರಿ ನದಿಯ ಸ್ವಚ್ಛ ಮತ್ತು ಅನುಕೂಲಕರ ಘಟ್ಟಗಳಲ್ಲಿ ನೆರವೇರಿಸಲಾಗುತ್ತದೆ',
      },
      {
        en: 'Ideal for Amavasya, Mahalaya Paksha, and pilgrimage visits',
        kn: 'ಅಮಾವಾಸ್ಯೆ, ಮಹಾಲಯ ಪಕ್ಷ ಮತ್ತು ತೀರ್ಥಯಾತ್ರೆಯ ದಿನಗಳಿಗೆ ಅತ್ಯಂತ ಸೂಕ್ತ',
      },
    ],
    image: '/src/assets/images/gallery_kaveri_ghat_1796976812227.jpg',
    imageAlt: 'Sacred Kaveri river ghat at Srirangapatna prepared for morning Tila Tarpana',
  },
  {
    id: 'pinda-pradana',
    index: '05',
    name: 'Pinda Pradana',
    kannadaName: 'ಪಿಂಡ ಪ್ರದಾನ',
    sanskritName: 'पिण्ड प्रदान',
    locationContext: {
      en: 'Triveni Sangama · Kaveri Banks',
      kn: 'ತ್ರಿವೇಣಿ ಸಂಗಮ · ಕಾವೇರಿ ತೀರ',
    },
    description: {
      en: 'Pinda Pradana is the reverent offering of cooked rice spheres (Pindas) mixed with black sesame seeds, honey, milk, and ghee upon a bed of kusha grass. Conducted along the tranquil banks of the Kaveri at Srirangapatna, every step follows established Vedic scriptures.',
      kn: 'ಬೇಯಿಸಿದ ಅನ್ನ, ಕಪ್ಪು ಎಳ್ಳು, ಜೇನುತುಪ್ಪ, ಹಾಲು ಮತ್ತು ತುಪ್ಪದಿಂದ ತಯಾರಿಸಿದ ಪವಿತ್ರ ಪಿಂಡಗಳನ್ನು ದರ್ಭಾಸನದ ಮೇಲೆ ಮಂತ್ರೋಚ್ಚಾರಣೆಯೊಂದಿಗೆ ಪಿತೃಗಳಿಗೆ ಅರ್ಪಿಸುವುದೇ ಪಿಂಡ ಪ್ರದಾನ. ಶ್ರೀರಂಗಪಟ್ಟಣದ ಪವಿತ್ರ ಕಾವೇರಿ ತೀರದಲ್ಲಿ ವೇದೋಕ್ತ ವಿಧಾನದಲ್ಲಿ ಈ ಕಾರ್ಯ ನೆರವೇರಿಸಲಾಗುತ್ತದೆ.',
    },
    purposeAndSignificance: {
      en: 'Symbolizing nourishment and unity across ancestral realms, Pinda Pradana accompanies Apara Karyas, Shraddha observances, and Teertha visits. Following the ritual worship, the consecrated Pindas are respectfully immersed in the sacred flowing waters of the Kaveri.',
      kn: 'ಅಪರ ಕಾರ್ಯ, ಶ್ರಾದ್ಧ ಹಾಗೂ ತೀರ್ಥ ಶ್ರಾದ್ಧಗಳ ಸಂದರ್ಭದಲ್ಲಿ ಪಿಂಡ ಪ್ರದಾನ ಮಾಡುವುದರಿಂದ ಪಿತೃ ಲೋಕದಲ್ಲಿರುವ ಹಿರಿಯರಿಗೆ ಆತ್ಮತೃಪ್ತಿ ದೊರೆಯುತ್ತದೆ. ಪೂಜೆಯ ನಂತರ ಪವಿತ್ರ ಪಿಂಡಗಳನ್ನು ಕಾವೇರಿ ನದಿಯಲ್ಲಿ ಭಕ್ತಿಯಿಂದ ವಿಸರ್ಜಿಸಲಾಗುತ್ತದೆ.',
    },
    traditionNotes: [
      {
        en: 'Authentic preparation of consecrated Pindas and kusha altar',
        kn: 'ಶಾಸ್ತ್ರೋಕ್ತ ರೀತಿಯಲ್ಲಿ ಪಿಂಡ ತಯಾರಿಕೆ ಮತ್ತು ದರ್ಭಾಸನ ವ್ಯವಸ್ಥೆ',
      },
      {
        en: 'Step-by-step mantra guidance for first-time performers',
        kn: 'ಮೊದಲ ಬಾರಿ ಆಚರಿಸುವವರಿಗೂ ಹಂತ ಹಂತವಾಗಿ ಸರಳ ಮಂತ್ರ ಮಾರ್ಗದರ್ಶನ',
      },
      {
        en: 'Harmonious coordination for visiting families from across India',
        kn: 'ದೂರದ ಊರುಗಳಿಂದ ಬರುವ ಕುಟುಂಬಗಳಿಗೆ ಸಂಪೂರ್ಣ ಸಹಕಾರ ಮತ್ತು ವ್ಯವಸ್ಥೆ',
      },
    ],
    image: '/images/narayana-bali-pinda-pradana-srirangapatna.jpg',
    imageAlt: 'Devotees performing Pinda Pradana and Pitru Karya at Kaveri river in Srirangapatna with Srinivas Sharma Jeeyar',
  },
  {
    id: 'shubha-karyas-vedic-rituals',
    index: '06',
    name: 'Vedic Ceremonies & Shubha Karyas',
    kannadaName: 'ಶುಭ ಕಾರ್ಯಗಳು ಹಾಗೂ ವೇದಿಕ ಹೋಮಗಳು',
    sanskritName: 'शुभ कार्य एवं होम',
    locationContext: {
      en: 'Srirangapatna & Surrounding Regions',
      kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣ ಹಾಗೂ ಸುತ್ತಮುತ್ತಲಿನ ಪ್ರದೇಶಗಳು',
    },
    description: {
      en: 'Alongside ancestral rites, Srinivas Sharma Jeeyar officiates auspicious Vedic ceremonies (Shubha Karyas) and remedial rituals as shared on the official @srirangapatna channel—including Kumbha Vivaha, Kadali Vivaha, Grihapravesha, Ganapati Homam, Navagraha Shanti, and Satyanarayana Swamy Puja.',
      kn: 'ಪಿತೃ ಕಾರ್ಯಗಳ ಜೊತೆಗೆ ಕುಂಭ ವಿವಾಹ, ಕದಲಿ ವಿವಾಹ, ಗೃಹಪ್ರವೇಶ, ಗಣಪತಿ ಹೋಮ, ನವಗ್ರಹ ಶಾಂತಿ, ಸತ್ಯನಾರಾಯಣ ಸ್ವಾಮಿ ಪೂಜೆ ಹಾಗೂ ಎಲ್ಲಾ ರೀತಿಯ ಶುಭ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು (@srirangapatna ಚಾನೆಲ್‌ನಲ್ಲಿ ತೋರಿಸಿರುವಂತೆ) ವೇದೋಕ್ತ ಮಂತ್ರಗಳೊಂದಿಗೆ ನೆರವೇರಿಸಿಕೊಡಲಾಗುತ್ತದೆ.',
    },
    purposeAndSignificance: {
      en: 'Each Vedic ceremony invokes divine grace through Agni (the sacred fire) and Veda Parayana to bless new homes, remove planetary or marriage obstacles, and sanctify important milestones in family life.',
      kn: 'ಅಗ್ನಿ ಸಾಕ್ಷಿಯಾಗಿ ನಡೆಯುವ ಹೋಮ ಹವನಗಳು ಮತ್ತು ಶುಭ ಪೂಜೆಗಳು ಗ್ರಹ ದೋಷ ನಿವಾರಣೆ, ವಿವಾಹ ಅಡೆತಡೆ ಪರಿಹಾರ, ಹೊಸ ಮನೆಗೆ ಶುಭಾಶೀರ್ವಾದ ಹಾಗೂ ಜೀವನದ ಮಹತ್ವದ ಘಟ್ಟಗಳಿಗೆ ದೈವ ಕೃಪೆಯನ್ನು ತರುತ್ತವೆ.',
    },
    traditionNotes: [
      {
        en: 'Kumbha Vivaha & Kadali Vivaha remedial ceremonies',
        kn: 'ಕುಂಭ ವಿವಾಹ ಹಾಗೂ ಕದಲಿ ವಿವಾಹ ಶಾಂತಿ ವಿಧಿಗಳು',
      },
      {
        en: 'Grihapravesha, Vastu Shanti, Ganapati & Navagraha Homams',
        kn: 'ಗೃಹಪ್ರವೇಶ, ವಾಸ್ತು ಶಾಂತಿ, ಗಣಪತಿ ಹಾಗೂ ನವಗ್ರಹ ಹೋಮಗಳು',
      },
      {
        en: 'Satyanarayana Puja and traditional family samskaras',
        kn: 'ಶ್ರೀ ಸತ್ಯನಾರಾಯಣ ಪೂಜೆ ಹಾಗೂ ಸಾಂಪ್ರದಾಯಿಕ ಕುಟುಂಬ ಸಂಸ್ಕಾರಗಳು',
      },
    ],
    image: '/src/assets/images/ritual_homa_sacred_fire_1796976809847.jpg',
    imageAlt:
      'Sacred stepped copper homa fire altar with glowing flames, lotus flowers, and brass ghee ladle',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-jeeyar-namaskara',
    title: {
      en: 'Srinivas Sharma Jeeyar at the Sanctum',
      kn: 'ಗರ್ಭಗುಡಿ ಸನ್ನಿಧಿಯಲ್ಲಿ ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್',
    },
    caption: {
      en: 'Srinivas Sharma Jeeyar offering prayers beside the richly adorned Lord Perumal murti and brass deepams.',
      kn: 'ಅಲಂಕೃತ ಶ್ರೀ ಪೆರುಮಾಳ್ ಸನ್ನಿಧಿಯಲ್ಲಿ ಭಕ್ತಿಪೂರ್ವಕ ನಮಸ್ಕಾರ ಸಲ್ಲಿಸುತ್ತಿರುವ ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್.',
    },
    category: 'Purohit & Pooja',
    categoryKn: 'ಪುರೋಹಿತರು ಮತ್ತು ಪೂಜೆ',
    image: '/images/srinivas-sharma-jeeyar-srirangapatna-purohit.jpg',
    objectPosition: 'top',
  },
  {
    id: 'photo-jeeyar-shrine',
    title: {
      en: 'Sri Ranganatha Puja Samagri & Shrine',
      kn: 'ಶ್ರೀ ರಂಗನಾಥ ಸನ್ನಿಧಿ ಮತ್ತು ಪೂಜಾ ಸಿದ್ಧತೆ',
    },
    caption: {
      en: 'Srinivas Sharma Jeeyar before the garlanded Sri Ranganatha & Maha Vishnu altar with traditional puja offerings.',
      kn: 'ಹೂವಿನ ಹಾರಗಳಿಂದ ಅಲಂಕೃತವಾದ ಶ್ರೀ ರಂಗನಾಥ ಸ್ವಾಮಿ ಮಂಟಪದಲ್ಲಿ ಪೂಜಾ ಸಾಮಗ್ರಿಗಳೊಂದಿಗೆ ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್.',
    },
    category: 'Purohit & Pooja',
    categoryKn: 'ಪುರೋಹಿತರು ಮತ್ತು ಪೂಜೆ',
    image: '/images/srirangapatna-purohit-ranganatha-shrine.jpg',
    objectPosition: 'top',
  },
  {
    id: 'photo-venkateshwara-darshana',
    title: {
      en: 'Lord Sri Venkateshwara Swamy Alankara',
      kn: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಸ್ವಾಮಿ ದಿವ್ಯ ಅಲಂಕಾರ',
    },
    caption: {
      en: 'Divine flower and pearl alankara darshana of Lord Srinivasa / Venkateshwara Swamy.',
      kn: 'ಪುಷ್ಪ ಹಾಗೂ ಮುತ್ತಿನ ಹಾರಗಳಿಂದ ಕಂಗೊಳಿಸುತ್ತಿರುವ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಸ್ವಾಮಿಯ ದಿವ್ಯ ದರ್ಶನ.',
    },
    category: 'Deity & Darshana',
    categoryKn: 'ದೇವರು ಮತ್ತು ದರ್ಶನ',
    image: '/images/lord-venkateshwara-alankara-darshana-srirangapatna.jpg',
    objectPosition: 'top',
  },
  {
    id: 'photo-perumal-deepam',
    title: {
      en: 'Sacred Deeparadhana Darshana',
      kn: 'ಶ್ರೀ ಪೆರುಮಾಳ್ ದೀಪಾರಾಧನೆ ದರ್ಶನ',
    },
    caption: {
      en: 'Devotional lamp offering before Lord Perumal adorned with jasmine garlands and namam.',
      kn: 'ಮಲ್ಲಿಗೆ ಹೂಮಾಲೆ ಮತ್ತು ಶುದ್ಧ ತುಪ್ಪದ ದೀಪಾರಾಧನೆಯೊಂದಿಗೆ ಶ್ರೀ ಪೆರುಮಾಳ್ ಸನ್ನಿಧಿ.',
    },
    category: 'Deity & Darshana',
    categoryKn: 'ದೇವರು ಮತ್ತು ದರ್ಶನ',
    image: '/images/perumal-deeparadhana-darshana-srirangapatna.jpg',
    objectPosition: 'center',
  },
  {
    id: 'photo-floral-yantra-kalasha',
    title: {
      en: 'Kalasha Sthapana & Floral Mandala',
      kn: 'ಕಲಶ ಸ್ಥಾಪನೆ ಮತ್ತು ಪುಷ್ಪ ಮಂಡಲ ರಂಗೋಲಿ',
    },
    caption: {
      en: 'Auspicious Kalasha deity worship surrounded by illuminated brass lamps and sacred floral yantra.',
      kn: 'ದೀಪಗಳ ಸಾಲು ಮತ್ತು ಪುಷ್ಪ ರಂಗೋಲಿಯ ನಡುವೆ ಕಂಗೊಳಿಸುವ ಪವಿತ್ರ ಕಲಶ ದೇವತಾ ಪೂಜೆ.',
    },
    category: 'Deity & Darshana',
    categoryKn: 'ದೇವರು ಮತ್ತು ದರ್ಶನ',
    image: '/images/kalasha-sthapana-floral-mandala-pooja.jpg',
    objectPosition: 'center',
  },
  {
    id: 'photo-pinda-pradana-ceremony',
    title: {
      en: 'Pinda Pradana & Pitru Samskara',
      kn: 'ಪಿಂಡ ಪ್ರದಾನ ಮತ್ತು ಪಿತೃ ಸಂಸ್ಕಾರ',
    },
    caption: {
      en: 'Guiding devotees step-by-step through Pinda Pradana, Tila Tarpana, and Narayana Bali.',
      kn: 'ಭಕ್ತರಿಗೆ ನಾರಾಯಣ ಬಲಿ, ಪಿಂಡ ಪ್ರದಾನ ಹಾಗೂ ತಿಲ ತರ್ಪಣ ವಿಧಿಗಳನ್ನು ನೆರವೇರಿಸುತ್ತಿರುವ ದೃಶ್ಯ.',
    },
    category: 'Purohit & Pooja',
    categoryKn: 'ಪುರೋಹಿತರು ಮತ್ತು ಪೂಜೆ',
    image: '/images/narayana-bali-pinda-pradana-srirangapatna.jpg',
    objectPosition: 'center',
  },
  {
    id: 'photo-pitru-dosha-kalasha',
    title: {
      en: 'Pitru Dosha Parihara & Kalasha Pooja',
      kn: 'ಪಿತೃ ದೋಷ ಪರಿಹಾರ ಮತ್ತು ಕಲಶ ಪೂಜೆ',
    },
    caption: {
      en: 'Traditional Kalasha arrangement for Pitru Dosha Parihara, Kadali Vivaha, and Kumbha Vivaha.',
      kn: 'ಪಿತೃ ದೋಷ ಪರಿಹಾರ, ಕದಲಿ ವಿವಾಹ ಮತ್ತು ಕುಂಭ ವಿವಾಹ ಪೂಜಾ ವಿಧಿ.',
    },
    category: 'Purohit & Pooja',
    categoryKn: 'ಪುರೋಹಿತರು ಮತ್ತು ಪೂಜೆ',
    image: '/images/pitru-karya-kalasha-puja-srirangapatna.jpg',
    objectPosition: 'top',
  },
  {
    id: 'photo-apara-homa',
    title: {
      en: 'Narayana Bali & Sacred Agni Karya',
      kn: 'ನಾರಾಯಣ ಬಲಿ ಮತ್ತು ಪವಿತ್ರ ಅಗ್ನಿ ಕಾರ್ಯ',
    },
    caption: {
      en: 'Conducting Narayana Bali and Apara Karyas with sacred fire oblations in Srirangapatna.',
      kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ನಾರಾಯಣ ಬಲಿ ಹಾಗೂ ಅಪರ ಕಾರ್ಯಕ್ರಮಗಳ ಪವಿತ್ರ ಅಗ್ನಿ ಪೂಜೆ.',
    },
    category: 'Purohit & Pooja',
    categoryKn: 'ಪುರೋಹಿತರು ಮತ್ತು ಪೂಜೆ',
    image: '/images/narayana-bali-agni-karya-srirangapatna.jpg',
    objectPosition: 'center',
  },
  {
    id: 'photo-srirangapatna-sankalpa',
    title: {
      en: 'Srirangapatna Pitru Karya Sankalpa',
      kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣ ಪಿತೃ ಕಾರ್ಯ ಸಂಕಲ್ಪ',
    },
    caption: {
      en: 'Complete Vedic arrangement for Apara Karyas, Kumbha Vivaha, and Kadali Vivaha in Srirangapatna.',
      kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ಎಲ್ಲಾ ಅಪರ ಕಾರ್ಯಗಳು, ಕುಂಭ ವಿವಾಹ ಹಾಗೂ ಪಿತೃ ಪೂಜಾ ಸೇವೆ.',
    },
    category: 'Purohit & Pooja',
    categoryKn: 'ಪುರೋಹಿತರು ಮತ್ತು ಪೂಜೆ',
    image: '/images/apara-karya-pitru-pooja-srirangapatna.jpg',
    objectPosition: 'center',
  },
  {
    id: 'photo-banner-ranganatha',
    title: {
      en: 'Pitru Dosha Parihara Banner — Sri Ranganatha',
      kn: 'ಪಿತೃ ದೋಷ ಪರಿಹಾರ ಪೂಜೆ — ಶ್ರೀ ರಂಗನಾಥ ಸನ್ನಿಧಿ',
    },
    caption: {
      en: 'Official Pitru Dosha Parihara Pooja service banner featuring Sri Ranganathaswamy and Srinivas Sharma Jeeyar.',
      kn: 'ಶ್ರೀ ರಂಗನಾಥಸ್ವಾಮಿ ಮತ್ತು ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ ಅವರ ಪಿತೃ ದೋಷ ಪರಿಹಾರ ಸೇವಾ ಫಲಕ.',
    },
    category: 'Banners & Emblems',
    categoryKn: 'ಮಾಹಿತಿ ಫಲಕ',
    image: '/images/pitru-dosha-parihara-ranganatha-srirangapatna.png',
    objectPosition: 'center',
  },
  {
    id: 'photo-banner-kaveri',
    title: {
      en: 'Pitru Dosha Parihara at Kaveri River',
      kn: 'ಕಾವೇರಿ ನದಿ ತೀರದಲ್ಲಿ ಪಿತೃ ದೋಷ ಪರಿಹಾರ ಪೂಜೆ',
    },
    caption: {
      en: 'Srirangapatna Kaveri Riverfront Pitru Dosha Parihara Pooja service banner.',
      kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣದ ಪವಿತ್ರ ಕಾವೇರಿ ನದಿ ತೀರದ ಪಿತೃ ದೋಷ ಪರಿಹಾರ ಪೂಜಾ ಫಲಕ.',
    },
    category: 'Banners & Emblems',
    categoryKn: 'ಮಾಹಿತಿ ಫಲಕ',
    image: '/images/pitru-dosha-parihara-kaveri-river-srirangapatna.png',
    objectPosition: 'center',
  },
  {
    id: 'photo-crest-wide',
    title: {
      en: 'Srinivas Sharma Jeeyar Heritage Emblem',
      kn: 'ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ ಅಧಿಕೃತ ಲಾಂಛನ',
    },
    caption: {
      en: 'Garuda-Narayana royal temple emblem with verified contact numbers 9164800900 & 9880328388.',
      kn: 'ಗರುಡ-ನಾರಾಯಣ ದಿವ್ಯ ಲಾಂಛನ ಹಾಗೂ ಸಂಪರ್ಕ ಸಂಖ್ಯೆಗಳು: 9164800900 | 9880328388.',
    },
    category: 'Banners & Emblems',
    categoryKn: 'ಮಾಹಿತಿ ಫಲಕ',
    image: '/images/srinivas-sharma-jeeyar-heritage-banner.png',
    objectPosition: 'center',
  },
  {
    id: 'photo-crest-vertical',
    title: {
      en: 'Garuda-Narayana Sacred Crest',
      kn: 'ಗರುಡ-ನಾರಾಯಣ ಪವಿತ್ರ ಲಾಂಛನ',
    },
    caption: {
      en: 'Traditional gold embossed crest of Srinivas Sharma Jeeyar with Shankha, Chakra, and Lotus.',
      kn: 'ಶಂಖ, ಚಕ್ರ ಮತ್ತು ಕಮಲದೊಂದಿಗೆ ಅಲಂಕೃತವಾದ ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ ಅವರ ಸ್ವರ್ಣ ಲಾಂಛನ.',
    },
    category: 'Banners & Emblems',
    categoryKn: 'ಮಾಹಿತಿ ಫಲಕ',
    image: '/images/srirangapatna-garuda-narayana-crest.png',
    objectPosition: 'center',
  },
  {
    id: 'photo-temple-gopuram',
    title: {
      en: 'Sri Ranganathaswamy Kshetra at Dawn',
      kn: 'ಉದಯಕಾಲದಲ್ಲಿ ಶ್ರೀ ರಂಗನಾಥಸ್ವಾಮಿ ಕ್ಷೇತ್ರ',
    },
    caption: {
      en: 'Golden sunrise illuminating the ancient Dravidian gopuram and Kaveri riverbanks in Srirangapatna.',
      kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣದ ಪ್ರಾಚೀನ ದೇವಾಲಯ ಗೋಪುರ ಹಾಗೂ ಕಾವೇರಿ ನದಿ ತೀರದ ಮುಂಜಾನೆಯ ದೃಶ್ಯ.',
    },
    category: 'Temple & Ghat',
    categoryKn: 'ಕ್ಷೇತ್ರ ಮತ್ತು ಘಟ್ಟ',
    image: '/src/assets/images/hero_srirangapatna_temple_1796976808748.jpg',
    objectPosition: 'center',
  },
  {
    id: 'photo-kaveri-sangama',
    title: {
      en: 'Sacred Kaveri River Ghats',
      kn: 'ಪವಿತ್ರ ಕಾವೇರಿ ನದಿ ಘಟ್ಟ',
    },
    caption: {
      en: 'Early morning deepam lamps and floral offerings along the stone steps of Triveni Sangama.',
      kn: 'ತ್ರಿವೇಣಿ ಸಂಗಮದ ಕಲ್ಲಿನ ಮೆಟ್ಟಿಲುಗಳ ಮೇಲೆ ಬೆಳಗುವ ದೀಪಗಳು ಮತ್ತು ಪುಷ್ಪಾರ್ಚನೆ.',
    },
    category: 'Temple & Ghat',
    categoryKn: 'ಕ್ಷೇತ್ರ ಮತ್ತು ಘಟ್ಟ',
    image: '/src/assets/images/gallery_kaveri_ghat_1796976812227.jpg',
    objectPosition: 'center',
  },
  {
    id: 'photo-homa-kundam',
    title: {
      en: 'Sacred Vedic Homa Kundam',
      kn: 'ಪವಿತ್ರ ವೈದಿಕ ಹೋಮ ಕುಂಡ',
    },
    caption: {
      en: 'Stepped copper fire altar adorned with lotus and marigold garlands during auspicious homam.',
      kn: 'ಕಮಲ ಮತ್ತು ಚೆಂಡು ಹೂವುಗಳಿಂದ ಅಲಂಕೃತವಾದ ತಾಮ್ರದ ಹೋಮ ಕುಂಡ ಮತ್ತು ಅಗ್ನಿ ಆರಾಧನೆ.',
    },
    category: 'Temple & Ghat',
    categoryKn: 'ಕ್ಷೇತ್ರ ಮತ್ತು ಘಟ್ಟ',
    image: '/src/assets/images/ritual_homa_sacred_fire_1796976809847.jpg',
    objectPosition: 'center',
  },
];

export const INSTAGRAM_HIGHLIGHTS: InstagramHighlight[] = [
  {
    id: 'ig-1',
    title: {
      en: 'Sanctum Darshana & Namaskara',
      kn: 'ಗರ್ಭಗುಡಿ ದರ್ಶನ ಮತ್ತು ನಮಸ್ಕಾರ',
    },
    caption: {
      en: 'Daily prayers and Vedic devotion offered by Srinivas Sharma Jeeyar at Srirangapatna.',
      kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿ ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ ಅವರಿಂದ ದೈನಂದಿನ ಪೂಜೆ ಹಾಗೂ ಭಕ್ತಿ ಸಮರ್ಪಣೆ.',
    },
    category: { en: 'Srirangapatna Heritage', kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣ ಪರಂಪರೆ' },
    image: '/images/srinivas-sharma-jeeyar-srirangapatna-purohit.jpg',
  },
  {
    id: 'ig-2',
    title: {
      en: 'Lord Venkateshwara Alankara',
      kn: 'ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ದಿವ್ಯ ಅಲಂಕಾರ',
    },
    caption: {
      en: 'Sacred pearl and jasmine decoration of Lord Srinivasa shared with devotees.',
      kn: 'ಭಕ್ತರಿಗಾಗಿ ಶ್ರೀ ವೆಂಕಟೇಶ್ವರ ಸ್ವಾಮಿಯ ಪುಷ್ಪ ಹಾಗೂ ಮುತ್ತಿನ ಅಲಂಕಾರ ದರ್ಶನ.',
    },
    category: { en: 'Deity Darshana', kn: 'ದೇವರ ದರ್ಶನ' },
    image: '/images/lord-venkateshwara-alankara-darshana-srirangapatna.jpg',
  },
  {
    id: 'ig-3',
    title: {
      en: 'Om Namo Ranganatha',
      kn: 'ಓಂ ನಮೋ ರಂಗನಾಥ',
    },
    caption: {
      en: 'Daily devotion and traditional Sanskrit invocation at Sri Ranganathaswamy Kshetra.',
      kn: 'ಶ್ರೀ ರಂಗನಾಥಸ್ವಾಮಿ ಕ್ಷೇತ್ರದಲ್ಲಿ ನಿತ್ಯ ಭಕ್ತಿ ಹಾಗೂ ಮಂತ್ರ ಸ್ಮರಣೆ.',
    },
    category: { en: 'Sacred Mantra', kn: 'ಪವಿತ್ರ ಮಂತ್ರ' },
    sanskritLine: 'ॐ नमो नारायणाय · ಓಂ ನಮೋ ರಂಗನಾಥಾಯ ನಮಃ',
    transliteration: 'Om Namo Narayanaya · Om Sri Ranganathaya Namah',
  },
  {
    id: 'ig-4',
    title: {
      en: 'Pinda Pradana & Pitru Karya',
      kn: 'ಪಿಂಡ ಪ್ರದಾನ ಮತ್ತು ಪಿತೃ ಕಾರ್ಯ',
    },
    caption: {
      en: 'Authentic Pitru Karya, Tila Tarpana, and Narayana Bali conducted with complete Vedic vidhi.',
      kn: 'ನಾರಾಯಣ ಬಲಿ, ತಿಲ ತರ್ಪಣ ಮತ್ತು ಪಿಂಡ ಪ್ರದಾನ ವಿಧಿವಿಧಾನಗಳ ಆಚರಣೆ.',
    },
    category: { en: 'Pitru Karya', kn: 'ಪಿತೃ ಕಾರ್ಯ' },
    image: '/images/narayana-bali-pinda-pradana-srirangapatna.jpg',
  },
  {
    id: 'ig-5',
    title: {
      en: 'Kalasha & Floral Mandala',
      kn: 'ಕಲಶ ಪೂಜೆ ಮತ್ತು ದೀಪಾಲಂಕಾರ',
    },
    caption: {
      en: 'Auspicious Kalasha worship surrounded by glowing brass deepams and floral mandala.',
      kn: 'ದೀಪಗಳ ಸಾಲು ಮತ್ತು ಪುಷ್ಪ ಮಂಡಲದ ನಡುವೆ ಶುಭ ಕಲಶ ಪೂಜೆ.',
    },
    category: { en: 'Vedic Vidhi', kn: 'ವೈದಿಕ ವಿಧಿ' },
    image: '/images/kalasha-sthapana-floral-mandala-pooja.jpg',
  },
  {
    id: 'ig-6',
    title: {
      en: 'Sri Ranganatha Shrine',
      kn: 'ಶ್ರೀ ರಂಗನಾಥ ಮಂಟಪ ಪೂಜೆ',
    },
    caption: {
      en: 'Traditional puja samagri preparation before morning Pitru & Shubha Karya ceremonies.',
      kn: 'ಬೆಳಗಿನ ಪೂಜಾ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಸಿದ್ಧಗೊಂಡಿರುವ ಶ್ರೀ ರಂಗನಾಥ ಸ್ವಾಮಿ ಮಂಟಪ.',
    },
    category: { en: 'Srirangapatna Pooja', kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣ ಪೂಜೆ' },
    image: '/images/srirangapatna-purohit-ranganatha-shrine.jpg',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'How do I book a ritual or consult with Srinivas Sharma Jeeyar?',
      kn: 'ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ ಅವರಲ್ಲಿ ಪೂಜೆ ಅಥವಾ ವಿಧಿವಿಧಾನಗಳನ್ನು ಕಾಯ್ದಿರಿಸುವುದು ಹೇಗೆ?',
    },
    answer: {
      en: 'You can call or send a WhatsApp message directly to +91 98803 28388 or +91 91648 00900, or submit the enquiry form on this website with your preferred date and ceremony name. We confirm auspicious timings (Muhurta) and share full preparation details prior to your visit.',
      kn: 'ನೀವು ನೇರವಾಗಿ +91 98803 28388 ಅಥವಾ +91 91648 00900 ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬಹುದು ಅಥವಾ ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು, ಅಥವಾ ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿರುವ ವಿಚಾರಣೆ ಅರ್ಜಿಯನ್ನು ಭರ್ತಿ ಮಾಡಬಹುದು. ಶುಭ ಮುಹೂರ್ತ ಮತ್ತು ಪೂಜಾ ಸಿದ್ಧತೆಯ ಸಂಪೂರ್ಣ ವಿವರಗಳನ್ನು ನಿಮಗೆ ತಿಳಿಸಲಾಗುವುದು.',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'Why is Srirangapatna considered sacred for Narayana Bali, Shraddha, and Pitru Karya?',
      kn: 'ನಾರಾಯಣ ಬಲಿ, ಶ್ರಾದ್ಧ ಹಾಗೂ ಪಿತೃ ಕಾರ್ಯಗಳಿಗೆ ಶ್ರೀರಂಗಪಟ್ಟಣ ಏಕೆ ಅತ್ಯಂತ ಪವಿತ್ರವಾಗಿದೆ?',
    },
    answer: {
      en: 'Srirangapatna is an ancient Adi Ranga Teertha Kshetra surrounded by the holy Kaveri River, including the revered Triveni Sangama. Performing ancestral rites like Narayana Bali, Tila Tarpana, and Pinda Pradana along sacred flowing waters holds deep scriptural merit.',
      kn: 'ಶ್ರೀರಂಗಪಟ್ಟಣವು ಪವಿತ್ರ ಕಾವೇರಿ ನದಿ ಮತ್ತು ತ್ರಿವೇಣಿ ಸಂಗಮದಿಂದ ಸುತ್ತುವರಿದ ಪ್ರಾಚೀನ ಆದಿ ರಂಗ ತೀರ್ಥ ಕ್ಷೇತ್ರವಾಗಿದೆ. ಹರಿಯುವ ಪವಿತ್ರ ನದಿಯ ತೀರದಲ್ಲಿ ನಾರಾಯಣ ಬಲಿ, ತಿಲ ತರ್ಪಣ ಮತ್ತು ಪಿಂಡ ಪ್ರದಾನ ನೆರವೇರಿಸುವುದರಿಂದ ಅಪಾರ ಪುಣ್ಯಫಲ ಲಭಿಸುತ್ತದೆ ಎಂದು ಶಾಸ್ತ್ರಗಳು ಹೇಳುತ್ತವೆ.',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Do families need to bring puja samagri (ritual items) from home?',
      kn: 'ಕುಟುಂಬದವರು ಮನೆಯಿಂದ ಪೂಜಾ ಸಾಮಗ್ರಿಗಳನ್ನು ತರಬೇಕೇ?',
    },
    answer: {
      en: 'No. Once your ceremony is confirmed, we guide you clearly on simple personal items (such as traditional attire and family Gotra details) while arranging authentic puja samagri, darbha, black sesame, brass vessels, and banana leaves at Srirangapatna.',
      kn: 'ಬೇಡ. ಪೂಜೆ ನಿಶ್ಚಯವಾದ ನಂತರ, ಸಾಂಪ್ರದಾಯಿಕ ವಸ್ತ್ರ ಹಾಗೂ ಕುಟುಂಬದ ಗೋತ್ರ-ನಕ್ಷತ್ರ ವಿವರಗಳ ಬಗ್ಗೆ ಮಾತ್ರ ನಿಮಗೆ ತಿಳಿಸಲಾಗುತ್ತದೆ. ಉಳಿದ ಎಲ್ಲಾ ಪೂಜಾ ಸಾಮಗ್ರಿ, ದರ್ಭೆ, ಕಪ್ಪು ಎಳ್ಳು, ಕಲಶ ಮತ್ತು ಬಾಳೆ ಎಲೆಗಳನ್ನು ಶ್ರೀರಂಗಪಟ್ಟಣದಲ್ಲಿಯೇ ವ್ಯವಸ್ಥೆ ಮಾಡಲಾಗುತ್ತದೆ.',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'Which languages are supported during the guidance and sankalpa?',
      kn: 'ಪೂಜಾ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಸಂಕಲ್ಪದಲ್ಲಿ ಯಾವ ಭಾಷೆಗಳಲ್ಲಿ ವಿವರಣೆ ನೀಡಲಾಗುತ್ತದೆ?',
    },
    answer: {
      en: 'Mantras are chanted strictly in traditional Sanskrit according to Vedic Shastras, while clear explanations and step-by-step instructions are provided in Kannada, English, and Telugu/Tamil as needed so every family member participates meaningfully.',
      kn: 'ಮಂತ್ರಗಳನ್ನು ಶಾಸ್ತ್ರೋಕ್ತವಾಗಿ ಸಂಸ್ಕೃತದಲ್ಲಿಯೇ ಪಠಿಸಲಾಗುತ್ತದೆ. ಪ್ರತಿಯೊಬ್ಬ ಭಕ್ತರಿಗೂ ಸುಲಭವಾಗಿ ಅರ್ಥವಾಗುವಂತೆ ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಹಾಗೂ ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ತೆಲುಗು/ತಮಿಳಿನಲ್ಲಿ ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶನ ನೀಡಲಾಗುತ್ತದೆ.',
    },
  },
  {
    id: 'faq-5',
    question: {
      en: 'Can auspicious ceremonies like Kumbha Vivaha, Kadali Vivaha, and Grihapravesha also be arranged?',
      kn: 'ಕುಂಭ ವಿವಾಹ, ಕದಲಿ ವಿವಾಹ ಮತ್ತು ಗೃಹಪ್ರವೇಶದಂತಹ ಶುಭ ಕಾರ್ಯಗಳನ್ನೂ ನೆರವೇರಿಸಲಾಗುತ್ತದೆಯೇ?',
    },
    answer: {
      en: 'Yes. In addition to Pitru Karya and Apara rituals, Srinivas Sharma Jeeyar officiates Kumbha Vivaha, Kadali Vivaha, Grihapravesha, Ganapati Homam, Navagraha Shanti, and Satyanarayana Swamy Puja.',
      kn: 'ಹೌದು. ಪಿತೃ ಕಾರ್ಯಗಳ ಜೊತೆಗೆ ಕುಂಭ ವಿವಾಹ, ಕದಲಿ ವಿವಾಹ, ಗೃಹಪ್ರವೇಶ, ಗಣಪತಿ ಹೋಮ, ನವಗ್ರಹ ಶಾಂತಿ ಮತ್ತು ಶ್ರೀ ಸತ್ಯನಾರಾಯಣ ಸ್ವಾಮಿ ಪೂಜೆಗಳನ್ನೂ ಶಾಸ್ತ್ರೋಕ್ತವಾಗಿ ನೆರವೇರಿಸಲಾಗುತ್ತದೆ.',
    },
  },
  {
    id: 'faq-6',
    question: {
      en: 'How early should we reach Srirangapatna on the day of the ceremony?',
      kn: 'ಪೂಜೆಯ ದಿನದಂದು ಶ್ರೀರಂಗಪಟ್ಟಣಕ್ಕೆ ಎಷ್ಟು ಗಂಟೆಗೆ ತಲುಪಬೇಕು?',
    },
    answer: {
      en: 'Most Pitru Karya, Tarpana, and Narayana Bali rituals commence in the early morning hours (typically between 6:30 AM and 9:00 AM, depending on the day’s Panchanga and Muhurta). Exact arrival timing and ghat meeting point are confirmed with you in advance.',
      kn: 'ಹೆಚ್ಚಿನ ಪಿತೃ ಕಾರ್ಯ, ತರ್ಪಣ ಮತ್ತು ನಾರಾಯಣ ಬಲಿ ಪೂಜೆಗಳು ಮುಂಜಾನೆ 6:30 ರಿಂದ 9:00 ಗಂಟೆಯೊಳಗೆ (ಪಂಚಾಂಗ ಮತ್ತು ಮುಹೂರ್ತಕ್ಕೆ ಅನುಗುಣವಾಗಿ) ಆರಂಭವಾಗುತ್ತವೆ. ನಿಖರವಾದ ಸಮಯ ಮತ್ತು ಸ್ಥಳವನ್ನು ಮುಂಚಿತವಾಗಿಯೇ ತಿಳಿಸಲಾಗುತ್ತದೆ.',
    },
  },
];
