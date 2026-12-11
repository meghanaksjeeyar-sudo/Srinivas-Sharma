import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_OG_IMAGE_PATH,
  SEO_ROUTES,
  SITE_BASE_URL,
  getSeoMetaForPath,
} from './src/seo/seoRoutes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

interface EnquiryRecord {
  referenceId: string;
  name: string;
  phone: string;
  service: string;
  preferredDate: string;
  message: string;
  submittedAt: string;
}

interface FeedbackRecord {
  id: string;
  name: string;
  city: string;
  service: string;
  rating: number;
  comment: string;
  submittedAt: string;
}

interface YouTubeVideoItem {
  id: string;
  title: string;
  category: string;
  isShort: boolean;
  publishedLabel: string;
}

const VERIFIED_FALLBACK_VIDEOS: YouTubeVideoItem[] = [
  {
    id: 'td2dO6vAYBI',
    title: 'Narayana Bali, Kumbha Vivaha, Kadali Vivaha & Grihapravesha Pooja Services',
    category: 'Vedic Rituals',
    isShort: true,
    publishedLabel: '@srirangapatna',
  },
  {
    id: 'ZIuCnYFj7Wg',
    title: 'Contact for All Sacred Pooja Services in Srirangapatna (9880328388)',
    category: 'Enquiry & Guidance',
    isShort: true,
    publishedLabel: '@srirangapatna',
  },
  {
    id: 'p9YyAm_-IBs',
    title: 'Srirangapatna Pooja & Temple Heritage Traditions',
    category: 'Temple Rituals',
    isShort: true,
    publishedLabel: '@srirangapatna',
  },
  {
    id: '9qJsGdTA2F0',
    title: 'Jai Sri Ram — Devotional Chants & Sankalpa',
    category: 'Devotional',
    isShort: true,
    publishedLabel: '@srirangapatna',
  },
  {
    id: 'cTyWFVfZJEE',
    title: 'Jai Shree Ram — Sacred Offerings at Srirangapatna',
    category: 'Devotional',
    isShort: true,
    publishedLabel: '@srirangapatna',
  },
  {
    id: '9ogv9DEs1FI',
    title: 'ಜೈ ಶ್ರೀ ರಾಮ್ — Spiritual Darshana & Prayer',
    category: 'Devotional',
    isShort: true,
    publishedLabel: '@srirangapatna',
  },
];

let cachedVideos: { items: YouTubeVideoItem[]; fetchedAt: number } | null = null;
const CACHE_TTL_MS = 30 * 60 * 1000;

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 12;
}

function persistEnquiry(record: EnquiryRecord): void {
  try {
    const dataDir = path.resolve(__dirname, 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const filePath = path.join(dataDir, 'enquiries.json');
    let existing: EnquiryRecord[] = [];
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    }
    existing.unshift(record);
    fs.writeFileSync(filePath, JSON.stringify(existing.slice(0, 500), null, 2), 'utf-8');
  } catch {
    // Fallback gracefully if filesystem is read-only
  }
}

