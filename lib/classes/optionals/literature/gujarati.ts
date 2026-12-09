// Optional subject: Gujarati Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-gujarati';

export const litGujarati = defineOptional({
  id: S, name: 'Gujarati Literature', shortName: 'Gujarati', accent: 'sky', icon: 'feather',
  tagline: 'Gujarati language, literary history and forms in Paper I; prescribed texts in Paper II.',
  overview: 'Paper I covers the history and features of Gujarati, its dialects, medieval traditions (Jaina, bhakti, laukik) and modern periods (Sudharak, Pandit, Gandhi, Anu-Gandhi, Adhunik), and literary forms from rasa and akhyan to modern fiction, drama, essay, lyric and criticism. Paper II tests medieval and modern prescribed texts. Answers are written in Gujarati; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language, History and Forms', summary: 'Language and the history of literature and forms.', topics: [
      [`${S}-p1-1`, 'guj-language-history', 'Gujarati Language and Literary History', 'Language history, features, dialects and periods of literature.'],
      [`${S}-p1-2`, 'guj-forms', 'Literary Forms and Criticism', 'Rasa, akhyan, padyavarta, pada, bhavai, modern forms and criticism.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Medieval to modern texts.', topics: [
      [`${S}-p2-1`, 'guj-texts-a', 'Section A: Medieval, Sudharak and Pandit Yug', 'Vasantvilas to Raino Parvat.'],
      [`${S}-p2-2`, 'guj-texts-b', 'Section B: Gandhi, Anu-Gandhi and Adhunik Yug', 'Hind Swaraj to Ashwatthama.'],
    ] },
  ],
}, [
  {
    id: 'guj-language-history-lesson', topic: 'guj-language-history',
    title: 'Gujarati Language and Periods of Literature',
    description: 'History of Gujarati as a New Indo-Aryan language, its phonology, morphology and syntax, major dialects (Surti, Pattani, Charotari, Saurashtri), medieval Jaina, bhakti and laukik traditions and modern periods.',
    objectives: ['Trace the history and features of Gujarati', 'Describe major dialects', 'Outline medieval traditions and modern yugs'],
    segments: [
      ['Language history and features', 'Gujarati developed from Gurjar Apabhramsha (described by Hemachandra in the 12th century) through Old Gujarati or Old Western Rajasthani (shared with Rajasthani, about 12th–15th century) to Middle and Modern Gujarati. Features include three genders, a distinction of murmured (breathy) vowels in some varieties, postpositions, SOV order, ergative agreement in the perfective, and a script derived from Devanagari without the top line. Major dialects include Surti (south Gujarat), Charotari (Kheda region), Pattani (north, around Patan) and Saurashtri/Kathiawadi.', ['Gurjar Apabhramsha', 'Old Western Rajasthani', 'Three genders', 'Dialects'], 'Gujarati shares roots with Rajasthani.', 'Hemachandra’s Siddha-Hema grammar.', 'Trace the history of Gujarati over the last thousand years.'],
      ['Medieval traditions', 'The Jaina tradition produced rasa, phagu and prabandha works (Shalibhadrasuri’s Bharatesvara Bahubali Rasa, 1185). The bhakti tradition includes saguna poets—Narsinh Mehta (the adi kavi, prabhatiyan), Mirabai and Premanand’s akhyans—and nirguna (jnanamargi) poets like Akho and later Pritam and Dhiro. The non-sectarian (laukik) tradition includes padyavarta tales of Shamal, Vasantvilas phagu and folk narratives.', ['Jaina rasa', 'Narsinh Mehta', 'Nirguna Akho', 'Laukik padyavarta'], 'Religion and folk life shaped medieval Gujarati.', 'Narsinh’s Vaishnav jan to tene kahiye.', 'Discuss the bhakti tradition in Gujarati.'],
      ['Modern yugs', 'Sudharak yug (reform era, about 1850–1885): Narmad and Dalpatram, prose, journalism and social reform. Pandit yug (about 1885–1915): learned writers—Govardhanram Tripathi, Manilal Dwivedi, Narsinhrao, Kant, Balwantrai Thakore. Gandhi yug (about 1915–1945): simplicity, realism and nationalism—Gandhi, Meghani, Umashankar Joshi, Sundaram, Munshi. Anu-Gandhi yug (post-1945): aestheticism and lyricism—Rajendra Shah, Niranjan Bhagat. Adhunik yug (from the mid-1950s): modernism and experiment—Suresh Joshi, Labhshankar Thaker, Sitanshu Yashaschandra.', ['Sudharak', 'Pandit', 'Gandhi', 'Anu-Gandhi and Adhunik'], 'Each yug reflects its society.', 'Narmad’s reformist journalism.', 'Compare the Pandit yug and Gandhi yug.'],
    ],
    terms: [['Akhyan', 'Narrative poem on mythological themes'], ['Prabhatiyan', 'Morning devotional songs'], ['Yug', 'Literary period']],
    facts: ['Bharatesvara Bahubali Rasa dated 1185', 'Narsinh Mehta is called adi kavi', 'Adhunik yug began in the 1950s'],
    examples: ['Siddha-Hema', 'Narsinh’s padas', 'Suresh Joshi'],
    quiz: [
      ['Adi kavi of Gujarati:', ['Premanand', 'Narsinh Mehta', 'Akho', 'Narmad'], 1, 'Narsinh Mehta.'],
      ['Dialect of Kheda region:', ['Surti', 'Charotari', 'Pattani', 'Kathiawadi'], 1, 'Charotari.'],
      ['Leading Adhunik figure:', ['Suresh Joshi', 'Dalpatram', 'Govardhanram', 'Meghani'], 0, 'Suresh Joshi.'],
    ],
    compare: ['Two yugs', ['Pandit yug', 'Gandhi yug'], [['Style', 'Learned, Sanskritised', 'Simple, realist'], ['Themes', 'Philosophy, culture', 'Nationalism, village, common people'], ['Figures', 'Govardhanram, Kant', 'Meghani, Umashankar']]],
    faqs: [[['dates'], 'Yug dates?', 'Dates are approximate; justify boundaries.'], [['dialects'], 'Dialects?', 'Give features and examples.']],
    recap: 'Gujarati grew from Gurjar Apabhramsha and Old Western Rajasthani; it has distinctive features and dialects; medieval literature has Jaina, bhakti and laukik streams, and modern literature runs through Sudharak, Pandit, Gandhi, Anu-Gandhi and Adhunik yugs.',
    related: ['guj-forms-lesson'],
  },
  {
    id: 'guj-forms-lesson', topic: 'guj-forms',
    title: 'Literary Forms and Criticism in Gujarati',
    description: 'Medieval narratives (rasa, akhyan, padyavarta) and lyric (pada); folk bhavai; modern novel, short story, drama, essay and lyric; theoretical criticism; recent folk research.',
    objectives: ['Describe medieval and folk forms', 'Trace modern genres', 'Outline Gujarati criticism and folk research'],
    segments: [
      ['Medieval and folk forms', 'Rasa began as Jaina narrative poems for performance; akhyan, perfected by Premanand (17th century), retells Puranic stories with humour, pathos and local colour, sung by the manbhatt with a metal pot; padyavarta (verse tales) by Shamal are secular adventures; the pada is a short devotional lyric (Narsinh, Mira, Dayaram). Bhavai is folk theatre of veshas (sketches), traditionally ascribed to Asait Thakar, mixing music, satire and social comment.', ['Rasa', 'Akhyan and manbhatt', 'Padyavarta', 'Bhavai'], 'Medieval forms were performed, not just read.', 'Premanand’s Sudamacharitra.', 'Discuss the akhyan as a literary form.'],
      ['Modern genres', 'The novel began with Nandshankar Mehta’s Karan Ghelo (1866), developed through Saraswatichandra, Munshi’s historical novels, Meghani, Pannalal Patel, and modernists. The short story grew with Dhumketu, Dhumketu’s successors and modernists like Suresh Joshi. Drama ranges from Ranchhodbhai Udayram and Ramanbhai Nilkanth to modern experimental theatre. The essay (nibandh) grew from Narmad and Kakasaheb Kalelkar to Suresh Joshi’s lalit nibandh; lyric poetry from Narsinhrao and Kant to Rajendra Shah and the modernists.', ['Karan Ghelo 1866', 'Dhumketu’s stories', 'Drama', 'Essay and lyric'], 'Modern forms arrived with print and reform.', 'Dhumketu’s Post Office.', 'Trace the development of the Gujarati short story.'],
      ['Criticism and folk research', 'Gujarati criticism developed through Navalram Pandya, Manilal Dwivedi, Narsinhrao, Balwantrai Thakore, Anandshankar Dhruv, R. V. Pathak, Vishnuprasad Trivedi and Umashankar Joshi, combining Sanskrit poetics and Western theory, and later Suresh Joshi’s formalist and modernist criticism. Folk research, inspired by Meghani’s collections, now studies oral epics, songs, bhavai and community narratives with field methods.', ['Navalram', 'Pathak’s Kavyani Shakti', 'Suresh Joshi', 'Folk research'], 'Criticism links Indian and Western theory.', 'Meghani’s folk collections.', 'Outline the history of theoretical Gujarati criticism.'],
    ],
    terms: [['Manbhatt', 'Akhyan performer playing a metal pot'], ['Vesha', 'Sketch in bhavai'], ['Lalit nibandh', 'Personal essay']],
    facts: ['Karan Ghelo published in 1866', 'Premanand was a 17th-century poet', 'Bhavai is ascribed to Asait Thakar'],
    examples: ['Sudamacharitra', 'Bhavai veshas', 'Dhumketu’s stories'],
    quiz: [
      ['First Gujarati novel:', ['Saraswatichandra', 'Karan Ghelo', 'Patanni Prabhuta', 'Manvini Bhavai'], 1, 'Karan Ghelo.'],
      ['Master of akhyan:', ['Akho', 'Premanand', 'Shamal', 'Narsinh'], 1, 'Premanand.'],
      ['Padyavarta poet:', ['Shamal', 'Bhalan', 'Dayaram', 'Mira'], 0, 'Shamal.'],
    ],
    compare: ['Two narrative forms', ['Akhyan', 'Padyavarta'], [['Source', 'Puranas and epics', 'Folk and invented tales'], ['Tone', 'Devotional with humour', 'Secular adventure'], ['Master', 'Premanand', 'Shamal']]],
    faqs: [[['examples'], 'Examples?', 'Pair each form with a representative work.'], [['criticism'], 'Critics?', 'Navalram, Pathak, Umashankar, Suresh Joshi.']],
    recap: 'Medieval Gujarati forms include rasa, akhyan, padyavarta and pada, with folk bhavai; modern forms—novel, story, drama, essay and lyric—grew from the 19th century; criticism moved from reformist to aesthetic and modernist approaches, alongside folk research.',
    related: ['guj-language-history-lesson', 'guj-texts-a-lesson'],
  },
  {
    id: 'guj-texts-a-lesson', topic: 'guj-texts-a', level: 'Advanced',
    title: 'Prescribed Texts (Section A): Medieval to Pandit Yug',
    description: 'Vasantvilas phagu (anonymous), Kadambari (Bhalan), Sudamacharitra (Premanand), Chandrachandravatini varta (Shamal), Akhegeeta (Akho); Mari Hakikat (Narmad), Farbasvirah (Dalpatram), Saraswatichandra Part 1 (Govardhanram Tripathi), Purvalap (Kant), Raino Parvat (Ramanbhai Nilkanth).',
    objectives: ['Identify each prescribed text, author and form', 'Analyse medieval texts in their traditions', 'Analyse Sudharak and Pandit yug texts'],
    segments: [
      ['Medieval texts', 'Vasantvilas is an anonymous phagu (spring poem) celebrating love and the season, notable for its lyrical beauty. Bhalan, called the father of akhyan, adapted Bana’s Sanskrit Kadambari into Gujarati. Premanand’s Sudamacharitra narrates the poor Brahmin Sudama’s visit to Krishna with humour and pathos. Shamal’s Chandrachandravatini varta is a padyavarta of adventure and romance. Akho’s Akhegeeta is a Vedantic work on non-dual knowledge, while his chhappas satirise hypocrisy.', ['Phagu', 'Bhalan’s adaptation', 'Sudama’s pathos', 'Akho’s Vedanta'], 'Five medieval voices: lyric, adaptation, akhyan, tale and philosophy.', 'Sudama’s gift of rice.', 'Discuss Premanand’s art in Sudamacharitra.'],
      ['Sudharak yug', 'Narmad’s Mari Hakikat is regarded as the first Gujarati autobiography, candidly recording his life and reformist struggles. Dalpatram’s Farbasvirah is an elegy on Alexander Kinloch Forbes, the British officer who helped found the Gujarat Vernacular Society and collaborated with Dalpatram.', ['First autobiography', 'Narmad’s candour', 'Elegy for Forbes', 'Reform era'], 'Reformers wrote their lives and friendships.', 'Forbes and the Gujarat Vernacular Society.', 'Assess Mari Hakikat as autobiography.'],
      ['Pandit yug', 'Govardhanram Tripathi’s Saraswatichandra (Part 1, 1887) is an epic novel of Saraswatichandra and Kumud, exploring tradition and modernity, duty and love, and the ideal society. Kant (Manishankar Ratnaji Bhatt) wrote Purvalap (published 1923), noted for khandakavya such as those on epic themes and refined metre. Ramanbhai Nilkanth’s Raino Parvat is a play on usurpation and justice, reflecting Pandit yug idealism; Nilkanth also wrote the satirical novel Bhadrambhadra.', ['Saraswatichandra', 'Kant’s khandakavya', 'Raino Parvat', 'Idealism'], 'Pandit writers fused learning and art.', 'Kumud’s renunciation and duty.', 'Discuss tradition and modernity in Saraswatichandra.'],
    ],
    terms: [['Phagu', 'Spring poem'], ['Chhappa', 'Six-line satirical verse of Akho'], ['Khandakavya', 'Short narrative poem']],
    facts: ['Saraswatichandra Part 1 published in 1887', 'Purvalap published in 1923', 'Mari Hakikat is the first Gujarati autobiography'],
    examples: ['Sudamacharitra', 'Farbasvirah', 'Saraswatichandra'],
    quiz: [
      ['Father of akhyan:', ['Premanand', 'Bhalan', 'Shamal', 'Akho'], 1, 'Bhalan.'],
      ['Farbasvirah poet:', ['Narmad', 'Dalpatram', 'Kant', 'Nilkanth'], 1, 'Dalpatram.'],
      ['Raino Parvat author:', ['Govardhanram', 'Ramanbhai Nilkanth', 'Narsinhrao', 'Munshi'], 1, 'Ramanbhai Nilkanth.'],
    ],
    compare: ['Two reformers', ['Narmad', 'Dalpatram'], [['Temperament', 'Fiery, rebellious', 'Moderate, witty'], ['Work', 'Mari Hakikat', 'Farbasvirah'], ['Link', 'Journalism, reform', 'Gujarat Vernacular Society']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; quote short lines.'], [['context'], 'Context?', 'Link each text to its tradition or yug.']],
    recap: 'Medieval texts range from Vasantvilas and Bhalan’s Kadambari to Premanand, Shamal and Akho; Narmad’s autobiography and Dalpatram’s elegy represent reform; Saraswatichandra, Purvalap and Raino Parvat represent the Pandit yug.',
    related: ['guj-forms-lesson', 'guj-texts-b-lesson'],
  },
  {
    id: 'guj-texts-b-lesson', topic: 'guj-texts-b',
    title: 'Prescribed Texts (Section B): Gandhi Yug to Adhunik Yug',
    description: 'Hind Swaraj (Gandhi), Patanni Prabhuta (K. M. Munshi), Kavyani Shakti (R. V. Pathak), Saurashtrani Rasdhar Part 1 (Meghani), Manvini Bhavai (Pannalal Patel), Dhvani (Rajendra Shah); Saptapadi (Umashankar Joshi), Janantike (Suresh Joshi), Ashwatthama (Sitanshu Yashaschandra).',
    objectives: ['Identify each prescribed text and author', 'Analyse Gandhi and Anu-Gandhi yug texts', 'Analyse modernist texts'],
    segments: [
      ['Gandhi yug texts', 'Gandhi’s Hind Swaraj (1909), written in Gujarati as a dialogue, critiques modern civilisation and argues for swaraj through self-rule and non-violence. Munshi’s Patanni Prabhuta (1916) is a historical novel of intrigue in Solanki-era Patan. R. V. Pathak’s Kavyani Shakti is a work of literary criticism on the power and nature of poetry. Meghani’s Saurashtrani Rasdhar collects folk tales of valour, love and sacrifice from Saurashtra in vivid prose.', ['Hind Swaraj dialogue', 'Munshi’s Patan', 'Pathak’s criticism', 'Meghani’s folk tales'], 'Gandhi yug joined nation, history and folk life.', 'Hind Swaraj’s reader-editor dialogue.', 'Discuss Hind Swaraj as a critique of modern civilisation.'],
      ['Pannalal Patel and Rajendra Shah', 'Pannalal Patel’s Manvini Bhavai (1947) depicts rural north Gujarat through Kalu and Raju’s love amid famine (chhappaniyo dukal), a classic of regional realism; Patel received the Jnanpith (1985). Rajendra Shah’s Dhvani (1951) is a lyric collection of the Anu-Gandhi yug, rich in music, nature and spiritual feeling; Shah received the Jnanpith (2001).', ['Famine realism', 'Kalu and Raju', 'Lyricism', 'Jnanpith authors'], 'Realism and lyricism after Gandhi.', 'Famine scenes in Manvini Bhavai.', 'Evaluate Manvini Bhavai as a regional novel.'],
      ['Adhunik yug', 'Umashankar Joshi’s Saptapadi is a poetry collection of his later phase, showing reflective modern sensibility (Joshi received the Jnanpith in 1967). Suresh Joshi’s Janantike collects essays (lalit nibandh) in a personal, image-rich modernist style; Joshi led Gujarati modernism. Sitanshu Yashaschandra’s Ashwatthama is a modernist poetry collection using myth and surreal imagery, winning the Sahitya Akademi Award (1987).', ['Umashankar’s later poems', 'Janantike essays', 'Ashwatthama myth', 'Modernism'], 'Modernism turned inward and experimental.', 'Myth reworked in Ashwatthama.', 'Discuss modernism in Gujarati poetry with reference to prescribed texts.'],
    ],
    terms: [['Hind Swaraj', 'Gandhi’s 1909 book on self-rule'], ['Rasdhar', 'Stream of folk narratives'], ['Adhunikta', 'Modernism']],
    facts: ['Hind Swaraj written in 1909', 'Manvini Bhavai published in 1947', 'Umashankar Joshi won the Jnanpith in 1967'],
    examples: ['Hind Swaraj', 'Saurashtrani Rasdhar', 'Ashwatthama'],
    quiz: [
      ['Patanni Prabhuta author:', ['Meghani', 'K. M. Munshi', 'Pannalal Patel', 'Pathak'], 1, 'K. M. Munshi.'],
      ['Dhvani poet:', ['Umashankar Joshi', 'Rajendra Shah', 'Sundaram', 'Niranjan Bhagat'], 1, 'Rajendra Shah.'],
      ['Janantike author:', ['Suresh Joshi', 'Umashankar Joshi', 'Sitanshu', 'Labhshankar Thaker'], 0, 'Suresh Joshi.'],
    ],
    compare: ['Two novels', ['Patanni Prabhuta', 'Manvini Bhavai'], [['Setting', 'Medieval Patan', 'Rural north Gujarat'], ['Mode', 'Historical romance', 'Regional realism'], ['Theme', 'Power and intrigue', 'Love and famine']]],
    faqs: [[['reading'], 'Read originals?', 'Yes—quote lines from poems.'], [['comparison'], 'Comparisons?', 'Compare Gandhi yug and Adhunik texts.']],
    recap: 'Hind Swaraj, Patanni Prabhuta, Kavyani Shakti and Saurashtrani Rasdhar represent the Gandhi yug; Manvini Bhavai and Dhvani the Anu-Gandhi era; Saptapadi, Janantike and Ashwatthama represent modernism.',
    related: ['guj-texts-a-lesson', 'guj-language-history-lesson'],
  },
]);
