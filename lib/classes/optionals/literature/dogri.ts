// Optional subject: Dogri Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-dogri';

export const litDogri = defineOptional({
  id: S, name: 'Dogri Literature', shortName: 'Dogri', accent: 'rose', icon: 'feather',
  tagline: 'Dogri language and literary history in Paper I; prescribed poetry and prose in Paper II.',
  overview: 'Paper I covers the origin, boundaries, dialects, sound structure, morphology, syntax and scripts of Dogri, and the development of Dogri poetry, short story, novel, drama, prose and folk literature. Paper II tests prescribed poetry (pre- and post-Independence poets, ghazal numbers of Sheeraza Dogri, Shambhu Nath Sharma’s Ramayan, Dinoo Bhai Pant’s Veer Gulab) and prose (stories, novels, plays and essays). Answers are written in Dogri; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language and Literary History', summary: 'Language structure and history of genres.', topics: [
      [`${S}-p1-1`, 'dogri-language', 'History and Structure of the Dogri Language', 'Origin, dialects, sounds, morphology, syntax and scripts.'],
      [`${S}-p1-2`, 'dogri-literary-history', 'History of Dogri Literature', 'Pre-Independence literature, modern genres and folk literature.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Poetry and prose.', topics: [
      [`${S}-p2-1`, 'dogri-poetry', 'Section A: Poetry', 'Pre- and post-Independence poets, ghazals, Ramayan and Veer Gulab.'],
      [`${S}-p2-2`, 'dogri-prose', 'Section B: Prose', 'Short stories, novels, drama and essays.'],
    ] },
  ],
}, [
  {
    id: 'dogri-language-lesson', topic: 'dogri-language',
    title: 'The Dogri Language: Origin, Structure and Scripts',
    description: 'Origin and stages of Dogri, linguistic boundaries and dialects, characteristic features, sound structure (segmental and non-segmental including tone), morphology, vocabulary, sentence structure and scripts (Dogra Akkhar, Devanagari, Persian).',
    objectives: ['Trace the origin and boundaries of Dogri', 'Describe its sound system, tone and morphology', 'Explain sentence structure and the history of scripts'],
    segments: [
      ['Origin, boundaries and dialects', 'Dogri is a New Indo-Aryan language of the north-western (Western Pahari/Punjabi-related) area, developed through Prakrit and Apabhramsha stages. It is spoken chiefly in the Jammu region (Jammu, Kathua, Udhampur, Samba, Reasi and neighbouring districts) and adjoining parts of Himachal Pradesh and Punjab. Dialects include Kandi and Pahari varieties and others such as Bhaderwahi-influenced and Kangri-related speech at its edges. Dogri was included in the Eighth Schedule in 2003 and is an official language of Jammu and Kashmir (2020).', ['Indo-Aryan origin', 'Jammu region', 'Dialects', 'Eighth Schedule 2003'], 'A hill-and-plain language of Jammu.', 'Kandi Dogri as a widely spoken variety.', 'Discuss the linguistic boundaries and dialects of Dogri.'],
      ['Sounds and morphology', 'Segmental phonemes include oral and nasal vowels and a consonant set with retroflexes. Non-segmental features include vowel length, stress, nasalisation, juncture and tone: like Punjabi, Dogri developed lexical tone where older voiced aspirates were lost. Morphology inflects nouns for gender (masculine, feminine), number and case (with postpositions), and verbs for person, tense, aspect and voice; word formation uses prefixes, suffixes and compounds. Vocabulary is tatsama, tadbhava, foreign (Persian-Arabic, English) and regional.', ['Vowels and consonants', 'Tone', 'Inflection', 'Vocabulary layers'], 'Tone sets Dogri apart from Hindi.', 'Tonal contrasts from lost aspiration.', 'Describe the non-segmental features of Dogri.'],
      ['Syntax and scripts', 'Dogri is SOV with postpositions; major sentence types are simple, compound and complex, with agreement of verbs with subject or object depending on tense and transitivity (ergative patterns in the perfective). Scripts: Dogra Akkhar, a Takri-derived script used historically and standardised under the Dogra rulers; Persian (Perso-Arabic) script during the period of Urdu dominance; and Devanagari, now the standard script.', ['SOV order', 'Agreement and ergativity', 'Dogra Akkhar', 'Devanagari'], 'Script followed political history.', 'Old records in Dogra Akkhar.', 'Trace the scripts used for Dogri.'],
    ],
    terms: [['Dogra Akkhar', 'Takri-derived script for Dogri'], ['Tone', 'Pitch distinguishing meaning'], ['Ergativity', 'Agreement pattern in perfective clauses']],
    facts: ['Dogri entered the Eighth Schedule in 2003', 'Devanagari is the standard script', 'Dogri is an official language of J&K since 2020'],
    examples: ['Tonal words', 'Dogra Akkhar records', 'Kandi dialect'],
    quiz: [
      ['Dogri in Eighth Schedule:', ['1992', '2003', '2011', '1967'], 1, '2003.'],
      ['Script derived from Takri:', ['Gurmukhi', 'Dogra Akkhar', 'Sharada', 'Nastaliq'], 1, 'Dogra Akkhar.'],
      ['Dogri word order:', ['SVO', 'SOV', 'VSO', 'VOS'], 1, 'SOV.'],
    ],
    compare: ['Two scripts', ['Dogra Akkhar', 'Devanagari'], [['Origin', 'Takri family', 'Nagari family'], ['Use', 'Historical, royal records', 'Current standard'], ['Status', 'Limited', 'Official']]],
    faqs: [[['answer'], 'Answer language?', 'Dogri in Devanagari.'], [['examples'], 'Examples?', 'Illustrate sound and grammar points with Dogri words.']],
    recap: 'Dogri is an Indo-Aryan language of Jammu with dialects and tone; it inflects for gender, number, case, person, tense and voice; it is SOV; and its scripts moved from Dogra Akkhar and Persian to Devanagari.',
    related: ['dogri-literary-history-lesson'],
  },
  {
    id: 'dogri-literary-history-lesson', topic: 'dogri-literary-history',
    title: 'History of Dogri Literature',
    description: 'Pre-Independence poetry and prose; development and trends of modern poetry, short story, novel, drama and prose (essays, memoirs, travelogues); folk literature (songs, tales, ballads).',
    objectives: ['Outline pre-Independence Dogri literature', 'Trace modern genres and their trends', 'Describe Dogri folk literature'],
    segments: [
      ['Pre-Independence literature', 'Early Dogri poetry includes the 18th-century poet Devi Ditta (Dattu), known for Bara Masa and devotional and romantic verse, and later folk-influenced poets such as Lakkhu, Ganga Ram, Ramdhan and Hardutt. Baba Kanshi Ram (“Pahari Gandhi”) wrote patriotic and reformist songs in the hills; Permanand Almast wrote devotional verse. Prose before 1947 was limited; the founding of the Dogri Sanstha (1944) launched a literary movement.', ['Devi Ditta', 'Folk-influenced poets', 'Baba Kanshi Ram', 'Dogri Sanstha 1944'], 'Dogri literature grew from oral and devotional roots.', 'Patriotic songs of the Pahari Gandhi.', 'Give an account of pre-Independence Dogri poetry.'],
      ['Modern poetry, fiction and drama', 'Modern poetry began in the 1940s with Dinoo Bhai Pant and grew through Kishan Smailpuri, Tara Smailpuri, Yash Sharma, Padma Sachdev and others, moving from romanticism and patriotism to progressive, ghazal and modernist trends. The short story developed from the late 1940s with writers like B. P. Sathe, Madan Mohan Sharma, Ved Rahi, Narendra Khajuria and Om Goswami, treating social reform, rural life and urban change. The novel and drama grew from the 1960s, with plays for stage and radio by writers such as Vishwa Nath Khajuria, Ram Nath Shastri and Mohan Singh.', ['Dinoo Bhai Pant', 'Padma Sachdev', 'Short story pioneers', 'Novel and drama'], 'Modern Dogri literature expanded after 1947.', 'Padma Sachdev’s Sahitya Akademi award for poetry.', 'Discuss trends in modern Dogri poetry.'],
      ['Prose and folk literature', 'Prose forms include essays (lalit nibandh), memoirs and travelogues, shaped by writers such as Ram Nath Shastri and Vishwa Nath Khajuria. Dogri folk literature is rich: folk songs (seasonal, wedding, work songs), ballads (karak, baar—heroic and devotional narratives), and folk tales; the Jammu Academy’s journal Sheeraza Dogri and folklore collections preserve them.', ['Lalit nibandh', 'Memoirs and travelogues', 'Folk songs', 'Ballads (karak, baar)'], 'Folk tradition feeds modern writing.', 'Heroic baar ballads.', 'Introduce Dogri folk literature.'],
    ],
    terms: [['Dogri Sanstha', 'Literary organisation founded in 1944'], ['Karak', 'Devotional or heroic folk ballad'], ['Sheeraza Dogri', 'Literary journal of the J&K Academy']],
    facts: ['Dogri Sanstha founded in 1944', 'Devi Ditta was an 18th-century poet', 'Padma Sachdev won the Sahitya Akademi Award (1971)'],
    examples: ['Bara Masa', 'Folk ballads', 'Sheeraza Dogri'],
    quiz: [
      ['Dogri Sanstha founded:', ['1931', '1944', '1956', '1970'], 1, '1944.'],
      ['Called “Pahari Gandhi”:', ['Devi Ditta', 'Baba Kanshi Ram', 'Lakkhu', 'Permanand Almast'], 1, 'Baba Kanshi Ram.'],
      ['Leading Dogri poet-woman writer:', ['Padma Sachdev', 'Champa Sharma', 'Tara Smailpuri', 'Mannu Bhandari'], 0, 'Padma Sachdev.'],
    ],
    compare: ['Two eras', ['Pre-Independence', 'Modern'], [['Forms', 'Devotional and folk verse', 'Poetry, story, novel, drama, essay'], ['Themes', 'Devotion, love, patriotism', 'Social change, identity, modern life'], ['Institutions', 'Few', 'Dogri Sanstha, Academy']]],
    faqs: [[['names'], 'Writers?', 'Name representative authors for each genre.'], [['folk'], 'Folk literature?', 'Classify songs, tales and ballads with examples.']],
    recap: 'Dogri literature moved from devotional and folk-influenced poetry to modern poetry, short stories, novels, drama and essays after the Dogri Sanstha movement, with a rich folk tradition of songs, tales and ballads.',
    related: ['dogri-language-lesson', 'dogri-poetry-lesson'],
  },
  {
    id: 'dogri-poetry-lesson', topic: 'dogri-poetry',
    title: 'Prescribed Poetry: Pre- and Post-Independence, Ghazals and Epics',
    description: 'Pre-Independence poets (Devi Ditta, Lakkhu, Ganga Ram, Ramdhan, Hardutt, Baba Kanshi Ram, Permanand Almast); post-Independence poets (Kishan Smailpuri to Prakash Premi); Sheeraza Dogri ghazal numbers 102 and 147; Ramayan by Shambhu Nath Sharma (up to Ayodhya Kand); Veer Gulab by Dinoo Bhai Pant.',
    objectives: ['Identify prescribed poets and their periods', 'Analyse themes and forms in Dogri poetry and ghazal', 'Discuss the epic and narrative poems'],
    segments: [
      ['Before and after Independence', 'The pre-Independence selection (Azadi Paihle Di Dogri Kavita) spans devotional, romantic, seasonal and patriotic verse by Devi Ditta, Lakkhu, Ganga Ram, Ramdhan, Hardutt, Baba Kanshi Ram and Permanand Almast. The post-Independence selection (Azadi Bad Di Dogri Kavita) includes Kishan Smailpuri, Tara Smailpuri, Mohan Lal Sapolia, Yash Sharma, K. S. Madhukar, Padma Sachdev, Jitendra Udhampuri, Charan Singh and Prakash Premi—voices of nationalism, social change, love, nature and modern sensibility.', ['Pre-1947 poets', 'Post-1947 poets', 'Themes', 'Changing sensibility'], 'Dogri verse shifts from devotion to modernity.', 'Padma Sachdev’s lyrical modern voice.', 'Compare pre- and post-Independence Dogri poetry.'],
      ['Ghazal', 'Two special ghazal numbers of Sheeraza Dogri (102 and 147) are prescribed, with ghazals by Ram Lal Sharma, Ved Pal Deep, N. D. Jamwal, Shiv Ram Deep, Ashwini Magotra, Virendra Kesar, R. N. Shastri, Jitendra Udhampuri, Champa Sharma and Darshan Darshi. Study the ghazal form (matla, maqta, radif, qafia, independent couplets) and how Dogri poets adapted it to local idiom and contemporary themes.', ['Matla and maqta', 'Radif and qafia', 'Dogri idiom', 'Contemporary themes'], 'The ghazal found a home in Dogri.', 'Social irony in modern Dogri ghazals.', 'Discuss the development of the Dogri ghazal.'],
      ['Ramayan and Veer Gulab', 'Shambhu Nath Sharma’s Ramayan renders the epic into Dogri; up to Ayodhya Kand, study narrative technique, local colour, characterisation and language. Dinoo Bhai Pant, a pioneer of modern Dogri poetry, wrote Veer Gulab, a khand kavya (short narrative poem) on a Dogra hero, celebrating valour and regional pride.', ['Dogri Ramayan', 'Local colour', 'Khand kavya', 'Heroic theme'], 'Epic and heroic narratives in Dogri.', 'Local idiom in Rama’s story.', 'Evaluate Veer Gulab as a khand kavya.'],
    ],
    terms: [['Khand kavya', 'Short narrative poem'], ['Radif', 'Repeated refrain in a ghazal'], ['Qafia', 'Rhyme before the radif']],
    facts: ['Two Sheeraza ghazal numbers are prescribed', 'Ramayan is prescribed up to Ayodhya Kand', 'Dinoo Bhai Pant pioneered modern Dogri poetry'],
    examples: ['Ghazals', 'Dogri Ramayan', 'Veer Gulab'],
    quiz: [
      ['Veer Gulab poet:', ['Shambhu Nath Sharma', 'Dinoo Bhai Pant', 'Kishan Smailpuri', 'Yash Sharma'], 1, 'Dinoo Bhai Pant.'],
      ['Ramayan in Dogri (prescribed):', ['Dinoo Bhai Pant', 'Shambhu Nath Sharma', 'Ram Nath Shastri', 'Ved Rahi'], 1, 'Shambhu Nath Sharma.'],
      ['Ghazal’s final couplet with pen-name:', ['Matla', 'Maqta', 'Radif', 'Qafia'], 1, 'Maqta.'],
    ],
    compare: ['Two forms', ['Ghazal', 'Khand kavya'], [['Structure', 'Independent couplets', 'Continuous narrative'], ['Theme', 'Love, irony, life', 'Heroic or epic story'], ['Example', 'Sheeraza ghazals', 'Veer Gulab']]],
    faqs: [[['reading'], 'Read originals?', 'Yes—memorise a few lines for quotation.'], [['approach'], 'Approach?', 'Context, theme, form, language, significance.']],
    recap: 'Prescribed Dogri poetry spans pre-Independence devotional and patriotic verse, post-Independence modern voices, ghazals from Sheeraza Dogri, Shambhu Nath Sharma’s Ramayan and Dinoo Bhai Pant’s heroic Veer Gulab.',
    related: ['dogri-literary-history-lesson', 'dogri-prose-lesson'],
  },
  {
    id: 'dogri-prose-lesson', topic: 'dogri-prose',
    title: 'Prescribed Prose: Stories, Novels, Drama and Essays',
    description: 'Ajakani Dogri Kahani I and II; Khatha Kunj II; Meel Patthar by Bandhu Sharma; Kaiddi by Desh Bandhu Dogra Nutan; Nanga Rukkh by O. P. Sharma Sarathi; Nayaan by Mohan Singh; Satrang (one-act plays); Dogri Lalit Nibandh.',
    objectives: ['Identify prescribed prose works and authors', 'Analyse themes of the Dogri short story and novel', 'Discuss drama and essay forms'],
    segments: [
      ['Short stories', 'Prescribed anthologies cover the development of the Dogri story: Madan Mohan Sharma, Narendra Khajuria and B. P. Sathe (early realist and reformist stories); Ved Rahi, Narsingh Dev Jamwal, Om Goswami, Chhatrapal, Lalit Magotra, Chaman Arora and Ratan Kesar (post-1960s social and psychological stories); Om Vidyarthi, Champa Sharma and Krishan Sharma (Khatha Kunj); and Bandhu Sharma’s collection Meel Patthar. Themes include rural poverty, women, migration, urban alienation, Partition and conflict.', ['Early realists', 'Modern story', 'Women writers', 'Themes'], 'The story is Dogri prose’s strongest form.', 'Stories of displacement and change.', 'Discuss trends in the Dogri short story.'],
      ['Novels and drama', 'Kaiddi by Desh Bandhu Dogra Nutan and Nanga Rukkh by O. P. Sharma Sarathi are prescribed novels; study their plot, characters, social setting and symbolism (as the title “naked tree” suggests). Nayaan by Mohan Singh is a prescribed play, and Satrang collects one-act plays by Vishwa Nath Khajuria, Ram Nath Shastri, Jitendra Sharma, Lalit Magotra and Madan Mohan Sharma—study dramatic structure, dialogue and social themes.', ['Kaiddi', 'Nanga Rukkh', 'Nayaan', 'One-act plays'], 'Novel and drama address society’s conflicts.', 'One-act plays for radio and stage.', 'Critically analyse a prescribed Dogri novel.'],
      ['Lalit nibandh', 'Dogri Lalit Nibandh collects personal essays by Vishwa Nath Khajuria, Narayan Mishra, Balkrishan Shastri, Shiv Nath, Shyam Lal Sharma, Lakshmi Narayan, D. C. Prashant, Ved Ghai and Kunwar Viyogi. The lalit nibandh is informal, reflective and stylistically rich, blending personal experience, culture and humour.', ['Personal essay', 'Reflective style', 'Culture and humour', 'Prescribed essayists'], 'The essay shows Dogri prose style.', 'Essays on festivals and memory.', 'Discuss the features of the Dogri lalit nibandh.'],
    ],
    terms: [['Lalit nibandh', 'Informal personal essay'], ['One-act play', 'Short play in one act'], ['Anthology', 'Collection of works by several writers']],
    facts: ['Satrang collects one-act plays', 'Nanga Rukkh is by O. P. Sharma Sarathi', 'Meel Patthar is by Bandhu Sharma'],
    examples: ['Ajakani Dogri Kahani', 'Satrang', 'Lalit nibandh'],
    quiz: [
      ['Kaiddi author:', ['O. P. Sharma Sarathi', 'Desh Bandhu Dogra Nutan', 'Mohan Singh', 'Ved Rahi'], 1, 'Desh Bandhu Dogra Nutan.'],
      ['Nayaan is a:', ['Novel', 'Play', 'Poem', 'Essay'], 1, 'A play by Mohan Singh.'],
      ['Meel Patthar:', ['Bandhu Sharma', 'Om Goswami', 'Lalit Magotra', 'Chaman Arora'], 0, 'Bandhu Sharma.'],
    ],
    compare: ['Two prose forms', ['Short story', 'Lalit nibandh'], [['Mode', 'Narrative', 'Reflective'], ['Focus', 'Character and event', 'Author’s thought and style'], ['Tone', 'Realist', 'Personal, often humorous']]],
    faqs: [[['reading'], 'Read originals?', 'Essential—these notes do not summarise plots.'], [['revision'], 'Revision?', 'Keep an author–title–theme chart.']],
    recap: 'Prescribed Dogri prose includes story anthologies tracing the genre, Bandhu Sharma’s collection, the novels Kaiddi and Nanga Rukkh, Mohan Singh’s play Nayaan, the one-act anthology Satrang and personal essays.',
    related: ['dogri-poetry-lesson', 'dogri-literary-history-lesson'],
  },
]);
