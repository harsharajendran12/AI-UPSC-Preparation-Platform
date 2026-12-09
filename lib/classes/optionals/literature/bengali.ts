// Optional subject: Bengali Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-bengali';

export const litBengali = defineOptional({
  id: S, name: 'Bengali Literature', shortName: 'Bengali', accent: 'saffron', icon: 'feather',
  tagline: 'History of Bangla language and literature in Paper I; prescribed texts in Paper II.',
  overview: 'Paper I covers the history of the Bangla language—its descent, stages, dialects, prose forms, sound changes, standardisation and modern grammar—and the history of Bangla literature from Old Bangla to Tagore, post-Tagoreans, fiction and women’s writing. Paper II tests critical study of prescribed texts from Vaishnava padavali to Badal Sircar. Answers are written in Bangla; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — History of Language and Literature', summary: 'Language history and literary history.', topics: [
      [`${S}-p1-1`, 'bn-language', 'History of the Bangla Language', 'Descent, stages, dialects, sadhu and chalit, sound change and grammar.'],
      [`${S}-p1-2`, 'bn-literary-history', 'History of Bangla Literature', 'Old and Middle Bangla to Tagore and after.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Critical study of prescribed works.', topics: [
      [`${S}-p2-1`, 'bn-texts-a', 'Section A: Padavali to Tagore', 'Vaishnava poets, Mukunda, Krishnadas Kaviraj, Madhusudan, Bankim and Tagore.'],
      [`${S}-p2-2`, 'bn-texts-b', 'Section B: Tagore to Badal Sircar', 'Drama, fiction, essays and poetry of the 20th century.'],
    ] },
  ],
}, [
  {
    id: 'bn-language-lesson', topic: 'bn-language',
    title: 'History and Structure of the Bangla Language',
    description: 'Descent from Proto-Indo-European, Old, Middle and New Bangla, dialects, vocabulary, sadhu and chalit prose, processes of sound change, standardisation and romanisation, and phonology, morphology and syntax of modern Bangla.',
    objectives: ['Trace Bangla’s descent and historical stages', 'Explain dialects, vocabulary and sadhu–chalit forms', 'Define the major processes of sound change and modern grammar'],
    segments: [
      ['Descent and stages', 'Bangla descends from Proto-Indo-European through Indo-Iranian and Indo-Aryan: Old Indo-Aryan (Vedic and Sanskrit, from about 1500 BCE), Middle Indo-Aryan (Prakrits; eastern Magadhi Prakrit and Apabhramsha) and New Indo-Aryan (from about 900–1000 CE). Old Bangla (about 950–1200) is seen in the Charyapadas; Middle Bangla (about 1350–1800) in Srikrishnakirtan and later works; New Bangla from about 1800. Suniti Kumar Chatterji’s The Origin and Development of the Bengali Language (1926) is the classic account.', ['PIE to NIA', 'Magadhi Prakrit', 'Old, Middle, New', 'Chatterji’s ODBL'], 'Bangla is an eastern Magadhan language.', 'Charyapada features show early Bangla.', 'Draw a family tree from PIE to Bangla with dates.'],
      ['Dialects, vocabulary and prose forms', 'Chatterji classed dialects as Rarhi (west-central, basis of the standard), Vangali (east), Varendri (north-central), Kamarupi (north) and Jharkhandi (west). Vocabulary is tatsama, ardha-tatsama, tadbhava, deshi and foreign (Persian-Arabic, Portuguese, English). Sadhu bhasha (formal prose with full verb and pronoun forms, shaped by Vidyasagar and Bankim) gave way to chalit bhasha (colloquial standard based on Kolkata speech), championed by Pramatha Choudhuri’s Sabuj Patra (1914) and adopted by Tagore.', ['Five dialect groups', 'Vocabulary layers', 'Sadhu bhasha', 'Chalit bhasha'], 'Chalit made written Bangla closer to speech.', 'Sabuj Patra championed chalit prose.', 'Compare sadhu and chalit bhasha.'],
      ['Sound change and modern grammar', 'Key processes: apinihiti (anaptyxis—anticipating a vowel, e.g. kariya > koira), abhishruti (umlaut, completing the change, koira > kore), murdhanyibhavan (cerebralisation), nasikyibhavan (nasalisation), samibhavan (assimilation), sadrishya (analogy), svaragama (vowel insertion: initial, medial or svarabhakti, final), svarasangati (vowel harmony), and y-/w-shruti (glide insertion). Standardisation issues include spelling reform (Calcutta University 1936, later Bangla Academy rules) and romanisation. Modern Bangla has seven oral vowels, aspirated stops, conjuncts, rich word formation and compounds, and SOV sentence patterns.', ['Apinihiti and abhishruti', 'Svarasangati', 'Spelling reform', 'SOV syntax'], 'Sound laws explain Bangla’s forms.', 'kariya > koira > kore.', 'Explain apinihiti and abhishruti with examples.'],
    ],
    terms: [['Sadhu bhasha', 'Formal literary prose'], ['Chalit bhasha', 'Colloquial standard prose'], ['Abhishruti', 'Umlaut following anaptyxis']],
    facts: ['ODBL published in 1926', 'Sabuj Patra began in 1914', 'Calcutta University spelling rules in 1936'],
    examples: ['Charyapada', 'kariya > kore', 'Sabuj Patra'],
    quiz: [
      ['Author of ODBL:', ['Sukumar Sen', 'Suniti Kumar Chatterji', 'Haraprasad Shastri', 'Muhammad Shahidullah'], 1, 'Suniti Kumar Chatterji.'],
      ['Basis of standard colloquial:', ['Vangali', 'Rarhi', 'Varendri', 'Kamarupi'], 1, 'Rarhi.'],
      ['Sabuj Patra editor:', ['Tagore', 'Pramatha Choudhuri', 'Bankim', 'Vidyasagar'], 1, 'Pramatha Choudhuri.'],
    ],
    compare: ['Two prose forms', ['Sadhu', 'Chalit'], [['Verb forms', 'Full (koriyachhilam)', 'Short (korechhilam)'], ['Register', 'Formal', 'Colloquial'], ['Champions', 'Vidyasagar, Bankim', 'Pramatha Choudhuri, later Tagore']]],
    faqs: [[['examples'], 'Give examples?', 'Always illustrate sound changes with words.'], [['sources'], 'References?', 'Chatterji, Sukumar Sen and Paresh Chandra Majumdar.']],
    recap: 'Bangla descends through Magadhi Prakrit and has Old, Middle and New stages; it has five dialect groups, layered vocabulary, sadhu and chalit prose, and characteristic sound changes like apinihiti, abhishruti and vowel harmony.',
    related: ['bn-literary-history-lesson'],
  },
  {
    id: 'bn-literary-history-lesson', topic: 'bn-literary-history',
    title: 'History of Bangla Literature',
    description: 'Periodisation of Old and Middle Bangla, modernity and its roots, Middle Bangla forms (Mangal Kavya, Vaishnava lyrics, adapted epics, biographies), secular forms, 19th-century poetry, prose, drama, Tagore and post-Tagoreans, fiction and women in Bangla literature.',
    objectives: ['Periodise Bangla literature and explain the rise of modernity', 'Describe Middle Bangla forms and secular trends', 'Analyse modern poetry, prose, drama, fiction and women’s writing'],
    segments: [
      ['Old and Middle Bangla', 'Old Bangla: the Charyapadas (Buddhist Sahajiya songs, discovered by Haraprasad Shastri in Nepal, published 1916). Middle Bangla: Baru Chandidas’s Srikrishnakirtan; Mangal Kavyas (Manasa, Chandi, Dharma—Mukunda’s Chandimangal, Bharatchandra’s Annadamangal, 1752); Vaishnava padavali (Vidyapati, Chandidas, Jnanadas, Govindadas); adapted narratives (Krittivas’s Ramayana, Kashiram Das’s Mahabharata, Maladhar Basu’s Bhagavata-based Sri Krishna Vijaya); Chaitanya biographies (Brindavan Das, Krishnadas Kaviraj). Secular forms include Arakan court poetry (Daulat Qazi, Alaol’s Padmavati), Mymensingh ballads and Shakta songs (Ramprasad).', ['Charyapada', 'Mangal Kavya', 'Vaishnava padavali', 'Arakan court poets'], 'Devotion dominated, but secular voices emerged.', 'Alaol’s Padmavati from the Arakan court.', 'Trace the evolution of the Mangal Kavya.'],
      ['Modernity, poetry, prose and drama', 'Modernity grew from colonial print, Fort William College (1800), the Serampore missionaries, Rammohan Roy and Vidyasagar, English education and the Bengal Renaissance; it brought individualism, secular themes and new forms. Poetry: Madhusudan’s blank verse epic Meghnadbadh Kavya (1861), narrative poems of Hemchandra and Nabinchandra, and Biharilal Chakraborty’s lyricism leading to Tagore. Prose developed from Rammohan and Vidyasagar to Bankim and Tagore. Drama: Ramnarayan Tarkaratna, Madhusudan, Dinabandhu Mitra’s Nil Darpan (1860), Girish Ghosh, Tagore’s symbolic plays, and post-1944 drama from Bijon Bhattacharya’s Nabanna (IPTA) to group theatre (Sombhu Mitra, Utpal Dutt, Badal Sircar).', ['Bengal Renaissance', 'Madhusudan’s blank verse', 'Vidyasagar’s prose', 'Nabanna 1944'], 'Colonial encounter produced Bangla modernity.', 'Nil Darpan exposed indigo planters.', 'Discuss post-1944 Bangla drama.'],
      ['Tagore, fiction and women', 'Tagore (Nobel Prize 1913) dominated poetry, song, fiction and drama; post-Tagoreans of the Kallol era (1923 onwards)—Jibanananda Das, Sudhindranath Datta, Buddhadeva Bose, Bishnu Dey, Amiya Chakravarty—and Kazi Nazrul Islam sought new idioms. Fiction: Bankimchandra (historical and social novels), Tagore, Saratchandra (social realism and compassion for women), Bibhutibhusan (nature, rural life), Tarasankar (Rarh region, changing feudal order) and Manik Bandyopadhyay (Freudian and Marxist realism). Women creators include Rassundari Devi (Amar Jiban, 1876), Swarnakumari Devi, Begum Rokeya, Ashapurna Devi and Mahasweta Devi; created women range from Bankim’s heroines to Tagore’s Charulata.', ['Tagore', 'Kallol and post-Tagoreans', 'Major novelists', 'Women writers'], 'From Tagore’s shadow to plural voices.', 'Rassundari’s Amar Jiban as first autobiography.', 'Discuss women as creators and created in Bangla literature.'],
    ],
    terms: [['Mangal Kavya', 'Narrative poems glorifying a deity'], ['Padavali', 'Collection of Vaishnava lyrics'], ['Kallol', 'Modernist magazine and movement, 1923']],
    facts: ['Meghnadbadh Kavya published in 1861', 'Tagore won the Nobel in 1913', 'Nabanna staged in 1944'],
    examples: ['Annadamangal', 'Nil Darpan', 'Amar Jiban'],
    quiz: [
      ['Charyapada discoverer:', ['Dinesh Chandra Sen', 'Haraprasad Shastri', 'Sukumar Sen', 'Chatterji'], 1, 'Haraprasad Shastri.'],
      ['Nil Darpan playwright:', ['Girish Ghosh', 'Dinabandhu Mitra', 'Madhusudan', 'Tagore'], 1, 'Dinabandhu Mitra.'],
      ['Nabanna playwright:', ['Utpal Dutt', 'Bijon Bhattacharya', 'Badal Sircar', 'Sombhu Mitra'], 1, 'Bijon Bhattacharya.'],
    ],
    compare: ['Two eras', ['Middle Bangla', 'Modern Bangla'], [['Theme', 'Devotional, deity-centred', 'Human, secular, individual'], ['Forms', 'Mangal Kavya, padavali', 'Novel, lyric, drama, essay'], ['Patronage', 'Court and temple', 'Print and readership']]],
    faqs: [[['periodisation'], 'Dates?', 'Give approximate period boundaries and justify them.'], [['fiction'], 'Which novelists?', 'Bankim, Tagore, Saratchandra, Bibhutibhusan, Tarasankar, Manik.']],
    recap: 'Bangla literature moves from the Charyapadas and Middle Bangla devotional and secular forms to colonial modernity, Madhusudan, Bankim, Tagore and the post-Tagoreans, with a rich tradition of drama, fiction and women’s writing.',
    related: ['bn-language-lesson', 'bn-texts-a-lesson'],
  },
  {
    id: 'bn-texts-a-lesson', topic: 'bn-texts-a', level: 'Advanced',
    title: 'Prescribed Texts (Section A): Padavali to Tagore',
    description: 'Vaishnava Padavali (Vidyapati, Chandidas, Jnanadas, Govindadas, Balaramdas); Chandimangal (Kalketu episode) by Mukunda; Chaitanya Charitamrita (Madhya Lila) by Krishnadas Kaviraj; Meghnadbadh Kavya by Madhusudan Dutta; Kapalkundala, Samya and Bangadesher Krishak by Bankimchandra; Sonar Tari and Chhinnapatravali by Tagore.',
    objectives: ['Identify each prescribed text, author and genre', 'Analyse themes and style of medieval texts', 'Analyse Madhusudan, Bankim and early Tagore'],
    segments: [
      ['Medieval texts', 'Vaishnava padavali express Radha–Krishna love as devotion through stages such as purvaraga, abhisara, mathur and viraha; Vidyapati wrote in Brajabuli with ornate craft, Chandidas with direct emotional intensity, Jnanadas and Govindadas (Brajabuli virtuosity) followed Chaitanya, and Balaramdas wrote vatsalya (parental love) lyrics. Mukunda’s Chandimangal (16th century) has the Kalketu episode, a hunter blessed by Chandi who builds a kingdom—praised for realism about poverty and society. Krishnadas Kaviraj’s Chaitanya Charitamrita (Madhya Lila) combines biography and Gaudiya Vaishnava theology.', ['Stages of love', 'Vidyapati vs Chandidas', 'Kalketu’s realism', 'Charitamrita theology'], 'Medieval texts blend devotion and social life.', 'Phullara’s barahmasya of hardship in Chandimangal.', 'Compare Vidyapati and Chandidas.'],
      ['Madhusudan and Bankim', 'Meghnadbadh Kavya (1861) retells the Ramayana episode of Meghnad’s killing in blank verse (amitrakshar chhanda), making Ravana and Meghnad tragic heroes in Miltonic and Homeric style. Bankim’s Kapalkundala (1866) tells of a girl raised by a Kapalika in the wilderness, married to Nabakumar, exploring nature versus society and fate. Samya (1879) is an essay on equality influenced by Rousseau, Mill and socialism; Bangadesher Krishak (1872) exposes exploitation of Bengal’s peasants under zamindars and the Permanent Settlement.', ['Blank verse epic', 'Tragic Ravana', 'Kapalkundala’s nature', 'Bankim on equality and peasants'], 'Modernity rewrote epics and social thought.', 'Ravana as a grieving father.', 'Discuss Meghnadbadh Kavya as an epic.'],
      ['Early Tagore', 'Sonar Tari (1894) includes the title poem of the golden boat (harvest taken, poet left behind), and poems of the Shelaidaha years on nature, life’s fullness and the jivan-devata idea. Chhinnapatravali comprises letters Tagore wrote mostly to his niece Indira Devi from the Padma estates (1880s–1890s), revealing his observations of rural Bengal and the origins of his stories and poems.', ['Sonar Tari title poem', 'Shelaidaha years', 'Chhinnapatra letters', 'Nature and rural life'], 'Tagore’s Padma years shaped his art.', 'Letters describing boats and peasants on the Padma.', 'Interpret the title poem Sonar Tari.'],
    ],
    terms: [['Amitrakshar chhanda', 'Blank verse introduced by Madhusudan'], ['Purvaraga', 'Love before union'], ['Jivan-devata', 'Tagore’s inner life-deity']],
    facts: ['Meghnadbadh Kavya published in 1861', 'Kapalkundala published in 1866', 'Sonar Tari published in 1894'],
    examples: ['Kalketu episode', 'Meghnad’s death', 'Sonar Tari'],
    quiz: [
      ['Kalketu episode is in:', ['Manasamangal', 'Chandimangal', 'Annadamangal', 'Dharmamangal'], 1, 'Mukunda’s Chandimangal.'],
      ['Samya author:', ['Tagore', 'Bankimchandra', 'Vidyasagar', 'Madhusudan'], 1, 'Bankimchandra.'],
      ['Chhinnapatra letters mainly to:', ['Mrinalini Devi', 'Indira Devi', 'Kadambari Devi', 'Swarnakumari'], 1, 'Indira Devi.'],
    ],
    compare: ['Two Bankim works', ['Kapalkundala', 'Bangadesher Krishak'], [['Genre', 'Romance novel', 'Social essay'], ['Theme', 'Nature, fate, love', 'Peasant exploitation'], ['Tone', 'Lyrical, tragic', 'Analytical, reformist']]],
    faqs: [[['quotations'], 'Quote lines?', 'Short accurate quotations strengthen answers.'], [['context'], 'Context?', 'Link texts to their literary period.']],
    recap: 'Vaishnava poets turned divine love into lyric; Mukunda’s Kalketu episode shows social realism; Krishnadas Kaviraj blends biography and theology; Madhusudan’s epic, Bankim’s novel and essays, and Tagore’s Sonar Tari and letters mark Bangla modernity.',
    related: ['bn-literary-history-lesson', 'bn-texts-b-lesson'],
  },
  {
    id: 'bn-texts-b-lesson', topic: 'bn-texts-b',
    title: 'Prescribed Texts (Section B): Tagore to Badal Sircar',
    description: 'Raktakarabi and Nabajatak by Tagore; Grihadaha by Saratchandra; Prabandha Samgraha by Pramatha Choudhuri; Aranyak by Bibhutibhusan; short stories of Manik Bandyopadhyay; Shrestha Kavita by Jibanananda Das; Jagori by Satinath Bhaduri; Ebam Indrajit by Badal Sircar.',
    objectives: ['Identify each prescribed text, author and form', 'Analyse themes of modernity, nature, realism and alienation', 'Write comparative critical answers'],
    segments: [
      ['Tagore and Saratchandra', 'Raktakarabi (Red Oleanders, 1920s) is a symbolic play set in Yakshapuri, where a hidden King rules a mining town that dehumanises workers; Nandini embodies life and love, and Ranjan’s death prompts revolt—a critique of greed and mechanisation. Nabajatak (1940) contains late poems of reflection on age, modernity and death. Saratchandra’s Grihadaha (1920) is a triangle among Mahim, Suresh and Achala, exploring desire, morality and the conflict of Brahmo and Hindu values.', ['Yakshapuri allegory', 'Nandini', 'Late Tagore', 'Achala’s dilemma'], 'Symbol and realism examine modern lives.', 'Gold mining as symbol of greed.', 'Analyse the symbolism of Raktakarabi.'],
      ['Essays, nature and stories', 'Pramatha Choudhuri’s essays (pen-name Birbal) champion chalit prose, wit and rational modernity. Bibhutibhusan’s Aranyak (1939) is narrated by Satyacharan, a manager clearing forest in Bihar, who records the beauty of the forest and the lives of poor people—an elegy for nature lost to development. Manik Bandyopadhyay’s stories (Pragaitihasik, Sarisrip, Atashi Mami and others) probe primal instincts, sexuality, hunger and class with Freudian and later Marxist realism.', ['Birbal’s wit', 'Aranyak’s forest', 'Manik’s realism', 'Pragaitihasik’s Bhikhu'], 'Prose explores reason, nature and instinct.', 'Bhikhu in Pragaitihasik as primal survivor.', 'Discuss nature in Aranyak.'],
      ['Jibanananda, Bhaduri and Sircar', 'Jibanananda Das (Banalata Sen, Rupasi Bangla) is the major post-Tagore poet of solitude, history, death and Bengal’s landscape, with surreal imagery. Satinath Bhaduri’s Jagori (1945; first Rabindra Puraskar) uses inner monologues of a family—father, mother and two sons—on the night before a hanging, set in the 1942 movement, exploring ideology and love. Badal Sircar’s Ebam Indrajit (1963) is an absurdist play of middle-class monotony and alienation, with the restless Indrajit questioning routine life.', ['Banalata Sen', 'Jagori’s monologues', 'Ebam Indrajit', 'Absurdism'], 'Modern Bangla writing turns inward and absurd.', 'Indrajit as everyman questioning routine.', 'Discuss alienation in Ebam Indrajit.'],
    ],
    terms: [['Birbal', 'Pramatha Choudhuri’s pen-name'], ['Interior monologue', 'Narration of characters’ thoughts'], ['Third Theatre', 'Badal Sircar’s intimate theatre']],
    facts: ['Aranyak published in 1939', 'Jagori won first Rabindra Puraskar', 'Ebam Indrajit written in 1963'],
    examples: ['Raktakarabi', 'Aranyak', 'Banalata Sen'],
    quiz: [
      ['Nandini appears in:', ['Dakghar', 'Raktakarabi', 'Muktadhara', 'Achalayatan'], 1, 'Raktakarabi.'],
      ['Aranyak narrator:', ['Apu', 'Satyacharan', 'Bhikhu', 'Indrajit'], 1, 'Satyacharan.'],
      ['Jagori author:', ['Tarasankar', 'Satinath Bhaduri', 'Manik', 'Bibhutibhusan'], 1, 'Satinath Bhaduri.'],
    ],
    compare: ['Two plays', ['Raktakarabi', 'Ebam Indrajit'], [['Mode', 'Symbolic', 'Absurdist'], ['Critique', 'Greed, mechanisation', 'Middle-class monotony'], ['Hope', 'Revolt led by Nandini', 'Uncertain, cyclical']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; quote short passages.'], [['comparison'], 'Comparisons?', 'Compare Tagore and Sircar, or Bibhutibhusan and Manik.']],
    recap: 'Raktakarabi and Nabajatak show Tagore’s symbolic and late modes; Grihadaha, Aranyak and Manik’s stories explore desire, nature and instinct; Choudhuri’s essays, Jibanananda’s poems, Jagori and Ebam Indrajit chart Bangla modernity.',
    related: ['bn-texts-a-lesson', 'bn-literary-history-lesson'],
  },
]);
