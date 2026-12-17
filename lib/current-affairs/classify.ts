import { categoryById } from './categories';
import type { CategoryId, FactTag, Paper, SourceKind } from './types';

/** Keyword patterns per syllabus area. Matched against lower-cased text, on word boundaries. */
const RULES: Record<CategoryId, string[]> = {
  polity: [
    'constitution', 'constitutional', 'article \\d+', 'supreme court', 'high court', 'parliament', 'lok sabha', 'rajya sabha', 'bill', 'amendment',
    'governor', 'president murmu', 'speaker', 'election commission', 'delimitation', 'federal', 'fundamental rights?', 'judiciary', 'collegium',
    'tribunal', 'ordinance', 'panchayat', 'municipal', 'anti-defection', 'cag', 'upsc', 'lokpal', 'public interest litigation', 'pil', 'bench',
    'chief justice', 'one nation one election', 'simultaneous elections', 'model code of conduct', 'electoral', 'legislat\\w*', 'statute',
  ],
  governance: [
    'scheme', 'yojana', 'mission', 'abhiyan', 'portal', 'policy', 'guidelines', 'cabinet', 'niti aayog', 'e-governance', 'digital india',
    'welfare', 'transparency', 'accountability', 'citizen', 'self-help groups?', 'shg', 'ministry of', 'union government', 'centre launches',
    'regulator', 'regulatory', 'framework', 'rti', 'right to information', 'aadhaar', 'dbt', 'direct benefit',
  ],
  social: [
    'health', 'hospital', 'disease', 'vaccin\\w*', 'malnutrition', 'nutrition', 'anaemia', 'education', 'school', 'university', 'nep', 'literacy',
    'women', 'gender', 'child', 'children', 'tribal', 'adivasi', 'scheduled castes?', 'scheduled tribes?', 'dalit', 'obc', 'reservation', 'poverty',
    'disability', 'elderly', 'minorit\\w*', 'migrants?', 'census', 'population', 'fertility', 'urbanisation', 'ayushman', 'tuberculosis', 'maternal',
    'infant mortality', 'pandemic', 'world health', 'unicef', 'inequality', 'manual scavenging', 'transgender', 'human trafficking',
  ],
  ir: [
    'bilateral', 'multilateral', 'summit', 'mou', 'treaty', 'united nations', 'un security council', 'unsc', 'g20', 'g7', 'brics', 'sco', 'quad',
    'asean', 'saarc', 'bimstec', 'imf', 'world bank', 'wto', 'external affairs', 'foreign minister', 'foreign secretary', 'jaishankar', 'diplomat\\w*',
    'embassy', 'ambassador', 'free trade agreement', 'fta', 'indo-pacific', 'china', 'pakistan', 'bangladesh', 'nepal', 'sri lanka', 'bhutan',
    'maldives', 'myanmar', 'afghanistan', 'russia', 'ukraine', 'united states', 'u\\.s', 'european union', 'eu', 'japan', 'australia', 'israel',
    'gaza', 'iran', 'gulf', 'saudi', 'uae', 'africa', 'tariffs?', 'sanctions', 'visa', 'diaspora',
  ],
  economy: [
    'rbi', 'reserve bank', 'inflation', 'cpi', 'wpi', 'gdp', 'growth rate', 'repo rate', 'monetary policy', 'fiscal', 'budget', 'tax', 'gst', 'income tax',
    'banks?', 'banking', 'npa', 'sebi', 'stock market', 'ipo', 'rupee', 'forex', 'current account', 'trade deficit', 'exports?', 'imports?', 'fdi',
    'investment', 'msme', 'startups?', 'manufacturing', 'pli', 'industrial', 'iip', 'employment', 'unemployment', 'labour', 'insurance', 'pension',
    'credit', 'loan', 'debt', 'bonds?', 'disinvestment', 'infrastructure', 'logistics', 'railways', 'ports?', 'highways?', 'power sector', 'economy', 'economic',
  ],
  agriculture: [
    'farmers?', 'agricultur\\w*', 'crops?', 'msp', 'minimum support price', 'kharif', 'rabi', 'irrigation', 'fertili[sz]er', 'soil', 'seeds?',
    'horticulture', 'fisheries', 'dairy', 'livestock', 'food security', 'procurement', 'pds', 'foodgrains?', 'millets?', 'pm-kisan', 'fpo',
  ],
  environment: [
    'climate', 'emissions?', 'carbon', 'net zero', 'cop\\d*', 'unfccc', 'biodiversity', 'species', 'wildlife', 'tigers?', 'elephants?', 'leopards?',
    'forests?', 'mangroves?', 'wetlands?', 'ramsar', 'pollution', 'air quality', 'aqi', 'renewable', 'solar', 'wind energy', 'green hydrogen',
    'conservation', 'iucn', 'sanctuary', 'national park', 'tiger reserve', 'coral', 'glaciers?', 'plastic', 'waste', 'ozone', 'endangered',
    'ecosystem', 'eco-sensitive', 'environment\\w*', 'heatwave', 'deforestation', 'cites', 'sustainab\\w*', 'electric vehicles?', 'ev',
  ],
  science: [
    'isro', 'satellites?', 'space', 'rocket', 'launch vehicle', 'gaganyaan', 'chandrayaan', 'aditya', 'nasa', 'scientists?', 'research', 'study finds',
    'artificial intelligence', 'ai', 'quantum', 'semiconductors?', 'chip', 'biotechnology', 'genome', 'gene', 'dna', 'crispr', 'nanotechnology',
    'nuclear', 'reactor', 'supercomputer', '5g', '6g', 'telecom', 'internet', 'cyber', 'data protection', 'blockchain', 'robotics', 'drug', 'antibiotic',
    'telescope', 'asteroid', 'black hole', 'physics', 'chemistry', 'innovation', 'patent',
  ],
  security: [
    'defence', 'army', 'navy', 'air force', 'iaf', 'military', 'missiles?', 'drdo', 'exercise', 'warship', 'submarine', 'fighter jets?', 'terror\\w*',
    'naxal\\w*', 'maoist', 'insurgen\\w*', 'militan\\w*', 'border', 'lac', 'loc', 'infiltration', 'bsf', 'crpf', 'nia', 'uapa', 'afspa', 'cyber attack',
    'money laundering', 'drug trafficking', 'maritime security', 'coast guard', 'nuclear weapons?',
  ],
  disaster: [
    'cyclone', 'earthquake', 'floods?', 'flooding', 'landslides?', 'drought', 'tsunami', 'cloudburst', 'ndrf', 'ndma', 'disaster', 'heatwave',
    'wildfire', 'forest fire', 'avalanche', 'stampede', 'industrial accident', 'mine (?:collapse|explosion)', 'early warning',
  ],
  culture: [
    'heritage', 'unesco', 'archaeolog\\w*', 'excavation', 'inscription', 'temple', 'monument', 'asi', 'manuscripts?', 'festival', 'classical dance',
    'folk', 'gi tag', 'geographical indication', 'freedom fighter', 'jayanti', 'anniversary', 'museum', 'sculpture', 'painting', 'art form',
    'dynasty', 'harappan', 'indus valley', 'buddhist', 'jain', 'mughal', 'chola', 'vedic', 'sanskrit', 'tribal art', 'handloom', 'handicraft',
  ],
  geography: [
    'monsoon', 'imd', 'rainfall', 'rivers?', 'river basin', 'himalaya\\w*', 'el ni[nñ]o', 'la ni[nñ]a', 'ocean', 'volcano', 'tectonic', 'ice sheet',
    'groundwater', 'aquifer', 'minerals?', 'critical minerals', 'lithium', 'rare earth', 'strait', 'island', 'peninsula', 'desert', 'plateau',
  ],
};

