// Optional subject: Kannada Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-kannada';

export const litKannada = defineOptional({
  id: S, name: 'Kannada Literature', shortName: 'Kannada', accent: 'rose', icon: 'feather',
  tagline: 'Language, literary history, poetics and cultural history in Paper I; prescribed texts in Paper II.',
  overview: 'Paper I covers the nature of language, the Dravidian family, the history and dialects of Kannada, the history of Kannada literature from Pampa to Dalita–Bandaya writing, Indian and Western poetics, and the cultural history of Karnataka. Paper II tests old, medieval and modern texts and folk literature. Answers are written in Kannada; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language, Literature, Poetics and Culture', summary: 'Language and literary history; poetics and culture.', topics: [
      [`${S}-p1-1`, 'kan-language-literature', 'History of Kannada Language and Literature', 'Language, Dravidian features, phases, dialects; poets from Pampa to modern movements.'],
      [`${S}-p1-2`, 'kan-poetics-culture', 'Poetics, Criticism and Cultural History', 'Rasa to postcolonial criticism; dynasties, religions, arts and unification.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Old, medieval, modern and folk texts.', topics: [
      [`${S}-p2-1`, 'kan-texts-old-medieval', 'Section A: Old and Medieval Texts', 'Pampa, Vaddaradhane, vachanas, Kanaka, Harihara, Kumaravyasa, Ratnakaravarni.'],
      [`${S}-p2-2`, 'kan-texts-modern-folk', 'Section B: Modern and Folk Literature', 'Poetry, novels, stories, drama, essays and folk texts.'],
    ] },
  ],
}, [
  {
    id: 'kan-language-lesson', topic: 'kan-language-literature',
    title: 'The Kannada Language: Dravidian Roots, Phases and Dialects',
    description: 'What language is and its characteristics; the Dravidian family and its features; antiquity and phases of Kannada; regional and social dialects; phonological and semantic change; borrowing.',
    objectives: ['Explain general characteristics of language and Dravidian features', 'Trace the antiquity and phases of Kannada', 'Describe dialects, sound and meaning change, and borrowing'],
    segments: [
      ['Language and the Dravidian family', 'Language is a system of arbitrary vocal symbols used for communication; it is social, creative, structured, and changes over time. The Dravidian family (South: Tamil, Malayalam, Kannada, Tulu; South-Central: Telugu, Gondi; Central; North: Brahui, Kurukh) shares features such as retroflex consonants, agglutinative morphology, SOV order, postpositions, a rational–irrational gender distinction, inclusive and exclusive “we” in some languages, and native kinship vocabulary. Caldwell’s Comparative Grammar (1856) established the family.', ['Nature of language', 'Dravidian branches', 'Agglutination and SOV', 'Caldwell'], 'Kannada is a South Dravidian language.', 'Inclusive and exclusive “we”.', 'Discuss the distinctive features of the Dravidian languages.'],
      ['Antiquity and phases', 'The Halmidi inscription (about 450 CE) is the earliest substantial Kannada inscription; Kavirajamarga (about 850 CE, Rashtrakuta court) is the earliest extant literary work and refers to earlier poets. Phases: Purvada Halegannada (pre-Old, to about the 9th century), Halegannada (Old Kannada, about 9th–12th century), Nadugannada (Middle, about 12th–18th century) and Hosagannada (Modern, from the 19th century). Kannada was declared a classical language in 2008.', ['Halmidi inscription', 'Kavirajamarga', 'Four phases', 'Classical status 2008'], 'Kannada’s literary record spans fifteen centuries.', 'Kavirajamarga describes the land between the Kaveri and Godavari.', 'Trace the phases of development of Kannada.'],
      ['Dialects, change and borrowing', 'Regional dialects include Mysuru, Dharwad (north Karnataka), Mangaluru coastal, and Kalaburagi (Hyderabad-Karnataka) varieties; social dialects vary by caste, community and urban–rural setting. Phonological changes include initial p > h (pal > hal, milk) and loss of some old sounds (the old ṟ and ḻ); semantic changes include widening, narrowing, elevation and degradation. Kannada borrowed heavily from Sanskrit (tatsama, tadbhava), Prakrit, Persian-Arabic, Marathi, Portuguese and English.', ['Regional dialects', 'p > h change', 'Semantic change', 'Borrowing'], 'Change and contact shape modern Kannada.', 'pāl > hālu (milk).', 'Discuss phonological changes in Kannada with examples.'],
    ],
    terms: [['Halegannada', 'Old Kannada'], ['Agglutinative', 'Stacking suffixes onto roots'], ['Tadbhava', 'Modified Sanskrit loanword']],
    facts: ['Halmidi inscription about 450 CE', 'Kavirajamarga about 850 CE', 'Classical language status in 2008'],
    examples: ['p > h change', 'Dharwad dialect', 'Sanskrit loans'],
    quiz: [
      ['Earliest Kannada inscription:', ['Aihole', 'Halmidi', 'Badami', 'Shravanabelagola'], 1, 'Halmidi.'],
      ['Earliest extant literary work:', ['Vaddaradhane', 'Kavirajamarga', 'Pampa Bharata', 'Adipurana'], 1, 'Kavirajamarga.'],
      ['Old Kannada pāl became:', ['pālu', 'hālu', 'bālu', 'mālu'], 1, 'hālu.'],
    ],
    compare: ['Two phases', ['Halegannada', 'Hosagannada'], [['Period', 'About 9th–12th century', 'From 19th century'], ['Features', 'Old sounds (ṟ, ḻ), initial p', 'h for p, simpler forms'], ['Literature', 'Pampa, Ranna', 'Navodaya onward']]],
    faqs: [[['answer'], 'Answer language?', 'Kannada script.'], [['examples'], 'Examples?', 'Illustrate changes with word pairs.']],
    recap: 'Kannada is a South Dravidian language with agglutinative structure; its record begins with Halmidi and Kavirajamarga and runs through four phases; dialects, sound and meaning change and borrowing shape it.',
    related: ['kan-literary-history-lesson', 'kan-poetics-culture-lesson'],
  },
  {
    id: 'kan-literary-history-lesson', topic: 'kan-language-literature', level: 'Advanced',
    title: 'History of Kannada Literature: Pampa to Bandaya',
    description: 'Ancient Kannada literature (Pampa, Janna, Nagachandra); medieval literature (vachanas of Basavanna and Akka Mahadevi; Harihara, Raghavanka, Kumaravyasa; Dasa literature of Purandara and Kanaka; Ratnakaravarni’s sangatya); modern movements (Navodaya, Pragatishila, Navya, Dalita, Bandaya).',
    objectives: ['Analyse the ancient champu poets', 'Explain medieval vachana, ragale, shatpadi, Dasa and sangatya traditions', 'Trace modern movements and ideologies'],
    segments: [
      ['Ancient: the champu age', 'Jain poets dominated Old Kannada in the champu form (mixed verse and prose). Pampa (941 CE), the Adikavi, wrote Adipurana (religious) and Vikramarjuna Vijaya (Pampa Bharata, secular, identifying his patron Arikesari with Arjuna). With Ponna and Ranna he forms the ratnatraya (three gems). Janna (Hoysala court) wrote Yashodhara Charite; Nagachandra (Abhinava Pampa) wrote Ramachandra Charita Purana, a Jain Ramayana.', ['Champu form', 'Pampa’s two works', 'Ratnatraya', 'Janna and Nagachandra'], 'Jain poets built classical Kannada.', 'Pampa’s Arjuna as patron Arikesari.', 'Assess Pampa as Adikavi.'],
      ['Medieval: vachana, shatpadi, Dasa and sangatya', 'The 12th-century vachana movement (Basavanna, Akka Mahadevi, Allama Prabhu) used free, rhythmic prose-poetry to reject caste and ritual and to express devotion to Shiva; Anubhava Mantapa was its forum. Harihara wrote ragale (Nambiyannana Ragale), Raghavanka the shatpadi Harishchandra Kavya, and Kumaravyasa the Karnata Bharata Kathamanjari (Gadugina Bharata, 15th century) in bhamini shatpadi. Dasa literature—Purandara Dasa (father of Carnatic music) and Kanaka Dasa—spread Vaishnava bhakti in songs (keertanas). Ratnakaravarni’s Bharatesha Vaibhava (16th century) is in sangatya metre.', ['Vachanas', 'Ragale and shatpadi', 'Kumaravyasa', 'Dasa and sangatya'], 'Medieval literature turned to people’s idiom.', 'Akka Mahadevi’s vachanas of renunciation.', 'Discuss the social significance of vachana literature.'],
      ['Modern movements', 'Navodaya (from the 1920s; B. M. Srikantaiah’s English Geetagalu, 1921): romantic, nationalist, nature-centred—Kuvempu, Bendre, Masti, Pu. Ti. Narasimhachar, D. V. Gundappa. Pragatishila (1940s): progressive, socially committed—A. N. Krishna Rao, Niranjana, T. R. Subbanna. Navya (1950s–70s): modernist, ironic, individual—Gopalakrishna Adiga, U. R. Ananthamurthy, P. Lankesh, Yashwant Chittal. Dalita and Bandaya (1970s onward): protest against caste and inequality—Siddalingaiah, Devanur Mahadeva, Baraguru Ramachandrappa. Eight Kannada writers have received the Jnanpith.', ['Navodaya', 'Pragatishila', 'Navya', 'Dalita–Bandaya'], 'Modern Kannada moves from romance to protest.', 'Siddalingaiah’s protest poems.', 'Compare Navya and Dalita–Bandaya movements.'],
    ],
    terms: [['Champu', 'Mixed verse–prose form'], ['Vachana', 'Rhythmic devotional prose-poem'], ['Bhamini shatpadi', 'Six-line metre of Kumaravyasa']],
    facts: ['Pampa wrote in 941 CE', 'English Geetagalu published 1921', 'Kannada has eight Jnanpith awardees'],
    examples: ['Pampa Bharata', 'Vachanas', 'Navya poetry'],
    quiz: [
      ['Called Abhinava Pampa:', ['Ranna', 'Nagachandra', 'Janna', 'Ponna'], 1, 'Nagachandra.'],
      ['Harishchandra Kavya poet:', ['Harihara', 'Raghavanka', 'Kumaravyasa', 'Janna'], 1, 'Raghavanka.'],
      ['Leading Navya poet:', ['Kuvempu', 'Gopalakrishna Adiga', 'Siddalingaiah', 'Masti'], 1, 'Gopalakrishna Adiga.'],
    ],
    compare: ['Two movements', ['Navodaya', 'Navya'], [['Mood', 'Romantic, idealistic', 'Ironic, critical'], ['Focus', 'Nature, nation, spirit', 'Individual, alienation'], ['Poets', 'Kuvempu, Bendre', 'Adiga, Ananthamurthy']]],
    faqs: [[['poets'], 'Study approach?', 'Content, form and expression for each poet.'], [['movements'], 'Movements?', 'Ideology plus representative works.']],
    recap: 'Jain champu poets Pampa, Janna and Nagachandra built Old Kannada; vachanas, ragale, shatpadi, Dasa songs and sangatya democratised medieval literature; Navodaya, Pragatishila, Navya and Dalita–Bandaya shaped modern writing.',
    related: ['kan-language-lesson', 'kan-texts-old-medieval-lesson'],
  },
  {
    id: 'kan-poetics-culture-lesson', topic: 'kan-poetics-culture',
    title: 'Poetics, Criticism and Cultural History of Karnataka',
    description: 'Concepts of poetry (shabda, artha, alankara, riti, rasa, dhvani, auchitya), interpretations of the rasa sutra, modern criticism (formalist, historical, Marxist, feminist, postcolonial); dynasties, religions, arts and unification in literary context.',
    objectives: ['Explain Indian poetic concepts and rasa sutra interpretations', 'Describe modern critical approaches', 'Relate dynasties, religions, arts and unification to Kannada literature'],
    segments: [
      ['Indian poetics', 'Poetry is defined as the union of word and meaning (shabdarthau sahitau kavyam—Bhamaha). Schools: alankara (Bhamaha, Dandin), riti (Vamana: “ritir atma kavyasya”), rasa (Bharata’s Natyashastra), dhvani (Anandavardhana: suggestion as the soul of poetry), auchitya (Kshemendra: propriety). Bharata’s rasa sutra—vibhava, anubhava and vyabhicharibhava combine to produce rasa—was interpreted as utpatti (Bhatta Lollata), anumiti (Shankuka), bhukti (Bhatta Nayaka) and abhivyakti (Abhinavagupta).', ['Shabda and artha', 'Five schools', 'Rasa sutra', 'Four interpretations'], 'Indian poetics locates poetry’s soul differently.', 'Abhinavagupta’s abhivyakti theory.', 'Explain the interpretations of the rasa sutra.'],
      ['Modern criticism', 'Formalism (Russian formalists, New Criticism) studies form and devices; historical criticism places texts in context; Marxist criticism reads class and ideology; feminist criticism examines gender and patriarchy; postcolonial criticism examines colonial power and identity (Said, Spivak, Bhabha). Kannada critics such as Kirthinatha Kurtukoti, G. S. Amur and D. R. Nagaraj have applied and adapted these approaches.', ['Formalist', 'Marxist', 'Feminist', 'Postcolonial'], 'Modern theory reads texts in many ways.', 'Feminist readings of vachanas.', 'Apply postcolonial criticism to a Kannada text.'],
      ['Dynasties, religions, arts, unification', 'Badami Chalukyas (temples at Badami, Aihole, Pattadakal); Rashtrakutas (Kavirajamarga under Amoghavarsha; Pampa under their feudatories); Kalyani Chalukyas and Kalachuris (Ranna; the vachana movement); Hoysalas (Belur and Halebidu temples; Janna, Harihara, Raghavanka); Vijayanagara (Kumaravyasa, Dasa saints). Jainism, Veerashaivism, Vaishnavism, Islam and Christianity each enriched literature. Sculpture, painting (Mysore school), music (Purandara Dasa) and dance (Yakshagana) appear in literature. Karnataka Ekikarana (unification movement) culminated on 1 November 1956; the state was renamed Karnataka in 1973, inspiring literature of linguistic pride (Huilgol Narayana Rao’s Udayavagali).', ['Chalukyas and Rashtrakutas', 'Hoysalas and Vijayanagara', 'Religions and arts', 'Ekikarana 1956'], 'Kannada culture shaped and was shaped by literature.', 'Belur sculptures in poetry.', 'Discuss the impact of unification on Kannada literature.'],
    ],
    terms: [['Dhvani', 'Suggested meaning'], ['Auchitya', 'Propriety'], ['Ekikarana', 'Unification movement']],
    facts: ['Karnataka unified on 1 November 1956', 'State renamed Karnataka in 1973', 'Dhvanyaloka by Anandavardhana'],
    examples: ['Rasa sutra', 'Belur temple', 'Yakshagana'],
    quiz: [
      ['Riti school founder:', ['Bhamaha', 'Vamana', 'Kshemendra', 'Anandavardhana'], 1, 'Vamana.'],
      ['Abhivyakti theory of rasa:', ['Lollata', 'Shankuka', 'Bhatta Nayaka', 'Abhinavagupta'], 3, 'Abhinavagupta.'],
      ['Belur and Halebidu dynasty:', ['Rashtrakutas', 'Hoysalas', 'Badami Chalukyas', 'Vijayanagara'], 1, 'Hoysalas.'],
    ],
    compare: ['Two critical lenses', ['Formalist', 'Marxist'], [['Focus', 'Form and devices', 'Class and ideology'], ['Text', 'Autonomous', 'Social product'], ['Method', 'Close reading', 'Historical materialism']]],
    faqs: [[['examples'], 'Examples?', 'Apply concepts to Kannada texts.'], [['culture'], 'Culture?', 'Link dynasties to poets they patronised.']],
    recap: 'Indian poetics offers alankara, riti, rasa, dhvani and auchitya, with four readings of the rasa sutra; modern criticism adds formalist to postcolonial lenses; dynasties, religions, arts and unification shaped Kannada literature.',
    related: ['kan-literary-history-lesson', 'kan-language-lesson'],
  },
  {
    id: 'kan-texts-old-medieval-lesson', topic: 'kan-texts-old-medieval',
    title: 'Prescribed Texts: Old and Medieval Kannada',
    description: 'Vikramarjuna Vijaya (cantos 12 and 13); Vaddaradhane (Sukumaraswamy and Vidyutchora stories); Vachana Kammata; Janapriya Kanaka Samputa; Nambiyannana Ragale; Kumaravyasa Bharata (Karna Parva); Bharatesha Vaibhava Sangraha.',
    objectives: ['Identify each prescribed text and its form', 'Analyse old Kannada champu and prose', 'Analyse medieval vachana, Dasa, ragale, shatpadi and sangatya texts'],
    segments: [
      ['Pampa and Vaddaradhane', 'In Vikramarjuna Vijaya, Pampa retells the Mahabharata with Arjuna as hero; the prescribed cantos 12 and 13 come from the war books, where Karna’s tragic dignity and friendship with Duryodhana are especially admired. Vaddaradhane (10th century, attributed to Shivakotyacharya) is the earliest extant Kannada prose, a collection of Jain stories; the tales of Sukumaraswamy (a pampered prince who renounces) and Vidyutchora (a thief who becomes an ascetic) illustrate renunciation and karma.', ['Pampa’s Karna', 'War cantos', 'Earliest prose', 'Jain renunciation stories'], 'Heroism and renunciation in Old Kannada.', 'Sukumaraswamy’s extreme delicacy and renunciation.', 'Discuss Pampa’s portrayal of Karna.'],
      ['Vachanas, Kanaka and Harihara', 'Vachana Kammata (ed. K. Marulasiddappa and K. R. Nagaraj) anthologises vachanas of Basavanna, Akka Mahadevi, Allama and others—critique of caste and ritual, the body as temple, kayaka (work as worship). Janapriya Kanaka Samputa (ed. D. Javare Gowda) collects Kanaka Dasa’s works, including songs and narrative poems like Ramadhanya Charitre (ragi as the grain of the poor), voicing social equality. Harihara’s Nambiyannana Ragale narrates the Shaiva devotee Nambiyanna in the flowing ragale metre.', ['Kayaka', 'Anti-caste vachanas', 'Kanaka’s equality', 'Ragale'], 'Devotion as social critique.', 'Ramadhanya Charitre: ragi versus rice.', 'Discuss the social vision of the vachanas.'],
      ['Kumaravyasa and Ratnakaravarni', 'Kumaravyasa’s Karna Parva (Karnata Bharata Kathamanjari) is admired for dramatic dialogue, rupaka (metaphor) and Karna’s tragic conflict—Krishna’s revelation of his birth and Kunti’s plea. Ratnakaravarni’s Bharatesha Vaibhava (16th century) in sangatya metre portrays the Jain emperor Bharata as a yogi amid worldly enjoyment (bhoga and yoga).', ['Karna’s tragedy', 'Rupaka', 'Sangatya', 'Bhoga and yoga'], 'Epic drama and Jain balance.', '“Rupakada samrajya” — Kumaravyasa’s metaphors.', 'Analyse Karna’s character in Kumaravyasa’s Karna Parva.'],
    ],
    terms: [['Kayaka', 'Work as worship'], ['Ragale', 'Free-flowing metre'], ['Sangatya', 'Singable metre of Ratnakaravarni']],
    facts: ['Vaddaradhane is 10th-century prose', 'Kumaravyasa wrote in the 15th century', 'Bharatesha Vaibhava is 16th century'],
    examples: ['Vidyutchora', 'Ramadhanya Charitre', 'Karna Parva'],
    quiz: [
      ['Earliest extant Kannada prose:', ['Kavirajamarga', 'Vaddaradhane', 'Adipurana', 'Vachanas'], 1, 'Vaddaradhane.'],
      ['Nambiyannana Ragale poet:', ['Raghavanka', 'Harihara', 'Kanaka', 'Kumaravyasa'], 1, 'Harihara.'],
      ['Bharatesha Vaibhava metre:', ['Shatpadi', 'Sangatya', 'Ragale', 'Champu'], 1, 'Sangatya.'],
    ],
    compare: ['Two Bharatas', ['Pampa', 'Kumaravyasa'], [['Form', 'Champu', 'Bhamini shatpadi'], ['Hero', 'Arjuna (patron)', 'Krishna-centred devotion'], ['Style', 'Classical, Sanskritised', 'Dramatic, popular']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; quote padyas.'], [['context'], 'Context?', 'Link texts to Jain, Veerashaiva and Vaishnava traditions.']],
    recap: 'Pampa’s war cantos and Vaddaradhane’s Jain tales represent Old Kannada; vachanas, Kanaka Dasa, Harihara’s ragale, Kumaravyasa’s Karna Parva and Ratnakaravarni’s sangatya represent medieval diversity.',
    related: ['kan-literary-history-lesson', 'kan-texts-modern-folk-lesson'],
  },
  {
    id: 'kan-texts-modern-folk-lesson', topic: 'kan-texts-modern-folk',
    title: 'Prescribed Texts: Modern and Folk Literature',
    description: 'Hosagannada Kavite; Bettada Jeeva (Karanth), Madhavi (Anupama Niranjana), Odalaala (Devanur Mahadeva); Kannada Sanna Kathegalu; Shudra Tapaswi (Kuvempu), Tughalak (Karnad); Devaru (A. N. Murthy Rao); folk texts.',
    objectives: ['Analyse prescribed novels, drama and essays', 'Discuss modern poetry and short stories', 'Explain folk literature texts and concepts'],
    segments: [
      ['Novels', 'Shivarama Karanth’s Bettada Jeeva (1943) portrays an elderly couple, Gopalayya and Shankari, in the forested hills of Dakshina Kannada, celebrating human resilience and harmony with nature. Anupama Niranjana’s Madhavi retells the Mahabharata story of Madhavi, Yayati’s daughter given to several kings to obtain horses for Galava—a feminist critique of women as commodities. Devanur Mahadeva’s Odalaala (1979) is a compact Dalit novella about Saakavva’s household and the theft of groundnuts, revealing hunger and dignity with humour.', ['Bettada Jeeva', 'Madhavi’s exploitation', 'Odalaala', 'Dalit realism'], 'Three novels: nature, gender, caste.', 'Saakavva’s missing groundnuts.', 'Discuss Madhavi as a feminist text.'],
      ['Poetry, stories, drama and essay', 'Hosagannada Kavite (ed. G. H. Nayak) anthologises modern poets across movements; Kannada Sanna Kathegalu (ed. G. H. Nayak) collects short stories from Masti onward. Kuvempu’s Shudra Tapaswi (1944) reworks the Shambuka episode, affirming the Shudra ascetic’s right to tapas and criticising caste. Girish Karnad’s Tughalak (1964) portrays Muhammad bin Tughlaq’s idealism turning to tyranny—a parable of Nehruvian disillusionment. A. N. Murthy Rao’s Devaru (1982, Sahitya Akademi Award) is a reflective essay on God and belief from an agnostic standpoint.', ['Anthologies', 'Shudra Tapaswi', 'Tughalak', 'Devaru'], 'Drama and essays question power and faith.', 'Tughlaq’s capital shift and token currency.', 'Analyse Tughalak as a political play.'],
      ['Folk literature', 'H. M. Nayak’s Janapada Swaroopa defines folklore’s nature and genres. Janapada Geetanjali (ed. D. Javare Gowda) collects folk songs; Kannada Janapada Kathegalu (ed. J. S. Paramashivaiah) folk tales; Beedi Makkalu Beledo (ed. Kalegowda Nagavara) folk materials; Savirada Ogatugalu (ed. S. G. Imrapura) a thousand riddles. Study genres, oral composition, performers, functions and the social world they reveal.', ['Folklore theory', 'Folk songs', 'Folk tales', 'Riddles'], 'Folk literature is the people’s literature.', 'Riddles as oral wit.', 'Discuss the characteristics of Kannada folk songs.'],
    ],
    terms: [['Janapada', 'Folk'], ['Ogatu', 'Riddle'], ['Parable play', 'Drama using history as allegory']],
    facts: ['Bettada Jeeva published 1943', 'Tughalak written 1964', 'Odalaala published 1979'],
    examples: ['Gopalayya', 'Shambuka', 'Tughlaq'],
    quiz: [
      ['Odalaala author:', ['Siddalingaiah', 'Devanur Mahadeva', 'Lankesh', 'Tejaswi'], 1, 'Devanur Mahadeva.'],
      ['Shudra Tapaswi author:', ['Karnad', 'Kuvempu', 'Masti', 'Bendre'], 1, 'Kuvempu.'],
      ['Devaru author:', ['A. N. Murthy Rao', 'D. V. Gundappa', 'Shivarama Karanth', 'U. R. Ananthamurthy'], 0, 'A. N. Murthy Rao.'],
    ],
    compare: ['Two plays', ['Shudra Tapaswi', 'Tughalak'], [['Source', 'Ramayana (Shambuka)', 'Medieval history'], ['Theme', 'Caste and right to knowledge', 'Idealism and tyranny'], ['Form', 'Poetic drama', 'Modern parable']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; quote passages.'], [['folk'], 'Folk texts?', 'Know genres and functions with examples.']],
    recap: 'Karanth, Anupama Niranjana and Devanur Mahadeva explore nature, gender and caste; anthologies represent modern poetry and stories; Kuvempu and Karnad interrogate caste and power; Murthy Rao reflects on God; folk texts preserve songs, tales and riddles.',
    related: ['kan-texts-old-medieval-lesson', 'kan-literary-history-lesson'],
  },
]);
