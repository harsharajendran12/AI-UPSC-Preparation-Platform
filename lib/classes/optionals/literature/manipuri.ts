// Optional subject: Manipuri Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-manipuri';

export const litManipuri = defineOptional({
  id: S, name: 'Manipuri Literature', shortName: 'Manipuri', accent: 'rose', icon: 'feather',
  tagline: 'Manipuri language, literary history, folk literature and culture in Paper I; prescribed texts in Paper II.',
  overview: 'Paper I covers the characteristics, history, script, phonology, morphology and syntax of Manipuri (Meiteilon), the literary history of the early, medieval and modern periods, folk literature, and aspects of Manipuri culture. Paper II tests old and medieval texts and modern poetry, epic, drama, novel, short story and prose. Answers are written in Manipuri; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language, Literature and Culture', summary: 'Language structure; literary history, folk literature and culture.', topics: [
      [`${S}-p1-1`, 'mni-language', 'The Manipuri Language', 'Characteristics, history, script, phonology, morphology and syntax.'],
      [`${S}-p1-2`, 'mni-literary-history', 'Literary History, Folk Literature and Culture', 'Early, medieval and modern periods; folk forms; faith, arts and games.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Old, medieval and modern texts.', topics: [
      [`${S}-p2-1`, 'mni-texts-old', 'Section A: Old and Medieval Literature', 'Numit Kappa to Chandrakirti Jila Changba.'],
      [`${S}-p2-2`, 'mni-texts-modern', 'Section B: Modern Literature', 'Poetry, epic, drama, novel, short story and prose.'],
    ] },
  ],
}, [
  {
    id: 'mni-language-lesson', topic: 'mni-language',
    title: 'The Manipuri Language: History, Script and Structure',
    description: 'General characteristics and development, status among Tibeto-Burman languages, recent studies, old Manipuri script; phonology (vowels, consonants, juncture, tone, clusters, syllables); morphology (word classes, roots, affixes, grammatical categories, compounding); syntax.',
    objectives: ['Explain the history and status of Manipuri', 'Describe its script, sounds and tone', 'Analyse morphology and syntax'],
    segments: [
      ['History, status and script', 'Manipuri (Meiteilon) is a Tibeto-Burman language spoken in Manipur and by Meitei communities in Assam, Tripura, Bangladesh and Myanmar; it is a lingua franca of Manipur, the state’s official language and in the Eighth Schedule (1992). It has one of the longest written traditions among Tibeto-Burman languages of North-East India. The old Meitei Mayek script was displaced by Bengali script after Hinduisation in the 18th century; Meitei Mayek has been revived and is now officially promoted. Recent studies include descriptive grammars and dictionaries by Indian and international linguists.', ['Tibeto-Burman', 'Lingua franca', 'Eighth Schedule 1992', 'Meitei Mayek revival'], 'An old literary language of the North-East.', 'Meitei Mayek in schools again.', 'Discuss the evolution of the Manipuri script.'],
      ['Phonology', 'Manipuri has a small vowel inventory and a consonant system with aspiration contrasts; it is tonal (generally described with two tones, level and falling). Consonant clusters are limited and occur mainly in loans; syllables follow (C)V(C) patterns. Juncture (pause) distinguishes phrases.', ['Vowels and consonants', 'Tone', 'Clusters', 'Syllable patterns'], 'Tone and syllable shape matter.', 'Tone distinguishing word pairs.', 'Describe the phonology of Manipuri.'],
      ['Morphology and syntax', 'Manipuri is agglutinative: roots (free and bound) take prefixes and many suffixes marking case, aspect, mood and evidentiality. Gender is lexical (natural), number is marked optionally, person through pronouns; cases are suffixes; aspects are prominent (tense is less grammaticalised). Compounding (samas) and sound joining (sandhi) form new words. Word order is SOV with postpositions; sentence types include declarative, interrogative, imperative and complex clauses.', ['Agglutination', 'Aspect over tense', 'Compounding', 'SOV'], 'Suffixes do the grammatical work.', 'Verb suffix chains.', 'Explain grammatical categories in Manipuri.'],
    ],
    terms: [['Meiteilon', 'Manipuri language'], ['Meitei Mayek', 'Indigenous Manipuri script'], ['Aspect', 'Grammatical view of action’s completion']],
    facts: ['Manipuri entered the Eighth Schedule in 1992', 'Bengali script used from 18th century', 'Meitei Mayek revived officially'],
    examples: ['Tone pairs', 'Suffix chains', 'Meitei Mayek'],
    quiz: [
      ['Manipuri belongs to:', ['Indo-Aryan', 'Tibeto-Burman', 'Austroasiatic', 'Dravidian'], 1, 'Tibeto-Burman.'],
      ['Eighth Schedule inclusion:', ['1967', '1992', '2003', '2011'], 1, '1992.'],
      ['Indigenous script:', ['Ol Chiki', 'Meitei Mayek', 'Takri', 'Tirhuta'], 1, 'Meitei Mayek.'],
    ],
    compare: ['Two scripts', ['Meitei Mayek', 'Bengali script'], [['Origin', 'Indigenous', 'Adopted in 18th century'], ['Use', 'Puyas, revived today', 'Much of modern literature'], ['Status', 'Officially promoted', 'Declining']]],
    faqs: [[['answer'], 'Answer script?', 'Follow current UPSC instructions on script.'], [['examples'], 'Examples?', 'Illustrate with Manipuri words.']],
    recap: 'Manipuri is a Tibeto-Burman lingua franca with a long written tradition and revived Meitei Mayek script; it is tonal, agglutinative, aspect-oriented and SOV.',
    related: ['mni-literary-history-lesson'],
  },
  {
    id: 'mni-literary-history-lesson', topic: 'mni-literary-history',
    title: 'Manipuri Literary History, Folk Literature and Culture',
    description: 'Early (to 17th century), medieval (18th–19th century) and modern periods; legend, folktale, folksong, ballad, proverb and riddle; pre-Hindu faith, Hinduisation and syncretism; Lai Haraoba, Maha Ras; indigenous games.',
    objectives: ['Trace the three periods of Manipuri literature', 'Describe folk literature', 'Explain Manipuri faith, arts and games'],
    segments: [
      ['Three periods', 'Early literature (to the 17th century) consists of puyas—texts on creation, rituals, royal chronicles (Cheitharol Kumbaba) and legends—in archaic diction rooted in Sanamahi faith. The medieval period (18th–19th century) followed Hinduisation under Pamheiba (Garib Niwaz, early 18th century), when many puyas were reportedly burnt (Puya Meithaba); translations and adaptations of the Ramayana and Mahabharata and chronicles of wars appeared. Modern literature (from the early 20th century) brought the novel (L. Kamal Singh’s Madhabi, 1930), modern poetry (Kh. Chaoba Singh, Kamal, Minaketan), epic (H. Anganghal’s Khamba Thoibi Sheireng), drama and short story, with new themes and diction.', ['Puyas', 'Hinduisation', 'Translations', 'Modern genres'], 'Manipuri literature reflects religious change.', 'Madhabi as first Manipuri novel.', 'Discuss the medieval period of Manipuri literature.'],
      ['Folk literature', 'Folk literature includes legends (the Moirang Kangleirol cycle of Khamba and Thoibi), folktales (animal tales and trickster stories), folksongs (khullang eshei, work and festival songs), ballads sung by pena (a fiddle) singers, proverbs and riddles expressing community wisdom.', ['Moirang legends', 'Folktales', 'Pena ballads', 'Proverbs and riddles'], 'Folk forms preserve Meitei memory.', 'Khamba and Thoibi legend.', 'Discuss Manipuri folk literature.'],
      ['Culture', 'Pre-Hindu Meitei faith (Sanamahism) worships Sanamahi, Pakhangba, Leimarel and the umang lai (forest deities). Hinduisation (Gaudiya Vaishnavism) from the 18th century produced syncretism—Vaishnava and indigenous rites coexisting. Lai Haraoba is the festival of the gods (pre-Hindu ritual dance); Maha Ras (Ras Lila), developed by Rajarshi Bhagyachandra in the 18th century, is the core of Manipuri classical dance. Indigenous games: Sagol Kangjei (the origin of modern polo), Khong Kangjei (hockey-like on foot) and Kang (a skill game).', ['Sanamahism', 'Syncretism', 'Lai Haraoba and Ras', 'Sagol Kangjei'], 'Manipur blends indigenous and Vaishnava culture.', 'Polo originated as Sagol Kangjei.', 'Discuss syncretism in Manipuri culture.'],
    ],
    terms: [['Puya', 'Ancient Meitei text'], ['Lai Haraoba', 'Festival pleasing the gods'], ['Sagol Kangjei', 'Indigenous polo']],
    facts: ['Madhabi published 1930', 'Ras Lila developed in 18th century', 'Polo originated in Manipur'],
    examples: ['Cheitharol Kumbaba', 'Lai Haraoba', 'Khamba–Thoibi'],
    quiz: [
      ['First Manipuri novel:', ['Jahera', 'Madhabi', 'Laman', 'Khamba Thoibi'], 1, 'Madhabi by L. Kamal Singh.'],
      ['Ruler who Hinduised Manipur:', ['Bhagyachandra', 'Pamheiba (Garib Niwaz)', 'Chandrakirti', 'Kyamba'], 1, 'Pamheiba (Garib Niwaz).'],
      ['Origin of polo:', ['Khong Kangjei', 'Sagol Kangjei', 'Kang', 'Mukna'], 1, 'Sagol Kangjei.'],
    ],
    compare: ['Two festivals', ['Lai Haraoba', 'Maha Ras'], [['Origin', 'Pre-Hindu', 'Vaishnava (18th century)'], ['Deities', 'Umang lai', 'Krishna and Radha'], ['Form', 'Ritual dance', 'Classical dance-drama']]],
    faqs: [[['periods'], 'Periods?', 'Know background, themes and diction for each.'], [['culture'], 'Culture?', 'Link culture to literature.']],
    recap: 'Manipuri literature moved from puyas through Hinduised medieval texts to modern genres; folk literature preserves legends, songs and wisdom; culture blends Sanamahi faith with Vaishnavism, seen in Lai Haraoba, Ras Lila and indigenous games.',
    related: ['mni-language-lesson', 'mni-texts-old-lesson'],
  },
  {
    id: 'mni-texts-old-lesson', topic: 'mni-texts-old',
    title: 'Prescribed Old and Medieval Texts',
    description: 'Numit Kappa; Thawanthaba Hiran; Naothingkhong Phambal Kaba; Panthoibi Khonggul; Samsok Ngamba; Ramayana Adi Kanda; Dhananjoy Laibu Ningba; Chandrakirti Jila Changba.',
    objectives: ['Identify prescribed old texts and editors', 'Analyse themes of myth, kingship and love', 'Discuss medieval texts on war, epic and kingship'],
    segments: [
      ['Old texts', 'Numit Kappa (ed. O. Bhogeswar Singh) is an archaic narrative of shooting down one of two suns—myth of cosmic order and kingship. Thawanthaba Hiran (ed. M. Gourachandra Singh) and Naothingkhong Phambal Kaba (ed. N. Khelchandra Singh) concern early kings and royal ascension. Panthoibi Khonggul (ed. M. Chandra Singh) narrates the goddess Panthoibi’s love and elopement with Nongpok Ningthou—a foundational romance in Meitei myth and ritual.', ['Numit Kappa', 'Royal narratives', 'Panthoibi’s love', 'Archaic diction'], 'Myth and kingship in old Manipuri.', 'Panthoibi as goddess of love and war.', 'Discuss the theme of Numit Kappa.'],
      ['Medieval texts', 'Samsok Ngamba (ed. M. Chandra Singh) chronicles the conquest of Samsok (a Shan/Burmese kingdom)—martial history. Ramayana Adi Kanda (ed. R. K. Snahal Singh) represents early adaptation of the epic after Hinduisation. Dhananjoy Laibu Ningba (ed. N. Khelchandra Singh) and Chandrakirti Jila Changba (ed. O. Bhogeswar Singh) concern royal deeds and kingship of later rulers (Chandrakirti was a 19th-century king).', ['War chronicle', 'Ramayana adaptation', 'Royal deeds', '19th-century kingship'], 'Medieval texts record war and new faith.', 'Epic retold in Manipuri idiom.', 'Analyse Samsok Ngamba as a war narrative.'],
      ['Approach', 'For each text, know editor, period, genre, theme, diction and style. Archaic Manipuri vocabulary and formulaic expressions characterise old texts; medieval texts show Sanskrit-Bengali influence alongside native idiom.', ['Editor and period', 'Theme and style', 'Archaic diction', 'Sanskrit influence'], 'Context, theme, diction.', 'Comparing old and medieval diction.', 'Compare the diction of old and medieval Manipuri texts.'],
    ],
    terms: [['Khonggul', 'Path or journey narrative'], ['Ngamba', 'Conquest'], ['Puya', 'Ancient text']],
    facts: ['Panthoibi Khonggul edited by M. Chandra Singh', 'Numit Kappa edited by O. Bhogeswar Singh', 'Chandrakirti was a 19th-century king'],
    examples: ['Numit Kappa', 'Panthoibi Khonggul', 'Samsok Ngamba'],
    quiz: [
      ['Panthoibi Khonggul editor:', ['M. Chandra Singh', 'O. Bhogeswar Singh', 'N. Khelchandra Singh', 'R. K. Snahal Singh'], 0, 'M. Chandra Singh.'],
      ['Ramayana Adi Kanda editor:', ['R. K. Snahal Singh', 'M. Gourachandra Singh', 'O. Bhogeswar Singh', 'Kh. Chaoba Singh'], 0, 'R. K. Snahal Singh.'],
      ['Numit Kappa concerns:', ['A flood', 'Shooting a sun', 'A war with Burma', 'A royal wedding'], 1, 'Shooting down one of two suns.'],
    ],
    compare: ['Two periods', ['Old', 'Medieval'], [['Themes', 'Myth, cosmic order, kingship', 'War, epic, royal deeds'], ['Diction', 'Archaic Meitei', 'Sanskrit-Bengali influenced'], ['Faith', 'Sanamahi', 'Vaishnava']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; these notes give context only.'], [['editors'], 'Editors?', 'Learn editor–text pairs.']],
    recap: 'Old texts like Numit Kappa and Panthoibi Khonggul express myth and kingship in archaic diction; medieval texts like Samsok Ngamba, the Ramayana Adi Kanda and royal chronicles reflect war, Hinduisation and kingship.',
    related: ['mni-literary-history-lesson', 'mni-texts-modern-lesson'],
  },
  {
    id: 'mni-texts-modern-lesson', topic: 'mni-texts-modern', level: 'Advanced',
    title: 'Prescribed Modern Texts: Poetry, Epic, Drama, Fiction and Prose',
    description: 'Poems from Manipuri Sheireng and Kanchi Sheireng; epics Kansa Bodha and Khamba-Thoibi Sheireng; plays Areppa Marup, Matric Pass and Judge Saheb ki Imung; novels Madhabi, Jahera, Laman and Imphal Amasung Magi Ishing Nungsitki Phibam; short stories and prose anthologies.',
    objectives: ['Analyse prescribed modern poems and epics', 'Discuss prescribed drama and novels', 'Interpret short stories and prose essays'],
    segments: [
      ['Poetry and epic', 'Prescribed poets include Kh. Chaoba Singh (Pi Thadoi, Loktak—nature and Romantic nationalism), L. Kamal Singh (Nirjanata, Biswa-Prem—mysticism and humanism), A. Minaketan, L. Samarendra, E. Nilakanta (Manipur), Shri Biren and Th. Ibopishak (modernist irony, Anouba Thunglaba Jiba). Epics: A. Dorendrajit Singh’s Kansa Bodha (Krishna slaying Kansa) and H. Anganghal Singh’s Khamba-Thoibi Sheireng, a celebrated epic on the Moirang legend of Khamba and Thoibi in the pena-ballad style.', ['Romantic poets', 'Modernist poets', 'Kansa Bodha', 'Khamba-Thoibi Sheireng'], 'From Romanticism to modernism in verse.', 'Loktak Lake as poetic symbol.', 'Discuss Khamba-Thoibi Sheireng as an epic.'],
      ['Drama and novel', 'Plays: S. Lalit Singh’s Areppa Marup, G. C. Tongbra’s satirical Matric Pass and A. Samarendra’s Judge Saheb ki Imung—social satire and family conflict. Novels: L. Kamal Singh’s Madhabi (1930, first Manipuri novel, romance and idealism), H. Anganghal Singh’s Jahera, H. Guno Singh’s Laman, and Pacha Meetei’s Imphal Amasung Magi Ishing Nungsitki Phibam (urban Imphal’s modern life and alienation).', ['Tongbra’s satire', 'Madhabi', 'Jahera and Laman', 'Pacha Meetei'], 'Drama and fiction show social change.', 'Matric Pass mocking education obsession.', 'Discuss G. C. Tongbra as a satirist.'],
      ['Short stories and prose', 'Short story anthologies (Kanchi Warimacha, Parishadki Khangatlaba Warimacha, Anouba Manipuri Warimacha) include R. K. Shitaljit, M. K. Binodini, Kh. Prakash, S. Nilbir Shastri, R. K. Elangba, N. Kunjamohon and E. Dinamani—themes of women, morality, poverty, insurgency and change. Prose anthologies include essays such as Kh. Chaoba Singh on Khamba-Thoibi and the mahakavya, Ch. Manihar Singh on Lai Haraoba, Ch. Pishak Singh on society and culture, M. K. Binodini’s essays, and a translated essay by Eric Newton on art.', ['Story anthologies', 'M. K. Binodini', 'Essays on culture', 'Translation'], 'Modern prose voices social realities.', 'Binodini’s stories of women.', 'Critically analyse a prescribed short story.'],
    ],
    terms: [['Sheireng', 'Poetry'], ['Warimacha', 'Short story'], ['Wareng', 'Prose essay']],
    facts: ['Khamba-Thoibi Sheireng by H. Anganghal Singh', 'Matric Pass by G. C. Tongbra', 'Madhabi published 1930'],
    examples: ['Khamba-Thoibi Sheireng', 'Matric Pass', 'Imphal Amasung…'],
    quiz: [
      ['Kansa Bodha poet:', ['A. Dorendrajit Singh', 'H. Anganghal Singh', 'Kh. Chaoba Singh', 'L. Kamal Singh'], 0, 'A. Dorendrajit Singh.'],
      ['Jahera novelist:', ['H. Anganghal Singh', 'H. Guno Singh', 'Pacha Meetei', 'L. Kamal Singh'], 0, 'H. Anganghal Singh.'],
      ['Matric Pass playwright:', ['S. Lalit Singh', 'G. C. Tongbra', 'A. Samarendra', 'R. K. Elangba'], 1, 'G. C. Tongbra.'],
    ],
    compare: ['Two novels', ['Madhabi', 'Imphal Amasung…'], [['Era', 'Early modern (1930)', 'Late modern'], ['Theme', 'Romance, idealism', 'Urban alienation'], ['Style', 'Romantic', 'Realist, modernist']]],
    faqs: [[['volume'], 'Many texts?', 'Build an author–title–genre–theme chart.'], [['reading'], 'Read originals?', 'Essential.']],
    recap: 'Modern Manipuri texts span Romantic and modernist poetry, the epics Kansa Bodha and Khamba-Thoibi Sheireng, satirical and social drama, novels from Madhabi to Pacha Meetei, and short stories and essays on society and culture.',
    related: ['mni-texts-old-lesson', 'mni-literary-history-lesson'],
  },
]);
