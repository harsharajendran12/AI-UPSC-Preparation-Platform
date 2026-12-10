// Optional subject: Punjabi Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-punjabi';

export const litPunjabi = defineOptional({
  id: S, name: 'Punjabi Literature', shortName: 'Punjabi', accent: 'saffron', icon: 'feather',
  tagline: 'Punjabi language, script and literary history in Paper I; prescribed texts in Paper II.',
  overview: 'Paper I covers the origin and structure of Punjabi (tones, morphology, syntax), dialects and Gurmukhi, classical and medieval literature, modern trends, folk literature, epic and lyric, drama, novel, short story, influences, essay and criticism. Paper II tests Farid, Guru Nanak, Bulleh Shah and Waris Shah, and modern poets, novelists, essayists, dramatists and critics. Answers are written in Punjabi (Gurmukhi); these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language and Literature', summary: 'Language, script, classical and modern literature.', topics: [
      [`${S}-p1-1`, 'pun-language-classical', 'Language, Dialects, Script and Classical Literature', 'Origin, tones, grammar, dialects, Gurmukhi; Nath, Gurmat, Sufi, Kissa, Var, Janamsakhi.'],
      [`${S}-p1-2`, 'pun-modern', 'Modern Trends, Folk Literature and Genres', 'Poetry trends, folk, epic, lyric, drama, novel, story, essay, criticism.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Medieval and modern texts.', topics: [
      [`${S}-p2-1`, 'pun-texts-a', 'Section A: Farid, Nanak, Bulleh Shah, Waris Shah', 'Bani, kafis and Heer.'],
      [`${S}-p2-2`, 'pun-texts-b', 'Section B: Modern Texts', 'Shah Mohammad to Sant Singh Sekhon.'],
    ] },
  ],
}, [
  {
    id: 'pun-language-lesson', topic: 'pun-language-classical',
    title: 'The Punjabi Language: Origin, Tones, Grammar, Dialects and Gurmukhi',
    description: 'Origin and stages of development; phonology and tones; vowels and consonants; morphology (number-gender, affixes, postpositions, word formation, tatsama/tadbhava); sentence structure; dialects (Pothohari, Majhi, Doabi, Malwai, Paudhi); social variation; Gurmukhi.',
    objectives: ['Trace the origin and stages of Punjabi', 'Explain Punjabi tones, phonology and morphology', 'Describe dialects and the development of Gurmukhi'],
    segments: [
      ['Origin and phonology', 'Punjabi is a New Indo-Aryan language derived through Prakrit and Apabhramsha stages (scholars link it to Shauraseni and north-western Prakrits); stages run from Old Punjabi (Nath and Farid’s verse), through Medieval Punjabi (Guru Granth Sahib, kissas) to Modern Punjabi. Punjabi is a tonal language: high, mid and low tones developed where older voiced aspirates (gh, dh, bh) and h were lost, e.g. ghoṛā pronounced with low tone on k-like onset. It has about ten vowels (including nasalised) and consonants with retroflexion and gemination.', ['Prakrit origin', 'Stages', 'Three tones', 'Vowels and consonants'], 'Tone is Punjabi’s signature.', 'ghoṛā (horse) with low tone.', 'Explain the origin of tones in Punjabi.'],
      ['Morphology and syntax', 'Nouns are masculine or feminine (animate and inanimate) with number and case; prefixes and suffixes form words; postpositions (ne, nū̃, tõ, dā/de/dī, vic) mark relations; vocabulary includes tatsama and tadbhava forms and Persian-Arabic loans. Sentence order is SOV; subject and object are identified through agreement and postpositions, with ergative ne in perfective transitive sentences; noun phrases and verb phrases (with auxiliaries) build clauses.', ['Gender and number', 'Postpositions', 'Tatsama and tadbhava', 'Ergative'], 'Agreement and postpositions structure sentences.', 'Munde ne kitab paṛhī.', 'Discuss the number-gender system in Punjabi.'],
      ['Dialects and Gurmukhi', 'Dialect is a regional variety; idiolect an individual’s speech. Major dialects: Majhi (Amritsar–Lahore, basis of the standard), Doabi (Jalandhar), Malwai (south Punjab), Pothohari (north-west, now Pakistan), Paudhi/Puadhi (east, near Ambala–Ropar), differing in tones, vowels and vocabulary; social stratification also produces variation. Gurmukhi, developed and standardised in the time of Guru Angad (16th century) from Landa and Sharada-derived scripts, has 35 basic letters (painti) and represents Punjabi phonology well, including tone through letter choice; Shahmukhi (Perso-Arabic) is used in Pakistan.', ['Majhi standard', 'Five dialects', 'Guru Angad and Gurmukhi', 'Shahmukhi'], 'Gurmukhi fits Punjabi sounds.', 'Painti akhri: 35 letters.', 'Discuss the suitability of Gurmukhi for Punjabi.'],
    ],
    terms: [['Tone', 'Pitch distinguishing words'], ['Gurmukhi', 'Script of Punjabi in India'], ['Majhi', 'Standard dialect']],
    facts: ['Gurmukhi standardised in Guru Angad’s time', 'Gurmukhi has 35 basic letters', 'Punjabi has three tones'],
    examples: ['Tone pairs', 'Postpositions', 'Majhi and Malwai'],
    quiz: [
      ['Standard dialect:', ['Malwai', 'Majhi', 'Doabi', 'Pothohari'], 1, 'Majhi.'],
      ['Gurmukhi associated with:', ['Guru Nanak', 'Guru Angad', 'Guru Arjan', 'Guru Gobind Singh'], 1, 'Guru Angad.'],
      ['Number of tones:', ['Two', 'Three', 'Four', 'None'], 1, 'Three.'],
    ],
    compare: ['Two scripts', ['Gurmukhi', 'Shahmukhi'], [['Origin', 'Indic (Landa/Sharada)', 'Perso-Arabic'], ['Region', 'India (Punjab)', 'Pakistan'], ['Direction', 'Left to right', 'Right to left']]],
    faqs: [[['answer'], 'Answer script?', 'Gurmukhi.'], [['examples'], 'Examples?', 'Show tones with word pairs.']],
    recap: 'Punjabi developed from Prakrit into a tonal language with gendered nouns, postpositions and SOV order; Majhi is the standard among five dialects; Gurmukhi, standardised by Guru Angad, represents its sounds well.',
    related: ['pun-classical-lesson', 'pun-modern-lesson'],
  },
  {
    id: 'pun-classical-lesson', topic: 'pun-language-classical',
    title: 'Classical and Medieval Punjabi Literature',
    description: 'Nath Jogi literature; medieval Gurmat, Sufi, Kissa and Var literature; Janamsakhis.',
    objectives: ['Describe Nath Jogi literature', 'Analyse Gurmat and Sufi poetry', 'Explain kissa, var and janamsakhi traditions'],
    segments: [
      ['Nath Jogi literature', 'The Nath yogis (Gorakhnath, Charpatnath and others) composed sayings and songs on hatha yoga, renunciation and inner discipline in an early north Indian idiom with Punjabi elements; they influenced later sant and Sikh vocabulary (sunn, nad, jog).', ['Gorakhnath', 'Hatha yoga', 'Early idiom', 'Influence on sants'], 'Yogic verse in early Punjabi.', 'Gorakh’s sayings on discipline.', 'Discuss Nath Jogi literature as the classical background of Punjabi.'],
      ['Gurmat and Sufi poetry', 'Gurmat literature is the bani of the Sikh Gurus compiled in the Adi Granth (1604) by Guru Arjan, including Guru Nanak’s Japji and Asa di Var—nirgun devotion, nam simran, equality and ethical living, set in ragas. Sufi poetry from Sheikh Farid (12th–13th century) to Shah Hussain, Sultan Bahu and Bulleh Shah expresses divine love, critique of orthodoxy and the self’s annihilation in God, in shlokas, dohras and kafis.', ['Adi Granth 1604', 'Guru Nanak', 'Farid', 'Kafi'], 'Two great spiritual streams.', 'Farid’s shlokas in the Guru Granth Sahib.', 'Compare Gurmat and Sufi poetry.'],
      ['Kissa, var and janamsakhi', 'Kissa: verse romances drawn from Persian and folk sources—Damodar’s Heer, Waris Shah’s Heer (1766), Hashim’s Sassi, Qadiryar’s Puran Bhagat. Var: heroic ballads (Najabat’s Var on Nadir Shah) and spiritual vars (Asa di Var). Janamsakhis are prose hagiographies of Guru Nanak (Puratan, Bhai Bala, Meharban traditions)—landmarks of early Punjabi prose.', ['Kissa', 'Var', 'Janamsakhi', 'Early prose'], 'Romance, heroism and hagiography.', 'Heer–Ranjha in Waris Shah.', 'Discuss the kissa tradition in Punjabi.'],
    ],
    terms: [['Bani', 'Sacred compositions of the Gurus'], ['Kafi', 'Sufi lyric with refrain'], ['Janamsakhi', 'Life story of Guru Nanak']],
    facts: ['Adi Granth compiled 1604', 'Waris Shah’s Heer 1766', 'Farid is the earliest major Punjabi poet'],
    examples: ['Japji', 'Heer', 'Puratan Janamsakhi'],
    quiz: [
      ['Adi Granth compiled by:', ['Guru Nanak', 'Guru Arjan', 'Guru Gobind Singh', 'Guru Angad'], 1, 'Guru Arjan Dev.'],
      ['Heer of 1766:', ['Damodar', 'Waris Shah', 'Hashim', 'Qadiryar'], 1, 'Waris Shah.'],
      ['Prose hagiography of Guru Nanak:', ['Var', 'Kissa', 'Janamsakhi', 'Kafi'], 2, 'Janamsakhi.'],
    ],
    compare: ['Two forms', ['Kissa', 'Var'], [['Content', 'Romance', 'Heroic or spiritual'], ['Form', 'Long verse narrative', 'Stanzaic ballad (pauri)'], ['Example', 'Heer', 'Asa di Var, Najabat’s Var']]],
    faqs: [[['context'], 'Context?', 'Link genres to Mughal-era Punjab.'], [['quotations'], 'Quote?', 'Learn key lines from Farid and Nanak.']],
    recap: 'Nath yogis laid the classical background; Gurmat bani and Sufi poetry form twin spiritual streams; kissas, vars and janamsakhis add romance, heroism and early prose.',
    related: ['pun-language-lesson', 'pun-texts-a-lesson'],
  },
  {
    id: 'pun-modern-lesson', topic: 'pun-modern', level: 'Advanced',
    title: 'Modern Punjabi Literature: Trends, Folk Forms and Genres',
    description: 'Mystic, romantic, progressive and neo-mystic poetry; experimentalists, aesthetes and neo-progressives; folk literature; epic and lyric; drama, novel and short story; Sanskrit, Persian and Western influences; essay and criticism.',
    objectives: ['Trace modern poetic trends', 'Describe folk literature, epic and lyric', 'Outline drama, fiction, essay and criticism'],
    segments: [
      ['Poetry trends', 'Mystic: Bhai Vir Singh (Rana Surat Singh), Puran Singh (free verse, Khule Maidan). Romantic and progressive: Mohan Singh, Amrita Pritam (Ajj Aakhan Waris Shah Nu on Partition), Bawa Balwant; neo-mystic: Pritam Singh Safeer, J. S. Neki. Experimentalists: Jasbir Singh Ahluwalia, Ravinder Ravi, Ajaib Kamal. Aesthetes: Harbhajan Singh, Tara Singh. Neo-progressives (Naxalite-era): Pash, Jagtar, Surjit Patar.', ['Vir Singh and Puran Singh', 'Amrita Pritam', 'Experimentalists', 'Pash and Patar'], 'From mysticism to revolution.', 'Pash’s “Sab ton khatarnak.”', 'Discuss the neo-progressive trend.'],
      ['Folk, epic and lyric', 'Folk literature: songs (boliyan, tappe, suhag, ghoriyan, alahniyan), tales, riddles (bujharatan) and proverbs (akhan). Epic: Vir Singh’s Rana Surat Singh, Avtar Singh Azad and Mohan Singh’s epic works. Lyric: from the Gurus and Sufis to modern lyricists Mohan Singh, Amrita Pritam, Shiv Kumar Batalvi (Loona, Sahitya Akademi Award 1967) and Harbhajan Singh.', ['Boliyan and tappe', 'Riddles and proverbs', 'Epic', 'Shiv Kumar Batalvi'], 'Folk and lyric are Punjabi’s heart.', 'Shiv Kumar’s songs of separation.', 'Discuss Shiv Kumar Batalvi as a lyricist.'],
      ['Drama, fiction, essay and criticism', 'Drama: I. C. Nanda (father of Punjabi drama), Harcharan Singh, Balwant Gargi, S. S. Sekhon, Charan Das Sidhu. Novel: Vir Singh (Sundari, 1898), Nanak Singh, Jaswant Singh Kanwal, K. S. Duggal, Sukhbir, Gurdial Singh (Marhi da Deeva; Jnanpith 1999), Dalip Kaur Tiwana, Swaran Chandan. Short story: Sujan Singh, Kulwant Singh Virk, Prem Parkash, Waryam Sandhu. Influences: Sanskrit, Persian and Western traditions. Essay: Puran Singh, Teja Singh, Gurbaksh Singh Preetlari. Criticism: S. S. Sekhon, Attar Singh, Kishan Singh, Harbhajan Singh, Najam Hussain Syed.', ['Nanda and Gargi', 'Novelists', 'Story writers', 'Essayists and critics'], 'Modern prose genres matured after 1900.', 'Gurdial Singh’s rural Dalit protagonists.', 'Trace the development of the Punjabi novel.'],
    ],
    terms: [['Boliyan', 'Short folk verses sung in dance'], ['Neo-progressive', 'Revolutionary poetry of the 1970s'], ['Preetlari', 'Gurbaksh Singh’s magazine and movement']],
    facts: ['Sundari published 1898', 'Gurdial Singh won the Jnanpith 1999', 'Amrita Pritam wrote on Partition'],
    examples: ['Ajj Aakhan Waris Shah Nu', 'Boliyan', 'Marhi da Deeva'],
    quiz: [
      ['Father of Punjabi drama:', ['Balwant Gargi', 'I. C. Nanda', 'Harcharan Singh', 'Sekhon'], 1, 'I. C. Nanda.'],
      ['First Punjabi novel often cited:', ['Chitta Lahu', 'Sundari', 'Pavittar Papi', 'Marhi da Deeva'], 1, 'Sundari by Bhai Vir Singh.'],
      ['Neo-progressive poet:', ['Mohan Singh', 'Pash', 'Vir Singh', 'Puran Singh'], 1, 'Pash.'],
    ],
    compare: ['Two poets', ['Amrita Pritam', 'Pash'], [['Trend', 'Romantic-progressive', 'Neo-progressive'], ['Themes', 'Love, Partition, women', 'Revolution, injustice'], ['Tone', 'Lyrical', 'Militant']]],
    faqs: [[['names'], 'Many names?', 'Pair each writer with one key work.'], [['folk'], 'Folk forms?', 'Know types and examples.']],
    recap: 'Modern Punjabi poetry moved from mysticism and romanticism to progressive, experimental, aesthetic and neo-progressive trends; folk, epic and lyric traditions thrive; drama, novel, story, essay and criticism developed under Sanskrit, Persian and Western influences.',
    related: ['pun-classical-lesson', 'pun-texts-b-lesson'],
  },
  {
    id: 'pun-texts-a-lesson', topic: 'pun-texts-a',
    title: 'Prescribed Texts: Farid, Guru Nanak, Bulleh Shah and Waris Shah',
    description: 'Sheikh Farid’s bani in the Adi Granth; Guru Nanak’s Japji, Barah Maha and Asa di Var; Bulleh Shah’s kafis; Waris Shah’s Heer.',
    objectives: ['Analyse Farid’s and Guru Nanak’s bani', 'Interpret Bulleh Shah’s kafis', 'Discuss Waris Shah’s Heer'],
    segments: [
      ['Farid and Guru Nanak', 'Farid’s bani (shlokas and shabads in the Adi Granth) meditates on death, transience, humility and longing for God in stark, earthy images. Guru Nanak’s Japji (opening with the Mul Mantar, 38 pauris) presents God as one, truth, creator, and the path of nam, hukam and grace through spiritual stages (khands). Barah Maha (in raga Tukhari) maps the soul-bride’s longing through twelve months; Asa di Var critiques ritualism and caste and teaches truthful living.', ['Farid on death', 'Mul Mantar', 'Barah Maha', 'Asa di Var'], 'Devotion, ethics and longing.', 'Japji’s five khands.', 'Discuss the philosophy of Japji.'],
      ['Bulleh Shah', 'Bulleh Shah (18th century) wrote kafis of ecstatic Sufi love, defying mullahs and pandits, celebrating the guru (Shah Inayat) and the oneness of all beings (“Bulleya ki jaana main kaun”). His language is simple, musical and subversive.', ['Kafi', 'Defiance of orthodoxy', 'Guru love', 'Identity question'], 'Love beyond religion.', '“Bulleya ki jaana main kaun.”', 'Discuss mysticism in Bulleh Shah’s kafis.'],
      ['Waris Shah’s Heer', 'Waris Shah’s Heer (1766) tells of Heer and Ranjha’s love, opposition by Heer’s family and the Kaido, her forced marriage, Ranjha as jogi, and their tragic end. It is a panorama of 18th-century Punjabi society, rich in proverbs, satire and Sufi allegory, and is considered the masterpiece of Punjabi kissa.', ['Heer–Ranjha', 'Kaido', 'Social panorama', 'Sufi allegory'], 'Love story as social epic.', 'Ranjha becoming a jogi.', 'Discuss Heer as a mirror of Punjabi society.'],
    ],
    terms: [['Mul Mantar', 'Opening creed of Japji'], ['Hukam', 'Divine order'], ['Kissa', 'Verse romance']],
    facts: ['Japji has 38 pauris', 'Heer composed 1766', 'Barah Maha is in raga Tukhari'],
    examples: ['Japji', '“Ki jaana main kaun”', 'Heer'],
    quiz: [
      ['Japji’s pauris:', ['24', '38', '40', '12'], 1, '38.'],
      ['Bulleh Shah’s guru:', ['Shah Inayat', 'Farid', 'Shah Hussain', 'Sultan Bahu'], 0, 'Shah Inayat.'],
      ['Villain in Heer:', ['Kaido', 'Ranjha', 'Saida', 'Balnath'], 0, 'Kaido.'],
    ],
    compare: ['Two mystics', ['Farid', 'Bulleh Shah'], [['Era', '12th–13th century', '18th century'], ['Tone', 'Austere, death-aware', 'Ecstatic, defiant'], ['Form', 'Shloka', 'Kafi']]],
    faqs: [[['quotations'], 'Quote?', 'Memorise lines in Gurmukhi.'], [['context'], 'Context?', 'Link texts to Sufi and Sikh traditions.']],
    recap: 'Farid’s austere shlokas and Guru Nanak’s Japji, Barah Maha and Asa di Var express devotion and ethics; Bulleh Shah’s kafis defy orthodoxy in love; Waris Shah’s Heer is the masterpiece of the Punjabi kissa.',
    related: ['pun-classical-lesson', 'pun-texts-b-lesson'],
  },
  {
    id: 'pun-texts-b-lesson', topic: 'pun-texts-b',
    title: 'Prescribed Modern Texts: Shah Mohammad to Sant Singh Sekhon',
    description: 'Shah Mohammad’s Jangnama; Dhani Ram Chatrik’s Chandan Vari, Sufi Khana, Nawan Jahan; Nanak Singh’s Chitta Lahu, Pavittar Papi, Ik Mian Do Talwaran; Gurbaksh Singh’s essays; Balraj Sahni’s travelogues; Balwant Gargi’s plays; Sant Singh Sekhon’s criticism.',
    objectives: ['Analyse Shah Mohammad and Chatrik', 'Interpret Nanak Singh’s novels and Gurbaksh Singh’s essays', 'Discuss Sahni’s travelogues, Gargi’s plays and Sekhon’s criticism'],
    segments: [
      ['Poetry', 'Shah Mohammad’s Jangnama (Jang Singhan te Firangian) is a var-style account of the First Anglo-Sikh War (1845–46), lamenting the fall of Ranjit Singh’s kingdom through internal betrayal. Dhani Ram Chatrik, a pioneer of modern Punjabi poetry, wrote Chandan Vari, Sufi Khana and Nawan Jahan—celebrations of Punjabi rural life, nature and fairs, with humane and progressive touches.', ['Jangnama', 'Anglo-Sikh War', 'Chatrik’s rural Punjab', 'Modern poetry'], 'History and countryside in verse.', 'Chatrik’s fairs and fields.', 'Discuss Shah Mohammad’s Jangnama as a historical poem.'],
      ['Novels and essays', 'Nanak Singh’s Chitta Lahu (1932) exposes social hypocrisy and the exploitation of women; Pavittar Papi (1942) tells of Kedar’s guilt and selfless love; Ik Mian Do Talwaran (Sahitya Akademi Award) is set against the Ghadar movement. Gurbaksh Singh Preetlari’s essays (Zindagi di Ras, Nawan Shivala, Merian Abhul Yadan) preach a life of love, freedom and rationality in lucid prose.', ['Chitta Lahu', 'Pavittar Papi', 'Ghadar novel', 'Preetlari essays'], 'Reformist fiction and life-affirming essays.', 'Kedar’s sacrifice in Pavittar Papi.', 'Discuss Nanak Singh as a social reformer novelist.'],
      ['Travelogue, drama and criticism', 'Balraj Sahni’s Mera Roosi Safarnama and Mera Pakistani Safarnama record his travels to the Soviet Union and Pakistan with humanism and humour. Balwant Gargi’s plays—Loha Kutt (1944, a blacksmith’s family, passion and rebellion), Dhuni di Agg and Sultan Razia—brought realism and modern stagecraft. Sant Singh Sekhon’s Sahityarth, Parsidh Punjabi Kavi and Punjabi Kav Shiromani apply Marxist and historical criticism to Punjabi literature.', ['Sahni’s travelogues', 'Loha Kutt', 'Sultan Razia', 'Sekhon’s criticism'], 'Modern prose broadens Punjabi letters.', 'Sahni’s view of Pakistan after Partition.', 'Discuss Balwant Gargi’s contribution to Punjabi drama.'],
    ],
    terms: [['Jangnama', 'War poem'], ['Safarnama', 'Travelogue'], ['Preetlari', 'Love-and-freedom movement']],
    facts: ['First Anglo-Sikh War 1845–46', 'Chitta Lahu published 1932', 'Loha Kutt written 1944'],
    examples: ['Jangnama', 'Pavittar Papi', 'Loha Kutt'],
    quiz: [
      ['Jangnama poet:', ['Waris Shah', 'Shah Mohammad', 'Chatrik', 'Najabat'], 1, 'Shah Mohammad.'],
      ['Pavittar Papi novelist:', ['Nanak Singh', 'Gurdial Singh', 'Kanwal', 'Duggal'], 0, 'Nanak Singh.'],
      ['Loha Kutt playwright:', ['I. C. Nanda', 'Balwant Gargi', 'Sekhon', 'Harcharan Singh'], 1, 'Balwant Gargi.'],
    ],
    compare: ['Two prose writers', ['Gurbaksh Singh', 'Balraj Sahni'], [['Genre', 'Essay', 'Travelogue'], ['Tone', 'Idealistic, persuasive', 'Humane, humorous'], ['Theme', 'Love and freedom', 'Encounters across borders']]],
    faqs: [[['reading'], 'Read originals?', 'Essential.'], [['context'], 'Context?', 'Link texts to Punjab’s history and reform.']],
    recap: 'Shah Mohammad and Chatrik represent historical and rural poetry; Nanak Singh’s novels and Gurbaksh Singh’s essays promote reform; Balraj Sahni’s travelogues, Balwant Gargi’s plays and Sekhon’s criticism represent modern Punjabi prose.',
    related: ['pun-texts-a-lesson', 'pun-modern-lesson'],
  },
]);
