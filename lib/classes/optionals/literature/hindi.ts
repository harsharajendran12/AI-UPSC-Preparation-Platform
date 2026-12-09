// Optional subject: Hindi Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-hindi';

export const litHindi = defineOptional({
  id: S, name: 'Hindi Literature', shortName: 'Hindi', accent: 'saffron', icon: 'feather',
  tagline: 'History of Hindi language, Nagari and literature in Paper I; prescribed poetry and prose in Paper II.',
  overview: 'Paper I covers the history of Hindi from Apabhramsha to modern standard Hindi and Nagari script, and the history of Hindi literature—Adikal, Bhaktikal, Ritikal and Adhunik kal—with fiction, drama, criticism and other prose forms. Paper II tests prescribed poetry (Kabir to Nagarjun) and prose (Bharatendu to Rajendra Yadav). Answers are written in Hindi; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — History of Language and Literature', summary: 'Language, script and literary history.', topics: [
      [`${S}-p1-1`, 'hin-language', 'History of Hindi Language and Nagari Lipi', 'Apabhramsha to standard Hindi, dialects, Nagari and national language.'],
      [`${S}-p1-2`, 'hin-literary-history', 'History of Hindi Literature', 'Periods, poetry, fiction, drama, criticism and prose forms.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Poetry and prose.', topics: [
      [`${S}-p2-1`, 'hin-poetry', 'Section A: Poetry', 'Kabir to Nagarjun.'],
      [`${S}-p2-2`, 'hin-prose', 'Section B: Prose', 'Bharatendu to Rajendra Yadav.'],
    ] },
  ],
}, [
  {
    id: 'hin-language-lesson', topic: 'hin-language',
    title: 'History of Hindi Language and Nagari Script',
    description: 'Apabhramsha, Avahatta and early Hindi; Braj and Awadhi; early Khari Boli and Dakhni; 19th-century Khari Boli and Nagari; standardisation; Hindi as national and official language; scientific and technical Hindi; dialects; Nagari features and reform; grammar of standard Hindi.',
    objectives: ['Trace Hindi from Apabhramsha to modern Khari Boli', 'Explain the development of Hindi as national and official language', 'Describe dialects, Nagari script and standard grammar'],
    segments: [
      ['From Apabhramsha to Khari Boli', 'Hindi grew from Apabhramsha and Avahatta (transitional forms seen in Vidyapati’s Kirtilata) into early Hindi. Braj Bhasha (Surdas, Ritikal poets) and Awadhi (Jayasi, Tulsidas) became medieval literary languages. Early Khari Boli appears in Siddha–Nath literature, Amir Khusrau’s riddles, sant poetry and Rahim, and in Dakhni Hindi of the Deccan sultanates. In the 19th century Khari Boli prose grew through Fort William College (Lallulal, Sadal Mishra), Insha Allah Khan, missionaries and Bharatendu, and became the poetic medium in the Dwivedi era.', ['Avahatta', 'Braj and Awadhi', 'Khusrau and Dakhni', 'Fort William College'], 'Hindi’s literary centre shifted from Braj to Khari Boli.', 'Khusrau’s Khari Boli riddles.', 'Trace the development of Khari Boli up to the 19th century.'],
      ['National and official language', 'During the freedom movement Hindi (Hindustani) became a symbol of unity, promoted by Dayanand, Gandhi and the Nagari Pracharini Sabha (1893). The Constitution (Article 343) made Hindi in Devanagari the official language of the Union, with English continuing under the Official Languages Act 1963; Article 351 directs the development of Hindi. The Commission for Scientific and Technical Terminology (1961) develops technical vocabulary; Hindi is used in computing, media and administration.', ['Nagari Pracharini Sabha', 'Article 343', 'Official Languages Act 1963', 'Technical terminology'], 'Hindi grew from movement symbol to official language.', 'CSTT glossaries.', 'Discuss the development of Hindi as the official language of the Union.'],
      ['Dialects, Nagari and grammar', 'Hindi’s dialects fall into Western Hindi (Khari Boli, Braj, Haryanvi, Bundeli, Kannauji), Eastern Hindi (Awadhi, Bagheli, Chhattisgarhi), and related groups such as Rajasthani, Bihari and Pahari, with mutual intelligibility and shared literature. Nagari is a phonetic abugida, largely one symbol per sound; reform efforts (by Kaka Kalelkar, the Central Hindi Directorate’s standardisation) address forms of letters, nukta, chandrabindu and conjuncts. Standard Hindi grammar: two genders, two numbers, postpositions, SOV order, ergative ne in perfective transitive clauses, and compound verbs.', ['Western and Eastern Hindi', 'Nagari features', 'Script reform', 'Grammar'], 'Many dialects, one standard.', 'Ne construction in “Ram ne roti khaai”.', 'Discuss the scientific features of Nagari and efforts at its reform.'],
    ],
    terms: [['Avahatta', 'Late Apabhramsha transitional language'], ['Khari Boli', 'Dialect underlying standard Hindi'], ['Dakhni', 'Hindi-Urdu of the Deccan']],
    facts: ['Nagari Pracharini Sabha founded 1893', 'Official Languages Act passed 1963', 'Article 343 adopts Hindi in Devanagari'],
    examples: ['Kirtilata', 'Khusrau’s riddles', 'CSTT'],
    quiz: [
      ['Kirtilata language:', ['Braj', 'Avahatta', 'Awadhi', 'Dakhni'], 1, 'Avahatta.'],
      ['Article on official language of Union:', ['343', '351', '345', '348'], 0, 'Article 343.'],
      ['Tulsidas’s Ramcharitmanas language:', ['Braj', 'Awadhi', 'Khari Boli', 'Maithili'], 1, 'Awadhi.'],
    ],
    compare: ['Two literary dialects', ['Braj', 'Awadhi'], [['Group', 'Western Hindi', 'Eastern Hindi'], ['Poets', 'Surdas, Bihari', 'Jayasi, Tulsi'], ['Genre', 'Krishna lyric, riti', 'Narrative epic']]],
    faqs: [[['answer'], 'Answer language?', 'Hindi in Devanagari.'], [['examples'], 'Examples?', 'Illustrate grammar with sentences.']],
    recap: 'Hindi grew from Apabhramsha and Avahatta through Braj, Awadhi and early Khari Boli to 19th-century standard Khari Boli; it became the official language under Article 343; its dialects are many, Nagari is phonetic, and standard grammar is SOV with ergative ne.',
    related: ['hin-literary-history-lesson'],
  },
  {
    id: 'hin-literary-history-lesson', topic: 'hin-literary-history', level: 'Advanced',
    title: 'History of Hindi Literature: Periods, Genres and Criticism',
    description: 'Historiography; Adikal, Bhaktikal, Ritikal and Adhunik kal; modern poetry movements; novel and short story; drama and theatre; criticism; other prose forms.',
    objectives: ['Explain the four periods of Hindi literature and their poets', 'Trace modern poetry, fiction and drama', 'Outline Hindi criticism and prose forms'],
    segments: [
      ['Adikal to Ritikal', 'Historiography: Garcin de Tassy, Grierson, Mishra Bandhu, and Ramchandra Shukla’s Hindi Sahitya ka Itihas (1929), which named the periods. Adikal: Siddha and Nath poetry, Raso literature (Chandbardai’s Prithviraj Raso), Khusrau, Hemchandra, Vidyapati. Bhaktikal: nirgun—sant (Kabir) and Sufi (Jayasi’s Padmavat); sagun—Krishna bhakti (Surdas’s Sursagar) and Ram bhakti (Tulsidas’s Ramcharitmanas). Ritikal: ritibaddh (Keshav, treatise-poets), ritisiddh (Bihari’s Satsai) and ritimukt (Ghananand)—Padmakar among later poets.', ['Shukla’s history', 'Raso', 'Nirgun and sagun', 'Riti streams'], 'Hindi poetry moved from heroism to devotion to ornament.', 'Bihari’s dohas in Satsai.', 'Why is Bhaktikal called the golden age?'],
      ['Adhunik kal: poetry', 'The renaissance brought prose and the Bharatendu Mandal (Bharatendu, Balkrishna Bhatt, Pratap Narayan Mishra). Dwivedi era: Khari Boli poetry and reform (Maithilisharan Gupt). Chhayavad (1918–36): romantic subjectivity—Prasad, Nirala, Pant, Mahadevi. Pragativad: progressive, Marxist (Nagarjun, Kedarnath Agrawal). Prayogvad and Nai Kavita: Agyeya’s Tar Saptak (1943), Muktibodh. Navgeet, Akavita, contemporary and Janvadi poetry continue. Dinkar spans nationalist and reflective poetry.', ['Bharatendu Mandal', 'Chhayavad', 'Pragativad', 'Prayogvad and Nai Kavita'], 'Modern Hindi poetry moved through romanticism to experiment.', 'Tar Saptak launched Prayogvad.', 'Discuss the features of Chhayavad.'],
      ['Fiction, drama, criticism and prose', 'The novel grew from Pariksha Guru (1882) to Premchand’s realism (Godan), Jainendra’s psychology, Yashpal’s Marxism, Renu’s regional (anchalik) novel and Bhisham Sahni (Tamas). The short story from early pieces to Premchand, Prasad, Agyeya, Mohan Rakesh (Nai Kahani) and Krishna Sobti. Drama: Bharatendu, Prasad’s historical plays, Jagdish Chandra Mathur (Konark), Ramkumar Verma (one-act), Mohan Rakesh; theatre grew from Parsi theatre to IPTA, NSD and modern directors. Criticism: theoretical, practical, progressive, psychoanalytic and new criticism—Shukla, Hazari Prasad Dwivedi, Ram Vilas Sharma, Nagendra. Prose forms: lalit nibandh, rekhachitra (sketch), sansmaran (memoir), yatra-vrittant (travelogue).', ['Premchand and realism', 'Nai Kahani', 'Prasad and Rakesh', 'Shukla and critics'], 'Hindi prose matured in fiction, drama and criticism.', 'Renu’s Maila Anchal as anchalik novel.', 'Discuss the contribution of Ramchandra Shukla to Hindi criticism.'],
    ],
    terms: [['Chhayavad', 'Romantic movement in Hindi poetry'], ['Anchalik', 'Regional novel'], ['Nai Kahani', 'New short story movement of the 1950s']],
    facts: ['Shukla’s history published 1929', 'Tar Saptak published 1943', 'Pariksha Guru published 1882'],
    examples: ['Prithviraj Raso', 'Kamayani', 'Godan'],
    quiz: [
      ['Tar Saptak editor:', ['Muktibodh', 'Agyeya', 'Nagarjun', 'Dinkar'], 1, 'Agyeya.'],
      ['Ritimukt poet:', ['Keshav', 'Bihari', 'Ghananand', 'Padmakar'], 2, 'Ghananand.'],
      ['Konark playwright:', ['Mohan Rakesh', 'Jagdish Chandra Mathur', 'Ramkumar Verma', 'Prasad'], 1, 'Jagdish Chandra Mathur.'],
    ],
    compare: ['Two movements', ['Chhayavad', 'Pragativad'], [['Focus', 'Self, beauty, mystery', 'Society, class struggle'], ['Style', 'Lyrical, symbolic', 'Direct, realistic'], ['Poets', 'Prasad, Nirala, Pant, Mahadevi', 'Nagarjun, Kedarnath Agrawal']]],
    faqs: [[['periods'], 'Period names?', 'Know Shukla’s scheme and alternatives.'], [['critics'], 'Critics?', 'Shukla, Dwivedi, Ram Vilas Sharma, Nagendra.']],
    recap: 'Hindi literature runs from Adikal heroic and Siddha poetry through Bhaktikal’s devotion and Ritikal’s ornament to modern movements—Chhayavad, Pragativad, Prayogvad and after—with rich fiction, drama, criticism and prose forms.',
    related: ['hin-language-lesson', 'hin-poetry-medieval'],
  },
  {
    id: 'hin-poetry-medieval', topic: 'hin-poetry',
    title: 'Prescribed Poetry: Kabir, Sur, Tulsi, Jayasi and Bihari',
    description: 'Kabir Granthawali (first hundred sakhis); Bhramar Geetsar (first hundred padas); Ramcharitmanas (Sundar Kand) and Kavitawali (Uttarkand); Padmawat (Sinhal Dwip Khand and Nagmati Viyog Khand); Bihari Ratnakar (first 100 dohas).',
    objectives: ['Analyse Kabir’s nirgun philosophy and social critique', 'Interpret Sur and Tulsi’s sagun bhakti', 'Discuss Jayasi’s Sufi romance and Bihari’s riti art'],
    segments: [
      ['Kabir and Surdas', 'Kabir’s sakhis (couplets), edited by Shyam Sundar Das, express nirgun devotion, the guru’s importance, rejection of ritual and caste, and mystical union in a rugged sadhukkadi language. Surdas’s Bhramar Geet (edited by Ramchandra Shukla) dramatises the gopis’ debate with Uddhav: Uddhav preaches nirgun knowledge, but the gopis’ love for Krishna triumphs, expressing viraha and vakrokti (witty speech).', ['Sakhi', 'Guru and nirgun', 'Bhramar Geet', 'Gopis vs Uddhav'], 'Knowledge versus love in bhakti.', 'Gopis mock the bee (bhramar) as Uddhav.', 'Discuss the gopis’ arguments in Bhramar Geet.'],
      ['Tulsidas and Jayasi', 'Tulsidas’s Sundar Kand narrates Hanuman’s leap to Lanka, meeting Sita and burning Lanka—devotion, valour and service. Kavitawali (Uttarkand) uses kavitt and savaiya to reflect on Kaliyug, poverty and Rama’s grace. Jayasi’s Padmawat, a Sufi masnavi in Awadhi, tells of Ratnasen and Padmavati; Sinhal Dwip Khand describes Singhal’s splendour and Nagmati Viyog Khand renders Queen Nagmati’s separation through a baramasa (twelve-month cycle), with Sufi allegory of the soul’s quest.', ['Hanuman’s devotion', 'Kavitawali’s social picture', 'Padmawat allegory', 'Nagmati’s baramasa'], 'Epic devotion and Sufi love.', 'Nagmati’s viraha across seasons.', 'Discuss Nagmati Viyog Khand as viraha poetry.'],
      ['Bihari', 'Bihari’s Satsai (edited as Bihari Ratnakar by Jagannath Das Ratnakar) is a collection of dohas compressing shringar (love), bhakti and niti (wisdom) with alamkara and suggestion—“gagar mein sagar” (ocean in a pot).', ['Doha form', 'Shringar', 'Alamkara', 'Compression'], 'Maximum meaning in minimum words.', '“Gagar mein sagar.”', 'Why is Bihari called a master of compression?'],
    ],
    terms: [['Sakhi', 'Kabir’s couplet of witness'], ['Bhramar Geet', 'Gopi–Uddhav dialogue genre'], ['Baramasa', 'Twelve-month song of separation']],
    facts: ['Bihari wrote about 700 dohas', 'Padmawat is in Awadhi', 'Bhramar Geetsar edited by Ramchandra Shukla'],
    examples: ['Kabir’s sakhis', 'Sundar Kand', 'Nagmati’s lament'],
    quiz: [
      ['Bhramar Geetsar editor:', ['Shyam Sundar Das', 'Ramchandra Shukla', 'Ratnakar', 'Ram Vilas Sharma'], 1, 'Ramchandra Shukla.'],
      ['Nagmati appears in:', ['Ramcharitmanas', 'Padmawat', 'Sursagar', 'Satsai'], 1, 'Padmawat.'],
      ['Bihari Ratnakar editor:', ['Jagannath Das Ratnakar', 'Shukla', 'Dwivedi', 'Das'], 0, 'Jagannath Das Ratnakar.'],
    ],
    compare: ['Two bhakti streams', ['Nirgun (Kabir)', 'Sagun (Sur, Tulsi)'], [['God', 'Formless', 'Incarnate'], ['Path', 'Knowledge, guru', 'Love, devotion'], ['Tone', 'Critical, mystical', 'Lyrical, narrative']]],
    faqs: [[['quotations'], 'Quote?', 'Memorise dohas and padas.'], [['context'], 'Context?', 'Link poets to Bhaktikal and Ritikal.']],
    recap: 'Kabir’s sakhis voice nirgun mysticism and social critique; Sur’s Bhramar Geet affirms love over knowledge; Tulsi’s Sundar Kand and Kavitawali blend devotion and social vision; Jayasi’s Padmawat is Sufi allegory; Bihari compresses love and wisdom into dohas.',
    related: ['hin-literary-history-lesson', 'hin-poetry-modern'],
  },
  {
    id: 'hin-poetry-modern', topic: 'hin-poetry',
    title: 'Prescribed Poetry: Maithilisharan Gupt to Nagarjun',
    description: 'Bharat Bharati (Gupt); Kamayani (Chinta and Shraddha sarg); Ram ki Shakti Puja and Kukurmutta (Nirala); Kurukshetra (Dinkar); Asadhya Veena (Agyeya); Brahmarakshas (Muktibodh); Badal ko Ghirte Dekha Hai, Akal ke Baad, Harijan Gatha (Nagarjun).',
    objectives: ['Analyse nationalist and Chhayavadi poetry', 'Interpret Nirala, Dinkar and Agyeya', 'Discuss Muktibodh and Nagarjun’s modernism and protest'],
    segments: [
      ['Gupt and Prasad', 'Maithilisharan Gupt’s Bharat Bharati (1912) contrasts India’s glorious past, decline and future, awakening nationalism in Khari Boli. Prasad’s Kamayani (1936) is a Chhayavadi epic on Manu after the flood: Chinta sarg expresses anxiety and loss; Shraddha sarg introduces Shraddha (faith) as Manu’s companion; allegory of the mind’s evolution toward harmony (samarasata).', ['Bharat Bharati', 'Kamayani allegory', 'Chinta', 'Shraddha'], 'From national awakening to psychological epic.', 'Manu as the modern mind.', 'Discuss Kamayani as allegory.'],
      ['Nirala, Dinkar and Agyeya', 'Nirala’s Ram ki Shakti Puja (1936) depicts Rama’s doubt before battle and worship of Shakti—a dramatic, Sanskritised epic of struggle; Kukurmutta (1942) mocks the rose (aristocracy) through the mushroom (the common man), in colloquial satire. Dinkar’s Kurukshetra (1946) debates war and peace between Yudhishthira and Bhishma after the Mahabharata war. Agyeya’s Asadhya Veena tells of the musician Priyamvad playing an unplayable veena by surrendering ego—art as self-transcendence.', ['Rama’s doubt', 'Kukurmutta satire', 'War and peace', 'Asadhya Veena'], 'Poetry of struggle, satire and surrender.', 'Rama offering his eye to Shakti.', 'Discuss the debate on war in Kurukshetra.'],
      ['Muktibodh and Nagarjun', 'Muktibodh’s Brahmarakshas portrays a tormented intellectual spirit in a ruined well, endlessly purifying itself—a critique of isolated intellectuals; fantasy and complex imagery mark his style. Nagarjun’s Badal ko Ghirte Dekha Hai celebrates Himalayan clouds and nature; Akal ke Baad shows famine and the joy of a household when grain returns; Harijan Gatha exposes caste atrocities and hopes for a Dalit child’s future—Janvadi poetry in direct language.', ['Brahmarakshas', 'Fantasy', 'Famine poem', 'Harijan Gatha'], 'Inner torment and outer protest.', 'The house waking after famine.', 'Discuss Nagarjun as a people’s poet.'],
    ],
    terms: [['Samarasata', 'Harmony in Kamayani'], ['Fantasy', 'Muktibodh’s dreamlike technique'], ['Janvadi', 'People-centred poetry']],
    facts: ['Bharat Bharati published 1912', 'Kamayani published 1936', 'Kurukshetra published 1946'],
    examples: ['Ram ki Shakti Puja', 'Asadhya Veena', 'Akal ke Baad'],
    quiz: [
      ['Kukurmutta poet:', ['Prasad', 'Nirala', 'Pant', 'Nagarjun'], 1, 'Nirala.'],
      ['Asadhya Veena poet:', ['Muktibodh', 'Agyeya', 'Dinkar', 'Nagarjun'], 1, 'Agyeya.'],
      ['Kurukshetra dialogue between:', ['Arjuna and Krishna', 'Yudhishthira and Bhishma', 'Karna and Kunti', 'Duryodhana and Bhishma'], 1, 'Yudhishthira and Bhishma.'],
    ],
    compare: ['Two Nirala poems', ['Ram ki Shakti Puja', 'Kukurmutta'], [['Tone', 'Epic, serious', 'Satirical'], ['Language', 'Sanskritised', 'Colloquial'], ['Theme', 'Struggle and faith', 'Class critique']]],
    faqs: [[['quotations'], 'Quote?', 'Learn key lines.'], [['context'], 'Movements?', 'Link poems to Chhayavad, Prayogvad and Pragativad.']],
    recap: 'Gupt awakened nationalism; Prasad’s Kamayani allegorises the mind; Nirala ranges from epic to satire; Dinkar debates war; Agyeya explores art and ego; Muktibodh depicts the tormented intellectual; Nagarjun speaks for the people.',
    related: ['hin-poetry-medieval', 'hin-prose-texts'],
  },
  {
    id: 'hin-prose-texts', topic: 'hin-prose',
    title: 'Prescribed Prose: Bharatendu to Rajendra Yadav',
    description: 'Bharat Durdasha; Ashadh ka Ek Din; Chintamani (Kavita Kya Hai, Shraddha aur Bhakti); Nibandh Nilaya essays; Godan and Premchand’s stories; Skandgupta; Divya; Maila Anchal; Mahabhoj; Ek Duniya Samanantar.',
    objectives: ['Analyse prescribed plays and essays', 'Interpret prescribed novels and stories', 'Write comparative critical answers'],
    segments: [
      ['Drama', 'Bharatendu’s Bharat Durdasha (1875) allegorises India’s decline under colonial rule and social evils. Prasad’s Skandgupta is a historical play on the Gupta ruler defending against the Huns, blending nationalism and tragedy. Mohan Rakesh’s Ashadh ka Ek Din (1958) imagines Kalidasa leaving Mallika for the Ujjayini court—art, ambition and love; a landmark of modern Hindi drama.', ['Bharat Durdasha allegory', 'Skandgupta', 'Kalidasa and Mallika', 'Modern drama'], 'Drama from allegory to modern psychology.', 'Mallika’s sacrifice.', 'Discuss the theme of Ashadh ka Ek Din.'],
      ['Essays', 'Ramchandra Shukla’s Chintamani essays “Kavita Kya Hai” (what is poetry—lok-hriday, emotional universality) and “Shraddha aur Bhakti” (analysis of reverence and devotion) are models of analytical prose. Nibandh Nilaya (ed. Satyendra) collects essays by Balkrishna Bhatt, Premchand, Gulab Rai, Hazari Prasad Dwivedi, Ram Vilas Sharma, Agyeya and Kuber Nath Rai, showing the range of the Hindi essay.', ['Kavita Kya Hai', 'Shraddha aur Bhakti', 'Essayists', 'Analytical prose'], 'Hindi essays combine thought and style.', 'Shukla’s lok-mangal.', 'Discuss Shukla’s view of poetry.'],
      ['Fiction', 'Premchand’s Godan (1936) tells of Hori’s longing for a cow amid debt and exploitation—peasant tragedy and realism; his stories (Kafan, Poos ki Raat, Shatranj ke Khiladi) depict poverty and decadence. Yashpal’s Divya is set in Buddhist-era India, centred on a woman’s struggle for dignity. Renu’s Maila Anchal (1954) is the anchalik novel of Maryganj in Purnea, with Dr Prashant. Mannu Bhandari’s Mahabhoj (1979) exposes political opportunism around a Dalit’s death. Rajendra Yadav’s stories (Ek Duniya Samanantar) represent Nai Kahani.', ['Godan', 'Divya', 'Maila Anchal', 'Mahabhoj'], 'Hindi fiction from village realism to political critique.', 'Hori’s dream of a cow.', 'Discuss Godan as an epic of the Indian peasant.'],
    ],
    terms: [['Anchalik upanyas', 'Regional novel'], ['Lok-mangal', 'Shukla’s ideal of public good'], ['Nai Kahani', 'New story movement']],
    facts: ['Godan published 1936', 'Maila Anchal published 1954', 'Ashadh ka Ek Din published 1958'],
    examples: ['Hori', 'Mallika', 'Maryganj'],
    quiz: [
      ['Godan protagonist:', ['Hori', 'Gobar', 'Prashant', 'Bisesar'], 0, 'Hori.'],
      ['Mahabhoj author:', ['Krishna Sobti', 'Mannu Bhandari', 'Usha Priyamvada', 'Mridula Garg'], 1, 'Mannu Bhandari.'],
      ['Kalidasa appears in:', ['Skandgupta', 'Ashadh ka Ek Din', 'Bharat Durdasha', 'Konark'], 1, 'Ashadh ka Ek Din.'],
    ],
    compare: ['Two novels', ['Godan', 'Maila Anchal'], [['Setting', 'UP village and city', 'Bihar village (Purnea)'], ['Mode', 'Realist tragedy', 'Anchalik mosaic'], ['Hero', 'Hori', 'Region itself, Dr Prashant']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; quote short passages.'], [['comparison'], 'Comparisons?', 'Compare Premchand and Renu, or Prasad and Rakesh.']],
    recap: 'Prescribed drama ranges from Bharatendu’s allegory and Prasad’s history to Rakesh’s modern play; Shukla and others model the essay; Premchand, Yashpal, Renu, Mannu Bhandari and Rajendra Yadav chart Hindi fiction from realism to political critique.',
    related: ['hin-poetry-modern', 'hin-literary-history-lesson'],
  },
]);
