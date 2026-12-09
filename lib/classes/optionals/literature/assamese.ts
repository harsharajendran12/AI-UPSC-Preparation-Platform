// Optional subject: Assamese Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-assamese';

export const litAssamese = defineOptional({
  id: S, name: 'Assamese Literature', shortName: 'Assamese', accent: 'jade', icon: 'feather',
  tagline: 'Assamese language and literary history in Paper I; prescribed texts in Paper II.',
  overview: 'Paper I covers the origin and development of Assamese, its sounds, vocabulary, morphology, dialects and script, followed by literary criticism and the literary history of Assam from the Charyapadas to the post-Independence period. Paper II tests close reading of prescribed Vaishnavite and modern texts. Answers are written in Assamese; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language and Literary History', summary: 'Language history, criticism and periods of literature.', topics: [
      [`${S}-p1-1`, 'as-language', 'History of the Assamese Language', 'Origin, phonology, vocabulary, morphology, dialects and script.'],
      [`${S}-p1-2`, 'as-literary-history', 'Literary Criticism and Literary History', 'Criticism, genres and periods from Charyapada to the present.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Critical study of prescribed works.', topics: [
      [`${S}-p2-1`, 'as-texts-classical', 'Section A: Pre-modern and Vaishnavite Texts', 'Madhava Kandali, Sankaradeva, Madhavadeva, Bhattadeva and the Guru-carit.'],
      [`${S}-p2-2`, 'as-texts-modern', 'Section B: Modern Texts', 'Bezbaroa to Navakanta Barua.'],
    ] },
  ],
}, [
  {
    id: 'as-language-lesson', topic: 'as-language',
    title: 'Origin and Structure of the Assamese Language',
    description: 'Position among Indo-Aryan languages, periods, development of prose, sounds and phonetic changes from Old Indo-Aryan, vocabulary sources, morphology, dialects (Standard colloquial and Kamrupi) and evolution of the script.',
    objectives: ['Place Assamese in the Indo-Aryan family and outline its periods', 'Describe distinctive phonological and morphological features', 'Explain dialects and the evolution of the Assamese script'],
    segments: [
      ['Origin and periods', 'Assamese is the easternmost New Indo-Aryan language, descending through Magadhi Prakrit and Apabhramsha and closely related to Bangla and Odia. Scholars (notably Banikanta Kakati in Assamese: Its Formation and Development, 1941) divide its history into an early period (traces in the Charyapadas and early poets up to about the 16th century), a middle period (17th to early 19th century, when Ahom court chronicles—buranjis—developed prose), and a modern period from the British annexation (1826) and the missionary journal Arunodoi (1846). Prose developed from Bhattadeva’s Katha-Bhagavata and Katha-Gita, through the buranjis, to modern prose standardised by missionaries and later writers.', ['Magadhan group', 'Kakati’s study', 'Early, middle, modern', 'Bhattadeva and buranjis'], 'Assamese grew from eastern Prakrit into a modern standard.', 'Arunodoi (1846) helped shape modern written Assamese.', 'Trace the periods of the Assamese language with features of each.'],
      ['Sounds, vocabulary and morphology', 'Distinctive phonology includes the absence of a dental–retroflex contrast (Assamese has alveolar stops), and the change of Old Indo-Aryan sibilants s, ś, ṣ to a velar fricative /x/. Vocabulary is tatsama, tadbhava and deshi, with loans from Tibeto-Burman (Bodo and others), Tai (Ahom), Persian-Arabic, Portuguese and English. Morphology features enclitic definitives (classifiers such as -jon, -jani, -tu/-ti, -khon, -dal) attached to nouns and numerals, pleonastic suffixes, and verbs conjugated for person and tense, with negation by a prefixed n-.', ['Alveolar stops', 'Velar fricative /x/', 'Loan sources', 'Definitives and negation'], 'Assamese sounds and classifiers set it apart.', 'Tai-Ahom words survive in Assamese vocabulary.', 'Discuss the enclitic definitives of Assamese.'],
      ['Dialects and script', 'Dialects divide broadly into eastern and western groups. The standard colloquial grew from eastern (Sivasagar-area) speech favoured by missionaries; the Kamrupi dialect of western Assam has distinct phonology and morphology and a strong literary tradition in early poets. The script descends from Gupta-era Brahmi through the eastern variety seen in Kamarupa copperplate inscriptions; medieval manuscript styles (such as Garhgaya, Bamuniya and Kaitheli) developed before printing fixed a modern form in the 19th century.', ['Eastern vs western', 'Kamrupi dialect', 'Kamarupa inscriptions', 'Manuscript styles'], 'Speech and script both evolved regionally.', 'Kamrupi features in early Assamese poetry.', 'Trace the evolution of the Assamese script up to the 19th century.'],
    ],
    terms: [['Buranji', 'Ahom court chronicle in prose'], ['Definitive', 'Enclitic classifier attached to nouns'], ['Kamrupi', 'Western Assamese dialect']],
    facts: ['Arunodoi began in 1846', 'Kakati’s study published in 1941', 'Assam was annexed by the British in 1826'],
    examples: ['Buranjis', 'Katha-Bhagavata', 'Kamarupa copperplates'],
    quiz: [
      ['Father of Assamese prose is often called:', ['Sankaradeva', 'Bhattadeva', 'Madhavadeva', 'Bezbaroa'], 1, 'Bhattadeva (Baikunthanath Bhattacharyya).'],
      ['Missionary journal of 1846:', ['Jonaki', 'Arunodoi', 'Bahi', 'Awahon'], 1, 'Arunodoi.'],
      ['Old Indo-Aryan sibilants became in Assamese:', ['Dental s', 'Velar fricative x', 'Retroflex ṣ', 'h only'], 1, 'A velar fricative /x/.'],
    ],
    compare: ['Two dialect groups', ['Standard colloquial', 'Kamrupi'], [['Region', 'Eastern Assam', 'Western Assam'], ['Role', 'Basis of modern standard', 'Strong early literary use'], ['Promoted by', 'Missionaries, print', 'Regional tradition']]],
    faqs: [[['language'], 'Answer language?', 'Answers are written in Assamese script.'], [['sources'], 'Key reference?', 'Banikanta Kakati’s Assamese: Its Formation and Development.']],
    recap: 'Assamese is an eastern Indo-Aryan language with early, middle and modern periods; it has distinctive sounds, definitives and mixed vocabulary; dialects split east and west, and the script evolved from Kamarupa-era Brahmi forms.',
    related: ['as-literary-history-lesson'],
  },
  {
    id: 'as-literary-history-lesson', topic: 'as-literary-history',
    title: 'Literary Criticism and the Periods of Assamese Literature',
    description: 'Principles of criticism up to New Criticism, genres and their development in Assamese, Assamese criticism, and literary periods from the Charyapadas to the post-Independence era with emphasis on the Vaishnavite, Jonaki and post-Independence periods.',
    objectives: ['Outline principles of criticism from classical to New Criticism', 'Describe periods of Assamese literary history', 'Analyse the Vaishnavite, Jonaki and post-Independence periods'],
    segments: [
      ['Criticism and genres', 'Principles of criticism range from Indian poetics (rasa, dhvani, alamkara) and Aristotle’s mimesis and catharsis to Romantic expressive theory, Arnold’s moral criticism, and New Criticism’s close reading of the text as an autonomous whole (Eliot, Richards, Brooks). Genres include epic, lyric, drama, novel, short story, essay and biography. Assamese criticism grew in the 20th century through scholars such as Banikanta Kakati and later critics who combined Indian and Western approaches.', ['Rasa and dhvani', 'Mimesis and catharsis', 'New Criticism', 'Genres'], 'Criticism explains how literature works and means.', 'Kakati’s Purani Asamiya Sahitya as historical criticism.', 'Explain the principles of New Criticism.'],
      ['Early and Vaishnavite periods', 'The Charyapadas (Buddhist mystic songs, roughly 8th–12th century) are claimed as the earliest literary record. Pre-Sankaradeva poets include Hema Saraswati (Prahlada Charita) and Madhava Kandali, whose 14th-century Ramayana is among the earliest Ramayana renderings in a modern Indo-Aryan language. The Vaishnavite period of Sankaradeva (1449–1568) and Madhavadeva created Ankiya Naat (one-act plays), Borgeet (devotional songs), Kirtana Ghosha and Nam Ghosha, and the sattra institutions; Bhattadeva pioneered prose; post-Sankaradeva writing includes charit-puthis (hagiographies) and the Ahom buranjis.', ['Charyapadas', 'Madhava Kandali', 'Sankaradeva and Madhavadeva', 'Buranjis'], 'Vaishnavism made literature the voice of the people.', 'Ankiya Naat performed in sattras and namghars.', 'Assess Sankaradeva’s contribution to Assamese literature.'],
      ['Modern and post-Independence periods', 'British rule and missionaries (Arunodoi, 1846) restored Assamese in schools (1873) after a period when Bangla was imposed. The Jonaki era, named after the magazine Jonaki (1889) started by Assamese students in Calcutta (Chandra Kumar Agarwalla, Lakshminath Bezbaroa, Hemchandra Goswami), brought Romanticism, the short story and the sonnet. The Awahon and Ramdhenu periods followed. Post-Independence writing turned to realism and modernism: Birendra Kumar Bhattacharya (Jnanpith, 1979), Navakanta Barua, Hiren Bhattacharya, Mamoni Raisom Goswami (Indira Goswami, Jnanpith 2000), and others.', ['Arunodoi and school language', 'Jonaki era', 'Awahon and Ramdhenu', 'Post-Independence realism'], 'Jonaki made Assamese literature modern.', 'Bezbaroa’s stories and satire in the Jonaki era.', 'Discuss the significance of the Jonaki period.'],
    ],
    terms: [['Ankiya Naat', 'One-act Vaishnava play of Sankaradeva'], ['Borgeet', 'Devotional songs of the Vaishnava saints'], ['Jonaki', 'Romantic-era magazine of 1889']],
    facts: ['Sankaradeva lived 1449–1568', 'Jonaki began in 1889', 'Assamese restored in schools in 1873'],
    examples: ['Kirtana Ghosha', 'Jonaki magazine', 'Mrityunjay'],
    quiz: [
      ['Jonaki magazine year:', ['1846', '1889', '1929', '1951'], 1, '1889.'],
      ['Prahlada Charita poet:', ['Hema Saraswati', 'Madhava Kandali', 'Ananta Kandali', 'Ram Saraswati'], 0, 'Hema Saraswati.'],
      ['Jnanpith in 1979:', ['Navakanta Barua', 'Birendra Kumar Bhattacharya', 'Mamoni Raisom Goswami', 'Hiren Bhattacharya'], 1, 'Birendra Kumar Bhattacharya.'],
    ],
    compare: ['Two periods', ['Vaishnavite', 'Jonaki'], [['Spirit', 'Devotional, reformist', 'Romantic, individual'], ['Forms', 'Ankiya Naat, Borgeet', 'Lyric, short story, sonnet'], ['Figures', 'Sankaradeva, Madhavadeva', 'Bezbaroa, Agarwalla, Goswami']]],
    faqs: [[['emphasis'], 'Which periods to emphasise?', 'The syllabus stresses Vaishnavite, Jonaki and post-Independence periods.'], [['criticism'], 'Theory?', 'Link Western and Indian criticism with Assamese examples.']],
    recap: 'Criticism ranges from rasa and mimesis to New Criticism; Assamese literature runs from the Charyapadas and Madhava Kandali through Sankaradeva’s Vaishnavite renaissance, buranji prose, the Jonaki Romantic era, to post-Independence realism and modernism.',
    related: ['as-language-lesson', 'as-texts-classical-lesson'],
  },
  {
    id: 'as-texts-classical-lesson', topic: 'as-texts-classical', level: 'Advanced',
    title: 'Prescribed Texts: Kandali, Sankaradeva, Madhavadeva and Bhattadeva',
    description: 'Ramayana (Ayodhya Kanda) by Madhava Kandali; Parijat-Harana and Rasakrida by Sankaradeva; Bargeet and Rajasuya by Madhavadeva; Katha-Bhagavata (Books I and II) by Baikunthanath Bhattacharyya; Gurucarit-Katha (Sankaradeva’s part) edited by Maheswar Neog.',
    objectives: ['Identify each prescribed text, author and form', 'Analyse devotional, literary and dramatic features', 'Prepare critical answers on themes, style and significance'],
    segments: [
      ['Kandali’s Ramayana', 'Madhava Kandali rendered the Ramayana into Assamese in the 14th century under a Barahi ruler. The Ayodhya Kanda covers Rama’s exile. Kandali adapts Valmiki freely, adding local colour and human, realistic portrayal of characters; Sankaradeva later praised him as an earlier poet he could not surpass. Study his narrative style, characterisation of Rama, Sita, Kaikeyi and Dasaratha, and the Assamese setting of the epic.', ['14th-century rendering', 'Ayodhya Kanda', 'Free adaptation', 'Realistic characters'], 'An epic made local.', 'Kandali’s domestic, human portrayal of grief.', 'Evaluate Madhava Kandali as a translator-poet.'],
      ['Sankaradeva and Madhavadeva', 'Parijat-Harana is an Ankiya Naat by Sankaradeva on Krishna bringing the parijata tree from heaven for Satyabhama, combining song, dance, the sutradhara and Brajavali language. Rasakrida, from Kirtana Ghosha, narrates Krishna’s rasa dance with the gopis as devotion (bhakti). Madhavadeva’s Bargeet are devotional songs set to ragas; his Rajasuya is a dramatic work on Yudhishthira’s Rajasuya sacrifice and Krishna’s supremacy. Study Ankiya Naat structure, Brajavali, bhakti themes and musicality.', ['Ankiya Naat structure', 'Brajavali', 'Rasakrida as bhakti', 'Bargeet music'], 'Drama and song as vehicles of devotion.', 'Sutradhara guides the Ankiya Naat performance.', 'Discuss the dramatic technique of Parijat-Harana.'],
      ['Bhattadeva and the Guru-carit', 'Baikunthanath Bhattacharyya (Bhattadeva) rendered the Bhagavata into Assamese prose in Katha-Bhagavata, a landmark of early Indian vernacular prose; study Books I and II for style, clarity and devotional purpose. The Gurucarit-Katha, edited by Maheswar Neog, is a hagiographic biography of the Vaishnava gurus; Sankaradeva’s part presents his life, travels, teachings and the founding of the sattra tradition, valuable both as literature and as social history.', ['Katha-Bhagavata prose', 'Early vernacular prose', 'Gurucarit as hagiography', 'Social history'], 'Prose and biography spread the faith.', 'Neog’s edition as scholarly source.', 'Assess Bhattadeva’s place in Assamese prose.'],
    ],
    terms: [['Brajavali', 'Literary language of Vaishnava songs and plays'], ['Sutradhara', 'Narrator-director in Ankiya Naat'], ['Charit', 'Hagiographic biography']],
    facts: ['Kandali’s Ramayana is 14th century', 'Kirtana Ghosha is Sankaradeva’s major work', 'Neog edited the Gurucarit-Katha'],
    examples: ['Parijat-Harana', 'Bargeet', 'Katha-Bhagavata'],
    quiz: [
      ['Rajasuya is by:', ['Sankaradeva', 'Madhavadeva', 'Bhattadeva', 'Kandali'], 1, 'Madhavadeva.'],
      ['Rasakrida is from:', ['Nam Ghosha', 'Kirtana Ghosha', 'Bhakti Ratnavali', 'Ratnavali'], 1, 'Kirtana Ghosha.'],
      ['Gurucarit-Katha editor:', ['Banikanta Kakati', 'Maheswar Neog', 'Hem Barua', 'Bezbaroa'], 1, 'Maheswar Neog.'],
    ],
    compare: ['Two forms', ['Ankiya Naat', 'Bargeet'], [['Form', 'One-act drama', 'Devotional song'], ['Language', 'Brajavali with prose', 'Brajavali'], ['Function', 'Teaching through performance', 'Devotion through music']]],
    faqs: [[['reading'], 'Read originals?', 'Yes—quote lines in Assamese where possible.'], [['approach'], 'Approach?', 'Cover theme, form, language and significance.']],
    recap: 'Kandali humanised the Ramayana; Sankaradeva’s Ankiya Naat and Kirtana Ghosha and Madhavadeva’s Bargeet and Rajasuya made bhakti literary; Bhattadeva pioneered prose, and the Guru-carit records the saints’ lives.',
    related: ['as-literary-history-lesson', 'as-texts-modern-lesson'],
  },
  {
    id: 'as-texts-modern-lesson', topic: 'as-texts-modern',
    title: 'Prescribed Texts: Bezbaroa to Navakanta Barua',
    description: 'Mor Jeevan Sowaran and Kripabar Barbaruar Kakatar Topola by Lakshminath Bezbaroa; Pratima by Chandra Kumar Agarwalla; Gaonburha by Padmanath Gohain Barua; Manomati by Rajanikanta Bordoloi; Purani Asamiya Sahitya by Banikanta Kakati; Karengar Ligiri by Jyotiprasad Agarwalla; Jeevanar Batat by Bina Barua; Mrityunjoy by Birendrakumar Bhattacharyya; Samrat by Navakanta Barua.',
    objectives: ['Match each modern text with its author and genre', 'Analyse themes of nationalism, satire, romance and social realism', 'Write critical answers comparing texts across periods'],
    segments: [
      ['Jonaki-era texts', 'Lakshminath Bezbaroa’s Mor Jeevan Sowaran is his autobiographical memoir; Kripabar Barbaruar Kakatar Topola collects satirical writings under his pen-name Kripabar Barbarua, mocking social hypocrisy. Chandra Kumar Agarwalla’s Pratima is a poetry collection of the Romantic Jonaki era celebrating beauty and nature. Padmanath Gohain Barua’s Gaonburha is a play built around a village headman, reflecting rural society and humour.', ['Bezbaroa memoir and satire', 'Kripabar Barbarua', 'Agarwalla’s Romantic poems', 'Gohain Barua’s drama'], 'The Jonaki generation shaped modern genres.', 'Satire through the persona of Kripabar.', 'Discuss Bezbaroa as a satirist.'],
      ['Novel, criticism and drama', 'Rajanikanta Bordoloi, the pioneer of the Assamese historical novel, set Manomati against the turmoil of the Burmese invasions of the early 19th century. Banikanta Kakati’s Purani Asamiya Sahitya is a work of literary history and criticism on early Assamese literature. Jyotiprasad Agarwalla’s Karengar Ligiri is a play set in the Ahom royal court, centred on a palace maid and themes of love, power and intrigue; Agarwalla was also a pioneer of Assamese cinema (Joymoti, 1935).', ['Historical novel', 'Burmese invasions', 'Kakati’s criticism', 'Agarwalla’s drama'], 'History and stage in modern Assamese.', 'Joymoti was the first Assamese film.', 'Evaluate Manomati as a historical novel.'],
      ['Realism and modernism', 'Bina Barua (pen-name of Birinchi Kumar Barua) wrote Jeevanar Batat, a realist novel of rural Assamese life. Birendrakumar Bhattacharyya’s Mrityunjoy (Jnanpith-recognised author) depicts the 1942 Quit India movement in Assam, exploring violence, non-violence and sacrifice. Navakanta Barua’s Samrat is a poetry collection marking modernist Assamese verse with irony and experiment.', ['Rural realism', 'Mrityunjoy and 1942', 'Violence vs non-violence', 'Modernist poetry'], 'Post-war writing turned to realism and modernism.', 'Mrityunjoy’s guerrillas debate Gandhian ethics.', 'Discuss the theme of Mrityunjoy.'],
    ],
    terms: [['Kripabar Barbarua', 'Bezbaroa’s satirical persona'], ['Historical novel', 'Fiction set in a recreated past'], ['Modernism', 'Experimental, ironic literary style']],
    facts: ['Joymoti released in 1935', 'Mrityunjoy depicts 1942', 'Bina Barua is Birinchi Kumar Barua'],
    examples: ['Manomati', 'Karengar Ligiri', 'Mrityunjoy'],
    quiz: [
      ['Manomati author:', ['Rajanikanta Bordoloi', 'Bezbaroa', 'Agarwalla', 'Navakanta Barua'], 0, 'Rajanikanta Bordoloi.'],
      ['Karengar Ligiri author:', ['Chandra Kumar Agarwalla', 'Jyotiprasad Agarwalla', 'Padmanath Gohain Barua', 'Bina Barua'], 1, 'Jyotiprasad Agarwalla.'],
      ['Mrityunjoy theme:', ['Burmese invasion', '1942 Quit India movement', 'Ahom court', 'Tea gardens'], 1, 'The 1942 movement.'],
    ],
    compare: ['Two novels', ['Manomati', 'Mrityunjoy'], [['Setting', 'Burmese invasions', '1942 Quit India'], ['Mode', 'Historical romance', 'Political realism'], ['Theme', 'Love amid turmoil', 'Violence, non-violence, sacrifice']]],
    faqs: [[['reading'], 'Read originals?', 'Yes—summaries do not replace the texts.'], [['comparison'], 'Comparative questions?', 'Compare texts across Jonaki and post-Independence eras.']],
    recap: 'Bezbaroa’s memoir and satire, Agarwalla’s poems and Gohain Barua’s play represent the Jonaki era; Bordoloi’s historical novel, Kakati’s criticism and J. P. Agarwalla’s drama follow; Bina Barua, Bhattacharyya and Navakanta Barua bring realism and modernism.',
    related: ['as-texts-classical-lesson', 'as-literary-history-lesson'],
  },
]);
