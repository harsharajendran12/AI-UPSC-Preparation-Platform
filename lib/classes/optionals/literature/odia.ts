// Optional subject: Odia Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-odia';

export const litOdia = defineOptional({
  id: S, name: 'Odia Literature', shortName: 'Odia', accent: 'brand', icon: 'feather',
  tagline: 'Odia language and literary history in Paper I; prescribed poetry and prose in Paper II.',
  overview: 'Paper I covers the origin of Odia and its contact influences, phonetics, morphology, syntax, semantics, common errors and regional variations, and the history of Odia literature from ancient epics through ornate kavyas and padavalis to modern genres. Paper II tests prescribed ancient, medieval and modern poetry, drama, novels, stories and essays. Answers are written in Odia; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language and Literary History', summary: 'Language history and literature.', topics: [
      [`${S}-p1-1`, 'od-language', 'History of the Odia Language', 'Origin, influences, sounds, grammar, meaning, errors and dialects.'],
      [`${S}-p1-2`, 'od-literary-history', 'History of Odia Literature', 'Backgrounds, epics, kavyas, padavalis, forms and modern trends.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Poetry and prose.', topics: [
      [`${S}-p2-1`, 'od-poetry', 'Section A: Poetry', 'Sarala Das to Ramakanta Rath.'],
      [`${S}-p2-2`, 'od-prose', 'Section B: Drama, Novel, Story and Essay', 'Manoranjan Das to Chandra Sekhar Rath.'],
    ] },
  ],
}, [
  {
    id: 'od-language-lesson', topic: 'od-language',
    title: 'The Odia Language: Origin, Structure and Variation',
    description: 'Origin and development; Austric, Dravidian, Perso-Arabic and English influence; vowels, consonants and sound change; morphology; syntax; semantic change and euphemism; common errors; regional variations and dialects (Bhatri, Desia).',
    objectives: ['Trace the origin of Odia and contact influences', 'Describe phonology, morphology and syntax', 'Explain semantic change, common errors and regional variation'],
    segments: [
      ['Origin and influences', 'Odia is an eastern Indo-Aryan language descended from Magadhi Prakrit and Apabhramsha, closely related to Bangla and Assamese. Early Odia appears in inscriptions (from about the 10th–11th century) and in the Charyapadas. Contact influences: Austric (Munda) vocabulary and possibly some structure; Dravidian (Telugu) words and features; Perso-Arabic administrative and revenue terms from Afghan, Mughal and Maratha rule; and English through colonial education. Odia was declared a classical language in 2014.', ['Magadhan origin', 'Early inscriptions', 'Contact influences', 'Classical status 2014'], 'Odia grew amid many language contacts.', 'Revenue terms like khajana from Persian.', 'Discuss the influence of other languages on Odia.'],
      ['Sounds, grammar and meaning', 'Odia has six oral vowels and retains the inherent vowel “a” word-finally more than Bangla; principles of sound change include assimilation, metathesis, vowel insertion and loss. Morphemes are free, bound, compound and complex; derivational and inflectional affixes form words; nouns inflect for case with suffixes; verbs conjugate for person, number, tense and honorificity. Sentences are simple, compound and complex, transformable (active–passive, affirmative–negative). Semantic change includes expansion, contraction, elevation, degradation and transfer; euphemism softens taboo topics.', ['Vowels and sound change', 'Morphemes and affixes', 'Sentence transformation', 'Semantic change'], 'Structure and meaning evolve.', 'Euphemisms for death.', 'Discuss types of semantic change in Odia.'],
      ['Errors and variation', 'Common errors include confusions of sibilants, n/ṇ, long and short vowels, and misuse of case endings and agreement. Regional variations: Western Odia (Sambalpuri/Kosli), Southern (Ganjami), Northern (Baleswari) and central standard (Cuttack–Puri); tribal-contact dialects include Desia (Koraput) and Bhatri (bordering Chhattisgarh).', ['Spelling errors', 'Grammatical errors', 'Sambalpuri and Ganjami', 'Desia and Bhatri'], 'Correct usage and variation both matter.', 'Sambalpuri’s distinct verb forms.', 'Discuss regional variations of Odia.'],
    ],
    terms: [['Euphemism', 'Mild expression for harsh reality'], ['Morpheme', 'Smallest meaningful unit'], ['Desia', 'Odia dialect of Koraput']],
    facts: ['Odia declared classical in 2014', 'Odia descends from Magadhi Prakrit', 'Sambalpuri is western Odia'],
    examples: ['Persian loans', 'Euphemisms', 'Desia dialect'],
    quiz: [
      ['Odia classical status:', ['2008', '2014', '2004', '2024'], 1, '2014.'],
      ['Western Odia variety:', ['Ganjami', 'Sambalpuri', 'Baleswari', 'Desia'], 1, 'Sambalpuri (Kosli).'],
      ['Koraput dialect:', ['Bhatri', 'Desia', 'Ganjami', 'Baleswari'], 1, 'Desia.'],
    ],
    compare: ['Two influences', ['Dravidian', 'Perso-Arabic'], [['Period', 'Long contact in south', 'Medieval rule'], ['Domain', 'Everyday words, kinship', 'Administration, revenue'], ['Region', 'Southern Odisha', 'Coastal administration']]],
    faqs: [[['answer'], 'Answer language?', 'Odia script.'], [['errors'], 'Common errors?', 'Practise correcting sample sentences.']],
    recap: 'Odia descends from Magadhi Prakrit with Austric, Dravidian, Perso-Arabic and English influences; it has distinctive sounds, affixal morphology and transformable syntax; semantic change, common errors and regional dialects complete the picture.',
    related: ['od-literary-history-lesson'],
  },
  {
    id: 'od-literary-history-lesson', topic: 'od-literary-history',
    title: 'History of Odia Literature',
    description: 'Social, cultural and political backgrounds; ancient epics, ornate kavyas and padavalis; Koili, Chautisa, Poi, Chaupadi and Champu forms; modern trends in poetry, drama, story, novel, essay and criticism.',
    objectives: ['Relate Odia literature to its historical background', 'Describe epics, ornate kavyas, padavalis and traditional forms', 'Trace modern trends'],
    segments: [
      ['Epics, kavyas and padavalis', 'Under the Ganga and Gajapati rulers and the Jagannath cult, Sarala Das (15th century), the Adikabi, composed the Odia Mahabharata in a free, popular style. The Panchasakha poets (16th century)—Jagannath Das (Bhagabata), Balaram Das (Dandi Ramayana), Achyutananda, Ananta and Jasobanta—made Vaishnava texts accessible. The ornate Riti period (17th–18th century) produced Upendra Bhanja’s alamkara-rich kavyas (Baidehisha Bilasa, Lavanyavati) and Dinakrushna Das’s Rasakallola; padavalis and lyric songs flourished with Kabisurya Baladev Ratha, Gopalakrushna and Banamali.', ['Sarala Das', 'Panchasakha', 'Riti kavyas', 'Padavali'], 'From popular epic to ornate kavya.', 'Jagannath Das’s Bhagabata in every village.', 'Discuss the Panchasakha contribution.'],
      ['Traditional forms', 'Koili: poems addressed to a cuckoo (Markanda Das’s Keshaba Koili, a mother’s lament for Krishna). Chautisa: 34 stanzas, each beginning with successive consonants. Poi: addressed poems with a refrain. Chaupadi: four-line lyrical songs, often sung. Champu: in Odia, a song-sequence mixing forms, notably Baladev Ratha’s Kishore Chandrananda Champu.', ['Koili', 'Chautisa', 'Chaupadi', 'Champu'], 'Distinctive Odia forms.', 'Keshaba Koili’s maternal lament.', 'Describe the Chautisa and Koili forms.'],
      ['Modern trends', 'Colonial rule, the Na’anka famine (1866), the language movement and printing produced modern literature: Radhanath Ray (modern poetry), Fakir Mohan Senapati (fiction), Madhusudan Rao and Gangadhar Meher. The Sabuja group (1920s) brought Romanticism; progressive poets (Sachidananda Routray, Jnanpith 1986) and modernists (Ramakanta Rath, Sitakant Mahapatra) followed. Drama moved from mythological to social and absurd (Manoranjan Das, Bijay Mishra); the novel and story were enriched by Gopinath Mohanty (Jnanpith 1973), Surendra Mohanty, Manoj Das and Pratibha Ray; essay and criticism grew with Chittaranjan Das and others.', ['Radhanath and Fakir Mohan', 'Sabuja group', 'Progressive and modernist', 'Drama and fiction'], 'Modern Odia literature grew from reform to modernism.', 'Chha Mana Atha Guntha as social satire.', 'Discuss modern trends in Odia poetry.'],
    ],
    terms: [['Panchasakha', 'Five Vaishnava poet-saints'], ['Chautisa', 'Alphabetical 34-stanza poem'], ['Sabuja', 'Romantic group of the 1920s']],
    facts: ['Sarala Das wrote in the 15th century', 'Gopinath Mohanty won the Jnanpith in 1973', 'Sachidananda Routray won the Jnanpith in 1986'],
    examples: ['Odia Mahabharata', 'Keshaba Koili', 'Sabuja poetry'],
    quiz: [
      ['Adikabi of Odia:', ['Jagannath Das', 'Sarala Das', 'Upendra Bhanja', 'Radhanath Ray'], 1, 'Sarala Das.'],
      ['Keshaba Koili poet:', ['Markanda Das', 'Balaram Das', 'Dinakrushna Das', 'Banamali'], 0, 'Markanda Das.'],
      ['Kishore Chandrananda Champu:', ['Upendra Bhanja', 'Baladev Ratha', 'Gopalakrushna', 'Achyutananda'], 1, 'Kabisurya Baladev Ratha.'],
    ],
    compare: ['Two eras', ['Panchasakha', 'Riti (Bhanja)'], [['Style', 'Simple, devotional', 'Ornate, alamkara-rich'], ['Audience', 'Common people', 'Court and connoisseurs'], ['Work', 'Bhagabata', 'Lavanyavati']]],
    faqs: [[['background'], 'Background?', 'Link periods to dynasties, Jagannath cult and colonial rule.'], [['forms'], 'Forms?', 'Know features and an example of each.']],
    recap: 'Odia literature runs from Sarala Das and the Panchasakha through Bhanja’s ornate kavyas and padavalis, with distinctive forms like Koili, Chautisa, Poi, Chaupadi and Champu, to modern poetry, drama, fiction, essay and criticism.',
    related: ['od-language-lesson', 'od-poetry-lesson'],
  },
  {
    id: 'od-poetry-lesson', topic: 'od-poetry', level: 'Advanced',
    title: 'Prescribed Poetry: Sarala Das to Ramakanta Rath',
    description: 'Shanti Parva (Sarala Das); Bhagabata XI—Jadu Avadhuta Sambada (Jagannath Das); Rasakallola chhandas 16 and 34 (Dinakrushna Das); Lavanyavati chhandas 1–2 (Upendra Bhanja); Chandrabhaga (Radhanath Ray); Jeevan Chita (Mayadhar Mansingh); Kabita 1962 (Sachidananda Routray); Saptama Ritu (Ramakanta Rath).',
    objectives: ['Analyse ancient and medieval prescribed poetry', 'Interpret Radhanath Ray and Mansingh', 'Discuss modernist poetry of Routray and Rath'],
    segments: [
      ['Ancient', 'Sarala Das’s Shanti Parva treats the aftermath of the Kurukshetra war, Bhishma’s counsel and the meaning of dharma and peace, with local colour and popular idiom. Jagannath Das’s Bhagabata (Skandha XI) presents the dialogue between King Yadu and the Avadhuta, who learnt from twenty-four gurus in nature—teaching detachment and wisdom in simple nine-syllable lines.', ['Shanti Parva', 'Popular idiom', 'Yadu–Avadhuta dialogue', 'Twenty-four gurus'], 'Epic wisdom in people’s Odia.', 'Learning from earth, water and bees.', 'Discuss the philosophy of the Yadu–Avadhuta dialogue.'],
      ['Medieval', 'Dinakrushna Das’s Rasakallola (chhandas 16 and 34) is a Krishna kavya famous for every line beginning with “ka”, combining devotion and verbal virtuosity. Upendra Bhanja’s Lavanyavati (chhandas 1–2) is an ornate romance, rich in alamkara, wordplay and erotic description.', ['Rasakallola', '“Ka” lines', 'Lavanyavati', 'Alamkara'], 'Medieval virtuosity in verse.', 'Every line starting with ka.', 'Analyse Upendra Bhanja’s style in Lavanyavati.'],
      ['Modern', 'Radhanath Ray’s Chandrabhaga retells the legend of the Sun god pursuing the maiden Chandrabhaga near Konark, using Western-influenced narrative verse and nature description. Mayadhar Mansingh’s Jeevan Chita is a reflective Romantic poem. Sachidananda Routray’s Kabita 1962 shows modernist urban themes and free verse; Ramakanta Rath’s Saptama Ritu explores death, loneliness and the self in dense modernist imagery.', ['Chandrabhaga legend', 'Mansingh’s Romanticism', 'Routray’s modernism', 'Rath’s Saptama Ritu'], 'From legend to modern anguish.', 'Konark and Chandrabhaga.', 'Discuss modernism in Saptama Ritu.'],
    ],
    terms: [['Chhanda', 'Canto of an Odia kavya'], ['Avadhuta', 'Liberated ascetic'], ['Saptama Ritu', 'Seventh season']],
    facts: ['Rasakallola lines begin with “ka”', 'Chandrabhaga is by Radhanath Ray', 'Saptama Ritu is by Ramakanta Rath'],
    examples: ['Shanti Parva', 'Lavanyavati', 'Chandrabhaga'],
    quiz: [
      ['Rasakallola poet:', ['Upendra Bhanja', 'Dinakrushna Das', 'Baladev Ratha', 'Sarala Das'], 1, 'Dinakrushna Das.'],
      ['Chandrabhaga poet:', ['Radhanath Ray', 'Mansingh', 'Routray', 'Gangadhar Meher'], 0, 'Radhanath Ray.'],
      ['Kabita 1962 poet:', ['Ramakanta Rath', 'Sachidananda Routray', 'Sitakant Mahapatra', 'Mansingh'], 1, 'Sachidananda Routray.'],
    ],
    compare: ['Two medieval poets', ['Dinakrushna Das', 'Upendra Bhanja'], [['Work', 'Rasakallola', 'Lavanyavati'], ['Theme', 'Krishna devotion', 'Secular romance'], ['Virtuosity', '“Ka” alliteration', 'Dense alamkara']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; quote lines.'], [['context'], 'Context?', 'Link poems to their periods.']],
    recap: 'Sarala Das and Jagannath Das bring epic wisdom to the people; Dinakrushna and Upendra Bhanja display medieval virtuosity; Radhanath, Mansingh, Routray and Rath trace Odia poetry from Romantic legend to modernist anguish.',
    related: ['od-literary-history-lesson', 'od-prose-lesson'],
  },
  {
    id: 'od-prose-lesson', topic: 'od-prose',
    title: 'Prescribed Drama, Novels, Stories and Essays',
    description: 'Katha Ghoda (Manoranjan Das); Tata Niranjana (Bijay Mishra); Chha Mana Atha Guntha (Fakir Mohan Senapati); Danapani (Gopinath Mohanty); Marala ra Mrityu (Surendra Mohanty); Laxmira Abhisara (Manoj Das); Taranga O Tadit (Chittaranjan Das, first five essays); Mun Satyadharma Kahuchhi (Chandra Sekhar Rath, first five essays).',
    objectives: ['Analyse prescribed plays', 'Interpret the two novels', 'Discuss prescribed stories and essays'],
    segments: [
      ['Drama', 'Manoranjan Das’s Katha Ghoda (“Wooden Horse”) is a landmark of experimental, absurdist Odia theatre questioning illusion and meaning in modern life. Bijay Mishra’s Tata Niranjana is a modern play on individual and social conflict (study its characters and stagecraft).', ['Katha Ghoda', 'Absurdism', 'Tata Niranjana', 'Modern stagecraft'], 'Odia drama turns experimental.', 'The wooden horse as illusion.', 'Discuss Katha Ghoda as experimental drama.'],
      ['Novels', 'Fakir Mohan Senapati’s Chha Mana Atha Guntha (serialised 1897–99) tells how the greedy zamindar Ramachandra Mangaraj grabs the six-and-a-third acres of the weaver couple Bhagia and Saria—a pioneering realist and satirical novel of colonial rural society with an ironic narrator. Gopinath Mohanty’s Danapani (1955) follows Bali Raut’s ambitious climb in an office through flattery and compromise—a study of middle-class ambition and corruption.', ['Mangaraj’s greed', 'Ironic narrator', 'Bali Raut', 'Ambition and corruption'], 'Two novels of greed and ambition.', 'Saria’s cow Neta.', 'Discuss realism in Chha Mana Atha Guntha.'],
      ['Stories and essays', 'Surendra Mohanty’s Marala ra Mrityu (“Death of a Swan”) is a celebrated story collection with historical and psychological depth. Manoj Das’s Laxmira Abhisara blends fantasy, humour and irony characteristic of his stories. Chittaranjan Das’s Taranga O Tadit (first five essays) shows reflective, humanist prose; Chandra Sekhar Rath’s Mun Satyadharma Kahuchhi (first five essays) offers satirical, thoughtful commentary on society.', ['Surendra Mohanty', 'Manoj Das’s irony', 'Humanist essays', 'Satirical essays'], 'Stories and essays of insight and irony.', 'Manoj Das’s fantasy-tinged tales.', 'Discuss Manoj Das as a story writer.'],
    ],
    terms: [['Absurdism', 'Drama of meaninglessness'], ['Zamindar', 'Landlord'], ['Satire', 'Critical humour']],
    facts: ['Chha Mana Atha Guntha serialised 1897–99', 'Danapani published 1955', 'Fakir Mohan is the father of modern Odia prose'],
    examples: ['Mangaraj', 'Bali Raut', 'Katha Ghoda'],
    quiz: [
      ['Chha Mana Atha Guntha author:', ['Gopinath Mohanty', 'Fakir Mohan Senapati', 'Manoj Das', 'Radhanath Ray'], 1, 'Fakir Mohan Senapati.'],
      ['Danapani protagonist:', ['Mangaraj', 'Bali Raut', 'Bhagia', 'Niranjan'], 1, 'Bali Raut.'],
      ['Katha Ghoda playwright:', ['Bijay Mishra', 'Manoranjan Das', 'Kalicharan Pattnaik', 'Ramashankar Ray'], 1, 'Manoranjan Das.'],
    ],
    compare: ['Two novels', ['Chha Mana Atha Guntha', 'Danapani'], [['Setting', 'Colonial village', 'Modern office'], ['Theme', 'Land grab, exploitation', 'Ambition, corruption'], ['Style', 'Satirical narrator', 'Psychological realism']]],
    faqs: [[['reading'], 'Read originals?', 'Essential.'], [['essays'], 'Essays?', 'Only the first five essays of each are prescribed.']],
    recap: 'Katha Ghoda and Tata Niranjana represent modern Odia drama; Chha Mana Atha Guntha and Danapani are landmark novels of greed and ambition; Surendra Mohanty and Manoj Das’s stories and the essays of Chittaranjan Das and Chandra Sekhar Rath complete the prose.',
    related: ['od-poetry-lesson', 'od-literary-history-lesson'],
  },
]);
