/**
 * AI Classes syllabus, organised around the official UPSC Civil Services syllabus.
 *
 * Subject → Chapter → Topic → Lesson. Every topic names the official syllabus items it covers
 * (ids from `official-syllabus.ts`), and every lesson declares its own subject/chapter/topic.
 *
 * The build fails loudly (module evaluation throws) if:
 *  - an official syllabus item is not covered by any topic (unless it is handled by another module),
 *  - a topic, chapter or subject has no lessons,
 *  - a lesson points at a subject/chapter/topic that does not exist, or ids are duplicated.
 *
 * Lesson text is draft teaching content prepared for this app and should be reviewed by subject experts.
 */
import type { Chapter, Lesson, Subject, Topic } from './types';
import { allSyllabusItems, getSyllabusItem } from './official-syllabus';
import { getOptionalUnit, optionalSubjects } from './optional-syllabus';
import { polityLessons } from './content/polity';
import { polityCoreLessons } from './content/polity-core';
import { polityInstitutionLessons } from './content/polity-institutions';
import { governanceLessons } from './content/governance';
import { internationalRelationsLessons } from './content/international-relations';
import { historyLessons } from './content/history';
import { historyEarlyLessons } from './content/history-early';
import { historyModernLessons } from './content/history-modern';
import { artCultureLessons, worldHistoryLessons } from './content/world-history-culture';
import { societyLessons } from './content/society';
import { geographyEconomyLessons } from './content/geography-economy';
import { geographyLessons } from './content/geography';
import { economyMacroLessons } from './content/economy-macro';
import { economyAgricultureLessons } from './content/economy-agriculture';
import { environmentLessons } from './content/environment';
import { scienceTechLessons } from './content/science-tech';
import { securityLessons } from './content/security';
import { ethicsLessons } from './content/ethics';
import { csatLessons, essayLessons } from './content/csat-essay';
import { gapLessons } from './content/gap-lessons';
import { qualifyingInterviewLessons } from './content/qualifying-interview';
import { optionalModules } from './optionals';

export const lessons: Lesson[] = [
  ...polityLessons, ...polityCoreLessons, ...polityInstitutionLessons,
  ...governanceLessons, ...internationalRelationsLessons,
  ...historyEarlyLessons, ...historyLessons, ...historyModernLessons,
  ...worldHistoryLessons, ...artCultureLessons, ...societyLessons,
  ...geographyEconomyLessons, ...geographyLessons,
  ...economyMacroLessons, ...economyAgricultureLessons,
  ...environmentLessons, ...scienceTechLessons, ...securityLessons,
  ...ethicsLessons, ...csatLessons, ...essayLessons,
  ...gapLessons, ...qualifyingInterviewLessons,
  ...optionalModules.flatMap(m => m.lessons),
];

type TopicSpec = { id: string; title: string; summary: string; syllabus: string[]; order?: string[] };
type ChapterSpec = { id: string; title: string; summary: string; topics: TopicSpec[] };
type SubjectSpec = Omit<Subject, 'chapters'> & { chapters: ChapterSpec[] };

/** t(topicId, title, summary, officialItemIds, explicit lesson order?) */
const t = (id: string, title: string, summary: string, syllabus: string[], order?: string[]): TopicSpec => ({ id, title, summary, syllabus, order });