const FACT_RULES: { tag: FactTag; pattern: RegExp }[] = [
  { tag: 'Report & Index', pattern: /\b(index|ranks?|ranking|report|survey|indicators?)\b/ },
  { tag: 'Scheme', pattern: /\b(scheme|yojana|abhiyan|programme)\b/ },
  { tag: 'Award & Appointment', pattern: /\b(award(?:ed)?|prize|conferred|honour(?:ed)?|padma|appointed|appointment|sworn in|takes charge|elected (?:as|chair))\b/ },
  { tag: 'Species & Protected Area', pattern: /\b(new species|species|ramsar|tiger reserve|wildlife sanctuary|national park|biosphere reserve|iucn|endemic)\b/ },
  { tag: 'Legislation', pattern: /\b(bill|act|amendment|ordinance|rules,? \d{4}|notified)\b/ },
  { tag: 'Judgment', pattern: /\b(verdict|judgment|judgement|ruling|rules that|held that|bench|quashes|upholds|strikes down)\b/ },
  { tag: 'Agreement', pattern: /\b(mou|agreement|pact|treaty|accord|partnership|joint statement)\b/ },
  { tag: 'Exercise', pattern: /\b(joint exercise|military exercise|naval exercise|exercise [A-Z]?[a-z-]+ \d{4}|war ?games)\b/i },
  { tag: 'Mission & Launch', pattern: /\b(launch(?:es|ed)?|lift-?off|mission|satellite|test[- ]fired|flight test)\b/ },
  { tag: 'Heritage & GI', pattern: /\b(gi tag|geographical indication|unesco|heritage|intangible)\b/ },
];

