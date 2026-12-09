// Optional subject: Bodo Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-bodo';

export const litBodo = defineOptional({
  id: S, name: 'Bodo Literature', shortName: 'Bodo', accent: 'violet', icon: 'feather',
  tagline: 'History of the Bodo language and literature in Paper I; prescribed texts in Paper II.',
  overview: 'Paper I covers the homeland and family of Bodo, its phonemes and tones, morphology, vocabulary, syntax and scripts, and the history of Bodo literature from folk literature and missionaries to modern genres and translation. Paper II tests critical study of prescribed collections, poems, plays, novels and stories. Answers are written in Bodo (Devanagari script); these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — History of Language and Literature', summary: 'Language structure and literary history.', topics: [
      [`${S}-p1-1`, 'bodo-language', 'History of the Bodo Language', 'Family, phonology, tones, morphology, syntax and scripts.'],
      [`${S}-p1-2`, 'bodo-literary-history', 'History of Bodo Literature', 'Folk literature, missionaries, periods, genres and translation.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Critical study of prescribed works.', topics: [
      [`${S}-p2-1`, 'bodo-texts-a', 'Section A: Early Texts and Collections', 'Khonthai-Methai, Hathorkhi-Hala, Madaram Brahma, Raja Nilambar and Bibar.'],
      [`${S}-p2-2`, 'bodo-texts-b', 'Section B: Modern Texts', 'Novels, poetry, drama and stories of modern Bodo writers.'],
    ] },
  ],
}, [
  {
    id: 'bodo-language-lesson', topic: 'bodo-language',
    title: 'The Bodo Language: Family, Structure and Scripts',
    description: 'Homeland and language family, present status and contact with Assamese; vowel and consonant phonemes and tones; morphology (gender, case, plural, definitives, verbal suffixes); vocabulary; syntax; history of scripts.',
    objectives: ['Place Bodo in the Tibeto-Burman family and describe its status', 'Describe phonemes, tones and morphology', 'Trace the history of scripts used for Bodo'],
    segments: [
      ['Family, homeland and status', 'Bodo belongs to the Bodo–Garo group of Tibeto-Burman (Sino-Tibetan) languages, related to Dimasa, Tiwa, Garo, Kokborok and Rabha. Bodo speakers are concentrated in the Brahmaputra valley, especially the Bodoland Territorial Region of Assam. Bodo was added to the Eighth Schedule by the 92nd Amendment (2003) and is an associate official language in Assam. Long contact with Assamese has led to two-way borrowing and widespread bilingualism.', ['Bodo–Garo group', 'Brahmaputra valley', 'Eighth Schedule 2003', 'Contact with Assamese'], 'A Tibeto-Burman language in an Indo-Aryan neighbourhood.', 'Bodo loans in Assamese place names.', 'Discuss the mutual contact of Bodo and Assamese.'],
      ['Sounds and grammar', 'Bodo has a small vowel system including a high back unrounded vowel (often written w), and a consonant system with fewer aspirated stops than Indo-Aryan. It is a tonal language, with tone distinguishing otherwise identical words; scholars describe two or three tones. Morphology is agglutinative: natural gender is marked lexically, case is shown by suffixes, plurality by suffixes, nouns take classifier-like definitives, and verbs take suffixes for tense, aspect, mood and negation. Syntax is SOV with postpositions; sentences are simple, compound and complex.', ['High back unrounded vowel', 'Tones', 'Agglutinative suffixes', 'SOV order'], 'Bodo builds words by stacking suffixes.', 'Tone changes word meaning.', 'Describe the case system of Bodo.'],
      ['Vocabulary and scripts', 'Vocabulary is native Tibeto-Burman, with loans from Assamese, Bangla, Hindi, Sanskrit and English and new coinages for modern domains. Scripts: missionaries and early scholars used Roman; Assamese/Bengali script was widely used in the early 20th century; after the script movement of the 1970s, the Bodo Sahitya Sabha adopted Devanagari (1975), now the official script. Claims of an ancient Deodhai script are debated.', ['Native and loan words', 'Roman script', 'Assamese script', 'Devanagari from 1975'], 'Script choice was a political and cultural question.', 'The script movement of the 1970s.', 'Trace the history of scripts used for Bodo.'],
    ],
    terms: [['Tibeto-Burman', 'Branch of Sino-Tibetan languages'], ['Agglutinative', 'Adding separable suffixes'], ['Bodo Sahitya Sabha', 'Literary body founded in 1952']],
    facts: ['Bodo was added to the Eighth Schedule in 2003', 'Devanagari adopted in 1975', 'Bodo Sahitya Sabha founded in 1952'],
    examples: ['Tone contrasts', 'Case suffixes', 'Script movement'],
    quiz: [
      ['Bodo belongs to:', ['Indo-Aryan', 'Tibeto-Burman', 'Austroasiatic', 'Dravidian'], 1, 'Tibeto-Burman (Bodo–Garo).'],
      ['Eighth Schedule inclusion:', ['1992', '2003', '2011', '1967'], 1, '2003.'],
      ['Current script:', ['Roman', 'Assamese', 'Devanagari', 'Ol Chiki'], 2, 'Devanagari.'],
    ],
    compare: ['Two languages', ['Bodo', 'Assamese'], [['Family', 'Tibeto-Burman', 'Indo-Aryan'], ['Tone', 'Tonal', 'Non-tonal'], ['Morphology', 'Agglutinative', 'Inflectional with classifiers']]],
    faqs: [[['answer'], 'Answer language?', 'Bodo in Devanagari script.'], [['sources'], 'References?', 'Bodo grammars and Bodo Sahitya Sabha publications.']],
    recap: 'Bodo is a Tibeto-Burman language of Assam in the Eighth Schedule since 2003; it is tonal and agglutinative with SOV order; its vocabulary borrows widely and its script moved from Roman and Assamese to Devanagari.',
    related: ['bodo-literary-history-lesson'],
  },
  {
    id: 'bodo-literary-history-lesson', topic: 'bodo-literary-history',
    title: 'History of Bodo Literature',
    description: 'Bodo folk literature; contribution of missionaries; periodisation; critical analysis of poetry, novel, short story and drama; translation literature.',
    objectives: ['Describe Bodo folk literature and the missionary contribution', 'Periodise Bodo literature', 'Analyse genres and translation'],
    segments: [
      ['Folk literature and missionaries', 'Bodo oral literature includes folk songs, tales, proverbs, riddles and ritual chants of the Kherai and Bathou traditions, and festival songs (Bwisagu). Christian missionaries and colonial scholars documented the language: Sidney Endle wrote a grammar and The Kacharis (1911), and J. D. Anderson compiled Kachari folk tales; missionaries produced primers and Bible translations in Roman script, laying foundations for written Bodo.', ['Folk songs and tales', 'Kherai and Bathou', 'Endle’s The Kacharis', 'Missionary print'], 'Oral tradition and missionaries began written Bodo.', 'Bwisagu songs.', 'Assess the contribution of missionaries to Bodo literature.'],
      ['Periodisation', 'Scholars commonly divide Bodo literature into a missionary period, a period of early printed literature and reform (including Kalicharan Brahma’s Brahma Dharma reform movement, the poetry collection Khonthai-Methai of 1923, and the magazine Bibar of the 1920s), and a modern period after the founding of the Bodo Sahitya Sabha (1952), when Bodo entered schools and genres multiplied. Some schemes add sub-periods named after key journals or writers.', ['Missionary period', 'Bibar era', 'Bodo Sahitya Sabha era', 'Reform and identity'], 'Print and identity movements shaped literature.', 'Khonthai-Methai as an early printed collection.', 'Discuss the periodisation of Bodo literature.'],
      ['Genres and translation', 'Poetry moved from devotional and reformist verse to modern lyric and experimental poetry (Brajendra Kumar Brahma and others). The novel and short story grew after the 1950s, treating rural life, identity, social change and conflict. Drama developed from mythological and historical plays to social drama. Translation from Assamese, Bangla, Hindi, English and Sanskrit enriched vocabulary and forms and continues through Sahitya Akademi programmes.', ['Modern poetry', 'Novel and short story', 'Drama', 'Translation'], 'Genres grew as the language gained institutions.', 'Sahitya Akademi translations into Bodo.', 'Critically analyse modern Bodo poetry.'],
    ],
    terms: [['Kherai', 'Major Bodo religious ritual'], ['Bibar', 'Early Bodo magazine'], ['Bwisagu', 'Bodo spring festival']],
    facts: ['Endle’s The Kacharis published in 1911', 'Khonthai-Methai published in 1923', 'Bodo Sahitya Sabha founded in 1952'],
    examples: ['Folk tales', 'Bibar', 'Translations'],
    quiz: [
      ['Author of The Kacharis:', ['J. D. Anderson', 'Sidney Endle', 'Grierson', 'Hodgson'], 1, 'Sidney Endle.'],
      ['Bodo Sahitya Sabha founded:', ['1925', '1952', '1975', '2003'], 1, '1952.'],
      ['Bodo spring festival:', ['Bihu', 'Bwisagu', 'Kherai', 'Domashi'], 1, 'Bwisagu.'],
    ],
    compare: ['Two periods', ['Early print', 'Modern'], [['Themes', 'Reform, devotion, identity', 'Individual, social, political'], ['Forms', 'Songs, poems, essays', 'Novel, story, drama, modern poetry'], ['Institutions', 'Magazines like Bibar', 'Bodo Sahitya Sabha, schools']]],
    faqs: [[['data'], 'Dates vary?', 'Note that scholars differ on periodisation.'], [['genres'], 'Genre answers?', 'Name representative writers and works.']],
    recap: 'Bodo literature grew from oral folk and ritual traditions; missionaries documented the language; early print, reform movements, Bibar and the Bodo Sahitya Sabha shaped periods; modern poetry, fiction, drama and translation have flourished.',
    related: ['bodo-language-lesson', 'bodo-texts-a-lesson'],
  },
  {
    id: 'bodo-texts-a-lesson', topic: 'bodo-texts-a',
    title: 'Prescribed Texts (Section A): Early Collections and Classics',
    description: 'Khonthai-Methai (ed. Madaram Brahma and Rupnath Brahma); Hathorkhi-Hala (ed. Pramod Chandra Brahma); Boroni Gudi Sibsa Arw Aroz by Madaram Brahma; Raja Nilambar by Dwarendra Nath Basumatary; Bibar (prose section) ed. Satish Chandra Basumatary.',
    objectives: ['Identify each prescribed text with its editor or author', 'Place early Bodo texts in the reform and identity context', 'Prepare critical answers on themes and form'],
    segments: [
      ['Khonthai-Methai and Madaram Brahma', 'Khonthai-Methai, edited by Madaram Brahma and Rupnath Brahma (1923), is regarded as among the earliest printed Bodo collections of poems and songs; it voices social reform, education and community awakening. Madaram Brahma’s Boroni Gudi Sibsa Arw Aroz is a prescribed poem of devotion and prayer for the community’s uplift. Study themes of awakening, reform, nature and devotion, and the simple lyrical style.', ['1923 collection', 'Reformist voice', 'Madaram Brahma', 'Lyrical style'], 'Early poems called the community to awaken.', 'Appeals for education and unity.', 'Evaluate Khonthai-Methai as an early Bodo text.'],
      ['Hathorkhi-Hala and Raja Nilambar', 'Hathorkhi-Hala, edited by Pramod Chandra Brahma, is a prescribed collection; read it for its range of authors and themes. Raja Nilambar by Dwarendra Nath Basumatary is a play drawing on regional history and legend around King Nilambar, using drama to build historical and cultural consciousness.', ['Edited collection', 'Historical drama', 'Legend and identity', 'Dramatic structure'], 'Collections and plays built a literary canon.', 'Historical drama as identity-building.', 'Discuss Raja Nilambar as a historical play.'],
      ['Bibar prose', 'Bibar, associated with Satish Chandra Basumatary, was an early Bodo magazine of the 1920s carrying writing in Bodo alongside other languages; its prose section, as prescribed, shows early Bodo prose on society, education, religion and reform. It is valued for shaping Bodo prose style and public discussion.', ['Early magazine', 'Prose style', 'Social reform', 'Public sphere'], 'Bibar made Bodo prose public.', 'Essays urging education.', 'Assess Bibar’s role in Bodo prose.'],
    ],
    terms: [['Khonthai-Methai', 'Early printed Bodo collection (1923)'], ['Bibar', 'Early Bodo magazine'], ['Historical drama', 'Play based on history or legend']],
    facts: ['Khonthai-Methai published in 1923', 'Bibar associated with Satish Chandra Basumatary', 'Raja Nilambar is a play'],
    examples: ['Khonthai-Methai', 'Raja Nilambar', 'Bibar essays'],
    quiz: [
      ['Khonthai-Methai editors:', ['Madaram and Rupnath Brahma', 'Pramod Chandra Brahma', 'Satish Basumatary', 'Kamal Kumar Brahma'], 0, 'Madaram Brahma and Rupnath Brahma.'],
      ['Raja Nilambar author:', ['Madaram Brahma', 'Dwarendra Nath Basumatary', 'Bihuram Boro', 'Samar Brahma Chaudhury'], 1, 'Dwarendra Nath Basumatary.'],
      ['Hathorkhi-Hala editor:', ['Pramod Chandra Brahma', 'Rupnath Brahma', 'Satish Basumatary', 'Nilkamal Brahma'], 0, 'Pramod Chandra Brahma.'],
    ],
    compare: ['Two texts', ['Khonthai-Methai', 'Raja Nilambar'], [['Form', 'Poems and songs', 'Play'], ['Theme', 'Reform and awakening', 'History and legend'], ['Role', 'Early print canon', 'Historical consciousness']]],
    faqs: [[['reading'], 'Read originals?', 'Essential—these notes give context only.'], [['context'], 'Context?', 'Link texts to reform and identity movements.']],
    recap: 'Khonthai-Methai and Madaram Brahma’s verse express early reform and awakening; Hathorkhi-Hala and Raja Nilambar expand the canon through collection and historical drama; Bibar’s prose shaped early Bodo public writing.',
    related: ['bodo-literary-history-lesson', 'bodo-texts-b-lesson'],
  },
  {
    id: 'bodo-texts-b-lesson', topic: 'bodo-texts-b',
    title: 'Prescribed Texts (Section B): Modern Bodo Writing',
    description: 'Bibi Bithai (Aida Nwi) by Bihuram Boro; Radab by Samar Brahma Chaudhury; Okhrang Gongse Nangou by Brajendra Kumar Brahma; Baisagu Arw Harimu by Laksheswar Brahma; Gwdan Boro by Manoranjan Lahary; Jujaini Or by Chittaranjan Muchahary; Mwihoor by Dharanidhar Wary; Hor Badi Khwmsi by Kamal Kumar Brahma; Jaolia Dewan by Mangal Singh Hozowary; Hagra Guduni Mwi by Nilkamal Brahma.',
    objectives: ['Match each modern text with its author', 'Analyse recurring themes of identity, society, nature and change', 'Write comparative answers across genres'],
    segments: [
      ['Mapping the texts', 'Section B prescribes ten modern works by writers including Bihuram Boro, Samar Brahma Chaudhury, Brajendra Kumar Brahma (a leading modern poet; Okhrang Gongse Nangou is a celebrated poetry collection), Laksheswar Brahma (Baisagu Arw Harimu, on festival and culture), Manoranjan Lahary, Chittaranjan Muchahary, Dharanidhar Wary, Kamal Kumar Brahma, Mangal Singh Hozowary and Nilkamal Brahma. Build a table of title, author, genre and central theme from your own reading.', ['Ten texts', 'Author–title pairs', 'Genres', 'Reading table'], 'Organise texts before analysing them.', 'A title–author–theme chart for revision.', 'Write a critical note on any one prescribed text.'],
      ['Themes', 'Modern Bodo writing engages with Bodo identity and history, rural life and the forest, culture and festivals (Bwisagu), social change, conflict and its human costs, women’s lives, and modern alienation. Poetry experiments with imagery and free verse; fiction moves between realism and symbolism.', ['Identity and history', 'Rural life and nature', 'Conflict and change', 'Experiment in form'], 'Modern texts reflect a community in transition.', 'Festival imagery in poetry.', 'Discuss identity as a theme in modern Bodo literature.'],
      ['Writing critical answers', 'Structure answers with context (author, period, genre), theme, characterisation or imagery, style and language, and significance. Use short quotations in Bodo, compare with other prescribed texts, and connect to Bodo literary history.', ['Context', 'Theme and character', 'Style', 'Significance'], 'Context, text, style, significance.', 'Comparing a poem and a novel on identity.', 'Compare any two prescribed modern texts.'],
    ],
    terms: [['Free verse', 'Poetry without fixed metre'], ['Realism', 'Faithful depiction of everyday life'], ['Symbolism', 'Use of symbols to suggest meaning']],
    facts: ['Section B has ten texts', 'Brajendra Kumar Brahma wrote Okhrang Gongse Nangou', 'Kamal Kumar Brahma wrote Hor Badi Khwmsi'],
    examples: ['Okhrang Gongse Nangou', 'Baisagu Arw Harimu', 'Jaolia Dewan'],
    quiz: [
      ['Okhrang Gongse Nangou:', ['Brajendra Kumar Brahma', 'Bihuram Boro', 'Nilkamal Brahma', 'Dharanidhar Wary'], 0, 'Brajendra Kumar Brahma.'],
      ['Jaolia Dewan:', ['Mangal Singh Hozowary', 'Manoranjan Lahary', 'Kamal Kumar Brahma', 'Laksheswar Brahma'], 0, 'Mangal Singh Hozowary.'],
      ['Mwihoor:', ['Chittaranjan Muchahary', 'Dharanidhar Wary', 'Samar Brahma Chaudhury', 'Bihuram Boro'], 1, 'Dharanidhar Wary.'],
    ],
    compare: ['Two genres', ['Poetry', 'Fiction'], [['Mode', 'Imagery, compression', 'Narrative, character'], ['Theme', 'Identity, nature', 'Society, conflict'], ['Approach', 'Explain images', 'Analyse plot and characters']]],
    faqs: [[['texts'], 'Unfamiliar texts?', 'Read each in the original; these notes do not summarise plots.'], [['revision'], 'Revision?', 'Keep an author–title–theme table.']],
    recap: 'Section B’s ten modern works span poetry, fiction and drama by leading Bodo writers; they explore identity, nature, culture, conflict and change; answers should combine context, theme, style and significance.',
    related: ['bodo-texts-a-lesson', 'bodo-literary-history-lesson'],
  },
]);
