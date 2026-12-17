import type { CategoryId, SourceKind } from './types';

/**
 * Under what terms a source may be read.
 * - public: government, Parliament, regulators and UN bodies, published for the public.
 * - personal: publisher feeds and Google News, offered for personal, non-commercial reading.
 *   A commercial deployment needs the publisher's permission or a licensed news API for these.
 */
export type Licence = 'public' | 'personal';

/**
 * Set CURRENT_AFFAIRS_SOURCES=public to read only public sources (for example in a paid product until
 * licences are in place). The default reads every source.
 */
export const sourceMode = (): 'public' | 'all' => (process.env.CURRENT_AFFAIRS_SOURCES === 'public' ? 'public' : 'all');

/**
 * Feeds read directly. They carry only their most recent items, so they serve the latest view
 * and the last few days of the calendar.
 */
export type DirectFeed = { name: string; url: string; kind: SourceKind; hint?: CategoryId; licence: Licence };

export const directFeeds: DirectFeed[] = [
  // Public sources.
  { name: 'Reserve Bank of India', url: 'https://www.rbi.org.in/pressreleases_rss.xml', kind: 'official', hint: 'economy', licence: 'public' },
  { name: 'UN News', url: 'https://news.un.org/feed/subscribe/en/news/all/rss.xml', kind: 'official', hint: 'ir', licence: 'public' },
  { name: 'All India Radio', url: 'https://www.newsonair.gov.in/feed/', kind: 'official', licence: 'public' },
  { name: 'Sansad TV', url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCISgnSNwqQ2i8lhCun3KtQg', kind: 'official', hint: 'polity', licence: 'public' },
  // Newspapers.
  { name: 'The Hindu', url: 'https://www.thehindu.com/news/national/feeder/default.rss', kind: 'newspaper', licence: 'personal' },
  { name: 'The Hindu · International', url: 'https://www.thehindu.com/news/international/feeder/default.rss', kind: 'newspaper', hint: 'ir', licence: 'personal' },
  { name: 'The Hindu · Economy', url: 'https://www.thehindu.com/business/Economy/feeder/default.rss', kind: 'newspaper', hint: 'economy', licence: 'personal' },
  { name: 'The Hindu · Science', url: 'https://www.thehindu.com/sci-tech/science/feeder/default.rss', kind: 'newspaper', hint: 'science', licence: 'personal' },
  { name: 'The Hindu · Environment', url: 'https://www.thehindu.com/sci-tech/energy-and-environment/feeder/default.rss', kind: 'newspaper', hint: 'environment', licence: 'personal' },
  { name: 'Indian Express', url: 'https://indianexpress.com/section/india/feed/', kind: 'newspaper', licence: 'personal' },
  { name: 'BusinessLine', url: 'https://www.thehindubusinessline.com/news/feeder/default.rss', kind: 'newspaper', licence: 'personal' },
  { name: 'BusinessLine · Economy', url: 'https://www.thehindubusinessline.com/economy/feeder/default.rss', kind: 'newspaper', hint: 'economy', licence: 'personal' },
  { name: 'Business Standard · Economy', url: 'https://www.business-standard.com/rss/economy-102.rss', kind: 'newspaper', hint: 'economy', licence: 'personal' },
  { name: 'Mint · Economy', url: 'https://www.livemint.com/rss/economy', kind: 'newspaper', hint: 'economy', licence: 'personal' },
  // Editorials, explainers and specialist outlets.
  { name: 'The Hindu · Editorial', url: 'https://www.thehindu.com/opinion/editorial/feeder/default.rss', kind: 'analysis', licence: 'personal' },
  { name: 'The Hindu · Lead', url: 'https://www.thehindu.com/opinion/lead/feeder/default.rss', kind: 'analysis', licence: 'personal' },
  { name: 'The Hindu · Op-Ed', url: 'https://www.thehindu.com/opinion/op-ed/feeder/default.rss', kind: 'analysis', licence: 'personal' },
  { name: 'Indian Express · Explained', url: 'https://indianexpress.com/section/explained/feed/', kind: 'analysis', licence: 'personal' },
  { name: 'Indian Express · Editorial', url: 'https://indianexpress.com/section/opinion/editorials/feed/', kind: 'analysis', licence: 'personal' },
  { name: 'Down To Earth', url: 'https://www.downtoearth.org.in/feed', kind: 'analysis', hint: 'environment', licence: 'personal' },
  { name: 'Mongabay India', url: 'https://india.mongabay.com/feed/', kind: 'analysis', hint: 'environment', licence: 'personal' },
  { name: 'LiveLaw', url: 'https://www.livelaw.in/category/top-stories/google_feeds.xml', kind: 'analysis', hint: 'polity', licence: 'personal' },
  { name: 'LiveLaw · Supreme Court', url: 'https://www.livelaw.in/category/supreme-court/google_feeds.xml', kind: 'analysis', hint: 'polity', licence: 'personal' },
  { name: 'Bar & Bench', url: 'https://www.barandbench.com/feed', kind: 'analysis', hint: 'polity', licence: 'personal' },
];

/**
 * Searches run against Google News, which indexes thousands of outlets and official sites and can be
 * asked for any past date. Official-site searches bring in press releases, parliamentary papers and
 * regulator notices that newspapers rarely print. Topic searches cover each part of the syllabus
 * across every platform.
 */
export type SearchFeed = { name: string; query: string; kind: SourceKind; hint?: CategoryId; licence: Licence };

export const searchFeeds: SearchFeed[] = [
  // Official sources: what newspapers often leave out.
  { name: 'Press Information Bureau', query: 'site:pib.gov.in', kind: 'official', licence: 'personal' },
  { name: 'Press Information Bureau', query: 'site:pib.gov.in scheme OR mission OR yojana OR approves', kind: 'official', hint: 'governance', licence: 'personal' },
  { name: 'Parliament of India', query: 'site:sansad.in', kind: 'official', hint: 'polity', licence: 'personal' },
  { name: 'PRS Legislative Research', query: 'site:prsindia.org', kind: 'official', hint: 'polity', licence: 'personal' },
  { name: 'Ministry of External Affairs', query: 'site:mea.gov.in', kind: 'official', hint: 'ir', licence: 'personal' },
  { name: 'Reserve Bank of India', query: 'site:rbi.org.in', kind: 'official', hint: 'economy', licence: 'personal' },
  { name: 'SEBI', query: 'site:sebi.gov.in', kind: 'official', hint: 'economy', licence: 'personal' },
  { name: 'NITI Aayog', query: 'site:niti.gov.in', kind: 'official', hint: 'governance', licence: 'personal' },
  { name: 'ISRO', query: 'site:isro.gov.in', kind: 'official', hint: 'science', licence: 'personal' },
  { name: 'Election Commission', query: 'site:eci.gov.in', kind: 'official', hint: 'polity', licence: 'personal' },
  { name: 'World Health Organization', query: 'site:who.int India', kind: 'official', hint: 'social', licence: 'personal' },
  // Specialist and examination-focused outlets.
  { name: 'Down To Earth', query: 'site:downtoearth.org.in', kind: 'analysis', hint: 'environment', licence: 'personal' },
  { name: 'Mongabay India', query: 'site:india.mongabay.com', kind: 'analysis', hint: 'environment', licence: 'personal' },
  { name: 'Drishti IAS', query: 'site:drishtiias.com', kind: 'upsc', licence: 'personal' },
  { name: 'Insights IAS', query: 'site:insightsonindia.com', kind: 'upsc', licence: 'personal' },
  // The syllabus, across all platforms.
  { name: 'Judiciary', query: '"Supreme Court" verdict OR judgment OR ruling OR bench', kind: 'newspaper', hint: 'polity', licence: 'personal' },
  { name: 'Parliament', query: 'bill "Lok Sabha" OR "Rajya Sabha" OR Parliament passed OR introduced', kind: 'newspaper', hint: 'polity', licence: 'personal' },
  { name: 'Constitution', query: 'constitution article governor OR federalism OR "fundamental rights"', kind: 'newspaper', hint: 'polity', licence: 'personal' },
  { name: 'Cabinet decisions', query: '"Union Cabinet" approves', kind: 'newspaper', hint: 'governance', licence: 'personal' },
  { name: 'Schemes', query: 'scheme launched ministry India', kind: 'newspaper', hint: 'governance', licence: 'personal' },
  { name: 'Social sector', query: 'India health OR education OR nutrition OR tribal OR women policy ministry', kind: 'newspaper', hint: 'social', licence: 'personal' },
  { name: 'Economy', query: 'India inflation OR GDP OR "fiscal deficit" OR "repo rate" OR exports', kind: 'newspaper', hint: 'economy', licence: 'personal' },
  { name: 'Agriculture', query: 'India farmers MSP OR crop OR kharif OR rabi OR fertiliser', kind: 'newspaper', hint: 'agriculture', licence: 'personal' },
  { name: 'Reports and indices', query: 'India ranks index OR report OR survey', kind: 'newspaper', licence: 'personal' },
  { name: 'Bilateral relations', query: 'India bilateral OR MoU OR agreement OR summit minister visit', kind: 'newspaper', hint: 'ir', licence: 'personal' },
  { name: 'Multilateral bodies', query: 'India UN OR G20 OR BRICS OR SCO OR Quad OR ASEAN', kind: 'newspaper', hint: 'ir', licence: 'personal' },
  { name: 'Defence', query: 'India joint military exercise OR navy OR DRDO OR missile test', kind: 'newspaper', hint: 'security', licence: 'personal' },
  { name: 'Internal security', query: 'India terrorism OR Naxal OR insurgency OR border OR cybersecurity', kind: 'newspaper', hint: 'security', licence: 'personal' },
  { name: 'Space and science', query: 'ISRO OR satellite OR scientists India research', kind: 'newspaper', hint: 'science', licence: 'personal' },
  { name: 'Technology', query: 'India semiconductor OR "artificial intelligence" OR quantum OR biotechnology policy', kind: 'newspaper', hint: 'science', licence: 'personal' },
  { name: 'Biodiversity', query: 'new species discovered India OR IUCN', kind: 'newspaper', hint: 'environment', licence: 'personal' },
  { name: 'Protected areas', query: 'Ramsar OR "tiger reserve" OR "wildlife sanctuary" OR "national park" India', kind: 'newspaper', hint: 'environment', licence: 'personal' },
  { name: 'Climate', query: 'India climate OR emissions OR COP OR "renewable energy"', kind: 'newspaper', hint: 'environment', licence: 'personal' },
  { name: 'Disasters', query: 'India cyclone OR earthquake OR flood OR landslide OR heatwave IMD', kind: 'newspaper', hint: 'disaster', licence: 'personal' },
  { name: 'Art and culture', query: 'India heritage OR UNESCO OR "GI tag" OR archaeological excavation OR inscription', kind: 'newspaper', hint: 'culture', licence: 'personal' },
  { name: 'Awards and appointments', query: 'India award conferred OR appointed chairman OR "Chief Justice"', kind: 'newspaper', licence: 'personal' },
];

/** The feeds this deployment may read, given its source mode. */
export function activeFeeds() {
  const pub = sourceMode() === 'public';
  return {
    direct: directFeeds.filter(f => !pub || f.licence === 'public'),
    search: searchFeeds.filter(f => !pub || f.licence === 'public'),
  };
}

export function searchUrl(query: string, window: { after: string; before: string } | 'latest'): string {
  const range = window === 'latest' ? 'when:1d' : `after:${window.after} before:${window.before}`;
  const q = encodeURIComponent(`${query} ${range}`);
  return `https://news.google.com/rss/search?q=${q}&hl=en-IN&gl=IN&ceid=IN:en`;
}

/** Outlets named by search results, mapped to a kind when they are better known than the search that found them. */
export const knownSources: { match: RegExp; kind: SourceKind }[] = [
  { match: /press information bureau|\bpib\b|ministry of|reserve bank|sebi|niti aayog|isro|election commission|sansad|lok sabha|rajya sabha|prs legislative|world health|un news|united nations|world bank|imf|supreme court of india|government of india/i, kind: 'official' },
  { match: /drishti|insights ?ias|vision ias|iasbaba|next ias|clear ?ias|forum ias|byju.*exam|testbook|adda247|jagran josh/i, kind: 'upsc' },
  { match: /down to earth|mongabay|livelaw|bar and bench|bar & bench|the print|scroll|the wire|indiaspend|carbon brief|explained/i, kind: 'analysis' },
];
