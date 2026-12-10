// Optional subject: Nepali Literature (Main examination Papers VI and VII).
// Draft teaching content in English — review with subject experts before release. Read the prescribed texts in the original.
import { defineOptional } from '../define';

const S = 'lit-nepali';

export const litNepali = defineOptional({
  id: S, name: 'Nepali Literature', shortName: 'Nepali', accent: 'sky', icon: 'feather',
  tagline: 'Nepali language, literary history, theory and folklore in Paper I; prescribed texts in Paper II.',
  overview: 'Paper I covers the origin of Nepali, its grammar and phonology, dialects, standardisation movements and the teaching of Nepali in India, followed by the history of Nepali literature (especially in India), literary theory, movements and folk forms. Paper II tests prescribed poetry, drama, novels, stories and essays, many by Indian Nepali writers. Answers are written in Nepali; these English lessons are orientation notes only.',
  chapters: [
    { id: 'paper-1', title: 'Paper I — Language, Literature and Theory', summary: 'Language; literary history, theory, movements and folklore.', topics: [
      [`${S}-p1-1`, 'nep-language', 'The Nepali Language', 'Origin, grammar, phonology, dialects, standardisation and teaching in India.'],
      [`${S}-p1-2`, 'nep-literary-history', 'Literary History, Theory, Movements and Folklore', 'Nepali literature in India, concepts, movements and folk forms.'],
    ] },
    { id: 'paper-2', title: 'Paper II — Prescribed Texts', summary: 'Poetry, drama, fiction and essays.', topics: [
      [`${S}-p2-1`, 'nep-texts-a', 'Section A: Poetry and Drama', 'Jnandil Das to Manbahadur Mukhia.'],
      [`${S}-p2-2`, 'nep-texts-b', 'Section B: Fiction and Essays', 'Indra Sundas to Ramkrishna Sharma.'],
    ] },
  ],
}, [
  {
    id: 'nep-language-lesson', topic: 'nep-language',
    title: 'The Nepali Language: Origin, Grammar and Standardisation',
    description: 'Origin and development as a New Indo-Aryan language; nominal and verbal categories; vowels and consonants; dialects; standardisation movements (Halanta Bahiskar, Jharrovad); teaching of Nepali in India.',
    objectives: ['Trace the origin of Nepali', 'Describe its grammar, phonology and dialects', 'Explain standardisation movements and Nepali teaching in India'],
    segments: [
      ['Origin and development', 'Nepali (historically Khas kura or Gorkhali) is a New Indo-Aryan language that developed from the Khas language of western Nepal and the Karnali region; early inscriptions date to the medieval Khas Malla kingdom. With Gorkha unification (18th century) it spread across Nepal and, through migration, to Darjeeling, Sikkim, Assam and other parts of India and Bhutan. It became Nepal’s national language and was added to India’s Eighth Schedule in 1992; it is an official language of Sikkim.', ['Khas origin', 'Gorkha expansion', 'Indian Nepali', 'Eighth Schedule 1992'], 'Nepali spread with the Gorkha state and migration.', 'Nepali as Sikkim’s official language.', 'Trace the development of Nepali as a New Indo-Aryan language.'],
      ['Grammar and phonology', 'Nominal categories: two genders (with honorific and animacy-related agreement), two numbers, cases marked by postpositions (le, lai, bata, ko, ma), adjectives inflecting for gender and number, pronouns with several honorific levels, and avyayas (indeclinables). Verbal categories: tenses (past, non-past), aspects (perfective, progressive), voice (active, passive), roots and affixes (prefixes, suffixes). Phonology: six oral vowels plus nasalised vowels (svara) and consonants with aspiration and retroflexion (vyanjana).', ['Gender and number', 'Postpositional cases', 'Honorific pronouns', 'Tense, aspect, voice'], 'Honorifics run through Nepali grammar.', 'Ergative le in past transitive sentences.', 'Discuss nominal categories in Nepali.'],
      ['Dialects, standardisation and teaching in India', 'Dialects include eastern, central and western varieties (Doteli, Baitadeli, Bajhangi and others) and the Indian Nepali of Darjeeling–Sikkim. Standardisation movements: Halanta Bahiskar (movement to drop the halanta, the virama, from word-final positions in spelling) and Jharrovad (purist movement favouring native “jharro” Nepali words over Sanskrit loans), alongside grammar and dictionary work. In India, Nepali was taught in Darjeeling schools from the late 19th century; the Nepali Sahitya Sammelan (Darjeeling, 1924), textbook writers like Parasmani Pradhan, and the language recognition movement shaped its socio-cultural growth.', ['Regional dialects', 'Halanta Bahiskar', 'Jharrovad', 'Darjeeling education'], 'Standard Nepali was debated and built.', 'Parasmani Pradhan’s textbooks.', 'Discuss the history of Nepali teaching in India.'],
    ],
    terms: [['Khas kura', 'Older name of Nepali'], ['Halanta', 'Virama sign marking vowel-less consonant'], ['Jharrovad', 'Purism favouring native Nepali words']],
    facts: ['Nepali added to Eighth Schedule 1992', 'Nepali Sahitya Sammelan founded 1924', 'Official language of Sikkim'],
    examples: ['Ergative le', 'Darjeeling schools', 'Halanta debate'],
    quiz: [
      ['Nepali in Eighth Schedule:', ['1967', '1992', '2003', '1950'], 1, '1992.'],
      ['Purist movement:', ['Halanta Bahiskar', 'Jharrovad', 'Ayamik', 'Swachchhandatavad'], 1, 'Jharrovad.'],
      ['Nepali Sahitya Sammelan founded in:', ['Kathmandu', 'Darjeeling', 'Gangtok', 'Guwahati'], 1, 'Darjeeling (1924).'],
    ],
    compare: ['Two movements', ['Halanta Bahiskar', 'Jharrovad'], [['Domain', 'Spelling', 'Vocabulary'], ['Aim', 'Simplify orthography', 'Purify from Sanskrit loans'], ['Effect', 'Influenced spelling', 'Limited adoption']]],
    faqs: [[['answer'], 'Answer language?', 'Nepali in Devanagari.'], [['india'], 'Indian focus?', 'Stress Nepali’s development in India.']],
    recap: 'Nepali grew from Khas into a New Indo-Aryan language spread by Gorkha unification and migration; it has honorific-rich grammar, regional dialects, standardisation debates like Halanta Bahiskar and Jharrovad, and a strong teaching tradition in India.',
    related: ['nep-literary-history-lesson'],
  },
  {
    id: 'nep-literary-history-lesson', topic: 'nep-literary-history', level: 'Advanced',
    title: 'Nepali Literary History, Theory, Movements and Folklore',
    description: 'History of Nepali literature with special reference to India; kavya, prayojan, genres, shabda shakti, rasa, alankara, tragedy, comedy, aesthetics, stylistics; Swachchhandatavad, Yatharthavad, Astitwavad, Ayamik movement, contemporary writing, postmodernism; Sawai, Jhyaurey, Selo, Sangini, Lahari.',
    objectives: ['Trace Nepali literature with focus on India', 'Explain literary concepts and theories', 'Describe movements and folk forms'],
    segments: [
      ['History with reference to India', 'Early Nepali literature includes devotional and heroic verse; Bhanubhakta Acharya’s Ramayana (19th century) made him the Adikavi. Santa Jnandil Das wrote devotional songs. Modern literature flourished in Nepal (Lekhnath Paudyal, Laxmi Prasad Devkota, Balkrishna Sama) and in India—Darjeeling, Sikkim, Assam and Banaras were key centres: Parasmani Pradhan, Dharanidhar Koirala and Surya Bikram Gyawali in Darjeeling; Agam Singh Giri, Indra Bahadur Rai, Rupnarayan Sinha and Sanu Lama; Lil Bahadur Chhetri and Haribhakta Katuwal in Assam. Journals and the Sammelan nurtured an Indian Nepali literature.', ['Bhanubhakta', 'Nepal masters', 'Darjeeling centre', 'Assam writers'], 'India nurtured a distinct Nepali literature.', 'Darjeeling as literary hub.', 'Discuss the development of Nepali literature in India.'],
      ['Concepts of literature', 'Kavya/sahitya and its purposes (prayojan: fame, wealth, knowledge, delight, moral instruction—Mammata); genres (poetry, drama, fiction, essay); shabda shakti (abhidha—literal, lakshana—indicated, vyanjana—suggested); rasa (aesthetic emotion); alankara (figures of sound and meaning); Western concepts of tragedy (Aristotle’s catharsis) and comedy; aesthetics (theory of beauty and art) and stylistics (linguistic analysis of style).', ['Kavya prayojan', 'Shabda shakti', 'Rasa and alankara', 'Tragedy and comedy'], 'Indian and Western theory meet.', 'Vyanjana in suggestive poetry.', 'Explain shabda shakti with examples.'],
      ['Movements and folklore', 'Swachchhandatavad (Romanticism; Devkota), Yatharthavad (realism; Guru Prasad Mainali, Rupnarayan Sinha), Astitwavad (existentialism), the Ayamik (“dimensional”, Tesro Ayam) movement launched in Darjeeling in 1963 by Indra Bahadur Rai, Bairagi Kainla and Ishwar Ballabh, seeking new dimensions of form and meaning, contemporary writing and postmodernism. Folk forms: Sawai (narrative verse often on events and wars), Jhyaurey (lively folk song and dance), Selo (Tamang songs with damphu drum), Sangini (women’s songs, often around Teej) and Lahari (lilting folk song).', ['Romanticism and realism', 'Existentialism', 'Ayamik movement', 'Folk forms'], 'Movements and folk forms shape modern Nepali writing.', 'Tesro Ayam from Darjeeling.', 'Discuss the Ayamik movement.'],
    ],
    terms: [['Shabda shakti', 'Power of words to convey meaning'], ['Ayamik', 'Third Dimension movement'], ['Selo', 'Tamang folk song']],
    facts: ['Ayamik movement began 1963', 'Bhanubhakta is the Adikavi', 'Devkota led Romanticism'],
    examples: ['Bhanubhakta Ramayana', 'Tesro Ayam', 'Selo songs'],
    quiz: [
      ['Adikavi of Nepali:', ['Devkota', 'Bhanubhakta Acharya', 'Lekhnath Paudyal', 'Motiram Bhatta'], 1, 'Bhanubhakta Acharya.'],
      ['Ayamik movement founders included:', ['Devkota', 'Indra Bahadur Rai', 'Bhanubhakta', 'Sama'], 1, 'Indra Bahadur Rai (with Bairagi Kainla and Ishwar Ballabh).'],
      ['Suggestive meaning:', ['Abhidha', 'Lakshana', 'Vyanjana', 'Alankara'], 2, 'Vyanjana.'],
    ],
    compare: ['Two movements', ['Swachchhandatavad', 'Ayamik'], [['Period', 'Early 20th century', 'From 1963'], ['Focus', 'Emotion, nature, freedom', 'New dimensions of form and meaning'], ['Figures', 'Devkota', 'I. B. Rai, Bairagi Kainla']]],
    faqs: [[['india'], 'India focus?', 'Stress Darjeeling, Sikkim and Assam writers.'], [['folk'], 'Folk forms?', 'Only the five listed forms are prescribed.']],
    recap: 'Nepali literature from Bhanubhakta to modern masters developed strongly in India; theory covers kavya, shabda shakti, rasa, alankara, tragedy and aesthetics; movements range from Romanticism to the Darjeeling-born Ayamik and postmodernism; folk forms include Sawai, Jhyaurey, Selo, Sangini and Lahari.',
    related: ['nep-language-lesson', 'nep-texts-a-lesson'],
  },
  {
    id: 'nep-texts-a-lesson', topic: 'nep-texts-a',
    title: 'Prescribed Poetry and Drama',
    description: 'Udaya Lahari (Santa Jnandil Das); Tarun Tapasi (Lekhnath Paudyal, selected vishrams); Jaleko Pratibimba Royeko Pratidhwani (Agam Singh Giri, selected poems); Yo Zindagi Khai Ke Zindagi (Haribhakta Katuwal, selected poems); Prahlad (Balkrishna Sama); Andhyaroma Banchneharu (Manbahadur Mukhia, one-act plays).',
    objectives: ['Analyse devotional and classical poetry', 'Interpret modern poetry of Giri and Katuwal', 'Discuss Sama’s and Mukhia’s drama'],
    segments: [
      ['Jnandil Das and Lekhnath', 'Santa Jnandil Das’s Udaya Lahari is devotional saint poetry of the 19th century, expressing nirguna devotion and moral teaching in simple songs. Lekhnath Paudyal’s Tarun Tapasi (“The Young Ascetic”, prescribed vishrams) is a reflective philosophical poem in classical metres—a tree-like young ascetic meditating on life, nature and impermanence—hallmarked by polished diction.', ['Saint poetry', 'Udaya Lahari', 'Tarun Tapasi', 'Classical metres'], 'Devotion and reflection in classical form.', 'Tarun Tapasi’s meditation on impermanence.', 'Discuss the philosophy of Tarun Tapasi.'],
      ['Agam Singh Giri and Haribhakta Katuwal', 'Agam Singh Giri (Darjeeling) wrote Jaleko Pratibimba Royeko Pratidhwani—poems of pain, the Gorkha soldier’s life, motherhood and the Indian Nepali diaspora (e.g., Prasavko Chichyahatsanga…, Chhorolai, Tihar). Haribhakta Katuwal (Assam) wrote Yo Zindagi Khai Ke Zindagi—existential, ironic poems on the meaning of life, sacrifice and unrecognised martyrdom.', ['Giri’s diaspora pain', 'Motherhood and soldiers', 'Katuwal’s existential voice', 'Irony'], 'Modern Indian Nepali poetry questions life.', 'Chhorolai — a parent’s address to a son.', 'Discuss the theme of pain in Agam Singh Giri’s poetry.'],
      ['Drama', 'Balkrishna Sama’s Prahlad is a verse drama on the devotee Prahlad and Hiranyakashipu—faith versus tyranny, with Sama’s characteristic poetic dialogue. Manbahadur Mukhia’s Andhyaroma Banchneharu (“Those Living in Darkness”) and Suskera are one-act plays depicting the struggles of the poor and marginalised in the hills.', ['Prahlad', 'Faith vs tyranny', 'Mukhia’s one-act plays', 'Social realism'], 'Drama of faith and social struggle.', 'Prahlad defying his father.', 'Analyse Sama’s Prahlad as a drama.'],
    ],
    terms: [['Vishram', 'Canto of Tarun Tapasi'], ['One-act play', 'Short single-act drama'], ['Diaspora', 'Community living away from homeland']],
    facts: ['Tarun Tapasi is by Lekhnath Paudyal', 'Prahlad is by Balkrishna Sama', 'Agam Singh Giri wrote from Darjeeling'],
    examples: ['Udaya Lahari', 'Chhorolai', 'Prahlad'],
    quiz: [
      ['Tarun Tapasi poet:', ['Devkota', 'Lekhnath Paudyal', 'Sama', 'Giri'], 1, 'Lekhnath Paudyal.'],
      ['Yo Zindagi Khai Ke Zindagi:', ['Haribhakta Katuwal', 'Agam Singh Giri', 'I. B. Rai', 'Sanu Lama'], 0, 'Haribhakta Katuwal.'],
      ['Andhyaroma Banchneharu:', ['Manbahadur Mukhia', 'Balkrishna Sama', 'Indra Sundas', 'Rupnarayan Sinha'], 0, 'Manbahadur Mukhia.'],
    ],
    compare: ['Two poets', ['Agam Singh Giri', 'Haribhakta Katuwal'], [['Region', 'Darjeeling', 'Assam'], ['Tone', 'Pained, compassionate', 'Ironic, existential'], ['Themes', 'Soldiers, mothers, diaspora', 'Meaning of life, martyrdom']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; only the listed poems are prescribed.'], [['quotations'], 'Quote?', 'Learn key lines.']],
    recap: 'Jnandil Das and Lekhnath represent devotional and classical reflective poetry; Agam Singh Giri and Haribhakta Katuwal voice modern Indian Nepali pain and irony; Sama’s Prahlad and Mukhia’s one-act plays represent drama.',
    related: ['nep-literary-history-lesson', 'nep-texts-b-lesson'],
  },
  {
    id: 'nep-texts-b-lesson', topic: 'nep-texts-b',
    title: 'Prescribed Fiction and Essays',
    description: 'Sahara (Indra Sundas); Brahmaputrako Chheuchhau (Lil Bahadur Chhetri); Katha Navaratna (Rupnarayan Sinha, selected stories); Vipana Katipaya (Indra Bahadur Rai, selected stories); Katha Sampad (Sanu Lama, selected stories); Laxmi Nibandha Sangraha (Devkota, selected essays); Das Gorkha (Ramkrishna Sharma, selected essays).',
    objectives: ['Analyse prescribed novels', 'Interpret prescribed stories', 'Discuss Devkota’s and Ramkrishna Sharma’s essays'],
    segments: [
      ['Novels', 'Indra Sundas’s Sahara (“Support”) is a prescribed novel of Indian Nepali life (study its characters and social context). Lil Bahadur Chhetri’s Brahmaputrako Chheuchhau (“On the Banks of the Brahmaputra”) depicts Nepali settlers in Assam—land, poverty, identity and relations with neighbours.', ['Sahara', 'Assam settlers', 'Identity', 'Social realism'], 'Novels of Nepali life in India.', 'Settlers on Brahmaputra’s banks.', 'Discuss the theme of Brahmaputrako Chheuchhau.'],
      ['Stories', 'Rupnarayan Sinha’s Katha Navaratna (Biteka Kura, Jimmewari Kasko, Dhanamatiko Cinema-Swapna, Vidhwasta Jeevan) shows early realist storytelling with romance and social concern. Indra Bahadur Rai’s Vipana Katipaya (Raatbhari Huri Chalyo, Jayamaya Aphumatra Lekhapani Aipugi, Bhagi, Ghosh Babu, Chhutyaiyo) brings Ayamik experiment and Darjeeling life. Sanu Lama’s Katha Sampad (Swasni Manchhe, Khani Tarma Ekdin, Phurbale Gaun Chhadyo, Asinapo Manchhe) portrays hill people, women and labourers with realism and compassion.', ['Sinha’s realism', 'I. B. Rai’s experiment', 'Sanu Lama’s hill people', 'Women and labour'], 'Stories mirror Darjeeling–Sikkim life.', 'Dhanamati’s cinema dream.', 'Critically analyse any one prescribed story.'],
      ['Essays', 'Laxmi Prasad Devkota’s essays (Sri Ganeshaya Namah, Nepali Sahityako Itihasma Sarvashrestha Purush, Kalpana, Kala ra Jeevan, Gadha Buddhiman ki Guru?) are imaginative, witty and philosophical—celebrating imagination and art, praising Bhanubhakta, and satirising conventional wisdom. Ramkrishna Sharma’s Das Gorkha essays (Kavi, Samaj ra Sahitya, Sahityama Sapekshata, Sahityik Ruchiko Praudhata, Nepali Sahityako Pragati) are critical essays on poets, literature and society, relativity in literature and literary taste.', ['Devkota’s imagination', 'Satire', 'Sharma’s criticism', 'Literature and society'], 'Essays of imagination and criticism.', 'Devkota asking whether the donkey is wise.', 'Discuss Devkota as an essayist.'],
    ],
    terms: [['Nibandha', 'Essay'], ['Katha', 'Story'], ['Sapekshata', 'Relativity']],
    facts: ['Brahmaputrako Chheuchhau is by Lil Bahadur Chhetri', 'Vipana Katipaya is by Indra Bahadur Rai', 'Devkota wrote Muna Madan'],
    examples: ['Sahara', 'Raatbhari Huri Chalyo', 'Kala ra Jeevan'],
    quiz: [
      ['Brahmaputrako Chheuchhau:', ['Lil Bahadur Chhetri', 'Indra Sundas', 'Sanu Lama', 'Rupnarayan Sinha'], 0, 'Lil Bahadur Chhetri.'],
      ['Katha Navaratna:', ['Rupnarayan Sinha', 'I. B. Rai', 'Sanu Lama', 'Agam Singh Giri'], 0, 'Rupnarayan Sinha.'],
      ['Das Gorkha essays:', ['Devkota', 'Ramkrishna Sharma', 'Parasmani Pradhan', 'Sama'], 1, 'Ramkrishna Sharma.'],
    ],
    compare: ['Two essayists', ['Devkota', 'Ramkrishna Sharma'], [['Style', 'Imaginative, witty', 'Analytical, critical'], ['Focus', 'Art, imagination, satire', 'Literature, society, taste'], ['Work', 'Laxmi Nibandha Sangraha', 'Das Gorkha']]],
    faqs: [[['reading'], 'Read originals?', 'Essential; only listed stories and essays are prescribed.'], [['context'], 'Context?', 'Link texts to Indian Nepali society.']],
    recap: 'Sahara and Brahmaputrako Chheuchhau depict Nepali life in India; Sinha, I. B. Rai and Sanu Lama’s stories range from realism to experiment; Devkota’s and Ramkrishna Sharma’s essays combine imagination and criticism.',
    related: ['nep-texts-a-lesson', 'nep-literary-history-lesson'],
  },
]);