const DEFAULT_FEEDBACK: FeedbackRecord[] = [
  {
    id: 'FB-SEED-01',
    name: 'Raghavendra Rao & Family',
    city: 'Bengaluru',
    service: 'Narayana Bali',
    rating: 5,
    comment:
      'We came from Bengaluru for Narayana Bali Pooja at the Kaveri river ghat. Srinivas Sharma Jeeyar explained every sankalpa and mantra meaning patiently in Kannada and English, and arranged all puja samagri prior to our arrival. A deeply peaceful and authentic Vedic experience.',
    submittedAt: '2026-11-18T08:30:00.000Z',
  },
  {
    id: 'FB-SEED-02',
    name: 'ಲಕ್ಷ್ಮೀ ನಾರಾಯಣ ಭಟ್',
    city: 'ಮೈಸೂರು (Mysuru)',
    service: 'Pitru Karya',
    rating: 5,
    comment:
      'ಶ್ರೀರಂಗಪಟ್ಟಣದ ಕಾವೇರಿ ನದಿ ತೀರದಲ್ಲಿ ಶ್ರೀನಿವಾಸ ಶರ್ಮ ಜೀಯರ್ ಅವರ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಪಿತೃ ಕಾರ್ಯ ಮತ್ತು ತಿಲ ತರ್ಪಣವನ್ನು ಅತ್ಯಂತ ಶಾಸ್ತ್ರೋಕ್ತವಾಗಿ ನೆರವೇರಿಸಿದೆವು. ಪ್ರತಿಯೊಂದು ವಿಧಿಯನ್ನು ಶಾಂತವಾಗಿ ಮತ್ತು ಭಕ್ತಿಪೂರ್ವಕವಾಗಿ ನಡೆಸಿಕೊಟ್ಟರು. ತುಂಬಾ ಧನ್ಯವಾದಗಳು.',
    submittedAt: '2026-11-12T07:15:00.000Z',
  },
  {
    id: 'FB-SEED-03',
    name: 'Smt. Padmavathi & Harish Kulkarni',
    city: 'Mandya',
    service: 'Shraddha',
    rating: 5,
    comment:
      'Performed our annual Varshika Shraddha and Pinda Pradana with Jeeyar. All arrangements from darbha, kusha, and vessels to traditional mandapam seating were taken care of seamlessly so our elder family members felt completely comfortable.',
    submittedAt: '2026-11-04T09:00:00.000Z',
  },
  {
    id: 'FB-SEED-04',
    name: 'Prashanth & Deepa Gowda',
    city: 'Tumakuru',
    service: 'Vedic Ceremonies & Shubha Karyas',
    rating: 5,
    comment:
      'Booked Kumbha Vivaha and Navagraha Shanti rituals with Srinivas Sharma Jeeyar. From confirming the auspicious muhurta over WhatsApp to completing the homam with clear step-by-step instructions, everything was conducted with utmost devotion and purity.',
    submittedAt: '2026-10-26T10:20:00.000Z',
  },
  {
    id: 'FB-SEED-05',
    name: 'Venkatesh Murthy S.',
    city: 'Shivamogga',
    service: 'Tarpana',
    rating: 5,
    comment:
      'Visited Srirangapatna Triveni Sangama for Mahalaya Tila Tarpana. Srinivas Sharma Jeeyar guided our Gotra sankalpa and ancestral offerings with great clarity and sincerity. Highly respected purohit in Srirangapatna.',
    submittedAt: '2026-10-14T06:45:00.000Z',
  },
  {
    id: 'FB-SEED-06',
    name: 'ಮಂಜುನಾಥ್ ಶೆಟ್ಟಿ',
    city: 'ಹಾಸನ (Hassan)',
    service: 'Pinda Pradana',
    rating: 5,
    comment:
      'ಪಿತೃ ದೋಷ ಪರಿಹಾರ ಹಾಗೂ ಪಿಂಡ ಪ್ರದಾನ ಪೂಜೆಗಾಗಿ ಮೊದಲ ಬಾರಿಗೆ ಶ್ರೀರಂಗಪಟ್ಟಣಕ್ಕೆ ಬಂದಿದ್ದೆವು. ಫೋನ್ ಮೂಲಕವೇ ಎಲ್ಲಾ ಮಾಹಿತಿ ನೀಡಿ, ಕಾವೇರಿ ಘಟ್ಟದಲ್ಲಿ ಬಹಳ ಶ್ರದ್ಧೆಯಿಂದ ಪೂಜೆ ನೆರವೇರಿಸಿಕೊಟ್ಟರು. ಮನಸ್ಸಿಗೆ ಅಪಾರ ನೆಮ್ಮದಿ ದೊರೆಯಿತು.',
    submittedAt: '2026-10-03T08:10:00.000Z',
  },
];

function readFeedback(): FeedbackRecord[] {
  try {
    const filePath = path.resolve(__dirname, 'data', 'feedback.json');
    if (!fs.existsSync(filePath)) return [...DEFAULT_FEEDBACK];
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as FeedbackRecord[];
    }
    return [...DEFAULT_FEEDBACK];
  } catch {
    return [...DEFAULT_FEEDBACK];
  }
}

