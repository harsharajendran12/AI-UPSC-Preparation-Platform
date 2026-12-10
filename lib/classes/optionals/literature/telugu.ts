// Optional subject: Telugu Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-telugu';

export const litTelugu = defineOptional({
  id: S, name: 'Telugu Literature', shortName: 'Telugu', accent: 'sky', icon: 'feather',
  tagline: 'Telugu language and literary history in Paper I; prescribed classical and modern texts in Paper II.',
  overview: 'Paper I covers the place and antiquity of Telugu, its historical changes, spoken and classical forms, influences, modernisation, dialects, syntax and translation, and literary history from pre-Nannaya poetry to modern movements and folk literature. Paper II tests classical texts (Nannaya to Kasula Purushottama Kavi) and modern texts (Gurajada to Rachakonda Viswanatha Sastry). Answers are written in Telugu; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language and Literature', summary: 'Language history; literary history.', topics: [
      [`${S}-p1-1`, 'tel-language', 'The Telugu Language', 'Place, antiquity, changes, spoken vs classical, influences, modernisation, dialects, syntax, translation.'],
      [`${S}-p1-2`, 'tel-literature', 'History of Telugu Literature', 'Pre-Nannaya to modern movements and folk literature.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Classical and modern texts.', topics: [
      [`${S}-p2-1`, 'tel-texts-classical', 'Section A: Classical Texts', 'Nannaya, Tikkana, Srinatha, Pingali Surana, Molla, Kasula Purushottama Kavi.'],
      [`${S}-p2-2`, 'tel-texts-modern', 'Section B: Modern Texts', 'Gurajada to Rachakonda Viswanatha Sastry.'],
    ] },
  ],
}, [
  {
    id: 'tel-language-lesson', topic: 'tel-language',
    title: 'The Telugu Language: Antiquity, Change and Modernisation',
    description: 'Place among Dravidian languages; antiquity; etymology of Telugu, Tenugu and Andhra; changes from Proto-Dravidian to old and modern Telugu; spoken vs classical; influences; modernisation through movements and media; terminology; dialects; syntax; translation.',
    objectives: ['Place Telugu in the Dravidian family and explain its antiquity', 'Trace linguistic change and the spoken–classical debate', 'Explain modernisation, dialects, syntax and translation'],
    segments: [
      ['Place, antiquity and change', 'Telugu is the largest South-Central Dravidian language. Telugu words appear in early Prakrit inscriptions; the earliest full Telugu inscription is generally dated to the late 6th century (Renati Chola period). Etymology: “Telugu” linked to trilinga (three Shiva shrines), “Tenugu” to tene (honey, sweetness), and “Andhra” to a people mentioned in the Aitareya Brahmana. Changes from Proto-Dravidian include metathesis of initial consonant clusters, loss of some alveolars, and Telugu’s characteristic vowel-ending (ajanta) words; from old to modern Telugu, morphology simplified and spoken forms entered writing.', ['South-Central Dravidian', 'Earliest inscriptions', 'Etymologies', 'Phonological change'], 'Telugu is an ancient vowel-ending language.', 'Words ending in -u.', 'Discuss the etymology of Telugu, Tenugu and Andhra.'],
      ['Spoken vs classical; influences; modernisation', 'Classical (grandhika) Telugu, governed by Nannaya-era grammar (Andhra Shabda Chintamani) and Chinnaya Suri’s Bala Vyakaranam, differed from spoken (vyavaharika) Telugu. Gidugu Venkata Ramamurthy led the vyavaharika movement in the early 20th century against Kokkonda Venkataratnam’s grandhika defenders; Gurajada’s Kanyasulkam showed spoken Telugu’s literary power. Influences: Sanskrit and Prakrit (vocabulary and grammar), Persian-Urdu (Qutb Shahi and Nizam administration), English. Media (newspapers, radio, TV) standardised modern Telugu; coining scientific and technical terms through Sanskrit, native roots and loan adaptation is a continuing challenge.', ['Grandhika vs vyavaharika', 'Gidugu Ramamurthy', 'Influences', 'Media and terminology'], 'Spoken Telugu won the battle.', 'Kanyasulkam in spoken idiom.', 'Assess the vyavaharika movement.'],
      ['Dialects, syntax and translation', 'Regional dialects: Coastal Andhra, Rayalaseema, Telangana and Kalinga (north coastal); social variation by caste and class; standardisation favoured coastal varieties, provoking debate. Syntax: SOV; simple, complex and compound sentences; noun and verb predications (Telugu allows verbless equational sentences); nominalisation and relativisation through participles; direct and indirect reporting. Translation faces cultural, social and idiomatic problems; methods range from literal to free; approaches include linguistic and cultural; uses span literature, administration, science and media.', ['Four dialect regions', 'Noun predication', 'Relativisation', 'Translation problems'], 'Variation and translation enrich Telugu.', 'Verbless sentence: “atanu doctor”.', 'Discuss problems of translation into Telugu.'],
    ],
    terms: [['Grandhika', 'Classical literary Telugu'], ['Vyavaharika', 'Spoken standard Telugu'], ['Ajanta', 'Vowel-ending']],
    facts: ['Telugu declared classical in 2008', 'Bala Vyakaranam by Chinnaya Suri', 'Gidugu led the vyavaharika movement'],
    examples: ['Kanyasulkam', 'Telangana dialect', 'Verbless sentences'],
    quiz: [
      ['Leader of spoken Telugu movement:', ['Kokkonda Venkataratnam', 'Gidugu Ramamurthy', 'Chinnaya Suri', 'Veeresalingam'], 1, 'Gidugu Venkata Ramamurthy.'],
      ['Telugu belongs to:', ['South Dravidian', 'South-Central Dravidian', 'Central Dravidian', 'North Dravidian'], 1, 'South-Central Dravidian.'],
      ['Telugu classical status:', ['2004', '2008', '2014', '2005'], 1, '2008.'],
    ],
    compare: ['Two registers', ['Grandhika', 'Vyavaharika'], [['Basis', 'Classical grammar', 'Educated speech'], ['Champion', 'Kokkonda Venkataratnam', 'Gidugu Ramamurthy'], ['Use today', 'Limited', 'Standard in media and writing']]],
    faqs: [[['answer'], 'Answer language?', 'Telugu.'], [['examples'], 'Examples?', 'Use sentences for syntax answers.']],
    recap: 'Telugu is an ancient South-Central Dravidian language whose names and forms evolved; spoken Telugu replaced classical in writing after Gidugu’s movement; it absorbed many influences, modernised through media, and varies across four dialect regions.',
    related: ['tel-literature-classical-lesson'],
  },
  {
    id: 'tel-literature-classical-lesson', topic: 'tel-literature', level: 'Advanced',
    title: 'Classical Telugu Literature: Pre-Nannaya to the Southern School',
    description: 'Pre-Nannaya marga and desi poetry; Nannaya; Saiva poets and forms (dwipada, sataka, ragada, udaharana); Tikkana; Errana and Nachana Somana; Srinatha and Potana; Annamayya, Ramadasu, Tyagaraja; prabandha; the Southern school, women poets, yakshagana, prose and padakavita.',
    objectives: ['Explain early and Kavitraya literature', 'Analyse Saiva, bhakti and prabandha traditions', 'Describe the Southern school and its forms'],
    segments: [
      ['Pre-Nannaya to the Kavitraya', 'Pre-Nannaya poetry included marga (Sanskrit-model) and desi (native) forms in inscriptions and songs. Nannaya (11th century), the Adikavi, began the Andhra Mahabharatam under Rajaraja Narendra, writing Adi, Sabha and part of Aranya parvas with polished style. Tikkana (13th century), the Kavi Brahma, rendered fifteen parvas with dramatic, natakeeya style. Errana (14th century), the Prabandha Parameswara, completed Aranya parva and wrote Harivamsam; Nachana Somana’s Uttara Harivamsam took a new, independent approach.', ['Marga and desi', 'Nannaya', 'Tikkana', 'Errana and Somana'], 'Three poets made the Telugu Mahabharata.', 'Tikkana’s dramatic dialogues.', 'Discuss Tikkana’s place in Telugu literature.'],
      ['Saiva, Srinatha, Potana and bhakti', 'Saiva poets (Palkuriki Somanatha’s Basava Puranam in dwipada; Mallikarjuna Panditaradhya; Nannechoda) introduced native forms: dwipada (couplet), sataka (century of verses with a refrain), ragada and udaharana. Srinatha (15th century) wrote Sringara Naishadham, Kasikhandam and Palnati Veera Charitra, plus witty chatu verses. Bammera Potana’s Andhra Maha Bhagavatam is beloved for devotion and lyricism. Bhakti composers: Tallapaka Annamayya (sankirtanas to Venkateswara), Bhadrachala Ramadasu and Tyagaraja (Carnatic kritis).', ['Dwipada and sataka', 'Srinatha', 'Potana’s Bhagavatam', 'Annamayya and Tyagaraja'], 'Devotion and native forms flourished.', 'Potana’s Gajendra Moksham.', 'Compare Srinatha and Potana.'],
      ['Prabandha and the Southern school', 'Prabandha developed from kavya into ornate, narrative-erotic poems in Krishnadevaraya’s court (Ashtadiggajas; Allasani Peddana’s Manucharitra; Krishnadevaraya’s Amuktamalyada; Pingali Surana’s Kalapurnodayamu). The Southern school at Thanjavur and Madurai Nayak courts (Raghunatha Nayaka, Chemakura Venkatakavi’s Vijaya Vilasam) and women poets (Rangajamma, Muddupalani) fostered yakshagana (dance-drama), prose and padakavita (Kshetrayya’s padams).', ['Ashtadiggajas', 'Manucharitra', 'Southern school', 'Yakshagana and padams'], 'Court culture produced the prabandha.', 'Peddana’s Pravara episode.', 'Discuss the contribution of the Southern school.'],
    ],
    terms: [['Kavitraya', 'Nannaya, Tikkana, Errana'], ['Prabandha', 'Ornate narrative poem'], ['Sataka', 'Hundred-verse poem with refrain']],
    facts: ['Nannaya wrote in the 11th century', 'Ashtadiggajas were in Krishnadevaraya’s court', 'Annamayya composed thousands of sankirtanas'],
    examples: ['Andhra Mahabharatam', 'Manucharitra', 'Vijaya Vilasam'],
    quiz: [
      ['Kavi Brahma:', ['Nannaya', 'Tikkana', 'Errana', 'Srinatha'], 1, 'Tikkana.'],
      ['Basava Puranam in dwipada:', ['Palkuriki Somanatha', 'Nannechoda', 'Potana', 'Srinatha'], 0, 'Palkuriki Somanatha.'],
      ['Vijaya Vilasam:', ['Raghunatha Nayaka', 'Chemakura Venkatakavi', 'Peddana', 'Surana'], 1, 'Chemakura Venkatakavi.'],
    ],
    compare: ['Two poets', ['Srinatha', 'Potana'], [['Patronage', 'Royal courts', 'Refused royal patronage'], ['Mood', 'Worldly, sringara, wit', 'Devotional'], ['Work', 'Kasikhandam', 'Bhagavatam']]],
    faqs: [[['forms'], 'Forms?', 'Define and exemplify dwipada, sataka, ragada, udaharana.'], [['periods'], 'Periods?', 'Know poets and works of each.']],
    recap: 'Telugu literature began with marga and desi forms; the Kavitraya created the Andhra Mahabharatam; Saiva poets introduced native forms; Srinatha and Potana and bhakti composers enriched it; prabandhas and the Southern school produced court poetry, yakshagana and padams.',
    related: ['tel-language-lesson', 'tel-literature-modern-lesson'],
  },
  {
    id: 'tel-literature-modern-lesson', topic: 'tel-literature',
    title: 'Modern Telugu Literature, Movements and Folk Literature',
    description: 'Novel, short story, drama, playlet and poetic forms; reformation, nationalism, neo-classicism, Romanticism, progressive and revolutionary movements; Digambara poets, feminist and Dalit literature; folk literature and performing arts.',
    objectives: ['Trace modern Telugu genres', 'Explain literary movements', 'Describe folk literature and performing arts'],
    segments: [
      ['Modern genres', 'Kandukuri Veeresalingam (reformer) wrote the first Telugu novel Rajasekhara Charitramu (1878) and plays; Gurajada Appa Rao’s Kanyasulkam (1892) is the landmark social play, and his stories pioneered the modern short story. Drama and playlets grew with Dharmavaram Ramakrishnamacharyulu, Kallakuri Narayana Rao and later radio and stage writers. Poetic forms expanded to free verse and new metres (Gurajada’s mutyala saralu).', ['Veeresalingam', 'Kanyasulkam', 'Short story', 'New poetic forms'], 'Reform launched modern Telugu genres.', 'Girisam in Kanyasulkam.', 'Assess Gurajada’s contribution to modern Telugu.'],
      ['Movements', 'Reformation (Veeresalingam, Gurajada); nationalism (Garimella Satyanarayana’s songs); neo-classicism (Viswanatha Satyanarayana; Jnanpith 1970 for Ramayana Kalpavrukshamu); Romanticism or Bhava Kavitvam (Devulapalli Krishna Sastry, Rayaprolu); progressive (Abhyudaya—Sri Sri’s Mahaprasthanam); revolutionary (Virasam, 1970). Digambara Kavulu (1965) shocked with anti-establishment poetry; feminist literature (from the 1980s; Volga) and Dalit literature (Jashuva’s precursors, later Endluri Sudhakar, Kalekuri Prasad) asserted marginal voices.', ['Bhava Kavitvam', 'Abhyudaya', 'Digambara', 'Feminist and Dalit'], 'Movements remade Telugu poetry.', 'Sri Sri’s “Maro prapancham”.', 'Discuss the Digambara poets.'],
      ['Folk literature and performing arts', 'Folk literature divides into songs (work, festival, lullabies, Bathukamma songs), ballads (Palnati Veera Katha, Katamaraju Katha), tales, proverbs and riddles. Performing folk arts include Burrakatha, Harikatha, Oggukatha, Yakshaganam, Tholu Bommalata (leather puppetry), Veedhi Natakam and Chindu Bhagavatam.', ['Songs and ballads', 'Burrakatha', 'Tholu Bommalata', 'Oggukatha'], 'Folk forms are living traditions.', 'Burrakatha’s three-person narration.', 'Describe the main performing folk arts of Telugu.'],
    ],
    terms: [['Bhava Kavitvam', 'Telugu Romanticism'], ['Abhyudaya', 'Progressive movement'], ['Burrakatha', 'Folk narrative performance']],
    facts: ['Rajasekhara Charitramu published 1878', 'Kanyasulkam staged 1892', 'Viswanatha won the Jnanpith 1970'],
    examples: ['Kanyasulkam', 'Mahaprasthanam', 'Burrakatha'],
    quiz: [
      ['First Telugu novel:', ['Kanyasulkam', 'Rajasekhara Charitramu', 'Veyipadagalu', 'Alpajeevi'], 1, 'Rajasekhara Charitramu.'],
      ['Mahaprasthanam poet:', ['Krishna Sastry', 'Sri Sri', 'Jashuva', 'Viswanatha'], 1, 'Sri Sri.'],
      ['Digambara Kavulu emerged in:', ['1945', '1965', '1980', '1990'], 1, '1965.'],
    ],
    compare: ['Two movements', ['Bhava Kavitvam', 'Abhyudaya'], [['Focus', 'Love, beauty, self', 'Society, workers, revolution'], ['Poet', 'Krishna Sastry', 'Sri Sri'], ['Style', 'Lyrical', 'Rhetorical, militant']]],
    faqs: [[['movements'], 'Movements?', 'Give features and representative poets.'], [['folk'], 'Folk forms?', 'Name forms and their features.']],
    recap: 'Veeresalingam and Gurajada launched modern Telugu genres; reform, nationalism, neo-classicism, Romanticism, progressive and revolutionary movements, Digambara, feminist and Dalit writing followed; folk songs, ballads and performing arts remain vibrant.',
    related: ['tel-literature-classical-lesson', 'tel-texts-modern-lesson'],
  },
  {
    id: 'tel-texts-classical-lesson', topic: 'tel-texts-classical',
    title: 'Prescribed Classical Texts',
    description: 'Nannaya: Dushyanta Charitra (Adiparva 4.5–109); Tikkana: Sri Krishna Rayabaramu (Udyogaparva 3.1–144); Srinatha: Gunanidhi Katha (Kasikhandam 4.76–133); Pingali Surana: Sugatri Salinula Katha (Kalapurnodayamu 4.60–142); Molla: Ramayanamu (Balakanda with avatarika); Kasula Purushottama Kavi: Andhra Nayaka Satakamu.',
    objectives: ['Analyse Nannaya and Tikkana passages', 'Interpret Srinatha and Pingali Surana', 'Discuss Molla and Kasula Purushottama Kavi'],
    segments: [
      ['Nannaya and Tikkana', 'Nannaya’s Dushyanta Charitra narrates Dushyanta and Shakuntala; Shakuntala’s eloquent defence of truth in court shows Nannaya’s prasanna katha kalitartha yukti (clarity with depth). Tikkana’s Sri Krishna Rayabaramu presents Krishna’s peace mission to the Kauravas—dramatic dialogues, character revelation and political wisdom.', ['Shakuntala’s defence', 'Nannaya’s clarity', 'Krishna’s embassy', 'Dramatic dialogue'], 'Epic drama in Telugu verse.', 'Shakuntala on truth.', 'Discuss Shakuntala’s character in Nannaya.'],
      ['Srinatha and Pingali Surana', 'Srinatha’s Gunanidhi Katha (Kasikhandam) tells of Gunanidhi, a dissolute Brahmin youth who, by chance acts of devotion, attains merit—vivid realism and Shaiva devotion. Pingali Surana’s Sugatri Salinula Katha (Kalapurnodayamu) is a tale of a devoted couple, Sugatri and Salini, showing Surana’s inventive plotting and psychological insight in a novel-like prabandha.', ['Gunanidhi’s redemption', 'Realism', 'Sugatri and Salini', 'Inventive prabandha'], 'Narrative art in medieval Telugu.', 'Gunanidhi’s accidental devotion.', 'Discuss Pingali Surana’s narrative technique.'],
      ['Molla and Purushottama Kavi', 'Molla (16th century), a potter woman poet, wrote a concise, simple Ramayana; the avatarika explains her humble background and simple style. Kasula Purushottama Kavi’s Andhra Nayaka Satakamu addresses the deity of Srikakulam with ninda-stuti (praise through mock blame) and witty, bold expression.', ['Molla’s simplicity', 'Woman poet', 'Ninda-stuti', 'Sataka wit'], 'Simplicity and wit in devotion.', 'Mock-blaming the deity.', 'Assess Molla as a poet.'],
    ],
    terms: [['Avatarika', 'Introductory section'], ['Ninda-stuti', 'Praise through blame'], ['Rayabaramu', 'Embassy']],
    facts: ['Molla wrote in the 16th century', 'Kalapurnodayamu is by Pingali Surana', 'Kasikhandam is by Srinatha'],
    examples: ['Shakuntala’s court scene', 'Krishna’s embassy', 'Molla Ramayanam'],
    quiz: [
      ['Sri Krishna Rayabaramu poet:', ['Nannaya', 'Tikkana', 'Errana', 'Potana'], 1, 'Tikkana.'],
      ['Gunanidhi Katha is in:', ['Sringara Naishadham', 'Kasikhandam', 'Bhagavatam', 'Manucharitra'], 1, 'Kasikhandam.'],
      ['Andhra Nayaka Satakamu poet:', ['Kasula Purushottama Kavi', 'Molla', 'Vemana', 'Baddena'], 0, 'Kasula Purushottama Kavi.'],
    ],
    compare: ['Two poets', ['Nannaya', 'Molla'], [['Style', 'Sanskritised, dignified', 'Simple, native'], ['Background', 'Court poet', 'Potter woman'], ['Work', 'Mahabharatam', 'Ramayanam']]],
    faqs: [[['verses'], 'Verses?', 'Know the prescribed verse ranges.'], [['quotations'], 'Quote?', 'Memorise key padyams.']],
    recap: 'Nannaya’s Shakuntala and Tikkana’s Krishna embassy show epic drama; Srinatha and Pingali Surana show narrative art; Molla’s simple Ramayana and Purushottama Kavi’s witty sataka show devotional diversity.',
    related: ['tel-literature-classical-lesson', 'tel-texts-modern-lesson'],
  },
  {
    id: 'tel-texts-modern-lesson', topic: 'tel-texts-modern',
    title: 'Prescribed Modern Texts',
    description: 'Gurajada: Animutyalu; Viswanatha: Andhra Prasasti; Krishna Sastry: Krishnapaksham; Sri Sri: Mahaprasthanam; Jashuva: Gabbilam (Part I); C. Narayana Reddy: Karpuravasanta Rayalu; Kanuparti Varalakshmamma: Sarada Lekhalu (Part I); Atreya: N.G.O.; Rachakonda Viswanatha Sastry: Alpajeevi.',
    objectives: ['Analyse modern poetry from Viswanatha to Narayana Reddy', 'Interpret Gurajada’s stories and Varalakshmamma’s letters', 'Discuss Atreya’s play and Alpajeevi'],
    segments: [
      ['Poetry', 'Viswanatha’s Andhra Prasasti celebrates Andhra history and heroes in neo-classical verse. Krishna Sastry’s Krishnapaksham (Bhava Kavitvam) voices romantic longing, sorrow and freedom. Sri Sri’s Mahaprasthanam (1950) is the manifesto of progressive poetry—workers, revolution, “maro prapancham”. Jashuva’s Gabbilam sends a bat as messenger to Shiva, since the untouchable poet cannot enter the temple—a Dalit protest in classical form. C. Narayana Reddy’s Karpuravasanta Rayalu is a lyrical poetic narrative on the Reddy king Kumaragiri and the dancer Lakuma.', ['Andhra Prasasti', 'Krishnapaksham', 'Mahaprasthanam', 'Gabbilam'], 'Modern poetry from pride to protest.', 'The bat as messenger.', 'Discuss Gabbilam as protest poetry.'],
      ['Stories and letters', 'Gurajada’s Animutyalu collects pioneering short stories (e.g., Diddubatu, Mee Peremiti) on reform, women and social hypocrisy in spoken Telugu. Kanuparti Varalakshmamma’s Sarada Lekhalu are letters on women’s education, rights and social reform, written in an intimate epistolary style.', ['Gurajada’s stories', 'Reform themes', 'Sarada Lekhalu', 'Women’s rights'], 'Prose for reform.', 'Diddubatu’s reform message.', 'Discuss the reformist content of Sarada Lekhalu.'],
      ['Drama and novel', 'Atreya’s N.G.O. is a realist play about a non-gazetted officer’s struggles—poverty, corruption and middle-class dilemmas. Rachakonda Viswanatha Sastry’s Alpajeevi (1956) follows the timid clerk Subbaiah through stream-of-consciousness narration—a psychological landmark of the Telugu novel.', ['N.G.O.', 'Middle-class struggle', 'Alpajeevi', 'Stream of consciousness'], 'Modern prose turns realist and psychological.', 'Subbaiah’s anxieties.', 'Discuss narrative technique in Alpajeevi.'],
    ],
    terms: [['Bhava Kavitvam', 'Romantic poetry'], ['N.G.O.', 'Non-gazetted officer'], ['Lekhalu', 'Letters']],
    facts: ['Mahaprasthanam published 1950', 'Alpajeevi published 1956', 'C. Narayana Reddy won the Jnanpith 1988'],
    examples: ['Gabbilam', 'Mahaprasthanam', 'Alpajeevi'],
    quiz: [
      ['Gabbilam poet:', ['Sri Sri', 'Jashuva', 'Viswanatha', 'C. Narayana Reddy'], 1, 'Gurram Jashuva.'],
      ['Alpajeevi protagonist:', ['Girisam', 'Subbaiah', 'Gunanidhi', 'Madhuravani'], 1, 'Subbaiah.'],
      ['N.G.O. playwright:', ['Atreya', 'Gurajada', 'Rachakonda', 'Kanuparti'], 0, 'Acharya Atreya.'],
    ],
    compare: ['Two poets', ['Krishna Sastry', 'Sri Sri'], [['Movement', 'Bhava Kavitvam', 'Abhyudaya'], ['Theme', 'Personal longing', 'Social revolution'], ['Work', 'Krishnapaksham', 'Mahaprasthanam']]],
    faqs: [[['reading'], 'Read originals?', 'Essential.'], [['exclusions'], 'Exclusions?', 'Krishnapaksham excludes Urvasi and Pravasam.']],
    recap: 'Viswanatha, Krishna Sastry, Sri Sri, Jashuva and C. Narayana Reddy span neo-classical, Romantic, progressive, Dalit and lyrical poetry; Gurajada and Varalakshmamma wrote reformist prose; Atreya and Rachakonda brought realism and psychology to drama and the novel.',
    related: ['tel-texts-classical-lesson', 'tel-literature-modern-lesson'],
  },
]);