const specs: SubjectSpec[] = [
  {
    id: 'polity', name: 'Indian Polity', shortName: 'Polity', papers: ['GS II'], stage: ['Prelims', 'Mains'], accent: 'brand', icon: 'scale',
    tagline: 'The Constitution, institutions and how power is shared.',
    overview: 'The Constitution as a living framework — its making and philosophy, the rights it guarantees, federalism, and the institutions that exercise and check power.',
    chapters: [
      { id: 'constitutional-framework', title: 'Constitutional Framework', summary: 'Historical underpinnings, evolution, salient features and basic structure of the Constitution.', topics: [
        t('making-of-constitution', 'Making of the Constitution', 'Historical underpinnings and the Constituent Assembly.', ['g2-1', 'pg4']),
        t('preamble', 'The Preamble', 'The philosophy and objectives of the Constitution.', ['g2-1', 'pg4']),
        t('salient-features', 'Salient Features and Comparison with Other Constitutions', 'Features of the Constitution and how they compare with other countries.', ['g2-1', 'g2-4']),
        t('basic-structure', 'Amendments and the Basic Structure', 'Amendment procedure and the basic structure doctrine.', ['g2-1']),
      ] },
      { id: 'rights-and-duties', title: 'Rights, Directives and Duties', summary: 'Fundamental Rights, Directive Principles and Fundamental Duties.', topics: [
        t('fundamental-rights', 'Fundamental Rights', 'Rights guaranteed in Part III and their protection.', ['g2-1', 'pg4']),
        t('dpsp', 'Directive Principles and Fundamental Duties', 'Principles of governance and citizens’ duties.', ['g2-1', 'pg4']),
      ] },
      { id: 'federalism', title: 'Federalism and Local Government', summary: 'Union–State relations, devolution of powers and finances, and local self-government.', topics: [
        t('centre-state', 'Centre–State Relations', 'Legislative, administrative and financial relations and federal challenges.', ['g2-2', 'pg4']),
        t('local-government', 'Panchayati Raj and Local Government', 'Devolution of powers and finances to local levels.', ['g2-2', 'pg4']),
      ] },
      { id: 'parliament', title: 'Parliament and State Legislatures', summary: 'Structure, functioning, conduct of business, powers and privileges.', topics: [
        t('legislature-structure', 'Structure and Functioning of Legislatures', 'Composition, law-making and executive accountability.', ['g2-5', 'pg4']),
        t('parliamentary-committees', 'Committees, Conduct of Business and Privileges', 'How committees scrutinise and what privileges protect.', ['g2-5']),
      ] },
      { id: 'union-executive', title: 'The Executive and the Judiciary', summary: 'Structure and functioning of the executive and judiciary, and the separation of powers.', topics: [
        t('president', 'The President', 'Election, powers and constitutional position of the President.', ['g2-6', 'pg4']),
        t('prime-minister', 'Prime Minister, Council of Ministers and Ministries', 'The real executive and the organisation of government.', ['g2-6']),
        t('judiciary', 'The Judiciary', 'Structure, appointments, independence and jurisdiction.', ['g2-6', 'pg4']),
        t('separation-of-powers', 'Separation of Powers and Dispute Redressal', 'Checks and balances, tribunals and alternative dispute redressal.', ['g2-3']),
      ] },
      { id: 'elections-and-bodies', title: 'Elections, Bodies and Associations', summary: 'Representation of the People Act, constitutional and statutory bodies, and pressure groups.', topics: [
        t('rpa', 'Representation of the People Act', 'Salient features and electoral reform.', ['g2-7', 'pg4']),
        t('constitutional-bodies', 'Constitutional Posts and Bodies', 'Appointment, powers and independence.', ['g2-8', 'pg4']),
        t('statutory-bodies', 'Statutory, Regulatory and Quasi-judicial Bodies', 'Commissions, regulators and tribunals created by law.', ['g2-9']),
        t('pressure-groups', 'Pressure Groups and Associations', 'Formal and informal associations and their role in the polity.', ['g2-6']),
      ] },
    ],
  },
  {
    id: 'governance', name: 'Governance and Social Justice', shortName: 'Governance', papers: ['GS II'], stage: ['Prelims', 'Mains'], accent: 'violet', icon: 'building',
    tagline: 'Policies, welfare, accountability and the civil services.',
    overview: 'How government designs and delivers policy, protects vulnerable sections, manages the social sector, and stays transparent and accountable.',
    chapters: [
      { id: 'policy-and-development', title: 'Policy and Development Processes', summary: 'Government interventions and the role of NGOs, SHGs and other stakeholders.', topics: [
        t('policies-interventions', 'Government Policies and Interventions', 'Design and implementation of policies across sectors.', ['g2-10', 'pg4']),
        t('development-processes', 'Development Processes and the Development Industry', 'NGOs, SHGs, groups, donors, charities and other stakeholders.', ['g2-11']),
      ] },
      { id: 'social-justice', title: 'Social Justice', summary: 'Welfare of vulnerable sections, the social sector, and poverty and hunger.', topics: [
        t('vulnerable-sections', 'Welfare of Vulnerable Sections', 'Schemes, laws, institutions and their performance.', ['g2-12', 'pg5']),
        t('social-sector', 'Health, Education and Human Resources', 'Development and management of social sector services.', ['g2-13', 'pg5']),
        t('poverty-hunger', 'Poverty and Hunger', 'Measurement, food security and anti-poverty programmes.', ['g2-14', 'pg5']),
      ] },
      { id: 'governance-and-accountability', title: 'Governance and Accountability', summary: 'Transparency, e-governance, citizen charters and the civil services.', topics: [
        t('transparency-accountability', 'Transparency, Accountability and E-governance', 'RTI, citizen charters, e-governance and institutional measures.', ['g2-15', 'pg4']),
        t('civil-services', 'Role of Civil Services in a Democracy', 'Constitutional framework and reform of the civil services.', ['g2-16']),
      ] },
    ],
  },
  {
    id: 'international-relations', name: 'International Relations', shortName: 'IR', papers: ['GS II'], stage: ['Mains'], accent: 'brand', icon: 'compass',
    tagline: 'India’s neighbourhood, partnerships and place in the world.',
    overview: 'India’s relations with its neighbours, the groupings and agreements that shape its interests, the diaspora, and the international institutions of global governance.',
    chapters: [
      { id: 'india-and-neighbours', title: 'India, its Neighbours and Groupings', summary: 'Neighbourhood relations and bilateral, regional and global groupings.', topics: [
        t('neighbourhood', 'India and its Neighbourhood', 'Relations with neighbouring countries.', ['g2-17']),
        t('groupings-agreements', 'Bilateral, Regional and Global Groupings', 'Groupings and agreements involving or affecting India.', ['g2-18']),
      ] },
      { id: 'global-order', title: 'India and the Global Order', summary: 'Policies of other countries, the diaspora and international institutions.', topics: [
        t('policies-diaspora', 'Global Policies and the Indian Diaspora', 'How other countries’ policies affect India; the diaspora.', ['g2-19']),
        t('international-institutions', 'International Institutions, Agencies and Fora', 'Structure and mandate of global institutions.', ['g2-20']),
      ] },
    ],
  },
  {
    id: 'history', name: 'History of India', shortName: 'History', papers: ['GS I'], stage: ['Prelims', 'Mains'], accent: 'saffron', icon: 'landmark',
    tagline: 'From the Harappans to the making of modern India.',
    overview: 'Ancient and medieval India, colonial rule, the freedom struggle with its contributors from every region, and post-independence consolidation.',
    chapters: [
      { id: 'ancient-india', title: 'Ancient India', summary: 'Harappan civilisation, the Vedic age and early empires.', topics: [
        t('harappan-vedic', 'Harappan Civilisation and the Vedic Age', 'India’s first cities and Vedic society.', ['pg2']),
        t('empires', 'Mahajanapadas, Mauryas and Guptas', 'The rise of states, new religions and great empires.', ['pg2']),
      ] },
      { id: 'medieval-india', title: 'Medieval India', summary: 'The Delhi Sultanate, regional kingdoms and the Mughals.', topics: [
        t('sultanate-regional', 'Delhi Sultanate and Regional Kingdoms', 'Sultanate, Cholas, Vijayanagara, Bhakti and Sufi movements.', ['pg2']),
        t('mughals', 'The Mughal Empire', 'Establishment, administration, culture and decline.', ['pg2']),
      ] },
      { id: 'modern-india', title: 'Modern India (from the mid-18th century)', summary: 'Colonial expansion, the Revolt of 1857 and reform movements.', topics: [
        t('british-expansion', 'British Expansion and Colonial Economy', 'How the Company became a ruling power, 1757–1857.', ['g1-2', 'pg2']),
        t('revolt-1857', 'The Revolt of 1857', 'Causes, course and consequences.', ['g1-2', 'pg2']),
        t('reform-movements', 'Socio-religious Reform Movements', 'Reformers who challenged social evils.', ['g1-2', 'pg2']),
      ] },
      { id: 'freedom-struggle', title: 'The Freedom Struggle', summary: 'Its various stages and important contributors from different parts of the country.', topics: [
        t('early-nationalism', 'Early Nationalism and Swadeshi', 'Moderates, Extremists and the Swadeshi movement.', ['g1-3', 'pg2']),
        t('gandhian-era', 'Gandhi’s Arrival and Early Satyagrahas', 'Champaran, Kheda, Ahmedabad and Rowlatt.', ['g1-3', 'pg2']),
        t('non-cooperation', 'The Non-Cooperation Movement', 'The first nationwide mass movement.', ['g1-3', 'pg2']),
        t('civil-disobedience', 'Civil Disobedience and the Round Table Conferences', 'Purna Swaraj, Salt March and the 1935 Act.', ['g1-3', 'pg2']),
        t('towards-independence', 'Quit India, Partition and Independence', 'The final phase of the struggle.', ['g1-3', 'pg2']),
        t('contributors', 'Contributors from Different Parts of the Country', 'Regional leaders, tribal and peasant movements, women.', ['g1-3', 'pg2']),
      ] },
      { id: 'post-independence', title: 'Post-independence India', summary: 'Consolidation and reorganisation within the country.', topics: [
        t('consolidation', 'Consolidation and Reorganisation', 'Integration of princely states and linguistic reorganisation.', ['g1-4']),
        t('india-since-1947', 'India since 1947: Events, Personalities, Issues', 'From planning and wars to the Emergency, coalitions and reforms.', ['g1-2', 'g1-4']),
      ] },
    ],
  },
  {
    id: 'geography', name: 'Geography', shortName: 'Geography', papers: ['GS I'], stage: ['Prelims', 'Mains'], accent: 'sky', icon: 'globe',
    tagline: 'Physical, social and economic geography of India and the world.',
    overview: 'The Earth’s physical systems, geophysical phenomena, India’s physiography and climate, natural resources, industrial location and human geography.',
    chapters: [
      { id: 'physical-geography', title: 'World Physical Geography', summary: 'Salient features of physical geography and geophysical phenomena.', topics: [
        t('geomorphology', 'Earth’s Interior and Plate Tectonics', 'Structure of the Earth and landforms.', ['g1-10', 'pg3']),
        t('geophysical-phenomena', 'Earthquakes, Tsunamis and Volcanoes', 'Geophysical phenomena and their locations.', ['g1-12', 'pg3']),
        t('climatology', 'Atmosphere and World Climate', 'Atmospheric layers, pressure belts, winds and climate types.', ['g1-10', 'pg3']),
        t('oceanography', 'Oceans', 'Ocean relief, currents, tides and resources.', ['g1-10', 'pg3']),
        t('cyclones', 'Cyclones', 'Tropical and temperate cyclones.', ['g1-12', 'pg3']),
      ] },
      { id: 'indian-physical', title: 'Physical Geography of India', summary: 'Physiography and drainage systems of India.', topics: [
        t('physiography', 'Physiography of India', 'Himalayas, plains, plateau, coasts and islands.', ['g1-12', 'pg3']),
        t('drainage', 'River Systems of India', 'Himalayan and Peninsular rivers and water issues.', ['g1-12', 'pg3']),
      ] },
      { id: 'indian-climate', title: 'Climate of India', summary: 'The monsoon and ocean–atmosphere links.', topics: [
        t('monsoon', 'The Indian Monsoon', 'Mechanism and variability of the monsoon.', ['g1-10', 'pg3']),
        t('enso', 'El Niño, La Niña and the Indian Ocean Dipole', 'Pacific and Indian Ocean influences on the monsoon.', ['g1-10', 'pg3']),
      ] },
      { id: 'resources-industry', title: 'Resources and Industry', summary: 'Distribution of key natural resources and location of industries.', topics: [
        t('resources', 'Distribution of Key Natural Resources', 'Minerals, energy, soils and their conservation.', ['g1-11', 'pg3']),
        t('industry-location', 'Location of Industries', 'Factors behind industrial location in India and the world.', ['g1-11', 'pg3']),
      ] },
      { id: 'human-geography', title: 'Human Geography and Change', summary: 'Social and economic geography, and changes in critical geographical features.', topics: [
        t('human-economic', 'Social and Economic Geography', 'Population, settlements, migration and economic activities.', ['pg3']),
        t('changes', 'Changes in Critical Geographical Features', 'Water bodies, ice caps, flora and fauna.', ['g1-12']),
        t('world-regions', 'World Regional Geography', 'The continents and their major regions at a glance.', ['pg3', 'g1-10']),
      ] },
    ],
  },
  {
    id: 'economy', name: 'Indian Economy', shortName: 'Economy', papers: ['GS III'], stage: ['Prelims', 'Mains'], accent: 'violet', icon: 'trend',
    tagline: 'Growth, public finance, agriculture, industry and infrastructure.',
    overview: 'Planning and growth, national income, inclusion and sustainable development, budgeting and taxation, money and banking, agriculture, industrial policy, infrastructure and investment.',
    chapters: [
      { id: 'growth-development', title: 'Growth, Development and Inclusion', summary: 'Planning, national income, employment, inclusive and sustainable development.', topics: [
        t('planning-growth', 'Planning, Growth, Development and Employment', 'India’s planning experience and the jobs challenge.', ['g3-1', 'pg5']),
        t('national-income', 'National Income Accounting', 'GDP, GNP, NNP and their limitations.', ['g3-1', 'pg5']),
        t('inclusive-growth', 'Inclusive Growth', 'Meaning, inequality and policies for inclusion.', ['g3-2', 'pg5']),
        t('sustainable-development', 'Sustainable Development, Poverty and Demographics', 'SDGs, demographics and social sector initiatives.', ['pg5']),
      ] },
      { id: 'public-finance', title: 'Public Finance', summary: 'Government budgeting and taxation.', topics: [
        t('budget', 'Government Budgeting and Deficits', 'Budget structure, deficits and fiscal responsibility.', ['g3-3', 'g3-1']),
        t('taxation', 'Taxation and GST', 'Direct and indirect taxes and the GST framework.', ['g3-3', 'g3-1']),
      ] },
      { id: 'money-and-banking', title: 'Money and Banking', summary: 'Inflation, monetary policy, the RBI and the financial system.', topics: [
        t('inflation', 'Inflation and Monetary Policy', 'Causes of inflation and how the RBI responds.', ['g3-1', 'pg5']),
        t('banking', 'The RBI, Banking and Financial Markets', 'Functions of the RBI and the banking structure.', ['g3-1']),
      ] },
      { id: 'agriculture', title: 'Agriculture', summary: 'Crops, irrigation, marketing, subsidies, food security, animal rearing, food processing and land reforms.', topics: [
        t('cropping-irrigation', 'Cropping Patterns, Irrigation and Marketing', 'Crops, irrigation, storage, marketing and e-technology for farmers.', ['g3-4']),
        t('subsidies-msp', 'Farm Subsidies, MSP and PDS', 'Subsidies, minimum support prices, PDS, buffer stocks and food security.', ['g3-5']),
        t('technology-animal', 'Technology Missions and Animal Rearing', 'Technology missions and the economics of animal rearing.', ['g3-5', 'g3-4']),
        t('food-processing', 'Food Processing and Supply Chains', 'Scope, location, linkages and supply chain management.', ['g3-6']),
        t('land-reforms', 'Land Reforms', 'Objectives, components and outcomes.', ['g3-7']),
      ] },
      { id: 'industry-infrastructure', title: 'Industry, Infrastructure and Investment', summary: 'Liberalisation, industrial policy, infrastructure and investment models.', topics: [
        t('industrial-policy', 'Liberalisation and Industrial Policy', 'Effects of liberalisation and changes in industrial policy.', ['g3-8']),
        t('infrastructure', 'Infrastructure', 'Energy, ports, roads, airports and railways.', ['g3-9']),
        t('investment', 'Investment Models', 'FDI, FPI and public–private partnership models.', ['g3-10']),
      ] },
    ],
  },
  {
    id: 'environment', name: 'Environment and Ecology', shortName: 'Environment', papers: ['GS III'], stage: ['Prelims', 'Mains'], accent: 'jade', icon: 'leaf',
    tagline: 'Ecology, biodiversity, conservation and climate change.',
    overview: 'Ecosystems and biodiversity, protected areas and conservation, pollution and degradation, environmental impact assessment and climate change.',
    chapters: [
      { id: 'ecology-biodiversity', title: 'Ecology, Biodiversity and Conservation', summary: 'Ecosystems, biodiversity and protected areas.', topics: [
        t('ecosystems', 'Ecology and Ecosystems', 'Components, energy flow and nutrient cycles.', ['pg6']),
        t('biodiversity', 'Biodiversity and its Conservation', 'Levels, hotspots, threats and conservation.', ['pg6', 'g3-14']),
        t('protected-areas', 'Protected Areas and Wildlife Laws', 'Parks, reserves, Ramsar sites and laws.', ['pg6', 'g3-14']),
      ] },
      { id: 'environmental-issues', title: 'Environmental Issues', summary: 'Pollution, degradation, EIA and climate change.', topics: [
        t('pollution', 'Environmental Pollution', 'Air, water, soil and waste pollution.', ['g3-14', 'pg6']),
        t('degradation-eia', 'Degradation and Environmental Impact Assessment', 'Land degradation and the EIA process.', ['g3-14']),
        t('climate-change', 'Climate Change and Global Agreements', 'Science, agreements and India’s commitments.', ['pg6']),
      ] },
    ],
  },
  {
    id: 'science-technology', name: 'Science and Technology', shortName: 'Sci & Tech', papers: ['GS III'], stage: ['Prelims', 'Mains'], accent: 'sky', icon: 'atom',
    tagline: 'General science, applications and emerging technologies.',
    overview: 'General science for Prelims, developments in science and technology, Indian achievements and indigenisation, space, IT, robotics, nanotechnology, biotechnology and intellectual property.',
    chapters: [
      { id: 'general-science', title: 'General Science', summary: 'Physics, chemistry, biology and health in everyday life.', topics: [
        t('physics-chemistry', 'Physics and Chemistry in Daily Life', 'Motion, energy, light, electricity and chemistry.', ['pg7']),
        t('biology-health', 'Biology and Health', 'Cells, genetics, body systems, diseases and vaccines.', ['pg7']),
      ] },
      { id: 'technology-applications', title: 'Technology and its Applications', summary: 'Developments in S&T, Indian achievements and the space programme.', topics: [
        t('everyday-tech', 'Developments and their Applications', 'Recent technologies and their effects in everyday life.', ['g3-11']),
        t('indigenisation', 'Achievements of Indians and Indigenisation', 'Indian scientists and indigenous technology.', ['g3-12']),
        t('space', 'India’s Space Programme', 'ISRO, missions and the space economy.', ['g3-13']),
      ] },
      { id: 'emerging-tech', title: 'Emerging Technologies and IPR', summary: 'IT, computers, robotics, nanotechnology, biotechnology and intellectual property.', topics: [
        t('it-robotics-nano', 'IT, Computers, Robotics and Nanotechnology', 'Key concepts and Indian missions.', ['g3-13']),
        t('biotechnology', 'Biotechnology', 'Tools, applications and regulation.', ['g3-13']),
        t('ipr', 'Intellectual Property Rights', 'Types of IPR, India’s regime and debates.', ['g3-13']),
      ] },
    ],
  },
  {
    id: 'art-culture', name: 'Art and Culture', shortName: 'Art & Culture', papers: ['GS I'], stage: ['Prelims', 'Mains'], accent: 'rose', icon: 'palette',
    tagline: 'Art forms, literature and architecture from ancient to modern times.',
    overview: 'Salient aspects of Indian culture from ancient to modern times — temple and Indo-Islamic architecture, sculpture, painting, music, dance and theatre, modern art, puppetry and crafts, literature and philosophy.',
    chapters: [
      { id: 'architecture-sculpture', title: 'Architecture and Sculpture', summary: 'Temple and Indo-Islamic architecture, and sculpture traditions.', topics: [
        t('temple-architecture', 'Temple Architecture', 'Nagara, Dravida, Vesara and rock-cut traditions.', ['g1-1', 'pg2']),
        t('indo-islamic', 'Indo-Islamic Architecture', 'From the Sultanate to the Mughals.', ['g1-1', 'pg2']),
        t('sculpture', 'Sculpture Traditions', 'From Mauryan polish and Gandhara to Chola bronzes.', ['g1-1', 'pg2']),
      ] },
      { id: 'arts-crafts', title: 'Visual and Performing Arts', summary: 'Painting, music, dance, theatre, modern art, puppetry and crafts.', topics: [
        t('painting', 'Painting Traditions', 'Murals, miniatures and folk painting.', ['g1-1', 'pg2']),
        t('performing-arts', 'Music, Dance and Theatre', 'Classical and folk performing arts.', ['g1-1', 'pg2']),
        t('modern-folk-arts', 'Modern Art, Puppetry and Crafts', 'The Bengal School to the Progressives; puppetry and craft traditions.', ['g1-1', 'pg2']),
      ] },
      { id: 'literature-philosophy', title: 'Literature and Philosophy', summary: 'Literary traditions and schools of philosophy.', topics: [
        t('literature', 'Indian Literature and Philosophy', 'Sanskrit, Tamil and regional literature; schools of philosophy.', ['g1-1', 'pg2']),
      ] },
    ],
  },
  {
    id: 'world-history', name: 'World History', shortName: 'World History', papers: ['GS I'], stage: ['Mains'], accent: 'saffron', icon: 'layers',
    tagline: 'Events from the 18th century that shaped the modern world.',
    overview: 'The American and French Revolutions, the Industrial Revolution, nationalism and unification, world wars, the Cold War, redrawal of national boundaries, colonisation and decolonisation, and political philosophies such as communism, capitalism and socialism.',
    chapters: [
      { id: 'modern-world', title: 'The Modern World since the 18th Century', summary: 'Industrialisation, wars, empires and ideologies.', topics: [
        t('age-of-revolutions', 'The American and French Revolutions', 'Ideas of liberty, rights and the sovereign people.', ['g1-5']),
        t('industrial-revolution', 'The Industrial Revolution', 'Causes, changes and consequences.', ['g1-5']),
        t('unification-nationalism', 'Nationalism and the Unification of Italy and Germany', 'How nation-states were made in the 19th century.', ['g1-5']),
        t('colonisation', 'Colonisation and Decolonisation', 'Empires and the end of empire.', ['g1-5']),
        t('world-wars', 'The World Wars', 'Causes, course and consequences of both wars.', ['g1-5']),
        t('cold-war', 'The Cold War', 'Two blocs, proxy conflicts and the end of the Soviet Union.', ['g1-5']),
        t('boundaries', 'Redrawal of National Boundaries', 'Changing maps after wars and the Cold War.', ['g1-5']),
        t('political-philosophies', 'Political Philosophies', 'Communism, capitalism and socialism — forms and effects.', ['g1-5']),
      ] },
    ],
  },
  {
    id: 'society', name: 'Indian Society', shortName: 'Society', papers: ['GS I'], stage: ['Mains'], accent: 'saffron', icon: 'users',
    tagline: 'Diversity, social change and the challenges of a plural society.',
    overview: 'Salient features of Indian society and its diversity, women, population, urbanisation, globalisation, social empowerment, communalism, regionalism and secularism.',
    chapters: [
      { id: 'social-structure', title: 'Society, Women and Population', summary: 'Features of society, the role of women and population issues.', topics: [
        t('features', 'Salient Features and Diversity', 'Features of Indian society and unity in diversity.', ['g1-6']),
        t('women', 'Role of Women and Women’s Organisations', 'Status of women, movements and policy.', ['g1-7']),
        t('population', 'Population, Poverty and Development', 'Population trends and associated issues.', ['g1-7']),
      ] },
      { id: 'social-change', title: 'Social Change', summary: 'Urbanisation, globalisation, empowerment and the challenges of plurality.', topics: [
        t('urbanisation', 'Urbanisation: Problems and Remedies', 'Trends, problems and remedies.', ['g1-7']),
        t('globalisation', 'Effects of Globalisation on Society', 'Economic, cultural and social effects.', ['g1-8']),
        t('empowerment', 'Social Empowerment', 'Meaning, tools and outcomes.', ['g1-9']),
        t('communalism-secularism', 'Communalism, Regionalism and Secularism', 'Causes, forms and the Indian model of secularism.', ['g1-9']),
      ] },
    ],
  },
  {
    id: 'internal-security', name: 'Internal Security and Disaster Management', shortName: 'Security', papers: ['GS III'], stage: ['Mains'], accent: 'jade', icon: 'shield',
    tagline: 'Extremism, terrorism, cyber threats, borders and disasters.',
    overview: 'Development and extremism, external actors, cyber security, money laundering, border management, security forces and agencies, and disaster management.',
    chapters: [
      { id: 'internal-security', title: 'Internal Security', summary: 'Threats to internal security and how they are managed.', topics: [
        t('extremism-development', 'Development and the Spread of Extremism', 'Left Wing Extremism and the development link.', ['g3-16']),
        t('state-non-state', 'External State and Non-state Actors', 'Terrorism, insurgency and counter-measures.', ['g3-17']),
        t('cyber-security', 'Communication Networks, Media and Cyber Security', 'Cyber threats, social media and the security framework.', ['g3-18']),
        t('money-laundering', 'Money Laundering and its Prevention', 'Stages, links with crime and the legal framework.', ['g3-18']),
        t('border-management', 'Border Management and Organised Crime', 'Border challenges and the crime–terror nexus.', ['g3-19']),
        t('forces-agencies', 'Security Forces and Agencies', 'CAPFs, intelligence agencies and their mandates.', ['g3-20']),
      ] },
      { id: 'disaster-management', title: 'Disaster Management', summary: 'Disasters and the disaster management framework.', topics: [
        t('disaster-management', 'Disaster and Disaster Management', 'Vulnerability, institutions and risk reduction.', ['g3-15']),
      ] },
    ],
  },
  {
    id: 'ethics', name: 'Ethics, Integrity and Aptitude', shortName: 'Ethics', papers: ['GS IV'], stage: ['Mains'], accent: 'rose', icon: 'heart',
    tagline: 'Values, attitudes and ethical decision-making in public life.',
    overview: 'The GS IV syllabus: ethics and human interface, values, attitude, aptitude and foundational values, emotional intelligence, moral thinkers, public service ethics, probity and case studies.',
    chapters: [
      { id: 'ethics-foundations', title: 'Ethics, Values and Attitude', summary: 'Ethics and human interface, human values and attitude.', topics: [
        t('ethics-human-interface', 'Ethics and Human Interface', 'Essence, determinants and consequences of ethics.', ['g4-1']),
        t('human-values', 'Human Values', 'Lessons from leaders, reformers and administrators.', ['g4-1']),
        t('attitude', 'Attitude', 'Content, structure, function and persuasion.', ['g4-3']),
      ] },
      { id: 'aptitude-ei', title: 'Aptitude, Emotional Intelligence and Thinkers', summary: 'Foundational values, emotional intelligence and moral philosophy.', topics: [
        t('aptitude-values', 'Aptitude and Foundational Values', 'Integrity, impartiality, objectivity, empathy and more.', ['g4-4']),
        t('emotional-intelligence', 'Emotional Intelligence', 'Concepts and application in administration.', ['g4-5']),
        t('moral-thinkers', 'Moral Thinkers and Philosophers', 'Contributions from India and the world.', ['g4-6']),
      ] },
      { id: 'public-service-ethics', title: 'Ethics in Public Service', summary: 'Public administration ethics, probity and case studies.', topics: [
        t('public-administration-ethics', 'Civil Service Values and Ethics in Public Administration', 'Dilemmas, codes, accountability and ethical governance.', ['g4-7']),
        t('ethics-international-corporate', 'Ethics in International Relations, Funding and Corporate Governance', 'Ethical issues beyond the state and in companies.', ['g4-7']),
        t('probity', 'Probity in Governance', 'Public service, transparency instruments and corruption.', ['g4-8']),
        t('service-delivery', 'Work Culture, Service Delivery and Public Funds', 'Probity in everyday administration.', ['g4-8']),
        t('case-studies', 'Case Studies', 'A structured approach to GS IV case studies.', ['g4-9']),
      ] },
    ],
  },
  {
    id: 'csat', name: 'CSAT (Prelims Paper II)', shortName: 'CSAT', papers: ['CSAT'], stage: ['Prelims'], accent: 'sky', icon: 'target',
    tagline: 'Comprehension, reasoning and basic numeracy — a qualifying paper.',
    overview: 'The Civil Services Aptitude Test: comprehension, interpersonal and communication skills, logical reasoning, decision making, general mental ability, and basic numeracy and data interpretation.',
    chapters: [
      { id: 'verbal', title: 'Comprehension and Communication', summary: 'Reading comprehension and interpersonal skills.', topics: [
        t('comprehension', 'Comprehension', 'Reading passages and answering questions.', ['c1']),
        t('communication', 'Interpersonal and Communication Skills', 'Effective communication and scenarios.', ['c2']),
      ] },
      { id: 'reasoning', title: 'Reasoning and Decision Making', summary: 'Logical reasoning, analytical ability and problem solving.', topics: [
        t('logical-reasoning', 'Logical Reasoning and Analytical Ability', 'Syllogisms, arguments and puzzles.', ['c3']),
        t('decision-making', 'Decision Making and Problem Solving', 'Structured approach to decisions.', ['c4']),
      ] },
      { id: 'quantitative', title: 'Mental Ability and Numeracy', summary: 'General mental ability, numeracy and data interpretation.', topics: [
        t('mental-ability', 'General Mental Ability', 'Series, coding, clocks and calendars.', ['c5']),
        t('numeracy-di', 'Basic Numeracy and Data Interpretation', 'Numbers, percentages, rates and charts.', ['c6']),
        t('data-sufficiency', 'Data Sufficiency and Orders of Magnitude', 'Deciding what is enough, and estimating scale.', ['c6']),
      ] },
    ],
  },
  {
    id: 'essay', name: 'Essay', shortName: 'Essay', papers: ['Essay'], stage: ['Mains'], accent: 'violet', icon: 'pen',
    tagline: 'Writing focused, well-organised essays on diverse topics.',
    overview: 'The Mains Essay paper: choosing topics, structuring arguments, multi-dimensional thinking, using examples and writing concisely.',
    chapters: [
      { id: 'essay-writing', title: 'Essay Writing', summary: 'Approach, structure, dimensions and language.', topics: [
        t('approach', 'Choosing and Structuring an Essay', 'Topic choice, brainstorming and structure.', ['e1']),
        t('dimensions', 'Dimensions, Examples and Language', 'Multi-dimensional thinking, evidence and clear writing.', ['e1']),
      ] },
    ],
  },
  {
    id: 'qualifying-papers', name: 'Qualifying Language Papers', shortName: 'Papers A & B', papers: ['Qualifying'], stage: ['Mains'], accent: 'jade', icon: 'book',
    tagline: 'Paper A (Indian language) and Paper B (English): read well, write clearly.',
    overview: 'The two qualifying papers of the Main examination test the ability to read serious discursive prose and express ideas clearly and correctly: comprehension, précis, usage and vocabulary, short essays and, for Paper A, translation. Marks are not counted for ranking, but 25% in each is required for the other papers to be evaluated.',
    chapters: [
      { id: 'language-skills', title: 'Reading and Writing Skills', summary: 'The four common question types of Papers A and B.', topics: [
        t('qual-comprehension', 'Comprehension of Given Passages', 'Reading discursive prose and answering precisely.', ['qa1', 'qb1']),
        t('qual-precis', 'Précis Writing', 'Reducing a passage to its essence.', ['qa2', 'qb2']),
        t('qual-usage', 'Usage and Vocabulary', 'Grammar, idiom and word choice.', ['qa3', 'qb3']),
        t('qual-short-essays', 'Short Essays', 'Clear, organised writing at short length.', ['qa4', 'qb4']),
      ] },
      { id: 'translation', title: 'Translation (Paper A)', summary: 'English to the Indian language and back.', topics: [
        t('qual-translation', 'Translation', 'Carrying meaning, not just words, across languages.', ['qa5']),
      ] },
    ],
  },
  {
    id: 'personality-test', name: 'Personality Test', shortName: 'Interview', papers: ['Interview'], stage: ['Interview'], accent: 'violet', icon: 'user',
    tagline: 'The 275-mark conversation that assesses suitability for public service.',
    overview: 'What the Interview Board assesses, how the conversation works, and how to build the alertness, balance and breadth of interest that the Personality Test looks for.',
    chapters: [
      { id: 'interview', title: 'The Interview / Personality Test', summary: 'Purpose, qualities judged, technique and preparation.', topics: [
        t('board-and-qualities', 'The Board and the Qualities It Judges', 'Personal suitability, mental calibre and the traits assessed.', ['pt1', 'pt2']),
        t('purposive-conversation', 'A Directed, Purposive Conversation', 'Not a cross-examination: how the interview unfolds.', ['pt3']),
        t('intelligent-interest', 'Intelligent Interest in the World', 'Special subjects, current events and new ideas.', ['pt4']),
      ] },
    ],
  },
];

