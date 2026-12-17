/**
 * The sources a UPSC candidate returns to beyond the daily news: primary documents, monthly magazines,
 * official data, reports and indices, and the examination's own papers. Links are to official or
 * publisher pages, checked in December 2026.
 */

export type Resource = { name: string; url: string; what: string; use: string; cadence: 'Daily' | 'Weekly' | 'Monthly' | 'Yearly' | 'Reference' };
export type ResourceGroup = { id: string; title: string; icon: string; note: string; items: Resource[] };

export const resourceGroups: ResourceGroup[] = [
  {
    id: 'daily', title: 'Daily news and official updates', icon: 'news',
    note: 'Read one newspaper well, and check the official version of anything important.',
    items: [
      { name: 'The Hindu', url: 'https://www.thehindu.com', what: 'National daily: news, editorials, op-eds', use: 'Editorial and Lead pages for Mains arguments', cadence: 'Daily' },
      { name: 'The Indian Express', url: 'https://indianexpress.com', what: 'National daily, with the “Explained” section', use: 'Explained pieces for background on a topic', cadence: 'Daily' },
      { name: 'Press Information Bureau', url: 'https://pib.gov.in', what: 'Every ministry’s press releases, in full', use: 'Schemes, Cabinet decisions and figures from the source', cadence: 'Daily' },
      { name: 'All India Radio News', url: 'https://newsonair.gov.in', what: 'Public broadcaster’s news and Spotlight analysis', use: 'Short, neutral summaries of the day', cadence: 'Daily' },
      { name: 'Sansad TV', url: 'https://www.youtube.com/channel/UCISgnSNwqQ2i8lhCun3KtQg', what: 'Parliament’s channel: debates and explainers', use: '“Perspective” and “Deep Inside” for GS II and essay', cadence: 'Weekly' },
      { name: 'DD News', url: 'https://ddnews.gov.in', what: 'Public broadcaster’s news service', use: 'Official events, visits and launches', cadence: 'Daily' },
    ],
  },
  {
    id: 'polity', title: 'Parliament, laws and courts', icon: 'landmark',
    note: 'Go to the bill, the act or the judgment itself when a story turns on it.',
    items: [
      { name: 'PRS Legislative Research', url: 'https://prsindia.org', what: 'Bill summaries, Monthly Policy Review, state budgets', use: 'The clearest explanation of any bill', cadence: 'Monthly' },
      { name: 'Digital Sansad', url: 'https://sansad.in', what: 'Lok Sabha and Rajya Sabha papers, committee reports, questions', use: 'Standing Committee reports for Mains depth', cadence: 'Reference' },
      { name: 'Constitution of India', url: 'https://legislative.gov.in/constitution-of-india/', what: 'The current text, with all amendments', use: 'Check article numbers and wording', cadence: 'Reference' },
      { name: 'India Code', url: 'https://www.indiacode.nic.in', what: 'Every central and state act in force', use: 'Read the provisions a story refers to', cadence: 'Reference' },
      { name: 'Supreme Court of India', url: 'https://www.sci.gov.in', what: 'Judgments and orders', use: 'Landmark judgments for GS II and essay', cadence: 'Reference' },
      { name: 'Law Commission of India', url: 'https://lawcommissionofindia.nic.in', what: 'Reports on legal reform', use: 'Arguments for and against reforms', cadence: 'Reference' },
      { name: 'Election Commission of India', url: 'https://eci.gov.in', what: 'Electoral rules, data and notices', use: 'Electoral reforms and statistics', cadence: 'Reference' },
      { name: 'The Gazette of India', url: 'https://egazette.gov.in', what: 'Official notifications of laws and rules', use: 'When a law or rule comes into force', cadence: 'Reference' },
    ],
  },
  {
    id: 'governance', title: 'Schemes, policy and data', icon: 'building',
    note: 'Know each major scheme’s ministry, aim, beneficiaries and funding pattern.',
    items: [
      { name: 'myScheme', url: 'https://www.myscheme.gov.in', what: 'Searchable list of central and state schemes', use: 'Look up any scheme’s details quickly', cadence: 'Reference' },
      { name: 'NITI Aayog', url: 'https://niti.gov.in', what: 'Policy papers, SDG India Index, MPI reports', use: 'Official data and reform proposals for Mains', cadence: 'Monthly' },
      { name: 'Ministry of Statistics (MoSPI)', url: 'https://mospi.gov.in', what: 'GDP, inflation, employment and survey data', use: 'Up-to-date figures for answers', cadence: 'Monthly' },
      { name: 'Open Government Data', url: 'https://data.gov.in', what: 'Datasets from every ministry', use: 'Data for case studies and essays', cadence: 'Reference' },
      { name: 'Census of India', url: 'https://censusindia.gov.in', what: 'Population and housing data', use: 'Demography for GS I', cadence: 'Reference' },
      { name: 'National Portal of India', url: 'https://www.india.gov.in', what: 'Directory of government services and bodies', use: 'Find the right ministry or body', cadence: 'Reference' },
      { name: 'Comptroller and Auditor General', url: 'https://www.cag.gov.in', what: 'Audit reports on government spending', use: 'Evidence on how schemes perform', cadence: 'Reference' },
    ],
  },
  {
    id: 'economy', title: 'Economy and finance', icon: 'trend',
    note: 'The Economic Survey and the Budget are the two documents to read every year.',
    items: [
      { name: 'Economic Survey', url: 'https://www.indiabudget.gov.in/economicsurvey/', what: 'The Finance Ministry’s annual review of the economy', use: 'Concepts, data and themes for GS III and essay', cadence: 'Yearly' },
      { name: 'Union Budget', url: 'https://www.indiabudget.gov.in', what: 'Budget speech, key highlights and documents', use: 'Allocations, tax changes and new schemes', cadence: 'Yearly' },
      { name: 'Reserve Bank of India', url: 'https://rbi.org.in', what: 'Monetary policy statements, annual and financial stability reports', use: 'Monetary policy and banking for GS III', cadence: 'Monthly' },
      { name: 'SEBI', url: 'https://www.sebi.gov.in', what: 'Securities market regulations and orders', use: 'Capital market reforms', cadence: 'Reference' },
      { name: 'Ministry of Agriculture', url: 'https://agriwelfare.gov.in', what: 'Agricultural schemes, MSP and statistics', use: 'Agriculture section of GS III', cadence: 'Reference' },
      { name: 'ICAR', url: 'https://www.icar.org.in', what: 'Agricultural research and new varieties', use: 'Science in agriculture', cadence: 'Reference' },
    ],
  },
  {
    id: 'magazines', title: 'Monthly magazines and yearbooks', icon: 'book',
    note: 'One theme per issue: ideal for revision and for essay material.',
    items: [
      { name: 'Yojana and Kurukshetra', url: 'https://www.publicationsdivision.nic.in/journals', what: 'Government monthlies on development and rural affairs', use: 'Theme-based reading for GS II, GS III and essay', cadence: 'Monthly' },
      { name: 'India Year Book', url: 'https://www.publicationsdivision.nic.in/journals', what: 'Annual reference on every ministry and sector (Publications Division)', use: 'Facts on schemes and institutions for Prelims', cadence: 'Yearly' },
      { name: 'Down To Earth', url: 'https://www.downtoearth.org.in', what: 'Environment and development magazine', use: 'Environment, climate and health in depth', cadence: 'Monthly' },
      { name: 'Science Reporter (CSIR-NIScPR)', url: 'https://www.niscpr.res.in', what: 'Popular science monthly from CSIR', use: 'Science and technology for Prelims', cadence: 'Monthly' },
    ],
  },
  {
    id: 'environment', title: 'Environment, science and disasters', icon: 'leaf',
    note: 'Prelims asks about species, protected areas, missions and the bodies behind them.',
    items: [
      { name: 'Ministry of Environment (MoEFCC)', url: 'https://moef.gov.in', what: 'Environmental laws, notifications and reports', use: 'Rules, protected areas and conventions', cadence: 'Reference' },
      { name: 'Forest Survey of India', url: 'https://fsi.nic.in', what: 'India State of Forest Report', use: 'Forest and tree cover figures', cadence: 'Yearly' },
      { name: 'IUCN Red List', url: 'https://www.iucnredlist.org', what: 'Conservation status of species', use: 'Status of species in the news', cadence: 'Reference' },
      { name: 'Ramsar Sites Information Service', url: 'https://rsis.ramsar.org', what: 'Every Ramsar wetland, with details', use: 'India’s Ramsar sites for Prelims', cadence: 'Reference' },
      { name: 'IPCC', url: 'https://www.ipcc.ch', what: 'Climate science assessment reports', use: 'Climate change for GS III and essay', cadence: 'Reference' },
      { name: 'UNFCCC', url: 'https://unfccc.int', what: 'Climate negotiations and COP outcomes', use: 'What each COP agreed', cadence: 'Yearly' },
      { name: 'ISRO', url: 'https://www.isro.gov.in', what: 'Missions, launches and satellites', use: 'Space technology for Prelims', cadence: 'Reference' },
      { name: 'DRDO', url: 'https://www.drdo.gov.in', what: 'Defence research and missile tests', use: 'Defence technology', cadence: 'Reference' },
      { name: 'India Meteorological Department', url: 'https://mausam.imd.gov.in', what: 'Monsoon, cyclone and heatwave bulletins', use: 'Geography and disaster topics', cadence: 'Reference' },
      { name: 'NDMA', url: 'https://ndma.gov.in', what: 'Disaster management guidelines and plans', use: 'Disaster management in GS III', cadence: 'Reference' },
    ],
  },
  {
    id: 'ir', title: 'International relations and security', icon: 'globe',
    note: 'Pair news of a visit or summit with the official joint statement.',
    items: [
      { name: 'Ministry of External Affairs', url: 'https://www.mea.gov.in', what: 'Joint statements, bilateral briefs, press briefings', use: 'Bilateral briefs give each relationship in brief', cadence: 'Weekly' },
      { name: 'Ministry of Home Affairs', url: 'https://www.mha.gov.in', what: 'Internal security, disaster management, annual report', use: 'Internal security in GS III', cadence: 'Reference' },
      { name: 'Observer Research Foundation', url: 'https://www.orfonline.org', what: 'Think tank on foreign policy and security', use: 'Analysis and viewpoints for Mains', cadence: 'Weekly' },
      { name: 'MP-IDSA', url: 'https://www.idsa.in', what: 'Defence studies institute', use: 'Security and strategic affairs', cadence: 'Weekly' },
      { name: 'Gateway House', url: 'https://www.gatewayhouse.in', what: 'Council on global relations', use: 'Economic diplomacy and geopolitics', cadence: 'Weekly' },
      { name: 'UN News', url: 'https://news.un.org', what: 'United Nations news and reports', use: 'Global issues and UN bodies', cadence: 'Daily' },
      { name: 'World Trade Organization', url: 'https://www.wto.org', what: 'Trade rules, disputes and ministerials', use: 'Trade issues for GS III', cadence: 'Reference' },
    ],
  },
  {
    id: 'exam', title: 'The examination itself', icon: 'target',
    note: 'Previous papers show which kinds of current affairs the examination asks about.',
    items: [
      { name: 'UPSC: previous question papers', url: 'https://upsc.gov.in/examinations/previous-question-papers', what: 'Every Prelims and Mains paper', use: 'See how news becomes a question', cadence: 'Reference' },
      { name: 'UPSC', url: 'https://upsc.gov.in', what: 'Notifications, syllabus and calendar', use: 'Dates and rules for your attempt', cadence: 'Reference' },
      { name: 'NCERT textbooks', url: 'https://ncert.nic.in/textbook.php', what: 'Free school textbooks, classes 6 to 12', use: 'The foundation for every static subject', cadence: 'Reference' },
      { name: 'eGyanKosh (IGNOU)', url: 'https://egyankosh.ac.in', what: 'Free university course material', use: 'Depth for optionals, ethics and public administration', cadence: 'Reference' },
      { name: 'PM India', url: 'https://pmindia.gov.in', what: 'Prime Minister’s speeches and initiatives', use: 'Official framing of flagship programmes', cadence: 'Reference' },
    ],
  },
];