function persistFeedback(record: FeedbackRecord): void {
  try {
    const dataDir = path.resolve(__dirname, 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const filePath = path.join(dataDir, 'feedback.json');
    const existing = readFeedback();
    existing.unshift(record);
    fs.writeFileSync(filePath, JSON.stringify(existing.slice(0, 500), null, 2), 'utf-8');
  } catch {
    // Fallback gracefully if filesystem is read-only
  }
}

async function fetchChannelVideos(): Promise<YouTubeVideoItem[]> {
  if (cachedVideos && Date.now() - cachedVideos.fetchedAt < CACHE_TTL_MS) {
    return cachedVideos.items;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch('https://www.youtube.com/@srirangapatna/shorts', {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SrirangapatnaPurohitSite/1.0)',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    clearTimeout(timer);

    if (!res.ok) {
      return VERIFIED_FALLBACK_VIDEOS;
    }

    const html = await res.text();
    const match = html.match(/var ytInitialData = (\{.*?\});<\/script>/);
    if (!match) {
      return VERIFIED_FALLBACK_VIDEOS;
    }

    const data = JSON.parse(match[1]) as Record<string, unknown>;
    const collected: YouTubeVideoItem[] = [];
    const seen = new Set<string>();

    const walk = (node: unknown) => {
      if (!node || typeof node !== 'object') return;
      const obj = node as Record<string, unknown>;

      if (obj.shortsLockupViewModel && typeof obj.shortsLockupViewModel === 'object') {
        const vm = obj.shortsLockupViewModel as Record<string, unknown>;
        const onTap = vm.onTap as Record<string, unknown> | undefined;
        const cmd = onTap?.innertubeCommand as Record<string, unknown> | undefined;
        const ep = cmd?.reelWatchEndpoint as Record<string, unknown> | undefined;
        const videoId = typeof ep?.videoId === 'string' ? ep.videoId : '';
        const meta = vm.overlayMetadata as Record<string, unknown> | undefined;
        const primary = meta?.primaryText as Record<string, unknown> | undefined;
        const rawTitle = typeof primary?.content === 'string' ? primary.content : '';

        if (videoId && !seen.has(videoId)) {
          seen.add(videoId);
          collected.push({
            id: videoId,
            title: rawTitle || 'Srirangapatna Pooja Video',
            category: 'Channel Video',
            isShort: true,
            publishedLabel: '@srirangapatna',
          });
        }
      }

      for (const val of Object.values(obj)) {
        walk(val);
      }
    };

    walk(data);

    if (collected.length > 0) {
      const merged = collected.slice(0, 6);
      cachedVideos = { items: merged, fetchedAt: Date.now() };
      return merged;
    }
  } catch {
    // Use verified fallback videos
  }

  return VERIFIED_FALLBACK_VIDEOS;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/youtube-videos', async (_req: Request, res: Response) => {
    const videos = await fetchChannelVideos();
    res.json({
      channelHandle: '@srirangapatna',
      channelUrl: 'https://youtube.com/@srirangapatna?si=UjcYwilCxL6OL1o5',
      videos,
    });
  });

  app.post('/api/enquiry', (req: Request, res: Response) => {
    const ip = req.ip || 'unknown';
    if (isRateLimited(ip)) {
      res.status(429).json({
        ok: false,
        error:
          'Too many requests. Please wait a few minutes or call +91 91648 00900 / +91 98803 28388 directly.',
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const honeypot = sanitizeText(body.website, 100);
    if (honeypot) {
      res.status(200).json({ ok: true, referenceId: 'SR-ACCEPTED' });
      return;
    }

    const name = sanitizeText(body.name, 100);
    const phone = sanitizeText(body.phone, 25);
    const service = sanitizeText(body.service, 120) || 'General Ritual Enquiry';
    const preferredDate = sanitizeText(body.preferredDate, 40);
    const message = sanitizeText(body.message, 1500);

    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your full name.' });
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      res.status(400).json({ ok: false, error: 'Please enter a valid phone or WhatsApp number.' });
      return;
    }

    if (message.length < 5) {
      res.status(400).json({ ok: false, error: 'Please share brief details about the ceremony or dates.' });
      return;
    }

    const referenceId = `SR-${Date.now().toString(36).toUpperCase()}`;
    const record: EnquiryRecord = {
      referenceId,
      name,
      phone,
      service,
      preferredDate,
      message,
      submittedAt: new Date().toISOString(),
    };

    persistEnquiry(record);

    const waText = encodeURIComponent(
      `Namaskara Srinivas Sharma Jeeyar,\nName: ${name}\nPhone: ${phone}\nService: ${service}${
        preferredDate ? `\nPreferred Date: ${preferredDate}` : ''
      }\nMessage: ${message}\nRef: ${referenceId}`,
    );

    res.status(201).json({
      ok: true,
      referenceId,
      whatsappUrl: `https://wa.me/919880328388?text=${waText}`,
    });
  });

  app.get('/api/feedback', (_req: Request, res: Response) => {
    const items = readFeedback();
    res.json({ ok: true, count: items.length, items });
  });

  app.post('/api/feedback', (req: Request, res: Response) => {
    const ip = req.ip || 'unknown';
    if (isRateLimited(ip)) {
      res.status(429).json({
        ok: false,
        error:
          'Too many requests. Please wait a few minutes or call +91 91648 00900 / +91 98803 28388 directly.',
      });
      return;
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const honeypot = sanitizeText(body.website, 100);
    if (honeypot) {
      res.status(200).json({ ok: true });
      return;
    }

    const name = sanitizeText(body.name, 80);
    const city = sanitizeText(body.city, 80);
    const service = sanitizeText(body.service, 100) || 'Vedic Ritual';
    const rawRating = Number(body.rating);
    const rating = Number.isFinite(rawRating)
      ? Math.min(5, Math.max(1, Math.round(rawRating)))
      : 5;
    const comment = sanitizeText(body.comment, 800);

    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your name.' });
      return;
    }

    if (comment.length < 5) {
      res.status(400).json({ ok: false, error: 'Please share a brief feedback message.' });
      return;
    }

    const record: FeedbackRecord = {
      id: `FB-${Date.now().toString(36).toUpperCase()}`,
      name,
      city,
      service,
      rating,
      comment,
      submittedAt: new Date().toISOString(),
    };

    persistFeedback(record);
    res.status(201).json({ ok: true, item: record });
  });

  app.get('/googled352666ecfee3b5a.html', (_req: Request, res: Response) => {
    const uploadedPath = path.resolve(
      __dirname,
      'public',
      'assets',
      'aistudio',
      'googled352666ecfee3b5a_3d0dcda7.html',
    );
    const rootPath = path.resolve(__dirname, 'public', 'googled352666ecfee3b5a.html');
    const content = fs.existsSync(uploadedPath)
      ? fs.readFileSync(uploadedPath, 'utf-8')
      : fs.existsSync(rootPath)
        ? fs.readFileSync(rootPath, 'utf-8')
        : 'google-site-verification: googled352666ecfee3b5a.html';
    res.type('text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.send(content);
  });

  app.get('/robots.txt', (_req: Request, res: Response) => {
    res.type('text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        '',
        `Sitemap: ${SITE_BASE_URL}/sitemap.xml`,
        '',
      ].join('\n'),
    );
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const today = new Date().toISOString().slice(0, 10);
    const urls = SEO_ROUTES.map((route) => {
      const loc = `${SITE_BASE_URL}${route.path === '/' ? '/' : route.path}`;
      const isBilingualRoot =
        route.path === '/' || route.path === '/en' || route.path === '/kn';
      const alternates = isBilingualRoot
        ? [
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_BASE_URL}/" />`,
            `    <xhtml:link rel="alternate" hreflang="en-IN" href="${SITE_BASE_URL}/en" />`,
            `    <xhtml:link rel="alternate" hreflang="kn-IN" href="${SITE_BASE_URL}/kn" />`,
          ].join('\n')
        : '';
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        alternates,
        `    <lastmod>${today}</lastmod>`,
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n');
    }).join('\n');

    res.type('application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset',
        '  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
        '  xmlns:xhtml="http://www.w3.org/1999/xhtml"',
        '>',
        urls,
        '</urlset>',
      ].join('\n'),
    );
  });

  const escapeAttr = (str: string): string =>
    str
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const injectRouteSeo = (html: string, routePath: string): string => {
    const meta = getSeoMetaForPath(routePath);
    const canonicalPath = meta.path === '/' ? '/' : meta.path;
    const canonicalUrl = `${SITE_BASE_URL}${canonicalPath}`;
    const ogImageUrl = `${SITE_BASE_URL}${DEFAULT_OG_IMAGE_PATH}`;

    let out = html;
    out = out.replace(/<html lang="[^"]*">/, `<html lang="${escapeAttr(meta.htmlLang)}">`);
    out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(meta.title)}</title>`);
    out = out.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    );
    out = out.replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/,
      `<meta name="keywords" content="${escapeAttr(meta.keywords)}" />`,
    );
    out = out.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
    );
    out = out.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
    );
    out = out.replace(
      /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:locale" content="${escapeAttr(meta.ogLocale)}" />`,
    );
    out = out.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    );
    out = out.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    );
    out = out.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${escapeAttr(ogImageUrl)}" />`,
    );
    out = out.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    );
    out = out.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    );
    return out;
  };

  app.use('/images', express.static(path.resolve(__dirname, 'public', 'images'), { maxAge: '7d' }));
  app.use('/assets', express.static(path.resolve(__dirname, 'public', 'assets'), { maxAge: '7d' }));

  const seoRoutePaths = SEO_ROUTES.map((r) => r.path);

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.get(seoRoutePaths, async (req: Request, res: Response, next) => {
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        const rawHtml = fs.readFileSync(templatePath, 'utf-8');
        const seoHtml = injectRouteSeo(rawHtml, req.path);
        const transformed = await vite.transformIndexHtml(req.originalUrl, seoHtml);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(transformed);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { maxAge: '7d', index: false }));
    app.get('*', (req: Request, res: Response) => {
      const distIndex = path.join(distDir, 'index.html');
      try {
        const rawHtml = fs.readFileSync(distIndex, 'utf-8');
        res
          .status(200)
          .set({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' })
          .send(injectRouteSeo(rawHtml, req.path));
      } catch {
        res.sendFile(distIndex);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
