/**
 * The official UPSC Civil Services Examination syllabus (Appendix I of the annual notification).
 *
 * Covers Preliminary Paper I (General Studies) and Paper II (CSAT); the Main Examination's
 * qualifying Papers A and B, Essay and General Studies Papers I–IV; and the Interview/Personality Test.
 * The optional subjects (Papers VI and VII) are in `optional-syllabus.ts`.
 *
 * Wording follows the Commission's "Scheme and Subjects for the Preliminary and Main Examination"
 * document (Section III). Check it against the current notification on upsc.gov.in before release.
 *
 * Every topic in `syllabus.ts` lists the item ids it covers; the build fails if any item is left uncovered.
 */

export type PaperId = 'prelims-gs' | 'prelims-csat' | 'mains-qual-a' | 'mains-qual-b' | 'mains-essay' | 'mains-gs1' | 'mains-gs2' | 'mains-gs3' | 'mains-gs4' | 'personality-test';

export type SyllabusItem = { id: string; text: string; /** Covered by another module rather than by AI Classes. */ elsewhere?: { label: string; href: string } };

export type Paper = { id: PaperId; stage: 'Preliminary' | 'Main' | 'Interview'; name: string; short: string; subtitle?: string; note?: string; items: SyllabusItem[] };

export const officialPapers: Paper[] = [
  {
    id: 'prelims-gs', stage: 'Preliminary', name: 'Paper I — General Studies', short: 'Prelims GS',
    items: [
      { id: 'pg1', text: 'Current events of national and international importance.', elsewhere: { label: 'Current Affairs', href: '/modules/current-affairs' } },
      { id: 'pg2', text: 'History of India and Indian National Movement.' },
      { id: 'pg3', text: 'Indian and World Geography — Physical, Social, Economic Geography of India and the World.' },
      { id: 'pg4', text: 'Indian Polity and Governance — Constitution, Political System, Panchayati Raj, Public Policy, Rights Issues, etc.' },
      { id: 'pg5', text: 'Economic and Social Development — Sustainable Development, Poverty, Inclusion, Demographics, Social Sector Initiatives, etc.' },
      { id: 'pg6', text: 'General issues on Environmental Ecology, Bio-diversity and Climate Change — that do not require subject specialisation.' },
      { id: 'pg7', text: 'General Science.' },
    ],
  },
  {
    id: 'prelims-csat', stage: 'Preliminary', name: 'Paper II — Civil Services Aptitude Test (CSAT)', short: 'CSAT',
    note: 'Paper II is a qualifying paper with minimum qualifying marks fixed at 33%.',
    items: [
      { id: 'c1', text: 'Comprehension.' },
      { id: 'c2', text: 'Interpersonal skills including communication skills.' },
      { id: 'c3', text: 'Logical reasoning and analytical ability.' },
      { id: 'c4', text: 'Decision making and problem solving.' },
      { id: 'c5', text: 'General mental ability.' },
      { id: 'c6', text: 'Basic numeracy (numbers and their relations, orders of magnitude, etc.) (Class X level), Data interpretation (charts, graphs, tables, data sufficiency etc. — Class X level).' },
    ],
  },
  {
    id: 'mains-qual-a', stage: 'Main', name: 'Paper A — Indian Language (qualifying)', short: 'Paper A',
    subtitle: 'One of the languages in the Eighth Schedule to the Constitution, chosen by the candidate',
    note: 'Matriculation or equivalent standard; qualifying only (25% minimum), and marks are not counted for ranking. Not compulsory for candidates from Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland and Sikkim, or for eligible candidates with hearing impairment exempted from 2nd/3rd language courses.',
    items: [
      { id: 'qa1', text: 'Comprehension of given passages.' },
      { id: 'qa2', text: 'Precis Writing.' },
      { id: 'qa3', text: 'Usage and Vocabulary.' },
      { id: 'qa4', text: 'Short Essays.' },
      { id: 'qa5', text: 'Translation from English to the Indian Language and vice-versa.' },
    ],
  },
  {
    id: 'mains-qual-b', stage: 'Main', name: 'Paper B — English (qualifying)', short: 'Paper B',
    subtitle: 'The aim is to test the ability to read and understand serious discursive prose, and to express ideas clearly and correctly',
    note: 'Matriculation or equivalent standard; qualifying only (25% minimum), and marks are not counted for ranking.',
    items: [
      { id: 'qb1', text: 'Comprehension of given passages.' },
      { id: 'qb2', text: 'Precis Writing.' },
      { id: 'qb3', text: 'Usage and Vocabulary.' },
      { id: 'qb4', text: 'Short Essays.' },
    ],
  },
  {
    id: 'mains-essay', stage: 'Main', name: 'Paper I — Essay', short: 'Essay',
    items: [
      { id: 'e1', text: 'Candidates may be required to write essays on multiple topics. They will be expected to keep closely to the subject of the essay, to arrange their ideas in orderly fashion, and to write concisely. Credit will be given for effective and exact expression.' },
    ],
  },
  {
    id: 'mains-gs1', stage: 'Main', name: 'General Studies I', short: 'GS I', subtitle: 'Indian Heritage and Culture, History and Geography of the World and Society',
    items: [
      { id: 'g1-1', text: 'Indian culture will cover the salient aspects of Art Forms, Literature and Architecture from ancient to modern times.' },
      { id: 'g1-2', text: 'Modern Indian history from about the middle of the eighteenth century until the present — significant events, personalities, issues.' },
      { id: 'g1-3', text: 'The Freedom Struggle — its various stages and important contributors/contributions from different parts of the country.' },
      { id: 'g1-4', text: 'Post-independence consolidation and reorganisation within the country.' },
      { id: 'g1-5', text: 'History of the world will include events from 18th century such as industrial revolution, world wars, redrawal of national boundaries, colonisation, decolonisation, political philosophies like communism, capitalism, socialism etc. — their forms and effect on the society.' },
      { id: 'g1-6', text: 'Salient features of Indian Society, Diversity of India.' },
      { id: 'g1-7', text: 'Role of women and women’s organisation, population and associated issues, poverty and developmental issues, urbanisation, their problems and their remedies.' },
      { id: 'g1-8', text: 'Effects of globalisation on Indian society.' },
      { id: 'g1-9', text: 'Social empowerment, communalism, regionalism & secularism.' },
      { id: 'g1-10', text: 'Salient features of world’s physical geography.' },
      { id: 'g1-11', text: 'Distribution of key natural resources across the world (including South Asia and the Indian sub-continent); factors responsible for the location of primary, secondary, and tertiary sector industries in various parts of the world (including India).' },
      { id: 'g1-12', text: 'Important Geophysical phenomena such as earthquakes, Tsunami, Volcanic activity, cyclone etc., geographical features and their location — changes in critical geographical features (including water-bodies and ice-caps) and in flora and fauna and the effects of such changes.' },
    ],
  },
  {
    id: 'mains-gs2', stage: 'Main', name: 'General Studies II', short: 'GS II', subtitle: 'Governance, Constitution, Polity, Social Justice and International relations',
    items: [
      { id: 'g2-1', text: 'Indian Constitution — historical underpinnings, evolution, features, amendments, significant provisions and basic structure.' },
      { id: 'g2-2', text: 'Functions and responsibilities of the Union and the States, issues and challenges pertaining to the federal structure, devolution of powers and finances up to local levels and challenges therein.' },
      { id: 'g2-3', text: 'Separation of powers between various organs, dispute redressal mechanisms and institutions.' },
      { id: 'g2-4', text: 'Comparison of the Indian constitutional scheme with that of other countries.' },
      { id: 'g2-5', text: 'Parliament and State legislatures — structure, functioning, conduct of business, powers & privileges and issues arising out of these.' },
      { id: 'g2-6', text: 'Structure, organisation and functioning of the Executive and the Judiciary — Ministries and Departments of the Government; pressure groups and formal/informal associations and their role in the Polity.' },
      { id: 'g2-7', text: 'Salient features of the Representation of People’s Act.' },
      { id: 'g2-8', text: 'Appointment to various Constitutional posts, powers, functions and responsibilities of various Constitutional Bodies.' },
      { id: 'g2-9', text: 'Statutory, regulatory and various quasi-judicial bodies.' },
      { id: 'g2-10', text: 'Government policies and interventions for development in various sectors and issues arising out of their design and implementation.' },
      { id: 'g2-11', text: 'Development processes and the development industry — the role of NGOs, SHGs, various groups and associations, donors, charities, institutional and other stakeholders.' },
      { id: 'g2-12', text: 'Welfare schemes for vulnerable sections of the population by the Centre and States and the performance of these schemes; mechanisms, laws, institutions and Bodies constituted for the protection and betterment of these vulnerable sections.' },
      { id: 'g2-13', text: 'Issues relating to development and management of Social Sector/Services relating to Health, Education, Human Resources.' },
      { id: 'g2-14', text: 'Issues relating to poverty and hunger.' },
      { id: 'g2-15', text: 'Important aspects of governance, transparency and accountability, e-governance — applications, models, successes, limitations, and potential; citizens charters, transparency & accountability and institutional and other measures.' },
      { id: 'g2-16', text: 'Role of civil services in a democracy.' },
      { id: 'g2-17', text: 'India and its neighbourhood — relations.' },
      { id: 'g2-18', text: 'Bilateral, regional and global groupings and agreements involving India and/or affecting India’s interests.' },
      { id: 'g2-19', text: 'Effect of policies and politics of developed and developing countries on India’s interests, Indian diaspora.' },
      { id: 'g2-20', text: 'Important International institutions, agencies and fora — their structure, mandate.' },
    ],
  },
  {
    id: 'mains-gs3', stage: 'Main', name: 'General Studies III', short: 'GS III', subtitle: 'Technology, Economic Development, Bio-diversity, Environment, Security and Disaster Management',
    items: [
      { id: 'g3-1', text: 'Indian Economy and issues relating to planning, mobilisation of resources, growth, development and employment.' },
      { id: 'g3-2', text: 'Inclusive growth and issues arising from it.' },
      { id: 'g3-3', text: 'Government Budgeting.' },
      { id: 'g3-4', text: 'Major crops — cropping patterns in various parts of the country, different types of irrigation and irrigation systems; storage, transport and marketing of agricultural produce and issues and related constraints; e-technology in the aid of farmers.' },
      { id: 'g3-5', text: 'Issues related to direct and indirect farm subsidies and minimum support prices; Public Distribution System — objectives, functioning, limitations, revamping; issues of buffer stocks and food security; Technology missions; economics of animal-rearing.' },
      { id: 'g3-6', text: 'Food processing and related industries in India — scope and significance, location, upstream and downstream requirements, supply chain management.' },
      { id: 'g3-7', text: 'Land reforms in India.' },
      { id: 'g3-8', text: 'Effects of liberalisation on the economy, changes in industrial policy and their effects on industrial growth.' },
      { id: 'g3-9', text: 'Infrastructure: Energy, Ports, Roads, Airports, Railways etc.' },
      { id: 'g3-10', text: 'Investment models.' },
      { id: 'g3-11', text: 'Science and Technology — developments and their applications and effects in everyday life.' },
      { id: 'g3-12', text: 'Achievements of Indians in science & technology; indigenisation of technology and developing new technology.' },
      { id: 'g3-13', text: 'Awareness in the fields of IT, Space, Computers, robotics, nano-technology, bio-technology and issues relating to intellectual property rights.' },
      { id: 'g3-14', text: 'Conservation, environmental pollution and degradation, environmental impact assessment.' },
      { id: 'g3-15', text: 'Disaster and disaster management.' },
      { id: 'g3-16', text: 'Linkages between development and spread of extremism.' },
      { id: 'g3-17', text: 'Role of external state and non-state actors in creating challenges to internal security.' },
      { id: 'g3-18', text: 'Challenges to internal security through communication networks, role of media and social networking sites in internal security challenges, basics of cyber security; money-laundering and its prevention.' },
      { id: 'g3-19', text: 'Security challenges and their management in border areas — linkages of organised crime with terrorism.' },
      { id: 'g3-20', text: 'Various Security forces and agencies and their mandate.' },
    ],
  },
  {
    id: 'mains-gs4', stage: 'Main', name: 'General Studies IV', short: 'GS IV', subtitle: 'Ethics, Integrity and Aptitude',
    note: 'This paper will include questions to test the candidates’ attitude and approach to issues relating to integrity, probity in public life and problem-solving approach to various issues and conflicts faced in dealing with society. Questions may utilise the case study approach to determine these aspects.',
    items: [
      { id: 'g4-1', text: 'Ethics and Human Interface: Essence, determinants and consequences of Ethics in human actions; dimensions of ethics; ethics in private and public relationships. Human Values — lessons from the lives and teachings of great leaders, reformers and administrators; role of family, society and educational institutions in inculcating values.' },
      { id: 'g4-3', text: 'Attitude: content, structure, function; its influence and relation with thought and behaviour; moral and political attitudes; social influence and persuasion.' },
      { id: 'g4-4', text: 'Aptitude and foundational values for Civil Service, integrity, impartiality and non-partisanship, objectivity, dedication to public service, empathy, tolerance and compassion towards the weaker sections.' },
      { id: 'g4-5', text: 'Emotional intelligence — concepts, and their utilities and application in administration and governance.' },
      { id: 'g4-6', text: 'Contributions of moral thinkers and philosophers from India and world.' },
      { id: 'g4-7', text: 'Public/Civil service values and Ethics in Public administration: Status and problems; ethical concerns and dilemmas in government and private institutions; laws, rules, regulations and conscience as sources of ethical guidance; accountability and ethical governance; strengthening of ethical and moral values in governance; ethical issues in international relations and funding; corporate governance.' },
      { id: 'g4-8', text: 'Probity in Governance: Concept of public service; Philosophical basis of governance and probity; Information sharing and transparency in government, Right to Information, Codes of Ethics, Codes of Conduct, Citizen’s Charters, Work culture, Quality of service delivery, Utilisation of public funds, challenges of corruption.' },
      { id: 'g4-9', text: 'Case Studies on above issues.' },
    ],
  },
  {
    id: 'personality-test', stage: 'Interview', name: 'Interview / Personality Test', short: 'Personality Test', subtitle: '275 marks',
    items: [
      { id: 'pt1', text: 'The candidate will be interviewed by a Board who will have before them a record of the candidate’s career. The candidate will be asked questions on matters of general interest. The object of the Interview/Personality Test is to assess the personal suitability of the candidate for a career in public service by a Board of competent and unbiased observers.' },
      { id: 'pt2', text: 'The test is intended to judge the mental calibre of a candidate — an assessment of not only intellectual qualities but also social traits and interest in current affairs. Some of the qualities to be judged are mental alertness, critical powers of assimilation, clear and logical exposition, balance of judgement, variety and depth of interest, ability for social cohesion and leadership, intellectual and moral integrity.' },
      { id: 'pt3', text: 'The technique of the Interview/Personality Test is not that of a strict cross-examination but of a natural, though directed and purposive conversation which is intended to reveal the mental qualities of the candidate.' },
      { id: 'pt4', text: 'The test is not intended to be a test either of the specialised or general knowledge of the candidates, which has been already tested through their written papers. Candidates are expected to have taken an intelligent interest not only in their special subjects of academic study but also in the events which are happening around them both within and outside their own State or Country as well as in modern currents of thought and in new discoveries which should rouse the curiosity of well-educated youth.' },
    ],
  },
];

export const allSyllabusItems = officialPapers.flatMap(p => p.items.map(i => ({ ...i, paper: p })));
export const getSyllabusItem = (id: string) => allSyllabusItems.find(i => i.id === id);

export const SYLLABUS_SOURCE_NOTE =
  'Based on the UPSC Civil Services Examination “Scheme and Subjects for the Preliminary and Main Examination” (Section III syllabi): Prelims Papers I–II, Mains qualifying Papers A–B, Essay, General Studies I–IV, the Personality Test and all optional subjects. Check wording against the current notification on upsc.gov.in.';