/** Reports and indices that are often asked about: who publishes them and where to read them. */
export type Report = { name: string; by: string; url: string; paper: string };

export const reports: Report[] = [
  { name: 'Economic Survey', by: 'Ministry of Finance', url: 'https://www.indiabudget.gov.in/economicsurvey/', paper: 'GS III' },
  { name: 'Monetary Policy Report', by: 'Reserve Bank of India', url: 'https://rbi.org.in', paper: 'GS III' },
  { name: 'SDG India Index', by: 'NITI Aayog', url: 'https://sdgindiaindex.niti.gov.in', paper: 'GS II' },
  { name: 'National Multidimensional Poverty Index', by: 'NITI Aayog', url: 'https://niti.gov.in', paper: 'GS II' },
  { name: 'India State of Forest Report', by: 'Forest Survey of India', url: 'https://fsi.nic.in', paper: 'GS III' },
  { name: 'Human Development Report', by: 'UNDP', url: 'https://hdr.undp.org', paper: 'GS II' },
  { name: 'World Economic Outlook', by: 'IMF', url: 'https://www.imf.org/en/Publications/WEO', paper: 'GS III' },
  { name: 'World Development Report', by: 'World Bank', url: 'https://www.worldbank.org', paper: 'GS III' },
  { name: 'Global Gender Gap Report', by: 'World Economic Forum', url: 'https://www.weforum.org', paper: 'GS I' },
  { name: 'Global Hunger Index', by: 'Concern Worldwide and Welthungerhilfe', url: 'https://www.globalhungerindex.org', paper: 'GS II' },
  { name: 'State of Food Security and Nutrition', by: 'FAO and UN partners', url: 'https://www.fao.org/publications/home/fao-flagship-publications/the-state-of-food-security-and-nutrition-in-the-world', paper: 'GS II' },
  { name: 'Global Innovation Index', by: 'WIPO', url: 'https://www.wipo.int/global_innovation_index/en/', paper: 'GS III' },
  { name: 'World Press Freedom Index', by: 'Reporters Without Borders', url: 'https://rsf.org/en/index', paper: 'GS II' },
  { name: 'Corruption Perceptions Index', by: 'Transparency International', url: 'https://www.transparency.org/en/cpi', paper: 'GS IV' },
  { name: 'Climate Change Performance Index', by: 'Germanwatch, NewClimate Institute, CAN', url: 'https://ccpi.org', paper: 'GS III' },
  { name: 'Environmental Performance Index', by: 'Yale and Columbia universities', url: 'https://epi.yale.edu', paper: 'GS III' },
  { name: 'Emissions Gap Report', by: 'UNEP', url: 'https://www.unep.org', paper: 'GS III' },
  { name: 'Global Peace Index', by: 'Institute for Economics and Peace', url: 'https://www.visionofhumanity.org', paper: 'GS II' },
  { name: 'World Happiness Report', by: 'Wellbeing Research Centre, Oxford, with Gallup', url: 'https://worldhappiness.report', paper: 'GS IV' },
];