// ---------------------------------------------------------------------------
// Build the typed tree and validate it.

function fail(message: string): never {
  throw new Error(`[AI Classes syllabus] ${message}`);
}

const lessonIds = new Set<string>();
for (const l of lessons) {
  if (lessonIds.has(l.id)) fail(`Duplicate lesson id "${l.id}".`);
  lessonIds.add(l.id);
}

const topicKeys = new Set<string>();
const byTopic = new Map<string, Lesson[]>();
for (const l of lessons) {
  const key = `${l.subjectId}/${l.chapterId}/${l.topicId}`;
  byTopic.set(key, [...(byTopic.get(key) ?? []), l]);
}

export const subjects: Subject[] = [...specs, ...(optionalModules.map(m => m.subject) as SubjectSpec[])].map(s => ({
  ...s,
  chapters: s.chapters.map((c, ci): Chapter => ({
    id: c.id, number: ci + 1, title: c.title, summary: c.summary,
    topics: c.topics.map((tp): Topic => {
      if (topicKeys.has(tp.id)) fail(`Duplicate topic id "${tp.id}".`);
      topicKeys.add(tp.id);
      for (const item of tp.syllabus) if (!getSyllabusItem(item) && !getOptionalUnit(item)) fail(`Topic "${tp.id}" references unknown syllabus item "${item}".`);
      const found = byTopic.get(`${s.id}/${c.id}/${tp.id}`) ?? [];
      byTopic.delete(`${s.id}/${c.id}/${tp.id}`);
      if (found.length === 0) fail(`Topic "${s.id}/${c.id}/${tp.id}" has no lessons.`);
      const ordered = tp.order ? tp.order.map(id => found.find(l => l.id === id) ?? fail(`Unknown lesson "${id}" in topic order.`)) : found;
      return { id: tp.id, title: tp.title, summary: tp.summary, syllabus: tp.syllabus, lessonIds: ordered.map(l => l.id) };
    }),
  })),
}));