/** Stories with no bearing on the examination: entertainment, sport, markets chatter, lifestyle and crime reports. */
const NOISE = /\b(box office|bollywood|tollywood|kollywood|actor|actress|film review|trailer|ott|web series|bigg boss|celebrity|horoscope|zodiac|astrology|recipe|fashion|wedding|dating|ipl|t20|odi|test match|cricket|wicket|innings|football|fifa|la liga|premier league|tennis|grand slam|stocks? to buy|shares to buy|buy or sell|target price|sensex today|nifty today|market live|gold (?:price|rate) today|silver rate|petrol price today|lottery|results? live|admit card|answer key|murder|murdered|raped?|robbery|stabbed|kidnapp\w*|molest\w*|gangster|thief|dowry death|live updates?|photos|in pics|watch video|viral video|quiz|birthday wishes|greets|condolences?|obituary)\b/;

/** Political sparring between parties: newsworthy, but rarely examinable. */
const PARTISAN = /\b(slams|hits out|lashes out|jibe|takes a dig|mocks|attacks? (?:bjp|congress|modi|rahul)|poll rally|roadshow|seat-sharing|candidate list|joins (?:bjp|congress)|defects to)\b/;

const compiled = Object.fromEntries(
  Object.entries(RULES).map(([id, words]) => [id, new RegExp(`\\b(?:${words.join('|')})\\b`, 'g')]),
) as Record<CategoryId, RegExp>;

const SOURCE_WEIGHT: Record<SourceKind, number> = { official: 3, upsc: 3, analysis: 2, newspaper: 0 };

export type Classification = { categories: CategoryId[]; papers: Paper[]; tags: FactTag[]; score: number } | null;

/** Decides whether a story is examination-relevant, and if so where it belongs in the syllabus. */
export function classify(title: string, description: string, kind: SourceKind, hint?: CategoryId): Classification {
  const t = ` ${title.toLowerCase()} `;
  const d = ` ${description.toLowerCase()} `;
  if (NOISE.test(t) || PARTISAN.test(t)) return null;

  const scores: Partial<Record<CategoryId, number>> = {};
  for (const id of Object.keys(compiled) as CategoryId[]) {
    const re = compiled[id];
    const inTitle = new Set(t.match(re) ?? []).size;
    const inBody = new Set(d.match(re) ?? []).size;
    const s = inTitle * 2 + Math.min(inBody, 3);
    if (s > 0) scores[id] = s;
  }
  if (hint) scores[hint] = (scores[hint] ?? 0) + 1;

  const ranked = (Object.entries(scores) as [CategoryId, number][]).sort((a, b) => b[1] - a[1]);
  const top = ranked[0]?.[1] ?? 0;
  // A story belongs to an area that scores close to its strongest one; at most three.
  const cats = ranked.filter(([, s]) => s >= Math.max(2, top * 0.6)).slice(0, 3).map(([id]) => id);

  const tags = FACT_RULES.filter(r => r.pattern.test(title.toLowerCase())).map(r => r.tag).slice(0, 3);
  const score = top + ranked.slice(1, 3).reduce((n, [, s]) => n + s / 2, 0) + SOURCE_WEIGHT[kind] + tags.length;

  const threshold = kind === 'newspaper' ? 4 : 3;
  if (score < threshold || cats.length === 0) return null;

  const paperSet = new Set<Paper>();
  for (const id of cats) categoryById[id].papers.forEach(p => paperSet.add(p));
  // Facts, places, species and indices are the stuff of the preliminary examination.
  if (tags.length > 0 || cats.includes('environment') || cats.includes('science') || cats.includes('culture') || cats.includes('geography')) paperSet.add('Prelims');
  if (/\b(ethic\w*|integrity|probity|corruption|conflict of interest|whistle-?blower|compassion|civil servants?)\b/.test(t)) paperSet.add('GS IV');

  const order: Paper[] = ['Prelims', 'GS I', 'GS II', 'GS III', 'GS IV'];
  return { categories: cats, papers: order.filter(p => paperSet.has(p)), tags, score: Math.round(score * 10) / 10 };
}
