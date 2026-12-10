// Optional subject: Malayalam Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-malayalam';

export const litMalayalam = defineOptional({
  id: S, name: 'Malayalam Literature', shortName: 'Malayalam', accent: 'jade', icon: 'feather',
  tagline: 'Language history and literary history in Paper I; prescribed poetry and prose in Paper II.',
  overview: 'Paper I covers theories of the origin of Malayalam, its relation to Tamil, the Pattu and Manipravalam traditions, folklore, early prose, standardisation and contemporary usage, and literary history from Ramacharitam to modernism in poetry and prose. Paper II tests prescribed poetry (old and modern) and prose (novel, story, drama, criticism, biography and autobiography). Answers are written in Malayalam; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language and Literary History', summary: 'Language history and literature.', topics: [
      [`${S}-p1-1`, 'mal-language', 'Early Malayalam and Standardisation', 'Origin theories, Pattu and Manipravalam, folklore, early prose and modern usage.'],
      [`${S}-p1-2`, 'mal-literary-history', 'Literary History', 'Ancient, medieval and modern poetry and prose.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Poetry and prose.', topics: [
      [`${S}-p2-1`, 'mal-poetry', 'Section A: Poetry', 'Ramacharitam to Attoor Ravivarma.'],
      [`${S}-p2-2`, 'mal-prose', 'Section B: Prose', 'Indulekha to Kannirum Kinavum.'],
    ] },
  ],
}, [
  {
    id: 'mal-language-lesson', topic: 'mal-language', level: 'Advanced',
    title: 'Origin, Pattu, Manipravalam and Standardisation of Malayalam',
    description: 'Theories of origin (Proto-Dravidian, Tamil, Sanskrit); Rajaraja Varma’s six nayas; Pattu school; Manipravalam; folklore; early prose; language of Pana, Kilippattu and Tullal; missionaries; contemporary, administrative, scientific and media Malayalam.',
    objectives: ['Evaluate theories of origin and the six nayas', 'Describe Pattu, Manipravalam, folklore and early prose', 'Explain standardisation and contemporary Malayalam'],
    segments: [
      ['Origin and relation to Tamil', 'Theories: Malayalam as an independent offshoot of Proto-Dravidian (L. V. Ramaswamy Iyer and others); as a descendant of (west-coast) Tamil (Caldwell and A. R. Rajaraja Varma); and the discredited claim of Sanskrit origin. Rajaraja Varma’s Keralapaniniyam (1896) listed six nayas (processes) separating Malayalam from Tamil, including anunasikatiprasaram (nasal assimilation), talavyadesam (palatalisation), svarasamvaranam (vowel change) and purushabheda nirasam (loss of personal endings on verbs). Malayalam emerged as distinct around the 9th–10th century.', ['Proto-Dravidian theory', 'Tamil origin theory', 'Six nayas', 'Loss of personal endings'], 'Malayalam separated from a west-coast Tamil stock.', 'avan vannu: no person marking on the verb.', 'Explain Rajaraja Varma’s six nayas.'],
      ['Pattu, Manipravalam, folklore and prose', 'Pattu is poetry in Dravidian metres with Tamil-like diction: Ramacharitam (about 12th–14th century), the Niranam works (Kannassa poets) and Cherusseri’s Krishnagatha (15th century). Manipravalam (defined in Lilatilakam as a blend of bhasha and Sanskrit) includes champus (Unniyachi Charitam), sandesa kavyas (Unnuneeli Sandesam), Chandrotsavam and later champus and Attakatha (Kathakali texts). Folklore: Vadakkan Pattukal (Northern Ballads of Thacholi Othenan and Unniyarcha), Thekkan Pattukal (Southern Ballads) and Mappila songs. Early prose: Bhashakautaliyam (commentary on the Arthashastra), Brahmandapuranam, Attaprakaram and Kramadipika (Koodiyattam manuals) and Nambiantamil.', ['Pattu', 'Manipravalam and Lilatilakam', 'Ballads and Mappila songs', 'Early prose'], 'Two streams—Dravidian Pattu and Sanskritised Manipravalam.', 'Unniyarcha in the Northern Ballads.', 'Discuss the linguistic features of Manipravalam.'],
      ['Standardisation and contemporary Malayalam', 'Pana (Poonthanam’s Jnanappana), Kilippattu (Ezhuthachan, the father of modern Malayalam) and Tullal (Kunchan Nambiar’s colloquial satire) shaped a common literary language. European missionaries (Arnos Pathiri, Benjamin Bailey’s printing, Hermann Gundert’s dictionary and grammar) and indigenous scholars (Kerala Varma, Rajaraja Varma) standardised grammar and script. Contemporary Malayalam is used in administration (official language policy), science and technology (terminology development) and a vibrant media; issues include English influence and script reform (1971 reformed script).', ['Ezhuthachan', 'Kunchan Nambiar', 'Gundert and Bailey', 'Administrative and media language'], 'Poets and missionaries built a standard.', 'Gundert’s Malayalam–English dictionary (1872).', 'Assess missionaries’ contribution to Malayalam.'],
    ],
    terms: [['Manipravalam', 'Blend of Malayalam and Sanskrit'], ['Pattu', 'Dravidian-metre poetry'], ['Lilatilakam', '14th-century grammar of Manipravalam']],
    facts: ['Keralapaniniyam published 1896', 'Gundert’s dictionary 1872', 'Lilatilakam is 14th century'],
    examples: ['Ramacharitam', 'Unnuneeli Sandesam', 'Northern Ballads'],
    quiz: [
      ['Author of Keralapaniniyam:', ['Kerala Varma', 'A. R. Rajaraja Varma', 'Gundert', 'Ezhuthachan'], 1, 'A. R. Rajaraja Varma.'],
      ['Text defining Manipravalam:', ['Ramacharitam', 'Lilatilakam', 'Krishnagatha', 'Kramadipika'], 1, 'Lilatilakam.'],
      ['Father of modern Malayalam:', ['Cherusseri', 'Ezhuthachan', 'Kunchan Nambiar', 'Poonthanam'], 1, 'Thunchath Ezhuthachan.'],
    ],
    compare: ['Two traditions', ['Pattu', 'Manipravalam'], [['Diction', 'Dravidian, Tamil-like', 'Sanskrit-mixed'], ['Metre', 'Dravidian', 'Sanskrit'], ['Works', 'Ramacharitam, Krishnagatha', 'Champus, sandesa kavyas']]],
    faqs: [[['answer'], 'Answer language?', 'Malayalam script.'], [['examples'], 'Examples?', 'Illustrate nayas with Tamil–Malayalam pairs.']],
    recap: 'Malayalam emerged from a west-coast Dravidian stock, separated from Tamil by processes like the six nayas; Pattu and Manipravalam, ballads and early prose shaped it; poets, missionaries and grammarians standardised it for modern administrative, scientific and media use.',
    related: ['mal-literary-history-lesson'],
  },
  {
    id: 'mal-literary-history-lesson', topic: 'mal-literary-history',
    title: 'History of Malayalam Literature',
    description: 'Pattu, Manipravalam, folk literature, Kilippattu, Tullal and Mahakavya; Venmani poets; Kavitraya; poetry after Kavitraya; modernism; drama, novel, short story, biography, travelogue, essay and criticism.',
    objectives: ['Trace ancient and medieval literature', 'Analyse modern poetry from Venmani to modernism', 'Outline modern prose genres'],
    segments: [
      ['Ancient and medieval', 'Pattu (Ramacharitam, Niranam works, Krishnagatha) and Manipravalam (champus, sandesa kavyas, Attakatha such as Unnayi Warrier’s Nalacharitam) form the classical base. Ezhuthachan’s Adhyatma Ramayanam Kilippattu (16th century), sung by a parrot, made devotional literature popular; Kunchan Nambiar’s Tullal (18th century) used satire and colloquial speech. Mahakavyas in the 19th–20th centuries (Kerala Varma, Ulloor’s Umakeralam) followed Sanskrit models.', ['Pattu and Manipravalam', 'Kilippattu', 'Tullal satire', 'Mahakavya'], 'From court to people’s poetry.', 'Ottan Tullal’s social satire.', 'Discuss Ezhuthachan’s contribution.'],
      ['Modern poetry', 'The Venmani poets wrote playful, colloquial verse. Romanticism arrived with the Kavitraya: Kumaran Asan (Veena Poovu, 1907; Chintavishtayaya Sita, social reform and philosophy), Ulloor (classical scholarship) and Vallathol (nationalism, Kerala Kalamandalam). After them came G. Sankara Kurup (first Jnanpith, 1965), Changampuzha, Vailoppilli, P. Kunhiraman Nair and Edassery. Modernism (1960s onward): Ayyappa Paniker’s Kurukshetram, Attoor Ravivarma, Akkitham and others; later O. N. V. Kurup and Sugathakumari blended lyricism and ecological concern.', ['Venmani poets', 'Kavitraya', 'G. and Vailoppilli', 'Modernism'], 'From Romanticism to modernism.', 'Veena Poovu’s fallen flower.', 'Discuss the contribution of the Kavitraya.'],
      ['Modern prose', 'Drama: from translations (Kerala Varma’s Abhijnana Sakuntalam) to social plays (V. T. Bhattathiripad’s Adukkalayil Ninnu Arangathekku, 1929; Thoppil Bhasi’s Ningalenne Communistakki, 1952) and modern theatre (C. J. Thomas, G. Sankara Pillai, Kavalam Narayana Panicker). Novel: Indulekha (1889), C. V. Raman Pillai’s historical novels, Thakazhi, Basheer, Kesavadev, Uroob, M. T. Vasudevan Nair, O. V. Vijayan. Short story: from Basheer and Karoor to modernists and N. S. Madhavan. Biography, travelogue (S. K. Pottekkatt), essay and criticism (Kuttikrishna Marar, Joseph Mundassery, M. Leelavathy) flourished.', ['Social drama', 'Novel pioneers', 'Short story', 'Criticism'], 'Prose genres mirrored social reform.', 'Ningalenne Communistakki and the KPAC.', 'Trace the development of the Malayalam novel.'],
    ],
    terms: [['Kilippattu', 'Parrot-song narrative'], ['Tullal', 'Satirical performance poetry'], ['Kavitraya', 'Asan, Ulloor and Vallathol']],
    facts: ['Indulekha published 1889', 'G. Sankara Kurup won first Jnanpith 1965', 'Veena Poovu published 1907'],
    examples: ['Adhyatma Ramayanam', 'Veena Poovu', 'Chemmeen'],
    quiz: [
      ['Tullal creator:', ['Ezhuthachan', 'Kunchan Nambiar', 'Cherusseri', 'Unnayi Warrier'], 1, 'Kunchan Nambiar.'],
      ['Veena Poovu poet:', ['Ulloor', 'Kumaran Asan', 'Vallathol', 'Changampuzha'], 1, 'Kumaran Asan.'],
      ['Ningalenne Communistakki:', ['Thoppil Bhasi', 'C. J. Thomas', 'V. T. Bhattathiripad', 'N. Krishna Pillai'], 0, 'Thoppil Bhasi.'],
    ],
    compare: ['Two poetic phases', ['Kavitraya', 'Modernism'], [['Mood', 'Romantic, reformist', 'Ironic, existential'], ['Form', 'Metrical', 'Free and experimental'], ['Poets', 'Asan, Ulloor, Vallathol', 'Paniker, Attoor, Akkitham']]],
    faqs: [[['periods'], 'Periods?', 'Know genres and representative works.'], [['prose'], 'Prose?', 'Cover drama, novel, story and criticism.']],
    recap: 'Malayalam literature grew from Pattu and Manipravalam through Kilippattu, Tullal and Mahakavya to the Kavitraya’s Romanticism, post-Kavitraya poetry and modernism, with rich modern drama, novel, story and criticism.',
    related: ['mal-language-lesson', 'mal-poetry-lesson'],
  },
  {
    id: 'mal-poetry-lesson', topic: 'mal-poetry',
    title: 'Prescribed Poetry: Ramacharitam to Attoor Ravivarma',
    description: 'Ramacharitam (Patalam 1); Kannassa Ramayanam (Balakandam, 25 stanzas); Unnuneeli Sandesam (Purvabhagam, 25 slokas); Mahabharatam Kilippattu (Bhishmaparvam); Asan, Vailoppilli, G. Sankara Kurup, N. V. Krishna Variar; O. N. V., Ayyappa Paniker, Akkitham, Attoor Ravivarma.',
    objectives: ['Analyse prescribed old and medieval poetry', 'Interpret Romantic and post-Romantic poems', 'Discuss modernist and ecological poems'],
    segments: [
      ['Old and medieval poems', 'Ramacharitam (first patalam) is the earliest Pattu work, with Dravidian diction, retelling the Yuddha Kanda. Kannassa Ramayanam (Balakandam) shows the Niranam poets’ lucid Pattu style. Unnuneeli Sandesam (14th century), a Manipravalam sandesa kavya modelled on Meghaduta, sends a message to the heroine Unnuneeli, describing the route through Kerala. Ezhuthachan’s Mahabharatam Kilippattu (Bhishmaparvam) narrates the war with devotional intensity.', ['Earliest Pattu', 'Niranam style', 'Sandesa kavya', 'Kilippattu narrative'], 'Old Malayalam in its classical forms.', 'Route descriptions in Unnuneeli Sandesam.', 'Discuss Unnuneeli Sandesam as a sandesa kavya.'],
      ['Romantic and post-Romantic poems', 'Asan’s Chintavishtayaya Sita (1919) presents Sita’s reflections after abandonment, questioning Rama’s justice—a landmark of psychological and feminist reading. Vailoppilli’s Kudiyozhikkal (“Eviction”) confronts class conflict and a landlord’s conscience. G. Sankara Kurup’s Perunthachan retells the legend of the master carpenter who kills his son out of envy. N. V. Krishna Variar’s Theevandiyile Pattu is a modern poem prescribed for its observation of modern life (read it in full).', ['Sita’s monologue', 'Eviction and class', 'Perunthachan legend', 'Modern observation'], 'Myth and society reinterpreted.', 'Sita questioning Rama.', 'Analyse Chintavishtayaya Sita.'],
      ['Modern poems', 'O. N. V. Kurup’s Bhoomikkoru Charamageetham (“Elegy for the Earth”) mourns ecological destruction. Ayyappa Paniker’s Kurukshetram (1960) launched modernism with fragmented imagery of inner war. Akkitham’s Pandatha Messanthi and Attoor Ravivarma’s Megharupan are prescribed modern poems—study their imagery, irony and sensibility.', ['Ecological elegy', 'Kurukshetram', 'Akkitham', 'Attoor’s imagery'], 'Modern poetry confronts crisis.', 'Earth’s elegy anticipating its death.', 'Discuss modernism in Ayyappa Paniker’s Kurukshetram.'],
    ],
    terms: [['Sandesa kavya', 'Messenger poem'], ['Patalam', 'Section of Ramacharitam'], ['Elegy', 'Poem of mourning']],
    facts: ['Chintavishtayaya Sita published 1919', 'Kurukshetram published 1960', 'O. N. V. Kurup won the Jnanpith 2007'],
    examples: ['Unnuneeli Sandesam', 'Perunthachan', 'Bhoomikkoru Charamageetham'],
    quiz: [
      ['Kudiyozhikkal poet:', ['G. Sankara Kurup', 'Vailoppilli', 'Asan', 'O. N. V.'], 1, 'Vailoppilli Sreedhara Menon.'],
      ['Kurukshetram poet:', ['Akkitham', 'Ayyappa Paniker', 'Attoor', 'O. N. V.'], 1, 'Ayyappa Paniker.'],
      ['Perunthachan poet:', ['G. Sankara Kurup', 'Vallathol', 'Ulloor', 'Changampuzha'], 0, 'G. Sankara Kurup.'],
    ],
    compare: ['Two Sitas', ['Valmiki’s Sita', 'Asan’s Sita'], [['Voice', 'Narrated', 'Inner monologue'], ['Stance', 'Endures', 'Questions and reflects'], ['Reading', 'Epic duty', 'Psychological, feminist']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; quote lines.'], [['context'], 'Context?', 'Link poems to their movement.']],
    recap: 'Ramacharitam, Kannassa Ramayanam, Unnuneeli Sandesam and the Mahabharatam Kilippattu represent classical poetry; Asan, Vailoppilli, G. and Krishna Variar reinterpret myth and society; O. N. V., Paniker, Akkitham and Attoor represent modern concerns.',
    related: ['mal-literary-history-lesson', 'mal-prose-lesson'],
  },
  {
    id: 'mal-prose-lesson', topic: 'mal-prose',
    title: 'Prescribed Prose: Indulekha to Kannirum Kinavum',
    description: 'Indulekha; Chemmeen; Khasakkinte Itihasam; Vanaprastham (M. T.); Higuita (N. S. Madhavan); 1128-il Crime 27 (C. J. Thomas); Bharataparyatanam (Kuttikrishna Marar); Nakshatrangalude Snehabhajanam (M. K. Sanu); Kannirum Kinavum (V. T. Bhattathiripad).',
    objectives: ['Analyse the three prescribed novels', 'Interpret prescribed stories and drama', 'Discuss criticism, biography and autobiography'],
    segments: [
      ['Novels', 'O. Chandu Menon’s Indulekha (1889) is the first major Malayalam novel: Indulekha, educated and independent, rejects the foolish Suri Nambudiripad for Madhavan—critique of Nair matriliny and Brahmin dominance. Thakazhi’s Chemmeen (1956) tells of Karuthamma, Pareekutty and Palani among the fisherfolk, with the myth of the sea goddess and fidelity. O. V. Vijayan’s Khasakkinte Itihasam (1969) follows Ravi in the village of Khasak—myth, existential angst and lyrical prose, a modernist landmark.', ['Indulekha’s reform', 'Chemmeen’s fisherfolk', 'Khasak’s myth', 'Modernism'], 'Three novels, three eras.', 'Karuthamma and the sea myth.', 'Discuss Khasakkinte Itihasam as a modernist novel.'],
      ['Stories and drama', 'M. T. Vasudevan Nair’s Vanaprastham collection includes the title story of a teacher and former student meeting late in life—memory, longing and restraint. N. S. Madhavan’s Higuita features Father Geevarghese, a priest and ex-footballer who protects a tribal girl, drawing on the goalkeeper Higuita’s daring. C. J. Thomas’s 1128-il Crime 27 is an experimental play breaking the illusion of the stage.', ['Vanaprastham', 'Higuita', 'Experimental drama', 'Modern sensibility'], 'Short forms explore modern lives.', 'Geevarghese as goalkeeper of justice.', 'Analyse the story Higuita.'],
      ['Criticism, biography and autobiography', 'Kuttikrishna Marar’s Bharataparyatanam (1950) is a celebrated critical re-reading of Mahabharata characters. M. K. Sanu’s Nakshatrangalude Snehabhajanam is a biography of the poet Changampuzha Krishna Pillai. V. T. Bhattathiripad’s Kannirum Kinavum is an autobiography of the Namboodiri reformer, recording his struggles against caste and gender oppression within the community.', ['Bharataparyatanam', 'Changampuzha biography', 'V. T.’s autobiography', 'Reform'], 'Criticism and life-writing illuminate culture.', 'V. T.’s fight for Namboodiri women.', 'Discuss Kannirum Kinavum as a reformist autobiography.'],
    ],
    terms: [['Marumakkathayam', 'Nair matrilineal system'], ['Modernism', 'Experimental, existential literature'], ['Autobiography', 'Self-written life story']],
    facts: ['Indulekha published 1889', 'Chemmeen published 1956', 'Khasakkinte Itihasam published 1969'],
    examples: ['Indulekha', 'Higuita', 'Bharataparyatanam'],
    quiz: [
      ['Chemmeen author:', ['Basheer', 'Thakazhi', 'Uroob', 'M. T.'], 1, 'Thakazhi Sivasankara Pillai.'],
      ['Khasakkinte Itihasam protagonist:', ['Madhavan', 'Ravi', 'Palani', 'Geevarghese'], 1, 'Ravi.'],
      ['Bharataparyatanam author:', ['M. K. Sanu', 'Kuttikrishna Marar', 'Mundassery', 'C. J. Thomas'], 1, 'Kuttikrishna Marar.'],
    ],
    compare: ['Two novels', ['Indulekha', 'Khasakkinte Itihasam'], [['Era', '19th-century reform', '1960s modernism'], ['Theme', 'Education, marriage', 'Existential quest'], ['Style', 'Realist, didactic', 'Lyrical, mythic']]],
    faqs: [[['reading'], 'Read originals?', 'Essential.'], [['comparison'], 'Comparisons?', 'Compare novels across eras.']],
    recap: 'Indulekha, Chemmeen and Khasakkinte Itihasam span reform, realism and modernism; M. T. and N. S. Madhavan’s stories and C. J. Thomas’s play represent modern short forms; Marar, Sanu and V. T. represent criticism, biography and autobiography.',
    related: ['mal-poetry-lesson', 'mal-literary-history-lesson'],
  },
]);