for (const [key, list] of byTopic) fail(`Lessons ${list.map(l => `"${l.id}"`).join(', ')} point at "${key}", which is not in the syllabus.`);

for (const l of lessons) for (const r of l.relatedLessonIds) if (!lessonIds.has(r)) fail(`Lesson "${l.id}" relates to unknown lesson "${r}".`);

/** Official syllabus item id → topics covering it, in syllabus order. */
export const coverage = new Map<string, { subjectId: string; chapterId: string; topicId: string; lessonIds: string[] }[]>();
for (const s of subjects) for (const c of s.chapters) for (const tp of c.topics) for (const item of tp.syllabus) {
  coverage.set(item, [...(coverage.get(item) ?? []), { subjectId: s.id, chapterId: c.id, topicId: tp.id, lessonIds: tp.lessonIds }]);
}

for (const item of allSyllabusItems) {
  if (!item.elsewhere && !coverage.has(item.id)) fail(`Official syllabus item "${item.id}" (${item.text.slice(0, 60)}…) is not covered by any topic.`);
}

// An optional subject is taught completely or not at all: once any of its units has a class,
// every unit of both its papers must have one.
for (const opt of optionalSubjects) {
  const units = opt.papers.flatMap(p => p.units);
  const taught = units.filter(u => coverage.has(u.id));
  if (taught.length && taught.length < units.length) {
    const missing = units.filter(u => !coverage.has(u.id)).map(u => u.id);
    fail(`Optional subject "${opt.id}" is partly taught: no class covers ${missing.join(', ')}.`);
  }
}
