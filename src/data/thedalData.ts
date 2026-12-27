import type { Article, ArticleCategory, EventItem, Publication } from '../types';

export const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbyaQYWBiijRDFapY69tcPCR5M5JNswlHs82G8wP8wen-lS32TEz6S7EnqxduG8jb2SW-A/exec';

export const LOCAL_ASSETS = {
  articleOne: '/assets/aistudio/act1_9d4688ee.webp',
  cover: '/assets/aistudio/Cover_c6f08d72.jpg',
  founder: '/assets/aistudio/founder_f406c164.jpg',
} as const;

export const FOUNDER_INFO = {
  name: 'MACM. Jahani',
  role: 'நிறுவனர் (Founder)',
  bio: 'தேடல் (Thedal) அறிவியல் மற்றும் பதிப்பகத்தின் நிறுவனர்.',
  email: 'officialtheidal@gmail.com',
  phone: '0771677437',
  location: '132/1 kaburady road kattankudy 1 batticaloa eastern province sri lanka',
  photo: LOCAL_ASSETS.founder,
} as const;

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1100&q=80';

export const FALLBACK_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'குவாண்டம் ஒளியியலும் ஒளிப் பட்டகத்தின் இரகசியமும்',
    category: 'இயற்கை விஞ்ஞானம்',
    author: 'முனைவர் அருண் குமார்',
    date: '24 டிசம்பர் 2026',
    image: LOCAL_ASSETS.articleOne,
    excerpt:
      'ஒளியின் அலை-துகள் இரட்டைத் தன்மையை நவீன ஆய்வக சோதனைகள் எவ்வாறு உறுதி செய்கின்றன என்பதை விளக்கும் கட்டுரை.',
    body: 'ஒளி என்பது அலையா அல்லது துகளா என்ற நூற்றாண்டு கேள்விக்கு குவாண்டம் ஒளியியல் துல்லியமான விடை தருகிறது. நவீன பட்டக மற்றும் குறுக்கீட்டு ஆய்வுகள் ஒளியின் நுணுக்கமான பண்புகளை வெளிப்படுத்துகின்றன.',
  },
  {
    id: 'art-2',
    title: 'தாவர இலைகளில் ஒளிச்சேர்க்கையும் கணித ஒழுங்கும்',
    category: 'சூழலியல்',
    author: 'கலைச்செல்வி மாறன்',
    date: '23 டிசம்பர் 2026',
    image:
      'https://images.unsplash.com/photo-1459411552884-841db9b35cc3?auto=format&fit=crop&w=900&q=80',
    excerpt:
      'இலைகளின் நரம்பமைப்பு எவ்வாறு நீரையும் சூரிய ஒளியையும் மிகச் சிறப்பாகப் பகிர்ந்தளிக்கிறது.',
    body: 'இயற்கையின் வடிவமைப்பில் பிபனோச்சி மற்றும் பிராக்டல் அமைப்புகள் முக்கியப் பங்கு வகிக்கின்றன. தாவர இலைகளின் நரம்பு வலைப்பின்னல் ஆற்றல் சேமிப்பில் சிறந்த உதாரணமாகும்.',
  },
  {
    id: 'art-3',
    title: 'நுண்ணுயிரிகளும் மனித நோய் எதிர்ப்பு மண்டலமும்',
    category: 'சுகாதாரம் மருத்துவம்',
    author: 'மரு. செந்தில்நாதன்',
    date: '21 டிசம்பர் 2026',
    image:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80',
    excerpt:
      'நமது குடலில் வாழும் நன்மை செய்யும் பாக்டீரியாக்கள் எவ்வாறு உடலின் பாதுகாப்பை வலுப்படுத்துகின்றன.',
    body: 'மனித உடலில் உள்ள நுண்ணுயிரி சமநிலை நோய் எதிர்ப்பு சக்தி, செரிமானம் மற்றும் மனநலத்துடன் ஆழமாக இணைந்துள்ளது.',
  },
  {
    id: 'art-4',
    title: 'தொலைநோக்கிகள் கண்ட தொலைதூர விண்மீன் திரள்கள்',
    category: 'விண்வெளி ஆய்வு',
    author: 'கலாநிதி மீனாட்சி',
    date: '19 டிசம்பர் 2026',
    image:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80',
    excerpt:
      'ஆரம்பகால பிரபஞ்சத்தின் ஒளியை ஆய்வு செய்து விண்மீன்களின் பிறப்பைப் புரிந்துகொள்ளும் புதிய முயற்சிகள்.',
    body: 'அகச்சிவப்பு தொலைநோக்கிகள் பிரபஞ்சத்தின் தொடக்கக் கால தூசி மண்டலங்களை ஊடுருவிப் பார்த்து புதிய தரவுகளை வழங்குகின்றன.',
  },
  {
    id: 'art-5',
    title: 'பண்டைய துறைமுகங்களும் கடல்வழித் தொல்லியல் தடயங்களும்',
    category: 'தொல் பொருளியல்',
    author: 'முனைவர் கதிரேசன்',
    date: '17 டிசம்பர் 2026',
    image:
      'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=900&q=80',
    excerpt:
      'மண்பாண்ட ஓடுகள், நாணயங்கள் மற்றும் கல்வெட்டுகள் காட்டும் பண்டைய வணிகப் பாதைகள்.',
    body: 'கடலோர அகழ்வாய்வுகள் தென்னிந்தியா மற்றும் ஈழத்தின் பண்டைய கடல் வணிகத் தொடர்புகளைத் தெளிவாகக் காட்டுகின்றன.',
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pub-1',
    title: 'தேடல் அறிவியல் இதழ் 2',
    issue: 'டிசம்பர் 2026',
    pages: '64 பக்கங்கள் · PDF',
    cover: LOCAL_ASSETS.cover,
    summary:
      'ஆண்டு இறுதி சிறப்பு இதழ்: இயற்பியல், சூழலியல் மற்றும் தொல்லியல் ஆய்வுக் கட்டுரைகள்.',
    driveDownloadUrl:
      'https://drive.google.com/uc?export=download&id=REPLACE_FILE_ID_1',
  },
  {
    id: 'pub-2',
    title: 'தேடல் அறிவியல் சஞ்சிகை — இதழ் 13',
    issue: 'செப்டம்பர் 2026',
    pages: '56 பக்கங்கள் · PDF',
    cover:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    summary:
      'பொது மருத்துவம், தடுப்புச் சுகாதாரம் மற்றும் மாணவர் ஆராய்ச்சிக் குறிப்புகள்.',
    driveDownloadUrl:
      'https://drive.google.com/uc?export=download&id=REPLACE_FILE_ID_2',
  },
  {
    id: 'pub-3',
    title: 'தேடல் சிறப்பு மலர் — விண்வெளி',
    issue: 'ஜூன் 2026',
    pages: '72 பக்கங்கள் · PDF',
    cover:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    summary:
      'வானியல் வரலாறு, கோள்கள் மற்றும் நவீன விண்வெளித் திட்டங்களின் தமிழ்க் கையேடு.',
    driveDownloadUrl:
      'https://drive.google.com/uc?export=download&id=REPLACE_FILE_ID_3',
  },
];

