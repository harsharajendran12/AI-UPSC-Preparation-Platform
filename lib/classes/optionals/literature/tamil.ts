// Optional subject: Tamil Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-tamil';

export const litTamil = defineOptional({
  id: S, name: 'Tamil Literature', shortName: 'Tamil', accent: 'saffron', icon: 'feather',
  tagline: 'Tamil language, literary history, criticism, folklore and culture in Paper I; prescribed texts in Paper II.',
  overview: 'Paper I covers the place of Tamil among Dravidian languages, Sangam and Pallava-period language, grammar history, borrowing and dialects; literary history from Tolkappiyam and Sangam to modern writing; recent trends in criticism; folk literature, translation and journalism; and the cultural heritage of the Tamils. Paper II tests ancient, epic, devotional and modern texts and folk literature. Answers are written in Tamil; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language, Literature and Culture', summary: 'Language and literary history; criticism, folklore and culture.', topics: [
      [`${S}-p1-1`, 'tam-language-literature', 'History of Tamil Language and Literature', 'Dravidian family, language history, Sangam to modern literature.'],
      [`${S}-p1-2`, 'tam-criticism-culture', 'Criticism, Folklore and Cultural Heritage', 'Approaches and techniques, folklore, translation, journalism and culture.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Ancient, epic, devotional, modern and folk.', topics: [
      [`${S}-p2-1`, 'tam-texts-classical', 'Section A: Ancient, Epic and Devotional Literature', 'Kuruntokai to Tiruppavai.'],
      [`${S}-p2-2`, 'tam-texts-modern', 'Section B: Modern and Folk Literature', 'Bharathiar to Malaiyaruvi.'],
    ] },
  ],
}, [
  {
    id: 'tam-language-lesson', topic: 'tam-language-literature',
    title: 'History of the Tamil Language',
    description: 'Indian language families; Tamil among Dravidian languages; Sangam and Pallava-period language; history of nouns, verbs, adjectives, adverbs; tense and case markers; borrowing; regional and social dialects; literary vs spoken Tamil.',
    objectives: ['Place Tamil in the Dravidian family', 'Trace Sangam and Pallava-period language and grammar', 'Explain borrowing, dialects and diglossia'],
    segments: [
      ['Tamil among Dravidian languages', 'India has four major language families: Indo-Aryan, Dravidian, Austroasiatic and Tibeto-Burman. Dravidian languages (about 26 or more) fall into South (Tamil, Malayalam, Kannada, Tulu, Kodava, Toda, Kota), South-Central (Telugu, Gondi, Kui, Kuvi), Central (Kolami, Parji, Ollari) and North (Kurukh, Malto, Brahui) groups. Tamil has the oldest continuous literary record among them and was the first to be declared a classical language in India (2004).', ['Four families', 'Dravidian subgroups', 'Distribution', 'Classical language 2004'], 'Tamil is the oldest literary Dravidian language.', 'Brahui spoken in Balochistan.', 'Enumerate the Dravidian languages and their distribution.'],
      ['Sangam and Pallava language; grammar history', 'Sangam Tamil shows a largely native vocabulary, few Sanskrit loans, and archaic forms. Pallava-period Tamil (about 6th–9th century) shows increased Sanskrit loans, Grantha script use for them and new forms in bhakti hymns. Tense markers: past -t-, -nt-, -in-; present -kiṉṟ-/-kiṟ- (developed later, rare in Sangam); future -v-/-pp-. Case markers: -ai (accusative), -āl/-oṭu (instrumental/sociative), -ku (dative), -iṉ/-il (ablative/locative), -atu/-iṉ (genitive). Adjectives and adverbs developed from nouns and verbs (relative participles, -āka adverbs).', ['Sangam features', 'Pallava changes', 'Tense markers', 'Case markers'], 'Grammar shows Tamil’s historical development.', 'Present tense -kiṟ- emerges after Sangam.', 'Trace the history of tense markers in Tamil.'],
      ['Borrowing, dialects and diglossia', 'Tamil borrowed from Prakrit, Sanskrit, Persian, Arabic, Portuguese, Dutch, French and English; purist movements (Tanittamil Iyakkam, Maraimalai Adigal) sought to replace loans. Regional dialects (Madras/Chennai, Kongu, Madurai, Tirunelveli, Jaffna) and social dialects (caste, community, Brahmin and non-Brahmin speech) vary. Tamil is diglossic: literary (centamil) differs sharply from spoken (koṭuntamil) Tamil in phonology, morphology and vocabulary.', ['Loan sources', 'Pure Tamil movement', 'Regional and social dialects', 'Diglossia'], 'Written and spoken Tamil differ.', 'Varukiṟēṉ vs vareṉ.', 'Discuss differences between literary and spoken Tamil.'],
    ],
    terms: [['Centamil', 'Literary Tamil'], ['Tanittamil', 'Pure Tamil movement'], ['Grantha', 'Script for Sanskrit sounds']],
    facts: ['Tamil declared classical in 2004', 'Tanittamil movement led by Maraimalai Adigal', 'Dravidian has four subgroups'],
    examples: ['Tense markers', 'Chennai vs Tirunelveli speech', 'Grantha letters'],
    quiz: [
      ['First classical language of India:', ['Sanskrit', 'Tamil', 'Telugu', 'Kannada'], 1, 'Tamil (2004).'],
      ['North Dravidian language:', ['Gondi', 'Brahui', 'Tulu', 'Kui'], 1, 'Brahui.'],
      ['Pure Tamil movement leader:', ['Bharathiar', 'Maraimalai Adigal', 'U. V. Swaminatha Iyer', 'Bharathidasan'], 1, 'Maraimalai Adigal.'],
    ],
    compare: ['Two registers', ['Literary Tamil', 'Spoken Tamil'], [['Form', 'Conservative', 'Simplified'], ['Example', 'varukiṟēṉ', 'vareṉ'], ['Use', 'Writing, formal speech', 'Daily conversation']]],
    faqs: [[['answer'], 'Answer language?', 'Tamil.'], [['examples'], 'Examples?', 'Illustrate markers with words.']],
    recap: 'Tamil is the oldest literary Dravidian language; Sangam and Pallava-period Tamil show grammatical change; tense and case markers evolved; Tamil borrowed widely, has many dialects and is strongly diglossic.',
    related: ['tam-literary-history-lesson', 'tam-criticism-culture-lesson'],
  },
  {
    id: 'tam-literary-history-lesson', topic: 'tam-language-literature', level: 'Advanced',
    title: 'History of Tamil Literature: Tolkappiyam to Modern Writing',
    description: 'Tolkappiyam; Sangam literature, akam and puram, secular character; ethical literature; Silappadikaram and Manimekalai; Alwars and Nayanmars; bridal mysticism; minor forms (tutu, ula, parani, kuravanji); modern novel, short story, new poetry and political ideologies.',
    objectives: ['Explain Tolkappiyam, Sangam akam–puram and ethical literature', 'Analyse the twin epics and devotional literature', 'Trace modern Tamil literature and ideological influences'],
    segments: [
      ['Tolkappiyam, Sangam and ethics', 'Tolkappiyam is the oldest extant Tamil grammar in three books—Ezhuthu (letters), Sol (words) and Porul (subject matter, including akam and puram poetics). Sangam literature comprises Ettuthokai (eight anthologies) and Pattuppattu (ten idylls). Akam (interior) poems treat love through five tinais (kurinji, mullai, marutam, neytal, palai) with landscape symbolism; puram (exterior) treats war, kings, ethics and generosity. Sangam poetry is largely secular, realistic and humanistic. Ethical literature (Pathinenkilkanakku) includes Tirukkural (1330 couplets in aram, porul, inbam) and Naladiyar.', ['Tolkappiyam’s three books', 'Akam and puram', 'Five tinais', 'Tirukkural'], 'Sangam poetry is secular and humanistic.', 'Kurinji as union in the hills.', 'Discuss the secular characteristics of Sangam literature.'],
      ['Epics and devotion', 'Silappadikaram (Ilango Adigal) tells of Kovalan, Kannagi and Madhavi in three kandams (Puhar, Madurai, Vanji)—the anklet, injustice and Kannagi’s burning of Madurai—uniting three Tamil kingdoms. Manimekalai (Sattanar) continues with Madhavi’s daughter becoming a Buddhist nun. Devotional literature: twelve Alwars (Nalayira Divya Prabandham) and 63 Nayanmars (Tevaram, Tiruvasagam) launched bhakti; Alwar hymns show bridal mysticism (nayaki bhava) as in Andal and Nammalvar. Minor forms: tutu (messenger poems), ula (procession), parani (war victory, Kalingattupparani), kuravanji (fortune-teller drama, Kutrala Kuravanji).', ['Silappadikaram', 'Manimekalai', 'Alwars and Nayanmars', 'Minor forms'], 'Epic and devotion define post-Sangam literature.', 'Andal imagining herself as Krishna’s bride.', 'Discuss bridal mysticism in Alwar hymns.'],
      ['Modern literature', 'Social factors—printing, colonial education, reform movements, nationalism and the Dravidian movement—shaped modern Tamil literature. Novel: Vedanayagam Pillai’s Prathapa Mudaliar Charithram (1879), then Rajam Iyer, Kalki, Akilan, Jayakanthan. Short story: V. V. S. Aiyar, Pudumaipithan, Ku. Pa. Rajagopalan, later modernists. New poetry (puthukkavithai): Bharathi’s free verse, Na. Pichamurthy, the Ezhuthu group, and later Vanambadi poets. Ideologies—nationalism (Bharathi), Dravidian rationalism (Bharathidasan, Annadurai), Marxism and Dalit and feminist thought—shaped themes.', ['First Tamil novel', 'Short story pioneers', 'Puthukkavithai', 'Ideologies'], 'Modern Tamil writing grew with politics.', 'Bharathi’s nationalist songs.', 'Discuss the impact of political ideologies on modern Tamil literature.'],
    ],
    terms: [['Akam', 'Love poetry'], ['Puram', 'Heroic and ethical poetry'], ['Tinai', 'Landscape-based poetic setting']],
    facts: ['Tirukkural has 1330 couplets', 'First Tamil novel published 1879', 'There are 12 Alwars and 63 Nayanmars'],
    examples: ['Kurinji poems', 'Kannagi', 'Kalingattupparani'],
    quiz: [
      ['Silappadikaram author:', ['Sattanar', 'Ilango Adigal', 'Kambar', 'Thiruvalluvar'], 1, 'Ilango Adigal.'],
      ['Parani celebrates:', ['Love', 'War victory', 'Messenger', 'Procession'], 1, 'War victory.'],
      ['First Tamil novel:', ['Kamalambal Charithram', 'Prathapa Mudaliar Charithram', 'Padmavathi Charithram', 'Chittirappavai'], 1, 'Prathapa Mudaliar Charithram.'],
    ],
    compare: ['Two epics', ['Silappadikaram', 'Manimekalai'], [['Hero/heroine', 'Kannagi', 'Manimekalai'], ['Religion', 'Jain author, broad', 'Buddhist'], ['Theme', 'Justice and chastity', 'Renunciation and compassion']]],
    faqs: [[['periods'], 'Periods?', 'Know genres and works of each period.'], [['ideology'], 'Ideologies?', 'Link writers to movements.']],
    recap: 'Tolkappiyam and Sangam poetry established akam–puram poetics; ethical literature and the twin epics followed; Alwars and Nayanmars created bhakti and bridal mysticism; minor forms flourished; modern Tamil literature grew with print, reform and political ideologies.',
    related: ['tam-language-lesson', 'tam-texts-classical-lesson'],
  },
  {
    id: 'tam-criticism-culture-lesson', topic: 'tam-criticism-culture',
    title: 'Criticism, Folklore, Translation, Journalism and Cultural Heritage',
    description: 'Approaches to criticism and literary techniques (ullurai, iraicchi, myth, allegory, satire, meyppadu, image, symbol, ambiguity); comparative literature; folk ballads, songs, proverbs, riddles; translation; journalism; love and war, aram, warfare ethics, five tinais, cultural fusion, arts and architecture, movements and mass media.',
    objectives: ['Explain critical approaches and Tamil literary techniques', 'Describe folklore, translation and journalism', 'Analyse the cultural heritage of the Tamils'],
    segments: [
      ['Criticism and techniques', 'Approaches: social, psychological, historical and moralistic criticism. Techniques: ullurai (implied meaning), iraicchi (suggestion through comparison), thonmam (myth), otturuvagam (allegory), angadam (satire), meyppadu (expression of emotion—Tolkappiyam lists eight), padimam (image), kuriyeedu (symbol) and irunmai (ambiguity). Comparative literature studies literature across languages and cultures (influence, parallels, themes).', ['Four approaches', 'Ullurai and iraicchi', 'Meyppadu', 'Comparative literature'], 'Tamil poetics has its own techniques.', 'Iraicchi in akam poems.', 'Explain ullurai and iraicchi with examples.'],
      ['Folklore, translation and journalism', 'Folk literature: ballads (kathaippadal like Muthuppattan Kathai), songs (lullabies, work songs, laments—oppari), proverbs (pazhamozhi) and riddles (vidukathai); sociological study reveals caste, gender and community life. Translation of Tamil works (Tirukkural into many languages; G. U. Pope, A. K. Ramanujan) spreads Tamil culture. Journalism: Swadesamitran (1882), Bharathi’s writing, Dravidian movement papers, and modern mass-circulation magazines.', ['Ballads and songs', 'Proverbs and riddles', 'Translation', 'Journalism'], 'Folk and media carry Tamil culture.', 'Pope’s Tirukkural translation.', 'Discuss the sociological study of Tamil folklore.'],
      ['Cultural heritage', 'Sangam culture honoured love and war; aram (virtue) guided warfare—warnings before attack, sparing cows, Brahmins, women, the sick and childless. Each tinai had its own deity, occupation, music and rituals (Murugan in kurinji, Mayon in mullai, Indra in marutam, Varuna in neytal, Kotravai in palai). Post-Sangam literature shows Jain and Buddhist influence and cultural fusion. Arts and architecture: Pallava rock-cut temples and shore temple (Mamallapuram), later Chola temples (Thanjavur Brihadeeswara) and bronzes, Nayak mandapams and gopurams. Modern movements (Self-Respect, Dravidian, reform) and mass media (cinema, television) transformed Tamil society.', ['Love and war', 'Warfare ethics', 'Tinai deities', 'Pallava, Chola, Nayak art'], 'Tamil culture is continuous and changing.', 'Brihadeeswara temple.', 'Discuss the ethical code of ancient Tamil warfare.'],
    ],
    terms: [['Meyppadu', 'Expression of emotion'], ['Aram', 'Virtue'], ['Oppari', 'Lament']],
    facts: ['Tolkappiyam lists eight meyppadus', 'Swadesamitran founded 1882', 'Brihadeeswara built by Rajaraja Chola I'],
    examples: ['Muthuppattan Kathai', 'Mamallapuram', 'Oppari'],
    quiz: [
      ['Deity of kurinji:', ['Mayon', 'Murugan', 'Indra', 'Varuna'], 1, 'Murugan.'],
      ['Implied meaning technique:', ['Angadam', 'Ullurai', 'Padimam', 'Thonmam'], 1, 'Ullurai.'],
      ['Shore Temple dynasty:', ['Cholas', 'Pallavas', 'Nayaks', 'Pandyas'], 1, 'Pallavas.'],
    ],
    compare: ['Two tinais', ['Kurinji', 'Palai'], [['Landscape', 'Mountains', 'Arid wasteland'], ['Theme', 'Union of lovers', 'Separation'], ['Deity', 'Murugan', 'Kotravai']]],
    faqs: [[['culture'], 'Culture?', 'Link culture to literary sources.'], [['criticism'], 'Techniques?', 'Give a Tamil example for each.']],
    recap: 'Tamil criticism uses social, psychological, historical and moral approaches and native techniques like ullurai and iraicchi; folklore, translation and journalism carry culture; Tamil heritage spans love, war, aram, tinai culture, cultural fusion, temple arts and modern movements.',
    related: ['tam-literary-history-lesson', 'tam-texts-modern-lesson'],
  },
  {
    id: 'tam-texts-classical-lesson', topic: 'tam-texts-classical',
    title: 'Prescribed Ancient, Epic and Devotional Texts',
    description: 'Kuruntokai 1–25; Purananuru 182–200; Tirukkural Porutpal (Arasiyal and Amaichiyal, Iraimatchi to Avaianjamai); Silappadikaram Madurai Kandam; Kambaramayanam Kumbakarunan Vadhai Padalam; Tiruvasagam Neetthal Vinnappam; Tiruppavai.',
    objectives: ['Analyse prescribed Sangam poems and Tirukkural chapters', 'Interpret the epic passages', 'Discuss devotional texts'],
    segments: [
      ['Sangam and Kural', 'Kuruntokai 1–25 are short akam poems on love in different tinais, using landscape imagery and ullurai; poem 2 (Iraiyanar’s “Kongu ter vazhkkai”) asks a bee whether any flower is as fragrant as the beloved’s hair. Purananuru 182–200 are puram poems on ethics, generosity and life’s values—182 declares that the world survives because of selfless people. Tirukkural’s Arasiyal and Amaichiyal (from Iraimatchi, the greatness of a king, to Avaianjamai, not fearing the assembly) set out ideals of kingship, ministers, governance and conduct in public assemblies.', ['Kuruntokai love poems', 'Purananuru ethics', 'Kural on kingship', 'Ministers'], 'Love, ethics and statecraft.', '“Undal amma ivvulagam” (Puram 182).', 'Discuss the ideals of kingship in Tirukkural.'],
      ['Epics', 'Silappadikaram’s Madurai Kandam: Kovalan and Kannagi reach Madurai; Kovalan, trying to sell Kannagi’s anklet, is falsely accused and executed; Kannagi proves his innocence before the Pandya king, who dies of remorse, and she burns Madurai—justice, chastity and fate. Kambar’s Kumbakarunan Vadhai Padalam: Kumbhakarna advises Ravana against war but fights out of loyalty; refusing Vibhishana’s plea to change sides, he dies nobly—Kambar’s tragic portrait of duty.', ['Anklet and injustice', 'Kannagi’s protest', 'Kumbhakarna’s loyalty', 'Tragic nobility'], 'Epics of justice and loyalty.', 'Kannagi breaking her anklet in court.', 'Discuss Kumbhakarna’s character in Kambaramayanam.'],
      ['Devotional texts', 'Manikkavasagar’s Tiruvasagam (Neetthal Vinnappam) pleads with Shiva not to abandon the devotee—intense humility and longing. Andal’s Tiruppavai (30 verses) is a Margazhi vow poem in which young women wake each other to worship Krishna—bridal mysticism, community devotion and lyrical beauty.', ['Neetthal Vinnappam', 'Humility', 'Tiruppavai’s 30 verses', 'Margazhi vow'], 'Devotion as longing and community.', 'Margazhi morning awakening songs.', 'Discuss bhakti in Tiruppavai.'],
    ],
    terms: [['Kuruntokai', 'Anthology of short love poems'], ['Madurai Kandam', 'Second book of Silappadikaram'], ['Margazhi', 'Tamil month of Tiruppavai vow']],
    facts: ['Tiruppavai has 30 verses', 'Madurai Kandam is the second canto of Silappadikaram', 'Kambaramayanam is by Kambar'],
    examples: ['Puram 182', 'Kannagi’s anklet', 'Tiruppavai'],
    quiz: [
      ['Tiruppavai poet:', ['Andal', 'Nammalvar', 'Manikkavasagar', 'Karaikkal Ammaiyar'], 0, 'Andal.'],
      ['Tiruvasagam author:', ['Appar', 'Manikkavasagar', 'Sundarar', 'Sambandar'], 1, 'Manikkavasagar.'],
      ['Kumbakarunan Vadhai Padalam is in:', ['Silappadikaram', 'Kambaramayanam', 'Periya Puranam', 'Manimekalai'], 1, 'Kambaramayanam.'],
    ],
    compare: ['Two tragic figures', ['Kovalan', 'Kumbhakarna'], [['Cause of death', 'False accusation', 'Loyal combat'], ['Quality', 'Weakness redeemed', 'Nobility and duty'], ['Epic', 'Silappadikaram', 'Kambaramayanam']]],
    faqs: [[['quotations'], 'Quote?', 'Memorise key lines in Tamil.'], [['context'], 'Context?', 'Link texts to Sangam, epic and bhakti periods.']],
    recap: 'Kuruntokai and Purananuru show Sangam love and ethics; Tirukkural sets out kingship and ministry; Madurai Kandam and Kumbhakarna’s episode are epic high points of justice and loyalty; Tiruvasagam and Tiruppavai express deep devotion.',
    related: ['tam-literary-history-lesson', 'tam-texts-modern-lesson'],
  },
  {
    id: 'tam-texts-modern-lesson', topic: 'tam-texts-modern',
    title: 'Prescribed Modern and Folk Texts',
    description: 'Bharathiar: Kannan Pattu; Bharathidasan: Kudumba Vilakku; Na. Kamarasan: Karuppu Malarkal; Mu. Varadarajanar: Aramum Arasiyalum; C. N. Annadurai: Ye! Thazhntha Tamilagame; Akilan: Chittirappavai; Jayakanthan: Gurupeedam; Cho: Yarukkum Vetkamillai; Muthuppattan Kathai; Malaiyaruvi.',
    objectives: ['Analyse prescribed modern poetry and prose', 'Interpret novel, short stories and drama', 'Discuss folk literature texts'],
    segments: [
      ['Poetry and prose', 'Bharathiar’s Kannan Pattu imagines Krishna as friend, mother, father, servant, king, child, lover and guru—fresh, personal devotion. Bharathidasan’s Kudumba Vilakku portrays an ideal Tamil family and an educated, capable woman—Dravidian reformist vision. Na. Kamarasan’s Karuppu Malarkal (“Black Flowers”) is new poetry voicing the marginalised. Mu. Varadarajanar’s Aramum Arasiyalum discusses ethics and politics; Annadurai’s Ye! Thazhntha Tamilagame is a stirring speech/essay on Tamil decline and self-respect.', ['Kannan Pattu', 'Kudumba Vilakku', 'Karuppu Malarkal', 'Anna’s rhetoric'], 'Devotion, reform and rhetoric.', 'Kannan as servant in Bharathi.', 'Discuss Kannan Pattu.'],
      ['Novel, stories and drama', 'Akilan’s Chittirappavai (Jnanpith 1975) depicts idealism versus materialism through Annamalai and Anandhi. Jayakanthan’s Gurupeedam (stories) shows his realist, humanist portrayal of marginal lives (Jnanpith 2002 for his body of work). Cho Ramaswamy’s Yarukkum Vetkamillai is a satirical play exposing hypocrisy in society and politics.', ['Chittirappavai', 'Jayakanthan’s realism', 'Cho’s satire', 'Social critique'], 'Modern prose critiques society.', 'Cho’s political satire.', 'Discuss Jayakanthan as a short story writer.'],
      ['Folk literature', 'Muthuppattan Kathai (ed. Na. Vanamamalai) is a ballad of Muthuppattan, a Brahmin youth who marries two women of an oppressed caste and dies defending cattle—later worshipped as a folk deity; it reveals caste, love and sacrifice. Malaiyaruvi (ed. Ki. Va. Jagannathan) is a collection of Tamil folk songs from many occasions and communities.', ['Muthuppattan ballad', 'Caste and love', 'Folk deity', 'Folk song collection'], 'Folk texts reveal society from below.', 'Muthuppattan becoming a deity.', 'Discuss the social significance of Muthuppattan Kathai.'],
    ],
    terms: [['Kathaippadal', 'Folk ballad'], ['Puthukkavithai', 'New poetry'], ['Satire', 'Critical humour']],
    facts: ['Akilan won the Jnanpith 1975', 'Jayakanthan won the Jnanpith 2002', 'Muthuppattan Kathai edited by Na. Vanamamalai'],
    examples: ['Kannan Pattu', 'Chittirappavai', 'Muthuppattan Kathai'],
    quiz: [
      ['Kudumba Vilakku poet:', ['Bharathiar', 'Bharathidasan', 'Kannadasan', 'Kamarasan'], 1, 'Bharathidasan.'],
      ['Chittirappavai author:', ['Jayakanthan', 'Akilan', 'Kalki', 'Mu. Va.'], 1, 'Akilan.'],
      ['Malaiyaruvi editor:', ['Na. Vanamamalai', 'Ki. Va. Jagannathan', 'U. V. Swaminatha Iyer', 'Mu. Va.'], 1, 'Ki. Va. Jagannathan.'],
    ],
    compare: ['Two poets', ['Bharathiar', 'Bharathidasan'], [['Ideology', 'Nationalism, devotion', 'Dravidian rationalism'], ['Work', 'Kannan Pattu', 'Kudumba Vilakku'], ['Theme', 'Krishna in many roles', 'Ideal family, women’s role']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; quote lines.'], [['folk'], 'Folk texts?', 'Discuss social context and form.']],
    recap: 'Bharathiar, Bharathidasan and Kamarasan represent modern poetry; Mu. Va. and Annadurai represent prose; Akilan, Jayakanthan and Cho represent novel, story and satire; Muthuppattan Kathai and Malaiyaruvi represent folk literature.',
    related: ['tam-texts-classical-lesson', 'tam-criticism-culture-lesson'],
  },
]);
