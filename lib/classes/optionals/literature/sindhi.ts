// Optional subject: Sindhi Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-sindhi';

export const litSindhi = defineOptional({
  id: S, name: 'Sindhi Literature', shortName: 'Sindhi', accent: 'rose', icon: 'feather',
  tagline: 'Sindhi language and literary history in Paper I; prescribed poetry, drama and prose in Paper II.',
  overview: 'Paper I covers the origin, features, dialects, vocabulary and scripts of Sindhi and its post-Partition changes in India, and Sindhi literature from the early medieval period through the late medieval and Renaissance periods to modern genres. Paper II requires reference to context and critical appreciation of prescribed poetry, drama, novels, stories, essays, criticism, autobiography and biography. Answers are written in Sindhi (Arabic or Devanagari script); these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language and Literary History', summary: 'Language and literature through the ages.', topics: [
      [`${S}-p1-1`, 'snd-language', 'The Sindhi Language', 'Origin theories, features, dialects, vocabulary, scripts and post-Partition change.'],
      [`${S}-p1-2`, 'snd-literary-history', 'Sindhi Literature through the Ages', 'Early medieval to modern period.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Poetry and drama; prose.', topics: [
      [`${S}-p2-1`, 'snd-poetry-drama', 'Section A: Poetry and Drama', 'Shah, Sachal, Sami, Bewas, Narayan Shyam; one-act and full-length plays.'],
      [`${S}-p2-2`, 'snd-prose', 'Section B: Prose', 'Novels, stories, essays, criticism, autobiography and biography.'],
    ] },
  ],
}, [
  {
    id: 'snd-language-lesson', topic: 'snd-language',
    title: 'The Sindhi Language: Origin, Features, Dialects and Scripts',
    description: 'Scholars’ views on origin; phonology, morphology and syntax; dialects; vocabulary growth before and after Partition; writing systems; post-Partition change in India.',
    objectives: ['Evaluate theories of the origin of Sindhi', 'Describe linguistic features and dialects', 'Explain scripts and post-Partition changes'],
    segments: [
      ['Origin and features', 'Sindhi is a north-western New Indo-Aryan language. Grierson derived it from the Vrachada Apabhramsha; others trace it to Sanskrit or older Prakrits, and some scholars propose pre-Aryan or Dravidian substrata. Distinctive features: implosive consonants (ɓ, ɗ, ʄ, ɠ), words ending in vowels, gender and number in nouns and adjectives, pronominal suffixes on verbs and nouns, and SOV order with postpositions.', ['Vrachada Apabhramsha', 'Implosives', 'Vowel-final words', 'Pronominal suffixes'], 'Sindhi has unique implosive sounds.', 'Implosive ɓ in common words.', 'Discuss theories on the origin of Sindhi.'],
      ['Dialects and vocabulary', 'Major dialects: Siroli or Siraiki (north), Vicholi (central, the standard), Lari (south), Thari or Thareli (Thar desert), Lasi (Las Bela) and Kachchhi (Kutch). Vocabulary grew from Sanskrit and Prakrit roots, with heavy Persian and Arabic influence in the medieval period and English in the colonial period; after Partition, Indian Sindhi absorbed Hindi, Gujarati and Marathi words.', ['Vicholi standard', 'Lari and Siroli', 'Kachchhi', 'Layered vocabulary'], 'Dialects and vocabulary reflect history.', 'Hindi loans in Indian Sindhi.', 'Describe the major dialects of Sindhi.'],
      ['Scripts and post-Partition change', 'Sindhi has been written in Khudabadi and other Landa-derived trade scripts (Hatvaniki), Gurmukhi and Devanagari; the British standardised an Arabic-based Sindhi script with 52 letters (1853). In India after 1947, Sindhis were dispersed, Devanagari was promoted alongside Arabic-Sindhi (both recognised), and Sindhi was added to the Eighth Schedule (1967). Dispersal, schooling in other languages and urban life changed its structure and vocabulary, raising concerns about intergenerational transmission.', ['Khudabadi and Landa', 'Arabic-Sindhi 1853', 'Devanagari in India', 'Eighth Schedule 1967'], 'Partition reshaped Sindhi in India.', 'Script debate among Indian Sindhis.', 'Discuss changes in Sindhi in India after Partition.'],
    ],
    terms: [['Implosive', 'Consonant produced with inward airflow'], ['Vicholi', 'Central standard dialect'], ['Khudabadi', 'Traditional trade script']],
    facts: ['Arabic-Sindhi script standardised 1853', 'Sindhi entered the Eighth Schedule 1967', 'Sindhi has four implosive consonants'],
    examples: ['Implosives', 'Vicholi', 'Script debate'],
    quiz: [
      ['Standard dialect:', ['Lari', 'Vicholi', 'Siroli', 'Thari'], 1, 'Vicholi.'],
      ['Eighth Schedule inclusion:', ['1950', '1967', '1992', '2003'], 1, '1967.'],
      ['Grierson derived Sindhi from:', ['Shauraseni', 'Vrachada Apabhramsha', 'Magadhi', 'Paishachi'], 1, 'Vrachada Apabhramsha.'],
    ],
    compare: ['Two scripts', ['Arabic-Sindhi', 'Devanagari'], [['Origin', 'Perso-Arabic, standardised 1853', 'Indic'], ['Use', 'Pakistan, older Indian Sindhis', 'Many Indian Sindhis'], ['Debate', 'Tradition and literature', 'Integration in India']]],
    faqs: [[['answer'], 'Answer script?', 'Arabic-Sindhi or Devanagari as permitted.'], [['examples'], 'Examples?', 'Illustrate with Sindhi words.']],
    recap: 'Sindhi is a north-western Indo-Aryan language with implosives and vowel-final words; Vicholi is the standard among several dialects; scripts range from Khudabadi to Arabic-Sindhi and Devanagari; Partition changed its use and structure in India.',
    related: ['snd-literary-history-lesson'],
  },
  {
    id: 'snd-literary-history-lesson', topic: 'snd-literary-history', level: 'Advanced',
    title: 'Sindhi Literature through the Ages',
    description: 'Early medieval literature to 1350 including folk literature; late medieval 1350–1850; Renaissance 1850–1947; modern period from 1947 with genres and experiments.',
    objectives: ['Describe early and late medieval Sindhi literature', 'Explain the Renaissance period', 'Trace modern genres and experiments'],
    segments: [
      ['Early and late medieval', 'Early medieval literature (to 1350) includes folk songs, tales and ballads (Sasui–Punhun, Umar–Marui, Sohni–Mehar, Moomal–Rano), and Ismaili ginans. Late medieval (1350–1850) saw Sufi poetry flower: Qazi Qadan (16th century), Shah Abdul Latif Bhittai (1689–1752), whose Shah jo Risalo in surs retells folk romances as Sufi allegory with heroines as seekers; Sachal Sarmast (kafis in several languages, ecstatic Sufism); and Sami (Chainrai Bachomal, slokas on Vedanta).', ['Folk romances', 'Qazi Qadan', 'Shah Abdul Latif', 'Sachal and Sami'], 'Sufi and Vedantic poetry crown medieval Sindhi.', 'Sasui’s search for Punhun.', 'Discuss Shah Abdul Latif’s use of folk tales.'],
      ['Renaissance (1850–1947)', 'British rule, the standard script (1853), printing and education brought prose and new genres: Mirza Qalich Beg (novels, translations, many works), Dayaram Gidumal, and Kauromal; translations from English, Persian and Sanskrit; journalism; reform themes. Modern poetry emerged with Kishinchand Bewas and Hyderabad poets; drama grew through amateur groups.', ['Printing and education', 'Mirza Qalich Beg', 'Translation', 'Bewas'], 'Colonial modernity sparked Sindhi Renaissance.', 'Qalich Beg’s prolific output.', 'Discuss the Renaissance period of Sindhi literature.'],
      ['Modern period (from 1947)', 'After Partition, Indian Sindhi writers dealt with displacement, nostalgia, identity and urban life. Poetry: Narayan Shyam, Hari Dilgir, Arjan Hasid (ghazal and new forms), Moti Prakash. Fiction: Gobind Malhi, Krishin Khatwani, Sundari Uttamchandani, Popati Hiranandani. Drama, essay, criticism, biography, autobiography, memoirs and travelogues grew, along with experiments in form.', ['Partition themes', 'Poets', 'Novelists and story writers', 'Life-writing'], 'Displacement shaped modern Indian Sindhi literature.', 'Nostalgia for Sindh.', 'Discuss the impact of Partition on Sindhi literature.'],
    ],
    terms: [['Sur', 'Musical chapter of Shah jo Risalo'], ['Kafi', 'Sufi lyric'], ['Sloka', 'Couplet (Sami)']],
    facts: ['Shah Abdul Latif lived 1689–1752', 'Renaissance period 1850–1947', 'Modern period from 1947'],
    examples: ['Shah jo Risalo', 'Qalich Beg’s novels', 'Partition fiction'],
    quiz: [
      ['Shah jo Risalo poet:', ['Sachal', 'Shah Abdul Latif', 'Sami', 'Qazi Qadan'], 1, 'Shah Abdul Latif Bhittai.'],
      ['Sami wrote:', ['Kafis', 'Slokas', 'Ghazals', 'Ginans'], 1, 'Slokas.'],
      ['Prolific Renaissance writer:', ['Mirza Qalich Beg', 'Gobind Malhi', 'Narayan Shyam', 'Bewas'], 0, 'Mirza Qalich Beg.'],
    ],
    compare: ['Two Sufi poets', ['Shah Abdul Latif', 'Sachal Sarmast'], [['Form', 'Bait and vaai in surs', 'Kafi'], ['Tone', 'Lyrical, allegorical', 'Ecstatic, bold'], ['Language', 'Sindhi', 'Several languages']]],
    faqs: [[['periods'], 'Periods?', 'Use the syllabus period boundaries.'], [['context'], 'Context?', 'Link literature to socio-cultural conditions.']],
    recap: 'Sindhi literature grew from folk romances and ginans to Sufi masters Shah, Sachal and Sami; the colonial Renaissance brought prose and new genres; post-Partition writers in India explored displacement, identity and modern forms.',
    related: ['snd-language-lesson', 'snd-poetry-drama-lesson'],
  },
  {
    id: 'snd-poetry-drama-lesson', topic: 'snd-poetry-drama',
    title: 'Prescribed Poetry and Drama',
    description: 'Shah jo Choond Shair; Sachal jo Choond Kalam (kafis); Sami-a-ja Choond Sloka; Shair-e-Bewas (Saamoondi Sipoon); Roshan Chhanvro (Narayan Shyam); post-Partition poetry anthology; Behtareen Sindhi Natak (one-act plays); Kako Kaloomal (Madan Jumani).',
    objectives: ['Explain prescribed classical poetry', 'Analyse modern poetry', 'Discuss prescribed drama'],
    segments: [
      ['Classical poetry', 'Shah jo Choond Shair (ed. H. I. Sadarangani) selects Shah Abdul Latif’s verse—heroines’ quests as the soul’s search for the divine, music of surs, imagery of desert, river and sea. Sachal jo Choond Kalam (ed. Kalyan B. Advani) presents Sachal’s kafis—fearless Sufi love transcending religion. Sami-a-ja Choond Sloka (ed. B. H. Nagrani) presents Sami’s Vedantic slokas on the self, guru and liberation.', ['Shah’s allegory', 'Sachal’s kafis', 'Sami’s Vedanta', 'Imagery'], 'Sufi and Vedantic mysticism.', 'Sohni crossing the river on a pot.', 'Compare Shah, Sachal and Sami.'],
      ['Modern poetry', 'Kishinchand Bewas (Saamoondi Sipoon) brought modern lyricism and nature imagery. Narayan Shyam’s Roshan Chhanvro shows refined modern lyric and ghazal craft. The anthology of post-Partition (Virhange Khapoi) Sindhi poetry (ed. H. I. Sadarangani) collects poems of displacement, memory and new life in India.', ['Bewas’s lyricism', 'Narayan Shyam', 'Post-Partition anthology', 'Displacement'], 'Modern Sindhi poetry is lyrical and nostalgic.', 'Memory of Sindh’s landscape.', 'Discuss post-Partition Sindhi poetry.'],
      ['Drama', 'Behtareen Sindhi Natak (ed. M. Kamal) collects one-act plays representing modern Sindhi drama’s themes and techniques. Madan Jumani’s Kako Kaloomal is a full-length comic play centred on an old-fashioned uncle figure, satirising social attitudes.', ['One-act anthology', 'Kako Kaloomal', 'Comedy', 'Social satire'], 'Drama entertains and critiques.', 'Uncle Kaloomal’s comic world.', 'Discuss humour in Kako Kaloomal.'],
    ],
    terms: [['Choond', 'Selection'], ['Bait', 'Couplet form in Shah'], ['Virhange', 'Partition']],
    facts: ['Shah jo Choond Shair edited by H. I. Sadarangani', 'Sachal’s Kalam edited by Kalyan B. Advani', 'Kako Kaloomal is by Madan Jumani'],
    examples: ['Sur Sasui', 'Sachal’s kafis', 'Roshan Chhanvro'],
    quiz: [
      ['Roshan Chhanvro poet:', ['Bewas', 'Narayan Shyam', 'Arjan Hasid', 'Hari Dilgir'], 1, 'Narayan Shyam.'],
      ['Sami’s slokas editor:', ['B. H. Nagrani', 'H. I. Sadarangani', 'Kalyan Advani', 'M. Kamal'], 0, 'B. H. Nagrani.'],
      ['Kako Kaloomal playwright:', ['M. Kamal', 'Madan Jumani', 'Gobind Malhi', 'Krishin Khatwani'], 1, 'Madan Jumani.'],
    ],
    compare: ['Two mystics', ['Sachal', 'Sami'], [['Tradition', 'Sufi', 'Vedanta'], ['Form', 'Kafi', 'Sloka'], ['Tone', 'Ecstatic', 'Contemplative']]],
    faqs: [[['reference'], 'Reference to context?', 'Identify source, speaker, context and significance.'], [['reading'], 'Read originals?', 'Essential.']],
    recap: 'Shah, Sachal and Sami represent Sufi and Vedantic classics; Bewas, Narayan Shyam and post-Partition poets represent modern lyric and memory; one-act plays and Kako Kaloomal represent Sindhi drama.',
    related: ['snd-literary-history-lesson', 'snd-prose-lesson'],
  },
  {
    id: 'snd-prose-lesson', topic: 'snd-prose',
    title: 'Prescribed Prose: Novels, Stories, Essays, Criticism and Life-writing',
    description: 'Pakheeara Valar Khan Vichhrya (Gobind Malhi); Sat Deenhan (Krishin Khatwani); Choond Sindhi Kahanyoon III; Bandhan (Sundari Uttamchandani); Behtareen Sindhi Mazmoon; Sindhi Tanqeed; Mumhinjee Hayati-a-ja Sona Ropa Varqa (Popati Hiranandani); Dr Choithram Gidwani (Vishnu Sharma).',
    objectives: ['Analyse prescribed novels and stories', 'Discuss essays and criticism', 'Interpret autobiography and biography'],
    segments: [
      ['Novels and stories', 'Gobind Malhi’s Pakheeara Valar Khan Vichhrya (“Birds separated from the flock”) portrays Sindhi refugees after Partition—displacement and struggle. Krishin Khatwani’s Sat Deenhan (“Seven Days”) is a prescribed modern novel (study its narrative and themes). Choond Sindhi Kahanyoon III (ed. Prem Prakash) anthologises modern stories; Sundari Uttamchandani’s Bandhan presents stories of women’s lives, family and constraint.', ['Partition refugees', 'Modern novel', 'Story anthology', 'Women’s stories'], 'Fiction of displacement and family.', 'Refugee camps after 1947.', 'Discuss Partition in Pakheeara Valar Khan Vichhrya.'],
      ['Essays and criticism', 'Behtareen Sindhi Mazmoon (ed. Hiro Thakur) collects essays on culture, society and literature. Sindhi Tanqeed (ed. Harish Vaswani) anthologises criticism, showing approaches from classical poetics to modern theory.', ['Essay anthology', 'Criticism anthology', 'Approaches', 'Culture and society'], 'Essays and criticism shape literary thought.', 'Critical essays on Shah Latif.', 'Discuss trends in Sindhi criticism.'],
      ['Life-writing', 'Popati Hiranandani’s autobiography Mumhinjee Hayati-a-ja Sona Ropa Varqa (“Golden and Silver Pages of My Life”) records a woman writer’s life across Partition, struggle and literary achievement. Vishnu Sharma’s biography Dr Choithram Gidwani portrays the Sindhi freedom fighter and Congress leader.', ['Woman’s autobiography', 'Partition experience', 'Biography', 'Freedom movement'], 'Lives that mirror history.', 'Hiranandani’s struggles as writer.', 'Discuss Popati Hiranandani’s autobiography.'],
    ],
    terms: [['Mazmoon', 'Essay'], ['Tanqeed', 'Criticism'], ['Atmakatha', 'Autobiography']],
    facts: ['Pakheeara Valar Khan Vichhrya by Gobind Malhi', 'Sat Deenhan by Krishin Khatwani', 'Dr Choithram Gidwani was a freedom fighter'],
    examples: ['Refugee novel', 'Bandhan', 'Hiranandani’s autobiography'],
    quiz: [
      ['Pakheeara Valar Khan Vichhrya:', ['Gobind Malhi', 'Krishin Khatwani', 'Moti Prakash', 'Prem Prakash'], 0, 'Gobind Malhi.'],
      ['Bandhan stories by:', ['Popati Hiranandani', 'Sundari Uttamchandani', 'Kala Prakash', 'Hiro Thakur'], 1, 'Sundari Uttamchandani.'],
      ['Sindhi Tanqeed editor:', ['Harish Vaswani', 'Hiro Thakur', 'H. I. Sadarangani', 'Vishnu Sharma'], 0, 'Harish Vaswani.'],
    ],
    compare: ['Two life-writings', ['Autobiography (Hiranandani)', 'Biography (Gidwani)'], [['Author', 'Self', 'Vishnu Sharma'], ['Focus', 'Personal and literary life', 'Public and political life'], ['Theme', 'Struggle and achievement', 'Freedom movement']]],
    faqs: [[['reference'], 'Reference to context?', 'Identify source and significance.'], [['reading'], 'Read originals?', 'Essential.']],
    recap: 'Malhi and Khatwani’s novels and story collections portray displacement and family; essay and criticism anthologies show Sindhi thought; Hiranandani’s autobiography and Gidwani’s biography connect lives with history.',
    related: ['snd-poetry-drama-lesson', 'snd-literary-history-lesson'],
  },
]);
