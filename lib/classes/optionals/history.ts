// Optional subject: History (Main examination Papers VI and VII).
// Draft teaching content: review with subject experts before release.
// Lessons live in four files by period so each stays readable.
import { defineOptional } from './define';
import { historyAncient } from './history-ancient';
import { historyMedieval } from './history-medieval';
import { historyModern } from './history-modern';
import { historyWorld } from './history-world';

const S = 'history-optional';

export const history = defineOptional({
  id: S, name: 'History', shortName: 'History', accent: 'saffron', icon: 'landmark',
  tagline: 'Ancient and medieval India in Paper I; modern India and world history in Paper II.',
  overview: 'Paper I runs from sources and prehistory through the Indus, Vedic, Mauryan, post-Mauryan, Gupta and early medieval periods, the Delhi Sultanate, the Mughals and the eighteenth century. Paper II covers European penetration and British rule in India, the national movement, India after 1947, and world history from the Enlightenment to the end of the Cold War. Paper I also includes map-based questions.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Ancient and Medieval India', summary: 'From sources and prehistory to the eighteenth century.', topics: [
      [`${S}-p1-1`, 'hist-sources', 'Sources', 'Archaeological and literary sources and foreign accounts.'],
      [`${S}-p1-2`, 'hist-prehistory', 'Pre-history and Proto-history', 'Palaeolithic to chalcolithic cultures.'],
      [`${S}-p1-3`, 'hist-indus', 'Indus Valley Civilization', 'Origin, extent, features, decline and legacy.'],
      [`${S}-p1-4`, 'hist-megalithic', 'Megalithic Cultures', 'Pastoral and farming cultures, iron and community life.'],
      [`${S}-p1-5`, 'hist-vedic', 'Aryans and Vedic Period', 'Vedic literature, society, polity and varna.'],
      [`${S}-p1-6`, 'hist-mahajanapadas', 'Period of Mahajanapadas', 'States, cities, coinage, Buddhism, Jainism and Magadha.'],
      [`${S}-p1-7`, 'hist-mauryas', 'Mauryan Empire', 'Chandragupta, Kautilya, Ashoka, administration and art.'],
      [`${S}-p1-8`, 'hist-post-mauryan', 'Post-Mauryan Period', 'Indo-Greeks, Sakas, Kushanas, trade and Mahayana.'],
      [`${S}-p1-9`, 'hist-early-south', 'Early State and Society in Eastern India, Deccan and South India', 'Kharavela, Satavahanas and the Sangam age.'],
      [`${S}-p1-10`, 'hist-guptas', 'Guptas, Vakatakas and Vardhanas', 'Polity, economy, feudalism, education and culture.'],
      [`${S}-p1-11`, 'hist-regional-states', 'Regional States during the Gupta Era', 'Pallavas, Chalukyas, Rashtrakutas, Palas and Bhakti.'],
      [`${S}-p1-12`, 'hist-cultural-themes', 'Themes in Early Indian Cultural History', 'Languages, art, philosophy and science.'],
      [`${S}-p1-13`, 'hist-early-medieval', 'Early Medieval India, 750–1200', 'Rajputs, Cholas, economy and society.'],
      [`${S}-p1-14`, 'hist-cultural-750', 'Cultural Traditions in India, 750–1200', 'Vedanta, Bhakti, Sufism, literature and temples.'],
      [`${S}-p1-15`, 'hist-13th-century', 'The Thirteenth Century', 'Ghurid conquest and the early Delhi Sultanate.'],
      [`${S}-p1-16`, 'hist-14th-century', 'The Fourteenth Century', 'Khaljis and Tughluqs.'],
      [`${S}-p1-17`, 'hist-sultanate-society', 'Society, Culture and Economy, 13th–14th Centuries', 'Society, Bhakti and Sufism, culture and economy.'],
      [`${S}-p1-18`, 'hist-15th-politics', 'Fifteenth and Early Sixteenth Century: Politics and Economy', 'Provincial kingdoms, Vijayanagara, early Mughals and Sher Shah.'],
      [`${S}-p1-19`, 'hist-15th-culture', 'Fifteenth and Early Sixteenth Century: Society and Culture', 'Regional cultures, literature, architecture and Vijayanagara.'],
      [`${S}-p1-20`, 'hist-akbar', 'Akbar', 'Conquests, mansab and jagir, Rajput and religious policy.'],
      [`${S}-p1-21`, 'hist-17th-mughal', 'Mughal Empire in the Seventeenth Century', 'Jahangir to Aurangzeb, crisis, Ahoms and Shivaji.'],
      [`${S}-p1-22`, 'hist-mughal-economy', 'Economy and Society, 16th–17th Centuries', 'Production, trade, merchants, peasants and the Khalsa.'],
      [`${S}-p1-23`, 'hist-mughal-culture', 'Culture during the Mughal Empire', 'Literature, architecture, painting, music and science.'],
      [`${S}-p1-24`, 'hist-18th-century', 'The Eighteenth Century', 'Mughal decline, regional states, Marathas and Panipat.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Modern India and World History', summary: 'Colonial India, the national movement, independent India and the modern world.', topics: [
      [`${S}-p2-1`, 'hist-european', 'European Penetration into India', 'Companies, Carnatic Wars and Plassey.'],
      [`${S}-p2-2`, 'hist-british-expansion', 'British Expansion in India', 'Buxar, Mysore, Marathas and Punjab.'],
      [`${S}-p2-3`, 'hist-early-raj', 'Early Structure of the British Raj', 'Regulating Act to Charter Act; free trade and utilitarians.'],
      [`${S}-p2-4`, 'hist-economic-impact', 'Economic Impact of British Colonial Rule', 'Land settlements, deindustrialisation, drain, railways and famines.'],
      [`${S}-p2-5`, 'hist-social-cultural', 'Social and Cultural Developments', 'Education, press, literature, science and missionaries.'],
      [`${S}-p2-6`, 'hist-reform', 'Social and Religious Reform Movements', 'Brahmo, Young Bengal, Arya Samaj and Islamic revivalism.'],
      [`${S}-p2-7`, 'hist-response', 'Indian Response to British Rule', 'Peasant and tribal uprisings and the Revolt of 1857.'],
      [`${S}-p2-8`, 'hist-early-nationalism', 'Birth of Indian Nationalism', 'Associations, Congress, moderates, extremists and Swadeshi.'],
      [`${S}-p2-9`, 'hist-gandhian', 'Gandhian Nationalism and Mass Movements', 'From Rowlatt to the Cabinet Mission.'],
      [`${S}-p2-10`, 'hist-constitutional', 'Constitutional Developments, 1858–1935', 'From the Government of India Act 1858 to 1935.'],
      [`${S}-p2-11`, 'hist-revolutionaries-left', 'Revolutionaries and the Left', 'Revolutionary nationalism and leftist strands.'],
      [`${S}-p2-12`, 'hist-separatism', 'Politics of Separatism and Partition', 'Muslim League, Hindu Mahasabha, communalism and transfer of power.'],
      [`${S}-p2-13`, 'hist-consolidation', 'Consolidation as a Nation', 'Princely states, linguistic states, language and foreign policy.'],
      [`${S}-p2-14`, 'hist-caste-ethnicity', 'Caste and Ethnicity after 1947', 'Backward castes, tribes and Dalit movements.'],
      [`${S}-p2-15`, 'hist-economy-post47', 'Economic Development and Political Change', 'Land reforms, planning, environment and science.'],
      [`${S}-p2-16`, 'hist-enlightenment', 'Enlightenment and Modern Ideas', 'Kant, Rousseau and socialist ideas up to Marx.'],
      [`${S}-p2-17`, 'hist-modern-politics', 'Origins of Modern Politics', 'States system, American and French Revolutions and British reform.'],
      [`${S}-p2-18`, 'hist-industrialisation', 'Industrialisation', 'English Industrial Revolution and its spread.'],
      [`${S}-p2-19`, 'hist-nation-state', 'Nation-State System', 'Nationalism and unification of Germany and Italy.'],
      [`${S}-p2-20`, 'hist-imperialism', 'Imperialism and Colonialism', 'Asia, Latin America, Africa, Australia and neo-imperialism.'],
      [`${S}-p2-21`, 'hist-revolutions', 'Revolution and Counter-Revolution', '1848, Russia, fascism and China.'],
      [`${S}-p2-22`, 'hist-world-wars', 'World Wars', 'Total war, causes and consequences.'],
      [`${S}-p2-23`, 'hist-post-war', 'The World after World War II', 'Cold War, decolonisation, European integration and Soviet collapse.'],
    ] },
  ],
}, [...historyAncient, ...historyMedieval, ...historyModern, ...historyWorld]);
