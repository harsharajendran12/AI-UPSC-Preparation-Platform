// Optional subject: Kashmiri Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-kashmiri';

export const litKashmiri = defineOptional({
  id: S, name: 'Kashmiri Literature', shortName: 'Kashmiri', accent: 'sky', icon: 'feather',
  tagline: 'Kashmiri language and literary history in Paper I; prescribed poetry, prose and folk texts in Paper II.',
  overview: 'Paper I covers the genealogy, dialects, phonology, grammar and syntax of Kashmiri, and literature from Lal Ded and Sheikh-ul-Alam through 19th-century genres, Mahjoor and Azad, to modern fiction, drama and nazm. Paper II tests poetry up to the 20th century, criticism, short stories, novels, drama and folk literature. Answers are written in Kashmiri; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language and Literary History', summary: 'Language structure and literary periods.', topics: [
      [`${S}-p1-1`, 'ksh-language', 'The Kashmiri Language', 'Genealogy, dialects, phonology, grammar and syntax.'],
      [`${S}-p1-2`, 'ksh-literary-history', 'History of Kashmiri Literature', '14th century to modern literature.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Poetry, prose, drama and folk literature.', topics: [
      [`${S}-p2-1`, 'ksh-poetry', 'Section A: Poetry and Criticism', 'Lal Ded to 20th-century poetry; criticism and research.'],
      [`${S}-p2-2`, 'ksh-prose', 'Section B: Story, Novel, Drama and Folk Literature', 'Prescribed stories, novels, plays and folk texts.'],
    ] },
  ],
}, [
  {
    id: 'ksh-language-lesson', topic: 'ksh-language',
    title: 'The Kashmiri Language: Genealogy and Structure',
    description: 'Theories of genealogy, areas and dialects, vowel and consonant systems, noun and pronoun case inflection, verb types and tenses, and syntax (declaratives, coordination, relativisation).',
    objectives: ['Evaluate theories of Kashmiri’s genealogy', 'Describe dialects and sound system', 'Explain case, verbs and syntactic structure'],
    segments: [
      ['Genealogy and dialects', 'Grierson classified Kashmiri as Dardic, a group distinct from Indo-Aryan; later scholars (Suniti Kumar Chatterji, Siddheshwar Varma and others) treat Dardic as part of Indo-Aryan, with Kashmiri showing Sanskrit-derived vocabulary, Dardic features and heavy Persian influence. Kashmiri is spoken mainly in the Kashmir Valley and the Chenab region; dialects include Kishtwari, Poguli and Rambani (regional), and social variation between Hindu and Muslim speech and urban–rural registers. It is in the Eighth Schedule and an official language of Jammu and Kashmir.', ['Grierson’s Dardic', 'Indo-Aryan view', 'Regional dialects', 'Social variation'], 'Kashmiri sits at the meeting of Dardic and Indo-Aryan.', 'Persian loans in literary Kashmiri.', 'Critically discuss theories on the origin of Kashmiri.'],
      ['Phonology and morphology', 'Kashmiri has a rich vowel system including central vowels, and consonants with aspiration and palatalisation (secondary articulation) that also mark grammatical distinctions. Nouns and pronouns inflect for gender, number and case (nominative, ergative, dative, ablative and others); verbs show transitive, intransitive and causative types and tenses (present, past with several degrees of remoteness, future), with pronominal suffixes marking subject and object.', ['Central vowels', 'Palatalisation', 'Ergative case', 'Pronominal suffixes'], 'Kashmiri morphology is rich and complex.', 'Verb endings encoding both subject and object.', 'Describe the case system of Kashmiri nouns.'],
      ['Syntax', 'Unlike most Indian languages, Kashmiri is verb-second (V2) in main clauses: the finite verb occupies the second position, as in Germanic languages, while subordinate clauses may differ. Coordination uses conjunctions like ta (and); relativisation uses relative pronouns (yus, yosu) with correlatives (su), producing relative–correlative constructions.', ['Verb-second', 'Declaratives', 'Coordination', 'Relative–correlative'], 'V2 order sets Kashmiri apart.', 'Finite verb second in simple statements.', 'Explain V2 word order in Kashmiri.'],
    ],
    terms: [['Dardic', 'North-western group of Indo-Aryan or separate branch'], ['V2', 'Verb-second word order'], ['Ergative', 'Case of transitive subject in past']],
    facts: ['Grierson called Kashmiri Dardic', 'Kashmiri is in the Eighth Schedule', 'Kashmiri shows verb-second order'],
    examples: ['Kishtwari dialect', 'Pronominal suffixes', 'Relative–correlative'],
    quiz: [
      ['Grierson classified Kashmiri as:', ['Iranian', 'Dardic', 'Tibeto-Burman', 'Dravidian'], 1, 'Dardic.'],
      ['Kashmiri main-clause order:', ['SOV', 'Verb-second', 'VSO', 'SVO only'], 1, 'Verb-second.'],
      ['A Kashmiri dialect:', ['Kishtwari', 'Dogri', 'Gojri', 'Balti'], 0, 'Kishtwari.'],
    ],
    compare: ['Two views', ['Dardic (Grierson)', 'Indo-Aryan (Chatterji)'], [['Status', 'Separate branch', 'Part of Indo-Aryan'], ['Evidence', 'Shared Dardic features', 'Sanskritic vocabulary, development'], ['Current view', 'Minority', 'Dardic within Indo-Aryan']]],
    faqs: [[['answer'], 'Answer language?', 'Kashmiri in Perso-Arabic script.'], [['examples'], 'Examples?', 'Use sentences for syntax answers.']],
    recap: 'Kashmiri’s genealogy is debated between Dardic and Indo-Aryan; it has regional and social dialects, rich vowels and palatalisation, ergative case and pronominal suffixes, and distinctive verb-second syntax.',
    related: ['ksh-literary-history-lesson'],
  },
  {
    id: 'ksh-literary-history-lesson', topic: 'ksh-literary-history',
    title: 'History of Kashmiri Literature',
    description: '14th-century literature (Lal Ded and Sheikh-ul-Alam); 19th-century vatsun, ghazal and masnavi; first half of the 20th century (Mahjoor and Azad); modern short story, drama, novel and nazm.',
    objectives: ['Explain the 14th-century mystic tradition', 'Describe 19th-century genres', 'Trace modern Kashmiri literature'],
    segments: [
      ['Lal Ded and Sheikh-ul-Alam', 'In the 14th century, amid Shaiva traditions and the arrival of Islam and Sufism, Lal Ded (Lalleshwari) composed vakhs—terse mystic verses of Kashmir Shaivism, inner yoga and rejection of ritual. Sheikh Nuruddin Noorani (Sheikh-ul-Alam, Nund Rishi) founded the Rishi order and composed shruks blending Islamic and local spiritual idioms. Together they shaped Kashmir’s syncretic spiritual culture.', ['Vakh', 'Kashmir Shaivism', 'Shruk', 'Rishi order'], 'Mystic poetry founded Kashmiri literature.', 'Lal Ded’s vakhs on inner seeking.', 'Discuss the socio-cultural background of Lal Ded and Sheikh-ul-Alam.'],
      ['Nineteenth century', 'The 19th century saw new genres under Persian influence: the vatsun (lyric with refrain, Mahmud Gami), the ghazal (Rasul Mir, the romantic “Keats of Kashmir”), and the masnavi (narrative romance: Maqbool Shah Kralawari’s Gulrez, Mahmud Gami’s Yusuf Zulaikha). Devotional Hindu verse (Parmanand, Krishna Joo Razdan’s leelas) and Sufi poetry (Shams Faqir, Samad Mir, Wahab Khar) flourished; earlier, Habba Khatoon (16th century) introduced the lol lyric of love and longing.', ['Vatsun', 'Ghazal of Rasul Mir', 'Masnavi', 'Sufi and leela poetry'], 'Persian forms naturalised in Kashmiri.', 'Gulrez as masnavi romance.', 'Discuss the development of the masnavi in Kashmiri.'],
      ['Twentieth century and modern', 'Ghulam Ahmad Mahjoor brought nature, patriotism and a fresh idiom into Kashmiri poetry; Abdul Ahad Azad wrote revolutionary, humanist verse. After 1947, progressive and modernist influences grew: Dina Nath Nadim pioneered the modern nazm and free verse; Rahman Rahi (Jnanpith 2004) and Amin Kamil enriched poetry. The short story, novel and drama developed through writers such as Akhtar Mohiuddin, Amin Kamil, Hari Krishan Kaul, Hriday Kaul Bharti and others, alongside radio drama.', ['Mahjoor', 'Azad', 'Nadim and nazm', 'Modern fiction and drama'], 'Modern Kashmiri literature turned to society and self.', 'Rahman Rahi’s Jnanpith.', 'Discuss Mahjoor’s contribution to Kashmiri poetry.'],
    ],
    terms: [['Vakh', 'Lal Ded’s mystic verse'], ['Shruk', 'Sheikh-ul-Alam’s verse'], ['Lol', 'Lyric of longing']],
    facts: ['Lal Ded lived in the 14th century', 'Habba Khatoon lived in the 16th century', 'Rahman Rahi won the Jnanpith in 2004'],
    examples: ['Vakhs', 'Gulrez', 'Mahjoor’s nature poems'],
    quiz: [
      ['Founder of the Rishi order:', ['Lal Ded', 'Sheikh-ul-Alam', 'Habba Khatoon', 'Shams Faqir'], 1, 'Sheikh-ul-Alam (Nund Rishi).'],
      ['Gulrez poet:', ['Mahmud Gami', 'Maqbool Shah Kralawari', 'Rasul Mir', 'Nadim'], 1, 'Maqbool Shah Kralawari.'],
      ['Pioneer of modern nazm:', ['Mahjoor', 'Dina Nath Nadim', 'Azad', 'Rasul Mir'], 1, 'Dina Nath Nadim.'],
    ],
    compare: ['Two mystics', ['Lal Ded', 'Sheikh-ul-Alam'], [['Tradition', 'Kashmir Shaivism', 'Islamic Rishi Sufism'], ['Form', 'Vakh', 'Shruk'], ['Legacy', 'Shared reverence', 'Rishi shrines, syncretism']]],
    faqs: [[['periods'], 'Periods?', 'Know genres and poets per century.'], [['syncretism'], 'Syncretism?', 'Show Hindu–Muslim spiritual exchange.']],
    recap: 'Kashmiri literature begins with Lal Ded’s vakhs and Sheikh-ul-Alam’s shruks; Habba Khatoon’s lol and 19th-century vatsun, ghazal and masnavi followed; Mahjoor and Azad modernised poetry, and Nadim and others pioneered modern genres.',
    related: ['ksh-language-lesson', 'ksh-poetry-lesson'],
  },
  {
    id: 'ksh-poetry-lesson', topic: 'ksh-poetry', level: 'Advanced',
    title: 'Prescribed Poetry and Literary Criticism',
    description: 'Lal Ded, Sheikh-ul-Alam and Habba Khatoon; 19th-century poets (Mahmud Gami, Maqbool Shah, Rasul Mir, Abdul Ahad Nadim, Krishna Joo Razdan, Sufi poets) in Sanglaab; 20th-century poetry in Azich Kashir Shairi; development of criticism and research.',
    objectives: ['Analyse the prescribed early poets', 'Interpret 19th- and 20th-century poems', 'Trace trends in Kashmiri criticism and research'],
    segments: [
      ['Early poets', 'Lal Ded’s vakhs use homely images (unbaked pots, the boat pulled by a thread) to express the quest for Shiva within and contempt for outward ritual. Sheikh-ul-Alam’s shruks counsel simplicity, compassion and renunciation. Habba Khatoon’s lol songs express a woman’s longing and separation in musical, personal lyrics.', ['Lal Ded’s images', 'Inner Shiva', 'Rishi ethics', 'Habba’s lol'], 'Mystic and romantic beginnings.', '“Unbaked earthen pots in water.”', 'Discuss imagery in Lal Ded’s vakhs.'],
      ['Nineteenth-century poems', 'The Sanglaab anthology (Department of Kashmiri, University of Kashmir) includes Mahmud Gami’s vatsun lyrics, Maqbool Shah’s Gulrez (masnavi of love and adventure), Rasul Mir’s sensuous ghazals, Abdul Ahad Nadim’s na’t (praise of the Prophet), Krishna Joo Razdan’s Shiv Lagun (devotional verse to Shiva) and Sufi poets on divine love and self-knowledge.', ['Vatsun', 'Masnavi', 'Na’t', 'Shiv Lagun'], 'Love, devotion and mysticism across communities.', 'Rasul Mir’s romantic imagery.', 'Discuss Rasul Mir as a ghazal poet.'],
      ['Twentieth century and criticism', 'Azich Kashir Shairi anthologises modern poets—Mahjoor, Azad, Nadim, Rahi, Kamil and others—showing nature, nationalism, progressivism and modernism. Kashmiri criticism developed from tazkiras and introductions to academic criticism, linguistic studies and research on manuscripts and folk literature through the University of Kashmir and the J&K Academy; critics apply Persian, Sanskrit and Western frameworks.', ['Modern anthology', 'Progressivism and modernism', 'Academic criticism', 'Research institutions'], 'Modern poetry and criticism matured together.', 'Rahi’s modernist poems.', 'Trace the development of literary criticism in Kashmiri.'],
    ],
    terms: [['Na’t', 'Poem in praise of the Prophet'], ['Sanglaab', 'Prescribed anthology of earlier poetry'], ['Tazkira', 'Persian-style biographical anthology']],
    facts: ['Sanglaab published by University of Kashmir', 'Azich Kashir Shairi anthologises 20th-century poetry', 'Habba Khatoon composed lol lyrics'],
    examples: ['Vakhs', 'Shiv Lagun', 'Mahjoor’s poems'],
    quiz: [
      ['Shiv Lagun poet:', ['Mahmud Gami', 'Krishna Joo Razdan', 'Rasul Mir', 'Nadim'], 1, 'Krishna Joo Razdan.'],
      ['Na’t poet in syllabus:', ['Abdul Ahad Nadim', 'Rasul Mir', 'Maqbool Shah', 'Lal Ded'], 0, 'Abdul Ahad Nadim.'],
      ['Habba Khatoon’s form:', ['Vakh', 'Lol', 'Shruk', 'Masnavi'], 1, 'Lol.'],
    ],
    compare: ['Two lyricists', ['Habba Khatoon', 'Rasul Mir'], [['Form', 'Lol', 'Ghazal'], ['Voice', 'Woman’s longing', 'Sensuous romance'], ['Period', '16th century', '19th century']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; quote verses.'], [['criticism'], 'Criticism?', 'Know key critics and institutions.']],
    recap: 'Lal Ded, Sheikh-ul-Alam and Habba Khatoon founded mystic and romantic poetry; 19th-century poets in Sanglaab developed vatsun, masnavi, ghazal, na’t and devotional verse; 20th-century poetry and academic criticism modernised Kashmiri letters.',
    related: ['ksh-literary-history-lesson', 'ksh-prose-lesson'],
  },
  {
    id: 'ksh-prose-lesson', topic: 'ksh-prose',
    title: 'Prescribed Stories, Novels, Drama and Folk Literature',
    description: 'Short stories of Akhtar Mohiuddin, Kamil, Hari Krishan Kaul, Hriday Kaul Bharti, Bansi Nirdosh and Gulshan Majid; Mujrim by G. N. Gowhar; Kashmiri version of The Death of Ivan Ilyich; Natuk Kariv Band, one-act plays and Razi Oedipus; folk theatre and folk songs.',
    objectives: ['Analyse prescribed short story writers', 'Discuss the novels and plays', 'Explain Kashmiri folk theatre and songs'],
    segments: [
      ['Short stories', 'Anthologies (Afsana Majmu’a, Kashur Afsana Az, Hamasar Kashur Afsana) represent the Kashmiri story. Prescribed writers: Akhtar Mohiuddin (realism, social injustice, later conflict), Amin Kamil (irony and psychology), Hari Krishan Kaul (urban middle class, satire), Hriday Kaul Bharti, Bansi Nirdosh and Gulshan Majid—treating poverty, politics, displacement and modern alienation.', ['Anthologies', 'Akhtar Mohiuddin', 'Hari Krishan Kaul', 'Themes'], 'The story mirrors Kashmir’s changing society.', 'Stories of conflict and displacement.', 'Critically analyse the Kashmiri short story.'],
      ['Novels and drama', 'G. N. Gowhar’s Mujrim is a prescribed novel (study its theme of guilt and society). Marun Ivan Ilyichun is a Kashmiri version of Tolstoy’s novella on a judge confronting death and the emptiness of conventional life. Hari Krishan Kaul’s Natuk Kariv Band (“Stop the Play”) uses theatre-within-theatre; the one-act play anthology (ed. Motilal Keemu) and Naji Munawar’s translation of Sophocles’ Oedipus Rex (Razi Oedipus) represent drama.', ['Mujrim', 'Ivan Ilyich', 'Natuk Kariv Band', 'Razi Oedipus'], 'Original and translated works enrich Kashmiri prose.', 'Ivan Ilyich’s confrontation with death.', 'Discuss translation’s role in Kashmiri literature.'],
      ['Folk literature', 'Kashur Luki Theatre (Mohammad Subhan Bhagat) studies folk theatre, especially Bhand Pather—satirical performances by bhands mixing music, mime and social commentary. Kashiry Luki Beeth (J&K Cultural Academy) collects folk songs: wedding songs (wanvun), work songs, lullabies and seasonal songs reflecting community life.', ['Bhand Pather', 'Satire', 'Wanvun', 'Folk song collections'], 'Folk forms keep Kashmiri culture alive.', 'Bhand Pather satirising rulers.', 'Discuss Bhand Pather as folk theatre.'],
    ],
    terms: [['Afsana', 'Short story'], ['Bhand Pather', 'Kashmiri folk theatre'], ['Wanvun', 'Wedding song genre']],
    facts: ['Razi Oedipus translated by Naji Munawar', 'Kashur Luki Theatre by M. S. Bhagat', 'Ivan Ilyich is by Tolstoy'],
    examples: ['Bhand Pather', 'Mujrim', 'Natuk Kariv Band'],
    quiz: [
      ['Mujrim author:', ['Akhtar Mohiuddin', 'G. N. Gowhar', 'Amin Kamil', 'Bansi Nirdosh'], 1, 'G. N. Gowhar.'],
      ['Natuk Kariv Band author:', ['Hari Krishan Kaul', 'Motilal Keemu', 'Naji Munawar', 'Gulshan Majid'], 0, 'Hari Krishan Kaul.'],
      ['Kashmiri folk theatre:', ['Jatra', 'Bhand Pather', 'Tamasha', 'Nautanki'], 1, 'Bhand Pather.'],
    ],
    compare: ['Two dramatic forms', ['Bhand Pather', 'Modern drama'], [['Origin', 'Folk', 'Literary'], ['Style', 'Improvised satire', 'Scripted'], ['Example', 'Pather performances', 'Natuk Kariv Band']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; these notes do not summarise plots.'], [['folk'], 'Folk literature?', 'Know forms and functions.']],
    recap: 'Prescribed short story writers trace Kashmiri fiction’s social concerns; Mujrim and the Ivan Ilyich translation represent the novel; Kaul’s play, one-act plays and Razi Oedipus represent drama; Bhand Pather and folk songs represent folk literature.',
    related: ['ksh-poetry-lesson', 'ksh-literary-history-lesson'],
  },
]);
