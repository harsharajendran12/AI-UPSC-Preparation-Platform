// Optional subject: Konkani Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-konkani';

export const litKonkani = defineOptional({
  id: S, name: 'Konkani Literature', shortName: 'Konkani', accent: 'jade', icon: 'feather',
  tagline: 'Konkani language and literary history in Paper I; prescribed prose and poetry in Paper II.',
  overview: 'Paper I covers the origin, variants, grammar and standardisation of Konkani, and its literary history with social and cultural background, Indian and Western influences, modern trends and folklore. Paper II tests prescribed prose (anthologies, novels, essays, drama) and poetry. Answers are written in Konkani; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language and Literary History', summary: 'Language history and literature.', topics: [
      [`${S}-p1-1`, 'kok-language', 'History of the Konkani Language', 'Origin, variants, grammar, lexicography and standardisation.'],
      [`${S}-p1-2`, 'kok-literary-history', 'History of Konkani Literature', 'Works, movements, background, influences and folklore.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Prose and poetry.', topics: [
      [`${S}-p2-1`, 'kok-prose', 'Section A: Prose', 'Anthologies, novels, essays and drama.'],
      [`${S}-p2-2`, 'kok-poetry', 'Section B: Poetry', 'From Eduardo Bruno de Souza to Madhav Borkar.'],
    ] },
  ],
}, [
  {
    id: 'kok-language-lesson', topic: 'kok-language',
    title: 'The Konkani Language: Origin, Variants and Standardisation',
    description: 'Origin and development, influences, major variants and their features, grammatical and lexicographic work (cases, adverbs, indeclinables, voices), Old Standard, New Standard and standardisation problems.',
    objectives: ['Trace the origin and influences on Konkani', 'Describe major variants and scripts', 'Explain grammatical work and standardisation issues'],
    segments: [
      ['Origin and influences', 'Konkani is a southern Indo-Aryan language of the west coast (Goa, coastal Karnataka, parts of Maharashtra and Kerala), developed from Prakrit and related to Marathi but distinct. It absorbed influences from Kannada and other Dravidian languages, Persian-Arabic, and heavily from Portuguese in Goa. Migrations (including after Portuguese persecution in the 16th century) carried Konkani to Karnataka and Kerala. Konkani was recognised by the Sahitya Akademi (1975), made the official language of Goa (1987) and added to the Eighth Schedule (1992).', ['Indo-Aryan roots', 'Dravidian and Portuguese influence', 'Migrations', 'Recognition milestones'], 'A coastal language shaped by contact and migration.', 'Portuguese loans in Goan Konkani.', 'Discuss the influences on the Konkani language.'],
      ['Variants and scripts', 'Major variants include Goan (Antruz, Bardeskari, Saxtti), Karnataka Konkani (Saraswat and Mangalorean Catholic varieties), Kerala (Cochin) Konkani, and Maharashtra’s Malvani-related varieties; they differ in vowels, nasalisation, vocabulary and case markers. Konkani is written in Devanagari (official in Goa), Roman (Goan Catholics, tiatr), Kannada (Karnataka), Malayalam (Kerala) and Perso-Arabic (Navayath Muslims).', ['Goan variants', 'Karnataka and Kerala Konkani', 'Five scripts', 'Linguistic differences'], 'One language, many scripts.', 'Romi Konkani in tiatr.', 'Describe the major variants of Konkani.'],
      ['Grammar, lexicography and standards', 'Thomas Stephens’s Arte da Lingoa Canarim (printed 1640) is the first grammar; later grammars and dictionaries were produced by missionaries and by modern scholars (A. K. Priolkar, Shenoi Goembab’s efforts, the Konkani Bhasha Mandal). Grammar features cases expressed by suffixes and postpositions, adverbs, indeclinables (avyaya) and active and passive voices. Old Standard Konkani refers to missionary-era written forms; the New Standard is based on Antruz (Ponda) Konkani in Devanagari; standardisation problems include script choice, dialect diversity and spelling.', ['Arte da Lingoa Canarim', 'Dictionaries', 'Grammar features', 'Script and dialect debates'], 'Standardisation remains contested.', 'Devanagari versus Romi debate.', 'Discuss problems of standardising Konkani.'],
    ],
    terms: [['Romi Konkani', 'Konkani in Roman script'], ['Antruz', 'Ponda-area dialect, basis of standard'], ['Avyaya', 'Indeclinable']],
    facts: ['First grammar printed 1640', 'Official language of Goa in 1987', 'Eighth Schedule in 1992'],
    examples: ['Romi script', 'Saraswat Konkani', 'Navayath Konkani'],
    quiz: [
      ['Konkani in Eighth Schedule:', ['1975', '1987', '1992', '2003'], 2, '1992.'],
      ['First Konkani grammar:', ['Kristapurana', 'Arte da Lingoa Canarim', 'Vajralikhani', 'Ratnahar'], 1, 'Arte da Lingoa Canarim by Thomas Stephens.'],
      ['Basis of standard Konkani:', ['Bardeskari', 'Antruz', 'Saxtti', 'Malvani'], 1, 'Antruz.'],
    ],
    compare: ['Two scripts', ['Devanagari', 'Roman'], [['Users', 'Official, Hindu and many writers', 'Goan Catholics, tiatr'], ['Status', 'Official in Goa', 'Widely used, debated'], ['Literature', 'Modern Konkani prose and poetry', 'Tiatr, journalism, church']]],
    faqs: [[['answer'], 'Answer script?', 'Devanagari is standard.'], [['dialects'], 'Dialects?', 'Give features with examples.']],
    recap: 'Konkani is a coastal Indo-Aryan language influenced by Dravidian, Persian and Portuguese; it has many variants and five scripts; grammars began with Stephens, and standardisation around Antruz Devanagari faces dialect and script debates.',
    related: ['kok-literary-history-lesson'],
  },
  {
    id: 'kok-literary-history-lesson', topic: 'kok-literary-history',
    title: 'History of Konkani Literature',
    description: 'Konkani literature from its sources to the present; social and cultural background; Indian and Western influences; modern trends in genres and regions; folklore.',
    objectives: ['Outline Konkani literary history and movements', 'Relate literature to social and cultural background', 'Describe modern trends and folklore'],
    segments: [
      ['Sources and the Portuguese period', 'Konkani’s early literature was largely oral (folk songs, tales). In the 16th–17th centuries, Jesuits printed catechisms and Christian literature (Stephens’s Kristapurana, 1616, in a Marathi–Konkani idiom). The Portuguese Inquisition and a 1684 decree discouraging Konkani suppressed its growth in Goa. Konkani survived in oral traditions, church use and among migrants in Karnataka and Kerala.', ['Oral sources', 'Missionary print', 'Suppression', 'Migration'], 'Konkani survived suppression through speech and faith.', 'Kristapurana as an early printed Christian epic.', 'Discuss the Portuguese role in Konkani literature.'],
      ['Revival and modern movements', 'Shenoi Goembab (Waman Raghunath Varde Valaulikar, 1877–1946), father of modern Konkani, wrote essays, stories and plays and argued for Konkani’s separate identity; 9 June is observed as World Konkani Day. Eduardo Bruno de Souza published early Romi novels and journalism; the tiatr (from 1892) became a popular theatre. After Goa’s liberation (1961) and the 1967 Opinion Poll, the language movement strengthened; writers such as Ravindra Kelekar (Jnanpith 2006), Manohar Rai Sardesai, Pundalik Naik, Damodar Mauzo (Jnanpith 2021) and Mahabaleshwar Sail enriched poetry, novel and story.', ['Shenoi Goembab', 'Tiatr', 'Liberation and Opinion Poll', 'Jnanpith authors'], 'Konkani literature grew with identity politics.', 'The 1967 Opinion Poll preserved Goa’s separate status.', 'Assess Shenoi Goembab’s contribution.'],
      ['Influences, trends and folklore', 'Indian influences include Marathi and Sanskrit traditions and Bhakti; Western influences include Portuguese and English literature, Catholic liturgy and modern forms (novel, short story, free verse). Modern trends span progressive, modernist, feminist and regional writing across Goa, Karnataka (Mangalore) and Kerala. Folklore includes Dhalo and Fugdi women’s songs, mando and dulpod (Goan Catholic songs), zagor and other folk performances, and folk tales—studied by Jayanti Naik and others.', ['Indian and Western influences', 'Regional writing', 'Mando and dulpod', 'Folk performance'], 'Konkani literature blends East and West.', 'Mando as a Goan song form.', 'Discuss Konkani folklore.'],
    ],
    terms: [['Tiatr', 'Goan Konkani popular theatre'], ['Mando', 'Goan Catholic song form'], ['Shenoi Goembab', 'Father of modern Konkani']],
    facts: ['Kristapurana printed 1616', 'Tiatr began in 1892', 'Goa liberated in 1961'],
    examples: ['Kristapurana', 'Tiatr', 'Mando'],
    quiz: [
      ['Father of modern Konkani:', ['Ravindra Kelekar', 'Shenoi Goembab', 'Damodar Mauzo', 'Thomas Stephens'], 1, 'Shenoi Goembab.'],
      ['Jnanpith 2021 Konkani writer:', ['Pundalik Naik', 'Damodar Mauzo', 'Manohar Rai Sardesai', 'Mahabaleshwar Sail'], 1, 'Damodar Mauzo.'],
      ['Goan Catholic song form:', ['Lavani', 'Mando', 'Bhajan', 'Abhang'], 1, 'Mando.'],
    ],
    compare: ['Two influences', ['Indian', 'Western'], [['Sources', 'Marathi, Sanskrit, Bhakti', 'Portuguese, English, Church'], ['Forms', 'Devotional songs, folk', 'Novel, tiatr, free verse'], ['Example', 'Bhajans', 'Mando, tiatr']]],
    faqs: [[['background'], 'Background?', 'Link literature to colonial and post-liberation history.'], [['folklore'], 'Folklore?', 'Name forms and communities.']],
    recap: 'Konkani literature grew from oral roots and missionary print through Portuguese suppression to Shenoi Goembab’s revival, tiatr and post-liberation flowering, blending Indian and Western influences and rich folklore.',
    related: ['kok-language-lesson', 'kok-prose-lesson'],
  },
  {
    id: 'kok-prose-lesson', topic: 'kok-prose',
    title: 'Prescribed Prose: Anthologies, Novels, Essays and Drama',
    description: 'Konkani Mansagangotri (prose) and Old Konkani—the Portuguese Role; novels by A. V. da Cruz, Antonio Pereira and V. J. P. Saldanha; Vajralikhani, Konkani Lalit Niband, Teen Dasakam; Demand by Pundalik Naik; Kadambini; Ratha Tujeo Ghudieo by Jayanti Naik.',
    objectives: ['Identify prescribed prose works and authors', 'Analyse novels and essays', 'Discuss drama and modern prose'],
    segments: [
      ['Anthologies and history', 'Konkani Mansagangotri (ed. Olivinho Gomes) anthologises Konkani prose across centuries; Old Konkani Language and Literature—the Portuguese Role examines missionary grammars, printing and suppression. Vajralikhani (ed. Shantaram Varde Valaulikar) anthologises Shenoi Goembab’s writings—essays, stories and reflections on language and identity.', ['Mansagangotri', 'Portuguese role', 'Vajralikhani', 'Shenoi Goembab’s prose'], 'Anthologies trace the prose tradition.', 'Goembab on Konkani identity.', 'Discuss Shenoi Goembab’s prose as represented in Vajralikhani.'],
      ['Novels', 'Prescribed novels include Otmo Denvcharak by A. V. da Cruz, Vadoll ani Varem (“Storm and Wind”) by Antonio Pereira, and Devache Kurpen (“By God’s Grace”) by V. J. P. Saldanha, a Mangalorean Konkani novelist. Study their settings (Goan and Mangalorean Catholic life), social themes (faith, migration, family and morality) and narrative styles.', ['Da Cruz', 'Antonio Pereira', 'Saldanha', 'Catholic life'], 'Novels reflect coastal Christian society.', 'Saldanha’s Mangalorean setting.', 'Critically analyse any one prescribed novel.'],
      ['Essays and drama', 'Konkani Lalit Niband (ed. Shyam Verenkar) collects personal essays; Teen Dasakam (ed. Chandrakant Keni) and Kadambini (ed. O. J. F. Gomes and P. S. Tadkodkar) anthologise modern prose. Pundalik Naik’s Demand is a play on social and economic pressures in Goan society; Jayanti Naik’s Ratha Tujeo Ghudieo draws on folk life and women’s experience.', ['Lalit nibandh', 'Modern anthologies', 'Pundalik Naik’s Demand', 'Jayanti Naik'], 'Modern prose addresses social change.', 'Naik’s drama on modern Goan society.', 'Discuss Demand as a social play.'],
    ],
    terms: [['Lalit niband', 'Personal essay'], ['Anthology', 'Collection by many authors'], ['Mangalorean Konkani', 'Karnataka coastal variety']],
    facts: ['Vajralikhani edited by Shantaram Varde Valaulikar', 'Demand is by Pundalik Naik', 'Teen Dasakam edited by Chandrakant Keni'],
    examples: ['Vajralikhani', 'Devache Kurpen', 'Demand'],
    quiz: [
      ['Devache Kurpen author:', ['A. V. da Cruz', 'V. J. P. Saldanha', 'Antonio Pereira', 'Pundalik Naik'], 1, 'V. J. P. Saldanha.'],
      ['Demand author:', ['Pundalik Naik', 'Chandrakant Keni', 'Shyam Verenkar', 'Damodar Mauzo'], 0, 'Pundalik Naik.'],
      ['Konkani Mansagangotri editor:', ['Olivinho Gomes', 'R. V. Pandit', 'Pratap Naik', 'Keni'], 0, 'Olivinho Gomes.'],
    ],
    compare: ['Two prose forms', ['Novel', 'Lalit niband'], [['Mode', 'Narrative', 'Reflective'], ['Scope', 'Society, character', 'Personal experience'], ['Example', 'Vadoll ani Varem', 'Verenkar’s anthology']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; these notes do not summarise plots.'], [['context'], 'Context?', 'Link texts to Goan and Mangalorean society.']],
    recap: 'Prescribed Konkani prose covers anthologies and the Portuguese role, Shenoi Goembab’s writings, novels of coastal Catholic life, personal essays, modern anthologies, Pundalik Naik’s drama and Jayanti Naik’s folk-based writing.',
    related: ['kok-literary-history-lesson', 'kok-poetry-lesson'],
  },
  {
    id: 'kok-poetry-lesson', topic: 'kok-poetry',
    title: 'Prescribed Poetry: From Ev ani Mori to Yaman',
    description: 'Ev ani Mori (Eduardo Bruno de Souza); Abravanchem Yadnyadan (Luis Mascarenhas); Godde Ramayan (ed. R. K. Rao); Ratnahar I and II (ed. R. V. Pandit); Zayo Zuyo (Manohar L. Sardessai); Kanadi Mati Konkani Kavi (ed. Pratap Naik); Adrushatache Kalle (Pandurang Bhangui); Yaman (Madhav Borkar).',
    objectives: ['Identify prescribed poetry and poets', 'Analyse folk, devotional and modern poetry', 'Compare Goan and Karnataka Konkani poetry'],
    segments: [
      ['Early and folk poetry', 'Eduardo Bruno de Souza’s Ev ani Mori is early Romi Konkani poetry with Christian themes (Eve and Mary). Luis Mascarenhas’s Abravanchem Yadnyadan treats Abraham’s sacrifice. Godde Ramayan (ed. R. K. Rao) is a folk Ramayana tradition preserved orally in Goa, reflecting local retellings of the epic.', ['Christian poetry', 'Biblical themes', 'Folk Ramayana', 'Oral tradition'], 'Faith and folk epic in Konkani verse.', 'Local retelling of Rama’s story.', 'Discuss the folk Ramayana tradition in Konkani.'],
      ['Anthologies', 'Ratnahar I and II (ed. R. V. Pandit) anthologise modern Goan Konkani poetry; Kanadi Mati Konkani Kavi (ed. Pratap Naik) anthologises Konkani poets of Karnataka (“Kannada soil”), revealing regional variation in language and themes.', ['Ratnahar', 'Goan poets', 'Karnataka poets', 'Regional variation'], 'Two regions, one poetic tradition.', 'Mangalorean Konkani verse.', 'Compare Goan and Karnataka Konkani poetry.'],
      ['Modern poets', 'Manohar Rai Sardesai’s Zayo Zuyo celebrates Goa’s landscape, love and identity in lyrical verse. Pandurang Bhangui’s Adrushatache Kalle explores fate and inner life with modern sensibility. Madhav Borkar’s Yaman, named after a raga, blends music, love and reflection in modern Konkani lyric.', ['Sardesai’s Goa', 'Bhangui’s modernism', 'Borkar’s music', 'Lyricism'], 'Modern Konkani lyric is musical and reflective.', 'Raga Yaman as poetic frame.', 'Discuss Manohar Rai Sardesai’s poetry.'],
    ],
    terms: [['Romi', 'Roman-script Konkani'], ['Raga', 'Melodic framework in Indian music'], ['Folk Ramayana', 'Oral local version of the epic']],
    facts: ['Ratnahar edited by R. V. Pandit', 'Yaman is by Madhav Borkar', 'Zayo Zuyo is by Manohar Rai Sardesai'],
    examples: ['Ev ani Mori', 'Godde Ramayan', 'Yaman'],
    quiz: [
      ['Zayo Zuyo poet:', ['Madhav Borkar', 'Manohar Rai Sardesai', 'Pandurang Bhangui', 'R. V. Pandit'], 1, 'Manohar Rai Sardesai.'],
      ['Kanadi Mati Konkani Kavi editor:', ['Pratap Naik', 'R. K. Rao', 'Olivinho Gomes', 'Keni'], 0, 'Pratap Naik.'],
      ['Yaman poet:', ['Madhav Borkar', 'Luis Mascarenhas', 'Bhangui', 'Sardesai'], 0, 'Madhav Borkar.'],
    ],
    compare: ['Two poets', ['Sardesai', 'Bhangui'], [['Theme', 'Goa, love, identity', 'Fate, inner life'], ['Tone', 'Lyrical, celebratory', 'Reflective, modern'], ['Work', 'Zayo Zuyo', 'Adrushatache Kalle']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; quote lines.'], [['comparison'], 'Comparisons?', 'Compare early Christian and modern lyric poetry.']],
    recap: 'Prescribed Konkani poetry ranges from early Christian verse and a folk Ramayana to anthologies of Goan and Karnataka poets and modern lyricists Sardesai, Bhangui and Borkar.',
    related: ['kok-prose-lesson', 'kok-literary-history-lesson'],
  },
]);
