// Optional subject: Santhali Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-santhali';

export const litSanthali = defineOptional({
  id: S, name: 'Santhali Literature', shortName: 'Santhali', accent: 'jade', icon: 'feather',
  tagline: 'Santhali language and literary history in Paper I; prescribed ancient and modern texts in Paper II.',
  overview: 'Paper I covers the Austric family, the grammar, phonology, morphology, syntax, semantics, translation, lexicography and standardisation of Santhali, the periods and writing tradition of its literature, folk and modern literary forms, prominent writers, and Santal cultural heritage. Paper II tests ancient prose and poetry and modern poetry, novels, stories, drama and biography. Answers are written in Santhali (Ol Chiki or as permitted); these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language, Literature and Culture', summary: 'Language and literary history; literary forms and heritage.', topics: [
      [`${S}-p1-1`, 'sat-language-history', 'Santhali Language and Literary History', 'Austric family, structure, standardisation and literary periods.'],
      [`${S}-p1-2`, 'sat-forms-culture', 'Literary Forms, Writers and Cultural Heritage', 'Folk and modern forms, prominent writers, customs and festivals.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Ancient and modern texts.', topics: [
      [`${S}-p2-1`, 'sat-texts-ancient', 'Section A: Ancient Literature', 'Prose and poetry (sereng) collections.'],
      [`${S}-p2-2`, 'sat-texts-modern', 'Section B: Modern Literature', 'Poetry, novels, stories, drama and biography.'],
    ] },
  ],
}, [
  {
    id: 'sat-language-lesson', topic: 'sat-language-history',
    title: 'The Santhali Language and Periods of Its Literature',
    description: 'Austric family, population and distribution; grammatical structure; phonology, morphology, syntax, semantics, translation and lexicography; impact of other languages; standardisation; four literary periods and the writing tradition.',
    objectives: ['Place Santhali in the Austric family and describe its spread', 'Explain its grammatical structure and standardisation', 'Outline the periods of Santhali literature'],
    segments: [
      ['Family and distribution', 'Santhali belongs to the Munda (Kherwarian) branch of the Austroasiatic (Austric) family. It is spoken by about 7 million people in India (Census 2011) in Jharkhand, West Bengal, Odisha, Bihar and Assam, and in Bangladesh and Nepal. It was included in the Eighth Schedule by the 92nd Amendment (2003). The Ol Chiki script, devised by Pandit Raghunath Murmu (1925), is the standard script, though Devanagari, Bengali, Odia and Roman scripts are also used.', ['Austroasiatic–Munda', 'Distribution', 'Eighth Schedule 2003', 'Ol Chiki'], 'An Austric language with its own script.', 'Ol Chiki created by Raghunath Murmu.', 'Discuss the distribution and status of Santhali.'],
      ['Structure, influence and standardisation', 'Santhali is agglutinative: nouns distinguish animate and inanimate gender and three numbers (singular, dual, plural); pronouns have inclusive and exclusive “we”; verbs carry subject and object markers, tense and aspect; word order is SOV. Its phonology includes checked (glottalised) stops; semantics, translation and lexicography developed through missionaries (P. O. Bodding’s multi-volume Santal Dictionary) and Santal scholars. Bengali, Hindi and Odia have influenced its vocabulary. Standardisation centres on Ol Chiki, a common spelling and literary variety across regions.', ['Animate/inanimate', 'Dual number', 'Inclusive/exclusive we', 'Bodding’s dictionary'], 'Rich morphology, many scripts.', 'Dual forms for two people.', 'Describe the grammatical structure of Santhali.'],
      ['Periods and writing tradition', 'Ancient literature (before 1854) was oral—songs, tales, myths, ritual chants. The missionary period (1855–1889) produced grammars, primers and the recording of traditions (L. O. Skrefsrud’s Horkoren Mare Hapramko Reak Katha). The medieval period (1890–1946) saw early Santal writers, journals and the creation of Ol Chiki. The modern period (from 1947) brought poetry, fiction, drama and criticism, institutional support and Sahitya Akademi recognition. Writing traditions moved from Roman script (missionaries) to Indian scripts and Ol Chiki.', ['Oral ancient period', 'Missionary period', 'Medieval period', 'Modern period'], 'From oral tradition to written literature.', 'Skrefsrud recording ancestral traditions.', 'Discuss the missionary period of Santhali literature.'],
    ],
    terms: [['Munda', 'Branch of Austroasiatic'], ['Ol Chiki', 'Santhali script (1925)'], ['Dual', 'Grammatical number for two']],
    facts: ['Eighth Schedule inclusion 2003', 'Ol Chiki devised 1925', 'About 7 million speakers in India (2011)'],
    examples: ['Ol Chiki', 'Dual forms', 'Bodding’s dictionary'],
    quiz: [
      ['Santhali family:', ['Indo-Aryan', 'Austroasiatic', 'Tibeto-Burman', 'Dravidian'], 1, 'Austroasiatic (Munda).'],
      ['Creator of Ol Chiki:', ['Sadhu Ramchand Murmu', 'Raghunath Murmu', 'Bodding', 'Skrefsrud'], 1, 'Pandit Raghunath Murmu.'],
      ['Missionary period:', ['Before 1854', '1855–1889', '1890–1946', 'After 1947'], 1, '1855–1889.'],
    ],
    compare: ['Two periods', ['Missionary', 'Modern'], [['Writers', 'Missionaries', 'Santal authors'], ['Script', 'Roman', 'Ol Chiki and others'], ['Forms', 'Grammars, records', 'Poetry, fiction, drama']]],
    faqs: [[['answer'], 'Answer script?', 'Follow UPSC instructions on script.'], [['periods'], 'Periods?', 'Use the syllabus dates.']],
    recap: 'Santhali is a Munda language of the Austroasiatic family with Ol Chiki script, rich agglutinative grammar and dual number; its literature moved from oral tradition through missionary and medieval periods to modern writing.',
    related: ['sat-forms-culture-lesson'],
  },
  {
    id: 'sat-forms-culture-lesson', topic: 'sat-forms-culture',
    title: 'Santhali Literary Forms, Writers and Cultural Heritage',
    description: 'Folk song, tale, phrases, idioms, puzzles and kudum; modern poetry and prose (novel, story, drama, criticism, essay, sketch, memoir, travelogue); prominent writers; tradition, customs, festivals and rituals.',
    objectives: ['Describe folk literature forms', 'Trace modern genres and prominent writers', 'Explain Santal cultural heritage'],
    segments: [
      ['Folk literature', 'Santal folk literature includes songs for festivals and life events (baha, sohrae, dong, lagre, karam songs), folk tales and myths, phrases and idioms, puzzles and kudum (riddles), all transmitted orally and performed with dance and the tamak and tumdak drums.', ['Festival songs', 'Tales and myths', 'Idioms', 'Kudum riddles'], 'Oral forms carry Santal wisdom.', 'Dong songs at weddings.', 'Discuss Santhali folk songs.'],
      ['Modern literature and writers', 'Modern poetry and prose developed through writers including Pandit Raghunath Murmu (drama, Ol Chiki), Sadhu Ramchand Murmu (poetry and reform), Shyam Sundar Hembram, Narayan Soren “Tore Sutam”, Sarda Prasad Kisku, Babulal Murmu “Adivasi”, Aditya Mitra “Santhali”, Rupchand Hansda, Jadumani Beshra, Damayanti Beshra, Krishna Chandra Tudu, Thakur Prasad Murmu, Parimal Hembram and others named in the syllabus. Novels, stories, plays, criticism, essays, sketches, memoirs and travelogues grew after 1947, many recognised by the Sahitya Akademi.', ['Raghunath Murmu', 'Sadhu Ramchand Murmu', 'Modern poets', 'Prose genres'], 'Santal writers built a modern literature.', 'Sahitya Akademi awards in Santhali.', 'Discuss the development of modern Santhali poetry.'],
      ['Cultural heritage', 'Santal religion centres on Marang Buru and the jaher than (sacred grove), with village priests (naeke). Festivals: Sohrae (harvest and cattle), Baha (flower festival in spring), Karam, Erok and others. Life-cycle rituals: birth (purification and naming), marriage (bapla, with several forms) and death (cremation and rites). Customs include village councils (manjhi), clan system (paris) and community dances.', ['Marang Buru', 'Sohrae and Baha', 'Bapla', 'Village council'], 'Literature and culture are intertwined.', 'Baha festival songs.', 'Describe Santal festivals and rituals.'],
    ],
    terms: [['Kudum', 'Riddle'], ['Jaher than', 'Sacred grove'], ['Bapla', 'Marriage']],
    facts: ['Sohrae is the harvest festival', 'Baha is the flower festival', 'Raghunath Murmu wrote plays and devised Ol Chiki'],
    examples: ['Baha songs', 'Kudum', 'Bapla rituals'],
    quiz: [
      ['Santal riddle:', ['Kudum', 'Sereng', 'Binti', 'Bapla'], 0, 'Kudum.'],
      ['Flower festival:', ['Sohrae', 'Baha', 'Karam', 'Erok'], 1, 'Baha.'],
      ['Sacred grove:', ['Jaher than', 'Manjhi than', 'Akhra', 'Paris'], 0, 'Jaher than.'],
    ],
    compare: ['Two festivals', ['Sohrae', 'Baha'], [['Season', 'After harvest', 'Spring'], ['Focus', 'Cattle, harvest', 'Flowers, nature'], ['Songs', 'Sohrae sereng', 'Baha sereng']]],
    faqs: [[['writers'], 'Many writers?', 'Know a few major works for each.'], [['culture'], 'Culture?', 'Link rituals with songs.']],
    recap: 'Santhali folk literature includes songs, tales, idioms and kudum; modern poetry and prose flourished through many prominent writers; Santal heritage centres on Marang Buru, sacred groves, festivals like Sohrae and Baha, and life-cycle rituals.',
    related: ['sat-language-lesson', 'sat-texts-ancient-lesson'],
  },
  {
    id: 'sat-texts-ancient-lesson', topic: 'sat-texts-ancient',
    title: 'Prescribed Ancient Literature: Prose and Sereng',
    description: 'Kherwal Bonso Dhorom Puthi; Mare Hapramko Reyak Katha; Jomsim Binti Lita; Marang Buru Binti; Karam, Devi Dasain, Horh, Baha, Dong, Hor and Soros Sereng; More Sin More Ndia; Judasi Madwa Latar.',
    objectives: ['Identify prescribed ancient prose texts', 'Analyse sereng (song) collections', 'Relate texts to Santal religion and culture'],
    segments: [
      ['Prose', 'Majhi Ramdas Tudu “Rasika”’s Kherwal Bonso Dhorom Puthi is an early account of the Kherwal (Santal) people’s religion, customs and traditions. L. O. Skrefsrud’s Mare Hapramko Reyak Katha records the traditions of the Santal ancestors as narrated by a Santal guru. Jomsim Binti Lita (Mangal Chandra Turkulumang Soren) and Marang Buru Binti (Kanailal Tudu) are binti—ritual narrative invocations—telling Santal creation and religious traditions.', ['Kherwal tradition', 'Ancestral narratives', 'Binti', 'Creation myths'], 'Ancient prose records Santal identity.', 'Creation story of Pilchu Haram and Pilchu Budhi.', 'Discuss Mare Hapramko Reyak Katha as a cultural record.'],
      ['Sereng collections', 'Prescribed song collections include Karam Sereng (Nunku Soren), Devi Dasain Sereng (Manindra Hansda), Horh Sereng (collected by W. G. Archer), Baha Sereng (Balaram Tudu), Dong Sereng (Bhagwat Murmu “Thakur”), Hor Sereng (Raghunath Murmu), Soros Sereng (Babulal Murmu “Adivasi”), More Sin More Ndia (Rupchand Hansda) and Judasi Madwa Latar (Tez Narayan Murmu). They record festival, wedding, seasonal and ritual songs.', ['Karam and Baha songs', 'Dong songs', 'Archer’s collection', 'Ritual songs'], 'Songs are the core of Santal poetry.', 'Karam festival songs.', 'Discuss the features of Santal sereng.'],
      ['Approach', 'For each text, know its compiler or author, the occasion or ritual it belongs to, themes (nature, love, ancestors, deities, community), forms (refrains, parallelism, imagery from forest and field) and significance for Santal identity.', ['Compiler', 'Occasion', 'Themes', 'Form and imagery'], 'Context, occasion, theme, form.', 'Parallelism in songs.', 'Analyse imagery in Santal songs.'],
    ],
    terms: [['Sereng', 'Song'], ['Binti', 'Ritual narrative recitation'], ['Kherwal', 'Ancestral name of Santals and kindred']],
    facts: ['Skrefsrud recorded Santal traditions', 'W. G. Archer collected Horh Sereng', 'Sereng means song'],
    examples: ['Mare Hapramko Reyak Katha', 'Baha Sereng', 'Dong Sereng'],
    quiz: [
      ['Mare Hapramko Reyak Katha:', ['Bodding', 'L. O. Skrefsrud', 'Archer', 'Raghunath Murmu'], 1, 'L. O. Skrefsrud.'],
      ['Horh Sereng collector:', ['W. G. Archer', 'Balaram Tudu', 'Nunku Soren', 'Bhagwat Murmu'], 0, 'W. G. Archer.'],
      ['Sereng means:', ['Story', 'Song', 'Riddle', 'Ritual'], 1, 'Song.'],
    ],
    compare: ['Two forms', ['Binti', 'Sereng'], [['Form', 'Narrative recitation', 'Song'], ['Use', 'Rituals, myth', 'Festivals, life events'], ['Example', 'Marang Buru Binti', 'Baha Sereng']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; these notes give context only.'], [['culture'], 'Culture?', 'Link each text to rituals.']],
    recap: 'Ancient Santhali prose texts record Kherwal religion, ancestral traditions and binti narratives; sereng collections preserve festival, wedding and ritual songs central to Santal identity.',
    related: ['sat-forms-culture-lesson', 'sat-texts-modern-lesson'],
  },
  {
    id: 'sat-texts-modern-lesson', topic: 'sat-texts-modern',
    title: 'Prescribed Modern Literature',
    description: 'Poetry (Paul Jujhar Soren to Thakur Prasad Murmu); novels (Harmawak Ato, Manu Mati, Ato Orak, Ojoy Gada Dhiph re); stories (Jiyon Gada, Mayajaal); drama (Kherwar Bir, Juri Khatir, Birsa Bir); biography (Santal Ko Ren Mayam Gohako).',
    objectives: ['Identify prescribed modern works and authors', 'Analyse themes of modern Santhali literature', 'Discuss drama on Santal heroes'],
    segments: [
      ['Poetry', 'Prescribed modern poetry includes Onorhen Baha Dhalwak (Paul Jujhar Soren), Asar Binti (Narayan Soren “Tore Sutam”), Chand Mala (Gora Chand Tudu), Onto Baha Mala (Aditya Mitra “Santhali”), Tiryo Tetang (Hari Har Hansda) and Sisirjon Rar (Thakur Prasad Murmu). Themes include nature, love, identity, social change and pride in Santal heritage, often with folk rhythms.', ['Prescribed poets', 'Nature and identity', 'Folk rhythms', 'Modern sensibility'], 'Modern poems carry folk roots.', 'Flower imagery from Baha.', 'Discuss the themes of modern Santhali poetry.'],
      ['Novels and stories', 'Novels: Harmawak Ato (by R. Karstiars, translated by R. K. Kisku Rapaz), Manu Mati (Chandra Mohan Hansda), Ato Orak (Doman Hansdak) and Ojoy Gada Dhiph re (Nathenial Murmu)—depicting village life, change, migration and identity. Story collections: Jiyon Gada (Rupchand Hansda and Jadumani Beshra) and Mayajaal (Doman Sahu “Samir” and Bhagwat Murmu “Thakur”).', ['Village novels', 'Translation', 'Story collections', 'Social change'], 'Fiction mirrors Santal society.', 'Village life on the riverbank.', 'Critically analyse any one prescribed novel.'],
      ['Drama and biography', 'Pandit Raghunath Murmu’s Kherwar Bir celebrates Santal heroism and identity; Dr K. C. Tudu’s Juri Khatir and Ravi Lal Tudu’s Birsa Bir (on Birsa Munda’s struggle) continue historical and social drama. Dr Biswanath Hansda’s Santal Ko Ren Mayam Gohako is a biography collection of Santal heroes (such as leaders of the 1855 Hul).', ['Kherwar Bir', 'Birsa Bir', 'Heroic drama', 'Biography'], 'Drama and biography honour Santal heroes.', 'The 1855 Santal Hul.', 'Discuss Kherwar Bir as a drama of identity.'],
    ],
    terms: [['Hul', 'Santal rebellion of 1855'], ['Bir', 'Hero'], ['Ato', 'Village']],
    facts: ['Santal Hul occurred in 1855', 'Kherwar Bir is by Raghunath Murmu', 'Birsa Bir is by Ravi Lal Tudu'],
    examples: ['Kherwar Bir', 'Manu Mati', 'Jiyon Gada'],
    quiz: [
      ['Kherwar Bir author:', ['Raghunath Murmu', 'K. C. Tudu', 'Ravi Lal Tudu', 'Biswanath Hansda'], 0, 'Pandit Raghunath Murmu.'],
      ['Manu Mati author:', ['Chandra Mohan Hansda', 'Doman Hansdak', 'Nathenial Murmu', 'Rupchand Hansda'], 0, 'Chandra Mohan Hansda.'],
      ['Asar Binti poet:', ['Narayan Soren “Tore Sutam”', 'Gora Chand Tudu', 'Hari Har Hansda', 'Paul Jujhar Soren'], 0, 'Narayan Soren “Tore Sutam”.'],
    ],
    compare: ['Two plays', ['Kherwar Bir', 'Birsa Bir'], [['Hero', 'Santal (Kherwar) heroes', 'Birsa Munda'], ['Theme', 'Identity, valour', 'Anti-colonial struggle'], ['Author', 'Raghunath Murmu', 'Ravi Lal Tudu']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; these notes do not summarise plots.'], [['revision'], 'Revision?', 'Keep an author–title–genre chart.']],
    recap: 'Modern Santhali poetry draws on folk roots; novels and stories depict village life and change; Raghunath Murmu, K. C. Tudu and Ravi Lal Tudu dramatise heroism; Biswanath Hansda’s biographies honour Santal heroes.',
    related: ['sat-texts-ancient-lesson', 'sat-forms-culture-lesson'],
  },
]);
