// Optional subject: Marathi Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-marathi';

export const litMarathi = defineOptional({
  id: S, name: 'Marathi Literature', shortName: 'Marathi', accent: 'saffron', icon: 'feather',
  tagline: 'Language, folklore, literary history and criticism in Paper I; prescribed prose and poetry in Paper II.',
  overview: 'Paper I covers the nature and functions of language with reference to Marathi, its historical features, dialects and grammar, folklore, the history of Marathi literature to 1818 and from 1850 to 1990, and literary criticism. Paper II tests prescribed prose (Smritisthala to Sonkamble) and poetry (Namdev to Namdeo Dhasal). Answers are written in Marathi; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language, Folklore, History and Criticism', summary: 'Language and folklore; literary history and criticism.', topics: [
      [`${S}-p1-1`, 'mar-language', 'Language and Folklore', 'Nature of language, historical features, dialects, grammar and folklore.'],
      [`${S}-p1-2`, 'mar-literary-history', 'Literary History and Criticism', 'Literature to 1818 and from 1850 to 1990; criticism.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Prose and poetry.', topics: [
      [`${S}-p2-1`, 'mar-prose', 'Section A: Prose', 'Smritisthala to Athavaninche Pakshi.'],
      [`${S}-p2-2`, 'mar-poetry', 'Section B: Poetry', 'Namdev to Namdeo Dhasal.'],
    ] },
  ],
}, [
  {
    id: 'mar-language-lesson', topic: 'mar-language',
    title: 'Language, Dialects, Grammar and Folklore of Marathi',
    description: 'Language as a signifying system (langue and parole), functions, poetic language, standard language and dialect, social variation; features of 13th- and 17th-century Marathi; Ahirani, Varhadi, Dangi; parts of speech, case and prayog; lok-geet, lok-katha and lok-natya.',
    objectives: ['Explain the nature and functions of language', 'Describe historical features, dialects and grammar of Marathi', 'Classify Marathi folklore'],
    segments: [
      ['Nature and functions of language', 'Saussure saw language as a system of signs (signifier and signified); langue is the shared system, parole individual speech. Jakobson’s functions include referential, emotive, conative, phatic, metalingual and poetic; poetic language foregrounds the message itself through deviation and parallelism. Standard language is a prestige variety; dialects vary by region, while sociolects vary by caste, class, gender and age. 13th-century Marathi (Dnyaneshwari, Lilacharitra) shows older inflections and Sanskrit-Prakrit vocabulary; 17th-century Marathi (Tukaram, Ramdas, bakhars) shows Persian-Arabic loans and simpler forms.', ['Langue and parole', 'Jakobson’s functions', 'Standard vs dialect', 'Historical stages'], 'Language is a social system of signs.', 'Persian words in 17th-century bakhars.', 'Compare features of 13th- and 17th-century Marathi.'],
      ['Dialects and grammar', 'Ahirani (Khandesh) shows Gujarati and Hindi influence; Varhadi (Vidarbha) has distinctive verb forms and vocabulary; Dangi (Dang region on the Gujarat border) is a tribal-influenced variety. Grammar: eight parts of speech (noun, pronoun, adjective, verb, adverb, postposition, conjunction, interjection); eight cases (vibhakti) marked by suffixes; prayog (voice/agreement): kartari (agreement with subject), karmani (with object) and bhave (impersonal).', ['Ahirani', 'Varhadi', 'Dangi', 'Kartari, karmani, bhave'], 'Dialects and prayog are Marathi specialities.', 'Ramne amba khalla — karmani prayog.', 'Explain the prayog system in Marathi.'],
      ['Folklore', 'Folklore is traditional, oral, collective and variable. Lok-geet: ovi (women’s grinding songs), powada (heroic ballads), lavani (romantic songs), bharud (allegorical songs of Eknath), gondhal songs. Lok-katha: folk tales, fables, legends. Lok-natya: tamasha, dashavatar, lalit, khele. Scholars like Durga Bhagwat and R. C. Dhere studied Marathi folklore.', ['Ovi', 'Powada and lavani', 'Folk tales', 'Tamasha and dashavatar'], 'Folklore is the people’s literature.', 'Grinding-song ovis of women.', 'Discuss the nature of Marathi lok-natya.'],
    ],
    terms: [['Langue', 'Language as a system'], ['Prayog', 'Agreement/voice pattern'], ['Powada', 'Heroic ballad']],
    facts: ['Dnyaneshwari written 1290', 'Marathi has eight cases', 'Marathi declared a classical language in 2024'],
    examples: ['Ovi songs', 'Karmani prayog', 'Tamasha'],
    quiz: [
      ['Dialect of Khandesh:', ['Varhadi', 'Ahirani', 'Dangi', 'Malvani'], 1, 'Ahirani.'],
      ['Agreement with object:', ['Kartari', 'Karmani', 'Bhave', 'Sankirna'], 1, 'Karmani.'],
      ['Heroic ballad form:', ['Lavani', 'Powada', 'Ovi', 'Bharud'], 1, 'Powada.'],
    ],
    compare: ['Two prayogs', ['Kartari', 'Karmani'], [['Agreement', 'Subject', 'Object'], ['Tense', 'Most tenses', 'Past with transitive verbs'], ['Example', 'Ram amba khato', 'Ramne amba khalla']]],
    faqs: [[['answer'], 'Answer language?', 'Marathi in Devanagari.'], [['examples'], 'Examples?', 'Give sentences for grammar points.']],
    recap: 'Language is a system of signs with many functions; Marathi changed from the 13th to the 17th century; Ahirani, Varhadi and Dangi are major dialects; grammar features eight cases and three prayogs; folklore spans songs, tales and theatre.',
    related: ['mar-literary-history-lesson'],
  },
  {
    id: 'mar-literary-history-lesson', topic: 'mar-literary-history', level: 'Advanced',
    title: 'History of Marathi Literature and Literary Criticism',
    description: 'Mahanubhava writers, Varkari poets, Pandit poets, Shahirs and bakhars to 1818; poetry, fiction and drama from 1850 to 1990 with Romantic, realist, modernist, Dalit, Gramin and feminist currents; nature, function and evaluation of literature, criticism, and literature, culture and society.',
    objectives: ['Trace Marathi literature to 1818', 'Analyse modern forms and movements (1850–1990)', 'Explain concepts of literary criticism'],
    segments: [
      ['Beginnings to 1818', 'Mahanubhava writers (followers of Chakradhar Swami, 13th century) produced Lilacharitra (Mhaimbhat), the first Marathi prose biography, and Smritisthala. Varkari poets—Dnyaneshwar (Dnyaneshwari, 1290), Namdev, Eknath, Tukaram—made bhakti popular through abhangs. Pandit poets (Mukteshwar, Vaman Pandit, Raghunath Pandit, Moropant) wrote ornate Sanskritised verse. Shahirs (Ram Joshi, Honaji Bala, Prabhakar) composed powadas and lavanis in the Peshwa era. Bakhars (Sabhasad Bakhar) are historical prose chronicles.', ['Mahanubhava', 'Varkari', 'Pandit poets', 'Shahirs and bakhars'], 'Devotion, learning and court shaped early Marathi.', 'Tukaram’s abhangs.', 'Discuss the contribution of the Varkari poets.'],
      ['1850–1990: forms and movements', 'Poetry: Keshavsut (father of modern Marathi poetry), Balkavi and the Ravikiran Mandal (Romantic), Mardhekar (modernist), Kusumagraj, Vinda Karandikar, Narayan Surve (proletarian), Grace, Dalit poets (Namdeo Dhasal’s Golpitha, 1972). Fiction: Hari Narayan Apte, S. V. Ketkar, V. S. Khandekar (Jnanpith), Bhalchandra Nemade’s Kosla (1963), G. A. Kulkarni; Gramin (rural) writers such as Vyankatesh Madgulkar, Anand Yadav and Uddhav Shelke; Dalit fiction (Baburao Bagul); feminist writing (Gauri Deshpande, Kamal Desai). Drama: Kirloskar’s Sangeet Shakuntal (1880), Deval, Gadkari, Vijay Tendulkar (Ghashiram Kotwal), Mahesh Elkunchwar, Satish Alekar.', ['Keshavsut to Mardhekar', 'Novel and short story', 'Drama', 'Dalit, Gramin, feminist'], 'Modern Marathi moved from Romanticism to protest.', 'Golpitha and the Dalit Panthers.', 'Discuss the Dalit movement in Marathi literature.'],
      ['Literary criticism', 'Literature is creative expression with aesthetic, cognitive and social functions. Evaluation considers form, truth, originality and value; criticism aims to interpret and judge, using methods such as historical, sociological, psychological, formalist, Marxist and feminist. Literature both reflects and shapes culture and society (B. S. Mardhekar, R. B. Patankar and others theorised aesthetics in Marathi).', ['Nature and function', 'Evaluation', 'Methods of criticism', 'Literature and society'], 'Criticism explains, interprets and judges.', 'Mardhekar’s aesthetics.', 'Discuss the relationship of literature, culture and society.'],
    ],
    terms: [['Abhang', 'Devotional verse form of the Varkaris'], ['Bakhar', 'Historical prose chronicle'], ['Gramin sahitya', 'Rural literature']],
    facts: ['Dnyaneshwari written 1290', 'Sangeet Shakuntal staged 1880', 'Kosla published 1963'],
    examples: ['Lilacharitra', 'Tukaram Gatha', 'Ghashiram Kotwal'],
    quiz: [
      ['First Marathi prose biography:', ['Dnyaneshwari', 'Lilacharitra', 'Sabhasad Bakhar', 'Smritisthala'], 1, 'Lilacharitra.'],
      ['Father of modern Marathi poetry:', ['Balkavi', 'Keshavsut', 'Mardhekar', 'Kusumagraj'], 1, 'Keshavsut.'],
      ['Kosla novelist:', ['Bhalchandra Nemade', 'G. A. Kulkarni', 'Khandekar', 'Bagul'], 0, 'Bhalchandra Nemade.'],
    ],
    compare: ['Two movements', ['Romantic', 'Dalit'], [['Focus', 'Nature, love, self', 'Caste oppression, identity'], ['Style', 'Lyrical', 'Raw, angry, colloquial'], ['Poets', 'Balkavi', 'Dhasal']]],
    faqs: [[['periods'], 'Periods?', 'Know movements and representative works.'], [['criticism'], 'Criticism?', 'Apply concepts to Marathi texts.']],
    recap: 'Marathi literature began with Mahanubhava prose and Varkari bhakti, followed by Pandit poets, Shahirs and bakhars; from 1850 poetry, fiction and drama passed through Romantic, realist, modernist, Dalit, Gramin and feminist currents; criticism examines literature’s nature, value and social role.',
    related: ['mar-language-lesson', 'mar-prose-lesson'],
  },
  {
    id: 'mar-prose-lesson', topic: 'mar-prose',
    title: 'Prescribed Prose: Smritisthala to Athavaninche Pakshi',
    description: 'Smritisthala; Phule’s Shetkaryacha Asud and Sarvajanik Satyadharma; Ketkar’s Brahmankanya; Atre’s Sashtang Namaskar; Sharatchandra Muktibodh’s Jana Hey Volatu Jethe; Uddhav Shelke’s Shilan; Baburao Bagul’s Jevha Mi Jaat Chorli Hoti; Gauri Deshpande’s Ekek Pan Galavaya; P. I. Sonkamble’s Athavaninche Pakshi.',
    objectives: ['Analyse early and reformist prose', 'Interpret novels and plays', 'Discuss Dalit and feminist prose'],
    segments: [
      ['Mahanubhava and Phule', 'Smritisthala is a Mahanubhava prose text recording the sect’s life and sayings after Chakradhar Swami—valuable for old Marathi prose and history. Jotirao Phule’s Shetkaryacha Asud (1883, “The Cultivator’s Whipcord”) exposes the exploitation of peasants by Brahmin priests, moneylenders and colonial officials; Sarvajanik Satyadharma (1891) outlines a universal religion of truth, equality and reason.', ['Smritisthala', 'Peasant exploitation', 'Satyashodhak ideas', 'Universal religion'], 'Prose as testimony and reform.', 'Phule on the farmer’s plight.', 'Discuss Phule’s Shetkaryacha Asud.'],
      ['Novels and play', 'S. V. Ketkar’s Brahmankanya (1930) deals with caste and marriage through a Brahmin girl’s life, reflecting his sociological interest. P. K. Atre’s Sashtang Namaskar (1933) is a comic play satirising fads like physical culture and social pretence. Sharatchandra Muktibodh’s Jana Hey Volatu Jethe is a novel of ideological and personal struggle. Uddhav Shelke’s Shilan is a rural novel of poverty and survival.', ['Brahmankanya', 'Atre’s comedy', 'Ideological novel', 'Rural realism'], 'Prose fiction confronts caste and change.', 'Atre’s satire of fads.', 'Discuss caste in Brahmankanya.'],
      ['Dalit and feminist prose', 'Baburao Bagul’s Jevha Mi Jaat Chorli Hoti (1963, “When I Hid My Caste”) launched modern Dalit fiction with stark stories of caste violence and humiliation. Gauri Deshpande’s Ekek Pan Galavaya (novellas) explores women’s freedom, love and identity. P. I. Sonkamble’s Athavaninche Pakshi (“Birds of Memory”) is a Dalit autobiography recording childhood humiliation and dignity.', ['Bagul’s stories', 'Women’s freedom', 'Dalit autobiography', 'Memory and dignity'], 'Marginal voices reshape Marathi prose.', 'Hiding caste to get a room.', 'Discuss Jevha Mi Jaat Chorli Hoti as Dalit literature.'],
    ],
    terms: [['Satyashodhak', 'Phule’s truth-seeking movement'], ['Atmakatha', 'Autobiography'], ['Dalit sahitya', 'Literature of the oppressed castes']],
    facts: ['Shetkaryacha Asud written 1883', 'Brahmankanya published 1930', 'Jevha Mi Jaat Chorli Hoti published 1963'],
    examples: ['Shetkaryacha Asud', 'Sashtang Namaskar', 'Athavaninche Pakshi'],
    quiz: [
      ['Shetkaryacha Asud author:', ['Ambedkar', 'Jotirao Phule', 'Agarkar', 'Ranade'], 1, 'Jotirao Phule.'],
      ['Sashtang Namaskar author:', ['P. K. Atre', 'Gadkari', 'Deval', 'Tendulkar'], 0, 'P. K. Atre.'],
      ['Athavaninche Pakshi author:', ['Daya Pawar', 'P. I. Sonkamble', 'Bagul', 'Laxman Mane'], 1, 'P. I. Sonkamble.'],
    ],
    compare: ['Two Dalit works', ['Jevha Mi Jaat Chorli Hoti', 'Athavaninche Pakshi'], [['Genre', 'Short stories', 'Autobiography'], ['Voice', 'Fictional', 'Personal memory'], ['Theme', 'Caste violence', 'Humiliation and dignity']]],
    faqs: [[['reading'], 'Read originals?', 'Essential.'], [['context'], 'Context?', 'Link texts to reform, Dalit and feminist movements.']],
    recap: 'Smritisthala represents early prose; Phule’s works voice reform; Ketkar, Atre, Muktibodh and Shelke treat caste, comedy, ideology and rural life; Bagul, Deshpande and Sonkamble bring Dalit and feminist experience.',
    related: ['mar-literary-history-lesson', 'mar-poetry-lesson'],
  },
  {
    id: 'mar-poetry-lesson', topic: 'mar-poetry',
    title: 'Prescribed Poetry: Namdev to Namdeo Dhasal',
    description: 'Namdevanchi Abhangawani; Painjan (ed. M. N. Adwant); Damayanti Swayamvar (Raghunath Pandit); Balakvinchi Kavita; Vishakha (Kusumagraj); Mrudgandh (Vinda Karandikar); Jahirnama (Narayan Surve); Sandhyakalchya Kavita (Grace); Ya Sattet Jeev Ramat Nahi (Namdeo Dhasal).',
    objectives: ['Analyse medieval devotional and Pandit poetry', 'Interpret Romantic and modern poetry', 'Discuss proletarian and Dalit poetry'],
    segments: [
      ['Medieval poetry', 'Namdev’s abhangs express loving devotion to Vitthal, humility and equality of devotees, in simple Marathi; Namdev also composed in Hindi and appears in the Guru Granth Sahib. Painjan (ed. M. N. Adwant) is a prescribed anthology. Raghunath Pandit’s Damayanti Swayamvar is a Pandit-poet narrative of Nala and Damayanti, admired for ornate yet lucid style.', ['Namdev’s bhakti', 'Abhang form', 'Painjan anthology', 'Pandit poetry'], 'Devotion and learning in medieval verse.', 'Namdev’s songs to Vitthal.', 'Discuss bhakti in Namdev’s abhangs.'],
      ['Romantic and modern poets', 'Balkavi (Tryambak Thombre) wrote lyrical nature poems of wonder and melancholy (Phularani, Audumbar). Kusumagraj’s Vishakha (1942) combines Romantic idealism and revolutionary fervour (Jnanpith 1987). Vinda Karandikar’s Mrudgandh (1954) shows modernist experiment, wit and reflection (Jnanpith 2003). Grace’s Sandhyakalchya Kavita (1967) is intensely personal, symbolic and musical.', ['Balkavi’s nature', 'Vishakha', 'Vinda’s modernism', 'Grace’s symbolism'], 'Romantic wonder to modern introspection.', 'Balkavi’s Phularani.', 'Discuss Kusumagraj’s Vishakha.'],
      ['Proletarian and Dalit poetry', 'Narayan Surve’s Jahirnama (“Manifesto”, 1975) voices Mumbai mill workers’ lives and Marxist commitment in plain language. Namdeo Dhasal’s Ya Sattet Jeev Ramat Nahi (“My Life Does Not Delight in This Regime”) continues his fierce, urban Dalit poetry of rage and resistance.', ['Surve’s workers', 'Marxist voice', 'Dhasal’s rage', 'Urban Dalit poetry'], 'Poetry of labour and protest.', 'Mill workers in Surve’s poems.', 'Compare Surve and Dhasal as poets of protest.'],
    ],
    terms: [['Abhang', 'Devotional metre'], ['Mrudgandh', 'Fragrance of earth'], ['Jahirnama', 'Manifesto']],
    facts: ['Vishakha published 1942', 'Kusumagraj won the Jnanpith 1987', 'Vinda Karandikar won the Jnanpith 2003'],
    examples: ['Namdev’s abhangs', 'Vishakha', 'Jahirnama'],
    quiz: [
      ['Vishakha poet:', ['Vinda', 'Kusumagraj', 'Balkavi', 'Surve'], 1, 'Kusumagraj.'],
      ['Mrudgandh poet:', ['Vinda Karandikar', 'Grace', 'Mardhekar', 'Surve'], 0, 'Vinda Karandikar.'],
      ['Damayanti Swayamvar poet:', ['Moropant', 'Raghunath Pandit', 'Vaman Pandit', 'Mukteshwar'], 1, 'Raghunath Pandit.'],
    ],
    compare: ['Two protest poets', ['Narayan Surve', 'Namdeo Dhasal'], [['Base', 'Mill workers, class', 'Dalits, caste and city'], ['Tone', 'Plain, committed', 'Explosive, raw'], ['Work', 'Jahirnama', 'Ya Sattet Jeev Ramat Nahi']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; quote lines.'], [['movements'], 'Movements?', 'Link poets to Romantic, modernist and Dalit currents.']],
    recap: 'Namdev and Raghunath Pandit represent medieval devotion and learning; Balkavi, Kusumagraj, Vinda and Grace represent Romantic and modern poetry; Surve and Dhasal voice labour and Dalit protest.',
    related: ['mar-prose-lesson', 'mar-literary-history-lesson'],
  },
]);
