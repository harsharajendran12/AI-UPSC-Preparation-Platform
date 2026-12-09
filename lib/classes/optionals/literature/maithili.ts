// Optional subject: Maithili Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-maithili';

export const litMaithili = defineOptional({
  id: S, name: 'Maithili Literature', shortName: 'Maithili', accent: 'violet', icon: 'feather',
  tagline: 'Maithili language and literary history in Paper I; prescribed poetry and prose in Paper II.',
  overview: 'Paper I covers the place, origin and periods of Maithili, its dialects, relations with eastern languages, Tirhuta script and grammar, and literary history from pre-Vidyapati writing through medieval drama and folk literature to modern genres and journals. Paper II tests prescribed poetry (Vidyapati to contemporary verse) and prose (Jyotirishwar to modern fiction). Answers are written in Maithili; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language and Literary History', summary: 'Language history and literature.', topics: [
      [`${S}-p1-1`, 'mai-language', 'History of the Maithili Language', 'Origin, periods, dialects, eastern relations, Tirhuta and grammar.'],
      [`${S}-p1-2`, 'mai-literary-history', 'History of Maithili Literature', 'Vidyapati, medieval drama, folk literature and modern forms.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Poetry and prose.', topics: [
      [`${S}-p2-1`, 'mai-poetry', 'Part A: Poetry', 'Vidyapati to contemporary Maithili poetry.'],
      [`${S}-p2-2`, 'mai-prose', 'Part B: Prose', 'Varna Ratnakar to modern fiction.'],
    ] },
  ],
}, [
  {
    id: 'mai-language-lesson', topic: 'mai-language',
    title: 'The Maithili Language: Origin, Dialects and Tirhuta',
    description: 'Place in the Indo-European family; development from Sanskrit, Prakrit and Avahatta; periods; dialects; relations with Bangla, Assamese and Odia; Tirhuta script; pronouns and verbs.',
    objectives: ['Place Maithili in the Indo-European family and trace its origin', 'Describe periods, dialects and eastern relations', 'Explain Tirhuta script and Maithili pronouns and verbs'],
    segments: [
      ['Origin and periods', 'Maithili is an eastern Indo-Aryan language of the Indo-European family, descending from Sanskrit through Magadhi Prakrit and Avahatta (seen in Vidyapati’s Kirtilata). It is spoken in north Bihar (Mithila) and eastern Nepal. Periods: early (about 1000–1600, Jyotirishwar and Vidyapati), middle (about 1600–1860, drama in Mithila and Nepal), and modern (from about 1860). Maithili entered the Eighth Schedule in 2003 and is the second most spoken language of Nepal.', ['Eastern Indo-Aryan', 'Avahatta stage', 'Three periods', 'Eighth Schedule 2003'], 'Maithili is the language of Mithila.', 'Kirtilata in Avahatta.', 'Trace the origin of Maithili from Sanskrit.'],
      ['Dialects and eastern relations', 'Dialects include Standard (Darbhanga–Madhubani), Southern, Eastern, Western, Chhika-Chhiki (Bhagalpur region), Jolaha and Central colloquial varieties. Maithili shares Magadhan features with Bangla, Assamese and Odia—common sound changes and grammatical elements—and Vidyapati’s songs were absorbed into Bengali (Brajabuli) and Assamese Vaishnava traditions.', ['Standard dialect', 'Chhika-Chhiki', 'Magadhan kinship', 'Brajabuli link'], 'Maithili is the western member of the eastern group.', 'Vidyapati sung in Bengal and Assam.', 'Discuss the relationship of Maithili with Bangla and Assamese.'],
      ['Tirhuta and grammar', 'Tirhuta (Mithilakshar) descends from the eastern (Gauda) Nagari family, sharing ancestry with Bengali–Assamese and Odia scripts; it was used for Maithili manuscripts and is preserved through revival efforts, while Devanagari is now widely used. Maithili pronouns distinguish honorific levels (high, middle, non-honorific) and verbs agree in complex ways with both subject and object and with honorific status, a distinctive feature.', ['Mithilakshar', 'Gauda family', 'Honorific pronouns', 'Verb agreement'], 'Maithili grammar encodes respect.', 'Verb forms change with the listener’s status.', 'Describe pronouns and verbs in Maithili.'],
    ],
    terms: [['Tirhuta', 'Traditional Maithili script'], ['Avahatta', 'Late Apabhramsha'], ['Honorific', 'Grammatical marking of respect']],
    facts: ['Maithili in Eighth Schedule 2003', 'Kirtilata is in Avahatta', 'Tirhuta is also called Mithilakshar'],
    examples: ['Kirtilata', 'Honorific verbs', 'Tirhuta manuscripts'],
    quiz: [
      ['Maithili in Eighth Schedule:', ['1992', '2003', '2011', '1967'], 1, '2003.'],
      ['Traditional Maithili script:', ['Kaithi', 'Tirhuta', 'Sharada', 'Takri'], 1, 'Tirhuta (Mithilakshar).'],
      ['Kirtilata language:', ['Sanskrit', 'Avahatta', 'Maithili', 'Braj'], 1, 'Avahatta.'],
    ],
    compare: ['Two scripts', ['Tirhuta', 'Devanagari'], [['Family', 'Eastern (Gauda)', 'Nagari'], ['Use', 'Traditional manuscripts', 'Modern publishing'], ['Status', 'Revival efforts', 'Widely used']]],
    faqs: [[['answer'], 'Answer language?', 'Maithili, usually in Devanagari.'], [['examples'], 'Examples?', 'Show pronoun and verb forms.']],
    recap: 'Maithili is an eastern Indo-Aryan language descending through Avahatta, with early, middle and modern periods, many dialects, close kinship with Bangla, Assamese and Odia, the Tirhuta script, and honorific-rich pronouns and verbs.',
    related: ['mai-literary-history-lesson'],
  },
  {
    id: 'mai-literary-history-lesson', topic: 'mai-literary-history',
    title: 'History of Maithili Literature',
    description: 'Background, periodisation, pre-Vidyapati literature, Vidyapati and his tradition, medieval drama (Kirtaniya Natak, Ankiya Nat, Nepal dramas), folk literature, modern forms and journals.',
    objectives: ['Explain the background and periods of Maithili literature', 'Assess Vidyapati and medieval drama', 'Trace folk literature, modern forms and journals'],
    segments: [
      ['Background and early literature', 'Mithila’s tradition of Sanskrit learning (Nyaya, Mimamsa), royal patronage (Karnata and Oinwar dynasties) and agrarian society shaped its literature. Pre-Vidyapati literature includes traces in the Charyapadas and Jyotirishwar Thakur’s Varna Ratnakar (14th century), an encyclopedic prose work listing descriptions of cities, courts and arts—an early landmark of Indian vernacular prose.', ['Sanskrit learning', 'Royal patronage', 'Charyapada traces', 'Varna Ratnakar'], 'Learning and patronage nurtured Maithili.', 'Varna Ratnakar’s descriptive catalogues.', 'Discuss pre-Vidyapati Maithili literature.'],
      ['Vidyapati and medieval drama', 'Vidyapati (about 1352–1448), the Maithil Kokil, wrote padavali on Radha–Krishna love, Shiva devotion (nachari) and other themes, plus Kirtilata and Kirtipataka in Avahatta and Sanskrit works like Purusha Pariksha. His tradition was continued by Govindadas, Umapati, Manbodh and others. Medieval drama: Kirtaniya Natak in Mithila (Umapati’s Parijataharana) with Maithili songs in Sanskrit plays; Ankiya Nat in Assam influenced by Maithili/Brajabuli; and Maithili plays in Nepal’s Malla courts.', ['Vidyapati’s padavali', 'Nachari', 'Kirtaniya Natak', 'Nepal Maithili drama'], 'Vidyapati shaped eastern Indian lyric.', 'Vidyapati’s songs sung in Bengal.', 'Assess Vidyapati’s influence on eastern Indian literature.'],
      ['Folk and modern literature', 'Folk literature includes songs (sohar, samdaun, jhumar, lagani), ballads (Lorik, Salhes, Dina–Bhadri), folk drama and tales. Modern forms developed from the late 19th century: prabandh kavya (Chanda Jha’s Ramayana; Surendra Jha Suman), muktak kavya, the novel and short story (Harimohan Jha, Rajkamal Chaudhary, Yatri/Nagarjun), drama, essay, criticism, memoir and translation. Journals like Mithila Mihir and Mithila Moda fostered modern writing.', ['Folk songs and ballads', 'Modern poetry', 'Fiction', 'Journals'], 'Folk roots feed modern Maithili writing.', 'Salhes ballad of a Dalit hero.', 'Trace the development of the Maithili novel.'],
    ],
    terms: [['Nachari', 'Songs to Shiva'], ['Kirtaniya Natak', 'Mithila devotional drama'], ['Prabandh kavya', 'Narrative poem']],
    facts: ['Varna Ratnakar is 14th-century prose', 'Vidyapati is called Maithil Kokil', 'Mithila Mihir is a key journal'],
    examples: ['Padavali', 'Parijataharana', 'Salhes'],
    quiz: [
      ['Varna Ratnakar author:', ['Vidyapati', 'Jyotirishwar Thakur', 'Umapati', 'Manbodh'], 1, 'Jyotirishwar Thakur.'],
      ['Maithil Kokil:', ['Govindadas', 'Vidyapati', 'Chanda Jha', 'Yatri'], 1, 'Vidyapati.'],
      ['Parijataharana (Kirtaniya Natak):', ['Umapati', 'Vidyapati', 'Lal Das', 'Manbodh'], 0, 'Umapati Upadhyaya.'],
    ],
    compare: ['Two dramatic traditions', ['Kirtaniya Natak', 'Ankiya Nat'], [['Region', 'Mithila', 'Assam'], ['Language', 'Sanskrit with Maithili songs', 'Brajabuli'], ['Purpose', 'Devotional entertainment', 'Vaishnava teaching']]],
    faqs: [[['periods'], 'Periods?', 'Know period names and representative works.'], [['folk'], 'Folk forms?', 'Classify songs, ballads and tales.']],
    recap: 'Maithili literature grew from Sanskrit learning and patronage; Varna Ratnakar and Vidyapati are early peaks; medieval drama spread from Mithila to Assam and Nepal; folk literature and modern genres and journals followed.',
    related: ['mai-language-lesson', 'mai-poetry-lesson'],
  },
  {
    id: 'mai-poetry-lesson', topic: 'mai-poetry', level: 'Advanced',
    title: 'Prescribed Poetry: Vidyapati to Contemporary Verse',
    description: 'Vidyapati Geet-Shati (1–50); Govind Das Bhajanavali (1–25); Krishnajanm (Manbodh); Mithilabhasha Ramayana (Chanda Jha, Sundar Kand); Rameshwar Charit Mithila Ramayan (Lal Das, Bal Kand); Keechak-Vadh (Tantranath Jha); Dattavati (Surendra Jha Suman, cantos 1–2); Chitra (Yatri); Samakaleen Maithili Kavita.',
    objectives: ['Analyse Vidyapati and Govindadas', 'Discuss narrative poems and Ramayanas', 'Interpret modern and contemporary Maithili poetry'],
    segments: [
      ['Vidyapati and Govindadas', 'The first fifty lyrics of Vidyapati Geet-Shati cover Radha–Krishna love (purvaraga, abhisara, viraha), Shiva and Shakti devotion, with sensuous imagery, music and alamkara. Govindadas’s Bhajanavali (first 25) continues the Vaishnava lyric tradition with devotional intensity.', ['Shringar', 'Devotion', 'Musicality', 'Govindadas'], 'The lyric peak of Maithili.', 'Radha’s abhisara through the rain.', 'Discuss shringar and bhakti in Vidyapati.'],
      ['Narrative poems', 'Manbodh’s Krishnajanm narrates Krishna’s birth in simple, popular verse. Chanda Jha’s Mithilabhasha Ramayana (Sundar Kand) and Lal Das’s Rameshwar Charit Mithila Ramayan (Bal Kand) are 19th–20th-century Maithili Ramayanas, adapting the epic to local idiom. Tantranath Jha’s Keechak-Vadh retells the Mahabharata episode of Bhima slaying Keechak. Surendra Jha Suman’s Dattavati (cantos 1–2) is a modern epic-style poem.', ['Krishnajanm', 'Maithili Ramayanas', 'Keechak-Vadh', 'Dattavati'], 'Epic stories in Maithili idiom.', 'Hanuman’s Lanka in Chanda Jha.', 'Compare the two Maithili Ramayanas.'],
      ['Modern and contemporary poetry', 'Yatri (Nagarjun)’s Chitra, a Sahitya Akademi-awarded collection, brings progressive realism, satire and rural life into Maithili verse. Samakaleen Maithili Kavita (Sahitya Akademi) anthologises contemporary poets dealing with migration, poverty, gender, modernity and identity.', ['Yatri’s realism', 'Satire', 'Contemporary themes', 'Anthology'], 'Modern Maithili poetry engages society.', 'Migration from Mithila to cities.', 'Discuss Yatri as a Maithili poet.'],
    ],
    terms: [['Abhisara', 'Lover’s journey to meet the beloved'], ['Geet-Shati', 'Collection of a hundred songs'], ['Mahakavya', 'Epic poem']],
    facts: ['Chanda Jha wrote a Maithili Ramayana', 'Yatri is Nagarjun’s Maithili pen-name', 'Geet-Shati published by Sahitya Akademi'],
    examples: ['Vidyapati’s padas', 'Keechak-Vadh', 'Chitra'],
    quiz: [
      ['Krishnajanm poet:', ['Manbodh', 'Chanda Jha', 'Lal Das', 'Govindadas'], 0, 'Manbodh.'],
      ['Keechak-Vadh poet:', ['Tantranath Jha', 'Surendra Jha Suman', 'Yatri', 'Lal Das'], 0, 'Tantranath Jha.'],
      ['Chitra poet:', ['Yatri', 'Vidyapati', 'Suman', 'Manbodh'], 0, 'Yatri (Nagarjun).'],
    ],
    compare: ['Two Ramayanas', ['Chanda Jha', 'Lal Das'], [['Kand prescribed', 'Sundar Kand', 'Bal Kand'], ['Focus', 'Hanuman’s mission', 'Rama’s birth and youth'], ['Style', 'Classical Maithili', 'Devotional narrative']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; quote padas.'], [['comparison'], 'Comparisons?', 'Compare Vidyapati with modern poets.']],
    recap: 'Vidyapati and Govindadas represent the lyric peak; Manbodh, Chanda Jha, Lal Das, Tantranath Jha and Suman represent narrative and epic poetry; Yatri and contemporary poets bring realism and modern concerns.',
    related: ['mai-literary-history-lesson', 'mai-prose-lesson'],
  },
  {
    id: 'mai-prose-lesson', topic: 'mai-prose',
    title: 'Prescribed Prose: Varna Ratnakar to Modern Fiction',
    description: 'Varna Ratnakar (2nd kallol); Khattar Kakak Tarang (Harimohan Jha); Lorik (Vijaya Manipadma); Prithvi Putra (Lalit); Bhaphait Chahak Jinagi (Sudhanshu Shekhar Choudhary); Kriti Rajkamlak (first ten stories); Katha-Sangrah.',
    objectives: ['Analyse Varna Ratnakar as early prose', 'Discuss Harimohan Jha’s satire and modern fiction', 'Interpret prescribed novels, plays and stories'],
    segments: [
      ['Varna Ratnakar and Harimohan Jha', 'Jyotirishwar’s Varna Ratnakar is organised in kallolas (waves); the second kallol offers descriptive catalogues (of a city, court or similar) valuable for social history and prose style. Harimohan Jha’s Khattar Kakak Tarang presents Khattar Kaka, an irreverent uncle who wittily questions orthodox interpretations of scripture—satire against superstition and hypocrisy.', ['Kallol structure', 'Descriptive catalogues', 'Khattar Kaka', 'Satire'], 'From catalogue to satire in Maithili prose.', 'Khattar Kaka’s witty reinterpretations.', 'Discuss satire in Khattar Kakak Tarang.'],
      ['Novels and drama', 'Lorik draws on the folk hero Lorik’s legend from the Mithila–Bhojpuri ballad tradition. Lalit’s Prithvi Putra and Sudhanshu Shekhar Choudhary’s Bhaphait Chahak Jinagi are prescribed modern works; read them for their depiction of Mithila society, characterisation, social realism and language, and place them in the development of modern Maithili prose.', ['Lorik legend', 'Prithvi Putra', 'Bhaphait Chahak Jinagi', 'Realism'], 'Folk legend and realism in Maithili fiction.', 'Lorik as folk hero.', 'Critically analyse a prescribed Maithili novel.'],
      ['Short stories', 'Kriti Rajkamlak (first ten stories) presents Rajkamal Chaudhary, a bold modernist exploring sexuality, urban alienation and moral hypocrisy. The Katha-Sangrah anthology (Maithili Academy) represents other modern story writers treating village change, women, migration and caste.', ['Rajkamal Chaudhary', 'Modernism', 'Katha-Sangrah', 'Social themes'], 'Maithili stories turn bold and modern.', 'Rajkamal’s urban characters.', 'Discuss Rajkamal Chaudhary as a story writer.'],
    ],
    terms: [['Kallol', 'Section (wave) of Varna Ratnakar'], ['Satire', 'Humorous criticism'], ['Katha', 'Story']],
    facts: ['Varna Ratnakar is 14th century', 'Khattar Kakak Tarang is by Harimohan Jha', 'Rajkamal Chaudhary wrote in Maithili and Hindi'],
    examples: ['Khattar Kaka', 'Lorik', 'Rajkamal’s stories'],
    quiz: [
      ['Khattar Kakak Tarang author:', ['Harimohan Jha', 'Lalit', 'Rajkamal', 'Yatri'], 0, 'Harimohan Jha.'],
      ['Prithvi Putra author:', ['Lalit', 'Sudhanshu Shekhar Choudhary', 'Vijaya Manipadma', 'Harimohan Jha'], 0, 'Lalit.'],
      ['Varna Ratnakar sections are called:', ['Sarga', 'Kallol', 'Kand', 'Adhyaya'], 1, 'Kallol.'],
    ],
    compare: ['Two prose writers', ['Harimohan Jha', 'Rajkamal Chaudhary'], [['Mode', 'Satire', 'Modernist realism'], ['Target', 'Orthodoxy, superstition', 'Hypocrisy, alienation'], ['Work', 'Khattar Kakak Tarang', 'Stories']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; these notes do not summarise plots.'], [['context'], 'Context?', 'Link texts to periods of Maithili literature.']],
    recap: 'Varna Ratnakar begins Maithili prose; Harimohan Jha satirises orthodoxy; Lorik, Prithvi Putra and Bhaphait Chahak Jinagi represent modern fiction and drama; Rajkamal Chaudhary and Katha-Sangrah represent modern stories.',
    related: ['mai-poetry-lesson', 'mai-literary-history-lesson'],
  },
]);