export const EVENTS: EventItem[] = [
  {
    id: 'ev-1',
    title: 'தமிழ் அறிவியல் எழுத்துப் பட்டறை',
    type: 'பட்டறை',
    date: '10 ஜனவரி 2027',
    location: 'பொது நூலக அரங்கம்',
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
    description:
      'பல்கலைக்கழக மாணவர்கள் மற்றும் இளம் எழுத்தாளர்களுக்கான அறிவியல் கட்டுரை பயிற்சி.',
  },
  {
    id: 'ev-2',
    title: 'சஞ்சிகை வெளியீட்டு விழா — இதழ் 14',
    type: 'வெளியீட்டு விழா',
    date: '28 டிசம்பர் 2026',
    location: 'தேடல் கலாச்சார மையம்',
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80',
    description:
      'புதிய சஞ்சிகை அறிமுகம், ஆய்வாளர்களின் உரைகள் மற்றும் புத்தகக் கண்காட்சி.',
  },
  {
    id: 'ev-3',
    title: 'கடற்கரை சூழலியல் கள ஆய்வு',
    type: 'களப் பயணம்',
    date: '15 நவம்பர் 2026',
    location: 'கிழக்கு கடற்கரை',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    description:
      'சதுப்புநிலக் காடுகள் மற்றும் கடல் வாழ் உயிரினங்களின் ஆவணப்படுத்தல்.',
  },
];

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  { key: 'ALL', label: 'அனைத்து (All)' },
  { key: 'இயற்கை விஞ்ஞானம்', label: 'இயற்கை விஞ்ஞானம்' },
  { key: 'சுகாதாரம் மருத்துவம்', label: 'சுகாதாரம் மருத்துவம்' },
  { key: 'தொல் பொருளியல்', label: 'தொல் பொருளியல்' },
  { key: 'சூழலியல்', label: 'சூழலியல்' },
  { key: 'விண்வெளி ஆய்வு', label: 'விண்வெளி ஆய்வு' },
];

/** Maps relative local filenames from Google Sheet data to mounted attachment assets. */
export function resolveImageSrc(src: string | undefined, articleId?: string): string {
  const trimmed = (src || '').trim();
  const lower = trimmed.toLowerCase();

  if (lower === 'cover.jpg') return LOCAL_ASSETS.cover;
  if (lower === 'founder.jpg') return LOCAL_ASSETS.founder;
  if (lower === 'act1.webp') return LOCAL_ASSETS.articleOne;

  if (!trimmed && articleId === 'art-1') return LOCAL_ASSETS.articleOne;
  if (articleId === 'art-1' && lower.includes('unsplash.com/photo-1532094349884')) {
    return LOCAL_ASSETS.articleOne;
  }

  return trimmed;
}

export async function fetchSheetArticles(): Promise<Article[] | null> {
  if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL.includes('REPLACE_WITH_YOUR_DEPLOYMENT_ID')) {
    return null;
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: unknown = await res.json();
    if (
      data &&
      typeof data === 'object' &&
      'articles' in data &&
      Array.isArray((data as { articles: unknown }).articles)
    ) {
      const items = (data as { articles: Partial<Article>[] }).articles;
      if (items.length === 0) return null;
      return items.map((item, idx) => {
        const id = String(item.id || `sheet-art-${idx + 1}`);
        return {
          id,
          title: String(item.title || ''),
          category: String(item.category || ''),
          author: String(item.author || ''),
          date: String(item.date || ''),
          image: resolveImageSrc(item.image, id),
          excerpt: String(item.excerpt || ''),
          body: String(item.body || item.excerpt || ''),
        };
      });
    }
    return null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
