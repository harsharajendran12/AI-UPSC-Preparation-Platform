// Optional subject: Urdu Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-urdu';

export const litUrdu = defineOptional({
  id: S, name: 'Urdu Literature', shortName: 'Urdu', accent: 'violet', icon: 'feather',
  tagline: 'Development of Urdu, genres, schools, movements and criticism in Paper I; prescribed prose and poetry in Paper II.',
  overview: 'Paper I covers the development of Indo-Aryan and Western Hindi, theories of the origin of Urdu, Dakhani, the social and cultural roots and features of Urdu, poetic and prose genres, schools and movements, literary criticism and essay writing. Paper II tests prescribed prose (Mir Amman to Abul Kalam Azad) and poetry (Mir to Akhtarul Iman). Answers are written in Urdu; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language and Literary History', summary: 'Development of Urdu; genres, schools, movements and criticism.', topics: [
      [`${S}-p1-1`, 'urd-language', 'Development of the Urdu Language', 'Indo-Aryan, Western Hindi, origin theories, Dakhani, script and features.'],
      [`${S}-p1-2`, 'urd-genres-movements', 'Genres, Schools, Movements, Criticism and Essay', 'Poetry and prose genres; Deccani, Delhi and Lucknow; movements; critics.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Prose and poetry.', topics: [
      [`${S}-p2-1`, 'urd-prose', 'Section A: Prose', 'Bagh-o-Bahar to Ghubar-e-Khatir.'],
      [`${S}-p2-2`, 'urd-poetry', 'Section B: Poetry', 'Mir to Akhtarul Iman.'],
    ] },
  ],
}, [
  {
    id: 'urd-language-lesson', topic: 'urd-language',
    title: 'Development of the Urdu Language',
    description: 'Old, Middle and New Indo-Aryan; Western Hindi and its dialects; theories of the origin of Urdu; Dakhani Urdu; social and cultural roots; script, phonology, morphology and vocabulary.',
    objectives: ['Trace Indo-Aryan development and Western Hindi dialects', 'Evaluate theories of Urdu’s origin and Dakhani', 'Describe Urdu’s cultural roots and linguistic features'],
    segments: [
      ['Indo-Aryan and Western Hindi', 'Indo-Aryan developed through Old Indo-Aryan (Vedic and classical Sanskrit), Middle Indo-Aryan (Pali, Prakrits, Apabhramsha) and New Indo-Aryan (from about 1000 CE). Western Hindi includes Braj Bhasha, Khari Boli, Haryanvi, Kannauji and Bundeli; Urdu and modern Hindi both rest on Khari Boli of the Delhi–Meerut region.', ['OIA, MIA, NIA', 'Western Hindi dialects', 'Khari Boli base', 'Shared grammar with Hindi'], 'Urdu is a New Indo-Aryan language.', 'Khari Boli around Delhi.', 'Discuss the place of Khari Boli in the development of Urdu.'],
      ['Origin theories and Dakhani', 'Theories: Urdu originated in Punjab (Hafiz Mahmood Sherani), in Delhi from Khari Boli (Masud Husain Khan and others), from Braj (Muhammad Husain Azad), in Sindh (Sulaiman Nadvi) or in the Deccan. Dakhani Urdu developed in the Bahmani, Bijapur and Golconda sultanates (14th–17th century) from north Indian speech carried south, retaining older forms and absorbing Marathi, Telugu and Kannada words; poets include Quli Qutb Shah and Wali Dakhani, whose arrival in Delhi (1700) inspired Delhi poets.', ['Punjab theory', 'Delhi/Khari Boli theory', 'Dakhani', 'Wali Dakhani'], 'Urdu’s origins are debated; Dakhani came first in literature.', 'Quli Qutb Shah’s diwan.', 'Critically examine theories of the origin of Urdu.'],
      ['Roots and features', 'Urdu grew from the interaction of Persian- and Turkish-speaking rulers, Sufis, soldiers and local people—a composite (Ganga-Jamuni) culture. Script: Perso-Arabic in Nastaliq style, with extra letters for retroflex and aspirated sounds. Phonology adds Persian-Arabic sounds (q, x, ɣ, z, f). Morphology follows Indo-Aryan patterns (gender, postpositions, SOV) with Persian izafat and plural forms. Vocabulary blends native Indic, Persian, Arabic and Turkish words.', ['Composite culture', 'Nastaliq', 'Persian sounds', 'Izafat'], 'Indic grammar, Persianate vocabulary and script.', 'Izafat in “sher-e-Kashmir”.', 'Discuss the distinctive features of Urdu.'],
    ],
    terms: [['Dakhani', 'Deccan Urdu'], ['Nastaliq', 'Calligraphic Perso-Arabic style'], ['Izafat', 'Persian possessive construction']],
    facts: ['Wali came to Delhi around 1700', 'Urdu rests on Khari Boli', 'Quli Qutb Shah was a Golconda ruler-poet'],
    examples: ['Dakhani poetry', 'Nastaliq', 'Izafat'],
    quiz: [
      ['Punjab theory of Urdu origin:', ['Masud Husain Khan', 'Mahmood Sherani', 'Azad', 'Sulaiman Nadvi'], 1, 'Hafiz Mahmood Sherani.'],
      ['Dakhani poet-king:', ['Quli Qutb Shah', 'Bahadur Shah Zafar', 'Wajid Ali Shah', 'Akbar'], 0, 'Muhammad Quli Qutb Shah.'],
      ['Urdu script style:', ['Naskh', 'Nastaliq', 'Kufi', 'Devanagari'], 1, 'Nastaliq.'],
    ],
    compare: ['Two Urdus', ['Dakhani', 'Delhi Urdu'], [['Period', '14th–17th century', '18th century onward'], ['Influences', 'Marathi, Telugu, Kannada', 'Persian'], ['Poets', 'Quli Qutb Shah, Wali', 'Mir, Sauda, Ghalib']]],
    faqs: [[['answer'], 'Answer language?', 'Urdu in Nastaliq.'], [['theories'], 'Theories?', 'Present each with evidence and critique.']],
    recap: 'Urdu is a New Indo-Aryan language based on Khari Boli; its origin is debated among Punjab, Delhi, Braj, Sindh and Deccan theories; Dakhani flourished first; Urdu combines Indic grammar with Persian-Arabic script, sounds and vocabulary.',
    related: ['urd-genres-lesson'],
  },
  {
    id: 'urd-genres-lesson', topic: 'urd-genres-movements', level: 'Advanced',
    title: 'Genres, Schools, Movements, Criticism and Essay Writing',
    description: 'Ghazal, masnavi, qasida, marsia, rubai, jadid nazm; novel, short story, dastan, drama, inshaiya, khutoot, biography; Deccani, Delhi and Lucknow schools; Sir Syed, Romantic, Progressive movements and Modernism; critics Hali, Shibli, Kaleemuddin Ahmad, Ehtisham Hussain, Ale Ahmad Suroor; essay writing.',
    objectives: ['Describe poetic and prose genres', 'Compare schools and movements', 'Explain criticism and prepare for essay writing'],
    segments: [
      ['Genres', 'Poetry: ghazal (couplets on love and mysticism, matla and maqta), masnavi (rhymed couplet narrative—Sihr-ul-Bayan), qasida (panegyric—Sauda, Zauq), marsia (elegy on Karbala—Anis, Dabeer), rubai (quatrain), jadid nazm (modern thematic poem—Azad, Hali, later Iqbal, Faiz, N. M. Rashid, Miraji). Prose: dastan (long romance—Dastan-e-Amir Hamza), novel (Nazir Ahmad, Ruswa’s Umrao Jan Ada, Premchand), short story (Premchand, Manto, Bedi, Ismat Chughtai, Krishan Chander, Qurratulain Hyder), drama (Agha Hashr Kashmiri, Imtiaz Ali Taj), inshaiya (personal essay), khutoot (letters—Ghalib) and biography (Hali’s Hayat-e-Javed).', ['Ghazal and masnavi', 'Qasida, marsia, rubai', 'Jadid nazm', 'Prose genres'], 'Urdu’s rich forms.', 'Anis’s marsiyas on Karbala.', 'Trace the development of the jadid nazm.'],
      ['Schools and movements', 'Deccani school: early, indigenous imagery (Wali). Delhi school: inner feeling, simplicity and mysticism (Mir, Dard, Ghalib). Lucknow school: outward ornament, wordplay and courtly elegance (Nasikh, Atish; marsia of Anis and Dabeer). Sir Syed (Aligarh) movement: rational, reformist, utilitarian prose (Hali, Shibli, Nazir Ahmad, Azad). Romantic movement: imagination and beauty (Niaz Fatehpuri, Akhtar Shirani, early Josh). Progressive movement (Progressive Writers’ Association, 1936): social realism and anti-imperialism (Premchand, Faiz, Krishan Chander, Sajjad Zaheer). Modernism (1960s): individualism, symbolism and experiment (Shamsur Rahman Faruqi, Akhtarul Iman, Intizar Husain).', ['Delhi vs Lucknow', 'Sir Syed movement', 'Progressive 1936', 'Modernism'], 'Schools and movements shaped Urdu style.', 'PWA founded 1936 with Premchand’s address.', 'Compare the Delhi and Lucknow schools.'],
      ['Criticism and essay writing', 'Hali’s Muqaddama-e-Sher-o-Shairi (1893) founded modern Urdu criticism, urging natural, purposeful poetry; Shibli’s Sher-ul-Ajam and Mawazna-e-Anis-o-Dabeer advanced aesthetic and comparative criticism; Kaleemuddin Ahmad (Urdu Shairi par Ek Nazar) harshly critiqued the ghazal; Ehtisham Hussain developed Marxist criticism; Ale Ahmad Suroor balanced tradition and modernity. The essay paper tests literary and imaginative topics: plan an introduction, arguments with examples (shers, writers), and a conclusion, in clear, idiomatic Urdu.', ['Hali’s Muqaddama', 'Shibli', 'Marxist criticism', 'Essay technique'], 'Urdu criticism from reform to theory.', 'Hali’s call for natural poetry.', 'Discuss Hali’s contribution to Urdu criticism.'],
    ],
    terms: [['Marsia', 'Elegy on Karbala'], ['Inshaiya', 'Personal essay'], ['Muqaddama', 'Introduction (Hali’s critical preface)']],
    facts: ['Muqaddama-e-Sher-o-Shairi published 1893', 'Progressive Writers’ Association founded 1936', 'Umrao Jan Ada published 1899'],
    examples: ['Anis’s marsia', 'Ghalib’s letters', 'Hayat-e-Javed'],
    quiz: [
      ['Muqaddama-e-Sher-o-Shairi:', ['Shibli', 'Hali', 'Azad', 'Suroor'], 1, 'Altaf Husain Hali.'],
      ['Lucknow school poet:', ['Mir', 'Nasikh', 'Dard', 'Ghalib'], 1, 'Imam Bakhsh Nasikh.'],
      ['Marxist critic:', ['Ehtisham Hussain', 'Shibli', 'Hali', 'Kaleemuddin Ahmad'], 0, 'Ehtisham Hussain.'],
    ],
    compare: ['Two schools', ['Delhi', 'Lucknow'], [['Emphasis', 'Inner feeling', 'Outer form and wordplay'], ['Tone', 'Simple, melancholic', 'Ornate, courtly'], ['Poets', 'Mir, Dard', 'Nasikh, Atish']]],
    faqs: [[['essay'], 'Essay practice?', 'Write one Urdu essay weekly.'], [['movements'], 'Movements?', 'Give features and representatives.']],
    recap: 'Urdu has rich poetic (ghazal, masnavi, qasida, marsia, rubai, nazm) and prose genres; Deccani, Delhi and Lucknow schools and Sir Syed, Romantic, Progressive and Modernist movements shaped it; Hali, Shibli and later critics built criticism; essays require clear idiomatic Urdu.',
    related: ['urd-language-lesson', 'urd-prose-lesson'],
  },
  {
    id: 'urd-prose-lesson', topic: 'urd-prose',
    title: 'Prescribed Prose: Bagh-o-Bahar to Ghubar-e-Khatir',
    description: 'Mir Amman: Bagh-o-Bahar; Ghalib: Intikhab-e-Khutoot-e-Ghalib; Muhammad Husain Azad: Nairang-e-Khayal; Premchand: Godan; Rajinder Singh Bedi: Apne Dukh Mujhe De Do; Abul Kalam Azad: Ghubar-e-Khatir.',
    objectives: ['Analyse early prose (Bagh-o-Bahar, Ghalib’s letters, Nairang-e-Khayal)', 'Interpret Godan and Bedi’s story', 'Discuss Ghubar-e-Khatir'],
    segments: [
      ['Early modern prose', 'Mir Amman’s Bagh-o-Bahar (1803, Fort William College) retells the Qissa-e-Chahar Darvesh (four dervishes) in simple, idiomatic Delhi Urdu—a model of early prose. Ghalib’s letters (Khutoot) turned letter writing into conversational art—wit, intimacy and a record of 1857 Delhi. Muhammad Husain Azad’s Nairang-e-Khayal comprises allegorical essays (some adapted from English) personifying ideas, in vivid prose.', ['Four dervishes', 'Simple idiom', 'Ghalib’s letters', 'Allegorical essays'], 'Urdu prose found its natural voice.', 'Ghalib calling letters “half a meeting”.', 'Discuss Ghalib’s contribution to Urdu prose through his letters.'],
      ['Godan and Bedi', 'Premchand’s Godan (1936) follows the peasant Hori, crushed by debt, caste and landlords, longing for a cow—the masterpiece of Urdu–Hindi realism. Rajinder Singh Bedi’s Apne Dukh Mujhe De Do (“Give Me Your Sorrows”) is the title story of Indu, a young bride who offers to take on her husband Madan’s sorrows, and the family she sustains—psychological depth and compassion.', ['Hori’s tragedy', 'Realism', 'Indu’s sacrifice', 'Psychological depth'], 'Realism and compassion in fiction.', 'Indu asking for Madan’s sorrows.', 'Discuss the character of Indu.'],
      ['Ghubar-e-Khatir', 'Maulana Abul Kalam Azad wrote these letters (addressed to Nawab Sadr Yar Jung) from Ahmednagar Fort prison (1942–45). They range over tea, music, birds, religion, philosophy and memory, in an ornate, allusive style rich in Persian and Arabic quotations—a classic of reflective Urdu prose.', ['Prison letters', 'Ahmednagar Fort', 'Ornate style', 'Wide-ranging reflection'], 'Reflection born in prison.', 'Azad’s essay on tea.', 'Discuss the style of Ghubar-e-Khatir.'],
    ],
    terms: [['Qissa', 'Tale'], ['Khutoot', 'Letters'], ['Ghubar-e-Khatir', 'Dust of the mind']],
    facts: ['Bagh-o-Bahar written 1803', 'Godan published 1936', 'Ghubar-e-Khatir written 1942–45'],
    examples: ['Bagh-o-Bahar', 'Ghalib’s letters', 'Ghubar-e-Khatir'],
    quiz: [
      ['Bagh-o-Bahar author:', ['Mir Amman', 'Ghalib', 'Azad', 'Nazir Ahmad'], 0, 'Mir Amman.'],
      ['Nairang-e-Khayal author:', ['Muhammad Husain Azad', 'Abul Kalam Azad', 'Hali', 'Shibli'], 0, 'Muhammad Husain Azad.'],
      ['Ghubar-e-Khatir written in:', ['Ahmednagar Fort', 'Yerwada', 'Naini', 'Cellular Jail'], 0, 'Ahmednagar Fort.'],
    ],
    compare: ['Two prose stylists', ['Ghalib (letters)', 'Abul Kalam Azad'], [['Style', 'Conversational, witty', 'Ornate, allusive'], ['Setting', 'Delhi around 1857', 'Prison 1942–45'], ['Effect', 'Intimacy', 'Reflection']]],
    faqs: [[['reading'], 'Read originals?', 'Essential.'], [['context'], 'Context?', 'Link texts to Fort William, 1857, Progressive and freedom movements.']],
    recap: 'Bagh-o-Bahar set early prose idiom; Ghalib made letters literature; Azad’s allegories modernised the essay; Godan and Bedi’s story mark realism and compassion; Ghubar-e-Khatir is reflective prison prose.',
    related: ['urd-genres-lesson', 'urd-poetry-lesson'],
  },
  {
    id: 'urd-poetry-lesson', topic: 'urd-poetry',
    title: 'Prescribed Poetry: Mir to Akhtarul Iman',
    description: 'Intikhab-e-Kalam-e-Mir (ed. Abdul Haq); Mir Hasan: Sihr-ul-Bayan; Ghalib: Diwan-e-Ghalib; Iqbal: Bal-e-Jibril; Firaq: Gul-e-Naghma; Faiz: Dast-e-Saba; Akhtarul Iman: Bint-e-Lamhat.',
    objectives: ['Analyse Mir, Mir Hasan and Ghalib', 'Interpret Iqbal and Firaq', 'Discuss Faiz and Akhtarul Iman'],
    segments: [
      ['Classical masters', 'Mir Taqi Mir (selection ed. Maulvi Abdul Haq) is the poet of grief and simplicity—personal sorrow, Delhi’s ruin and love in plain, musical idiom. Mir Hasan’s Sihr-ul-Bayan is the finest Urdu masnavi: Prince Benazir and Badr-e-Munir’s love, fairies and adventures, with vivid pictures of Lucknow-era culture. Ghalib’s Diwan combines philosophical depth, wit, doubt and novel imagery—the most quoted Urdu poet.', ['Mir’s grief', 'Sihr-ul-Bayan', 'Ghalib’s depth', 'Ghazal craft'], 'Feeling, narrative and thought.', '“Hazaron khwahishen aisi…”', 'Compare Mir and Ghalib.'],
      ['Iqbal and Firaq', 'Iqbal’s Bal-e-Jibril (1935) contains ghazals and poems like Masjid-e-Qurtuba and Saqi Nama—khudi (selfhood), action, love (ishq) and critique of stagnation. Firaq Gorakhpuri’s Gul-e-Naghma (Jnanpith 1969) blends Indian sensibility and Urdu ghazal—sensuous love, nature and spiritual calm.', ['Khudi', 'Masjid-e-Qurtuba', 'Firaq’s Indian sensibility', 'Love and nature'], 'Philosophy and sensuousness.', 'Masjid-e-Qurtuba on time and art.', 'Discuss the concept of khudi in Bal-e-Jibril.'],
      ['Faiz and Akhtarul Iman', 'Faiz Ahmad Faiz’s Dast-e-Saba (1952), written largely in prison, merges love and revolution through classical imagery (“Subh-e-Azadi” style themes of betrayed freedom). Akhtarul Iman’s Bint-e-Lamhat is a landmark of the modern nazm—time, memory, loss and urban alienation in conversational free verse.', ['Prison poems', 'Love and revolution', 'Modern nazm', 'Time and memory'], 'Progressive and modernist voices.', 'Faiz’s classical images for politics.', 'Discuss Akhtarul Iman as a modern nazm poet.'],
    ],
    terms: [['Khudi', 'Selfhood (Iqbal)'], ['Masnavi', 'Narrative poem in couplets'], ['Nazm', 'Thematic poem']],
    facts: ['Bal-e-Jibril published 1935', 'Firaq won the Jnanpith 1969', 'Dast-e-Saba published 1952'],
    examples: ['Mir’s ghazals', 'Masjid-e-Qurtuba', 'Dast-e-Saba'],
    quiz: [
      ['Sihr-ul-Bayan poet:', ['Mir', 'Mir Hasan', 'Sauda', 'Dard'], 1, 'Mir Hasan.'],
      ['Gul-e-Naghma poet:', ['Faiz', 'Firaq', 'Josh', 'Majaz'], 1, 'Firaq Gorakhpuri.'],
      ['Bint-e-Lamhat poet:', ['Akhtarul Iman', 'N. M. Rashid', 'Miraji', 'Faiz'], 0, 'Akhtarul Iman.'],
    ],
    compare: ['Two moderns', ['Faiz', 'Akhtarul Iman'], [['Movement', 'Progressive', 'Modernist'], ['Form', 'Ghazal and nazm, classical imagery', 'Free-verse nazm'], ['Theme', 'Love and revolution', 'Time, memory, alienation']]],
    faqs: [[['quotations'], 'Quote?', 'Memorise shers for each poet.'], [['context'], 'Context?', 'Link poets to schools and movements.']],
    recap: 'Mir’s grief, Mir Hasan’s masnavi and Ghalib’s depth represent classical Urdu; Iqbal’s khudi and Firaq’s sensuousness mark the 20th century; Faiz and Akhtarul Iman represent progressive and modernist poetry.',
    related: ['urd-prose-lesson', 'urd-genres-lesson'],
  },
]);
