// Demonstration lesson content — History.
// Written for the frontend preview; review against standard sources before production use.
import type { Lesson } from '../types';

export const historyLessons: Lesson[] = [
  {
    id: 'non-cooperation-movement',
    subjectId: 'history', chapterId: 'freedom-struggle', topicId: 'non-cooperation',
    title: 'The Non-Cooperation Movement (1920–22)',
    description: 'How the Rowlatt Act, Jallianwala Bagh and the Khilafat question came together in the first nationwide mass movement — and why Gandhi called it off.',
    objectives: ['Identify the causes behind the movement', 'Describe the programme of boycott and constructive work', 'Assess the role of the Khilafat alliance and mass participation', 'Explain the withdrawal after Chauri Chaura and its consequences'],
    level: 'Foundation', status: 'available',
    relatedLessonIds: ['champaran-satyagraha', 'civil-disobedience-movement', 'preamble-philosophy'],
    content: {
      segments: [
        {
          id: 'causes', title: 'A country ready to move', seconds: 280,
          narration: 'Three grievances came together after the First World War. The Rowlatt Act of 1919 allowed detention without trial. On 13 April 1919, troops under General Dyer fired on an unarmed crowd at Jallianwala Bagh in Amritsar. And the harsh treatment of the Ottoman Sultan, the Khalifa, after the war angered Indian Muslims, giving rise to the Khilafat movement.',
          points: ['Rowlatt Act (1919): detention without trial', 'Jallianwala Bagh massacre: 13 April 1919', 'Khilafat grievance after the Treaty of Sèvres (1920)', 'Economic hardship after the First World War'],
          simple: 'People were angry about a harsh new law, a terrible massacre and unfair treatment of the Khalifa. Gandhi saw a chance to unite Hindus and Muslims against British rule.',
          example: 'The Hunter Committee, set up to inquire into the Punjab disturbances, was widely seen as whitewashing Dyer’s actions — deepening public distrust.',
          exam: 'Mains often asks how Gandhi transformed the national movement into a mass movement. The Khilafat–Non-Cooperation alliance is central to that answer.',
        },
        {
          id: 'programme', title: 'The programme of non-cooperation', seconds: 320,
          narration: 'The movement was launched on 1 August 1920. Congress approved it at a special session in Calcutta in September 1920 and ratified it at Nagpur in December 1920. The programme asked people to surrender titles, boycott government schools, law courts, legislatures and foreign cloth, and to build alternatives: national schools, panchayats for settling disputes, and khadi.',
          points: ['Launched 1 August 1920', 'Calcutta special session approved (Sept 1920)', 'Nagpur session ratified (Dec 1920)', 'Boycott: titles, schools, courts, legislatures, foreign cloth', 'Build: national schools, khadi, Tilak Swaraj Fund'],
          simple: 'Instead of fighting the British, Indians would simply stop helping them run the country — and build their own schools and industries instead.',
          example: 'National institutions such as Jamia Millia Islamia, Kashi Vidyapith and Gujarat Vidyapith grew out of the call to leave government-run education.',
          exam: 'The Nagpur session also changed the Congress goal to attaining swaraj by peaceful and legitimate means, and reorganised the party with linguistic provincial committees.',
        },
        {
          id: 'spread', title: 'The movement spreads', seconds: 300,
          narration: 'Students left colleges, lawyers such as C.R. Das and Motilal Nehru gave up their practice, and foreign cloth was burnt in public bonfires. The visit of the Prince of Wales in November 1921 was met with a nationwide hartal. The movement reached peasants and workers, sometimes going beyond what the leadership had planned.',
          points: ['Students and lawyers withdraw', 'Bonfires of foreign cloth', 'Hartal during the Prince of Wales’s visit (Nov 1921)', 'Peasant and worker participation grows'],
          simple: 'For the first time, people from cities and villages, Hindus and Muslims, students and lawyers all joined the same movement.',
          example: 'Imports of foreign cloth fell sharply during 1921–22, showing the economic weight of the boycott.',
          exam: 'Evaluate both strengths and limits: wide participation, but uneven discipline and limited reach among some sections.',
        },
        {
          id: 'withdrawal', title: 'Chauri Chaura and the withdrawal', seconds: 290,
          narration: 'On 5 February 1922, at Chauri Chaura in the Gorakhpur district, a crowd set fire to a police station, killing twenty-two policemen. Gandhi, insisting on non-violence, withdrew the movement through the Bardoli resolution on 12 February 1922. He was arrested in March 1922. Disagreements over the next step led C.R. Das and Motilal Nehru to form the Swaraj Party.',
          points: ['Chauri Chaura, Gorakhpur: 5 Feb 1922', 'Bardoli resolution withdraws the movement: 12 Feb 1922', 'Gandhi arrested in March 1922', 'Swaraj Party formed by C.R. Das and Motilal Nehru'],
          simple: 'When the movement turned violent, Gandhi stopped it, even though many leaders disagreed. He believed a freedom won through violence would not be true freedom.',
          example: 'Leaders such as Motilal Nehru and Subhas Chandra Bose were dismayed by the sudden withdrawal, which shows how contested the decision was.',
          exam: 'A frequent Mains question asks whether the withdrawal was justified. Discuss the commitment to non-violence alongside the loss of momentum.',
        },
      ],
      dialogue: {
        title: 'Why Did Gandhi Call It Off?', host: 'Ravi (host)', guest: 'Dr Mehta (historian)',
        lines: [
          { speaker: 'host', text: 'In early 1922 the movement was at its height. Why stop then?' },
          { speaker: 'guest', text: 'Chauri Chaura. A police station was set on fire and twenty-two policemen were killed. For Gandhi, non-violence was not a tactic — it was the movement’s foundation.' },
          { speaker: 'host', text: 'Didn’t many leaders disagree?' },
          { speaker: 'guest', text: 'Strongly. Motilal Nehru and C.R. Das were among the critics. But Gandhi feared that a movement which turned violent could be crushed — and would lose its moral authority.' },
          { speaker: 'host', text: 'So what did the movement achieve?' },
          { speaker: 'guest', text: 'It turned the Congress into a mass organisation and showed ordinary people they could defy the Raj. That lesson carried into the Civil Disobedience Movement of 1930.' },
        ],
      },
      story: {
        title: 'Letters from Gorakhpur, 1922',
        parts: [
          { title: 'Leaving college', concept: 'Boycott of government institutions', text: 'Dear Bhaiya, I have left the government college. Half our class walked out together after the meeting. Father is worried, but I have joined the new national school near the bazaar. We spin for an hour before lessons begin. (This is an imagined letter, written to bring the history to life.)' },
          { title: 'The bonfire', concept: 'Boycott of foreign cloth', text: 'Last night the whole mohalla gathered while foreign cloth was piled in the square and set alight. Mother gave her good mill-made sari. She said khadi is coarse, but it is ours.' },
          { title: 'News from Chauri Chaura', concept: 'Violence at Chauri Chaura, 5 February 1922', text: 'Something terrible has happened not far from us. A crowd burnt the thana at Chauri Chaura and many policemen died. Everyone is quiet today. Some say the police provoked it; others say we have betrayed Gandhiji’s word.' },
          { title: 'The movement is stopped', concept: 'Bardoli resolution, 12 February 1922', text: 'Gandhiji has called off the movement. Some of my friends are furious — we were so close, they say. But our teacher said: if freedom is built on fire, it will burn us too. I do not know yet who is right. I am still going to the national school.' },
        ],
      },
      memory: {
        technique: 'Acronym sentence',
        device: 'T-S-C-L-F',
        lines: ['To Stop Colonial Law Firmly — Titles, Schools, Courts, Legislatures, Foreign cloth'],
        explanation: 'The five things Indians were asked to surrender or boycott, in the order they are usually listed.',
      },
      notes: {
        concepts: [
          { heading: 'The Khilafat alliance', body: 'Gandhi supported the Khilafat cause to build Hindu–Muslim unity. The Khilafat Committee adopted non-cooperation before the Congress formally did, and leaders such as the Ali brothers joined the campaign.' },
          { heading: 'Organisational change', body: 'At Nagpur, Congress reorganised itself: Provincial Congress Committees on linguistic lines, a Working Committee to run day-to-day affairs, and a low membership fee to bring in ordinary people.' },
          { heading: 'Significance', body: 'The movement made nationalism a mass phenomenon, spread the ideas of swadeshi and khadi, and established Gandhi as the leader of the national movement.' },
        ],
        definitions: [
          { term: 'Hartal', meaning: 'A general strike involving the closure of shops and businesses as a form of protest.' },
          { term: 'Swadeshi', meaning: 'Use of goods produced in one’s own country.' },
          { term: 'No-changers', meaning: 'Congress leaders who opposed entering the legislatures after 1922 and favoured constructive work.' },
        ],
        takeaways: ['The first nationwide mass movement under Gandhi.', 'Withdrawn after Chauri Chaura because of the commitment to non-violence.', 'Led to the pro-changer and no-changer debate and the Swaraj Party.'],
      },
      summary: {
        recap: 'Driven by the Rowlatt Act, Jallianwala Bagh and the Khilafat issue, the Non-Cooperation Movement mobilised Indians through boycott and constructive work until its withdrawal after Chauri Chaura in 1922.',
        mainIdeas: ['Three grievances united Hindus and Muslims', 'Boycott and constructive programme', 'Unprecedented mass participation', 'Withdrawal over violence; legacy for later movements'],
        facts: ['Launched 1 August 1920', 'Ratified at Nagpur, December 1920', 'Chauri Chaura: 5 February 1922'],
      },
      keyPoints: {
        dates: [{ when: '13 Apr 1919', what: 'Jallianwala Bagh massacre' }, { when: '1 Aug 1920', what: 'Movement launched' }, { when: 'Dec 1920', what: 'Nagpur session ratifies the programme' }, { when: 'Nov 1921', what: 'Hartal during the Prince of Wales’s visit' }, { when: '5 Feb 1922', what: 'Chauri Chaura incident' }],
        provisions: [],
        terms: [{ term: 'Tilak Swaraj Fund', meaning: 'Fund raised to finance the movement, named after Bal Gangadhar Tilak' }, { term: 'Bardoli resolution', meaning: 'The Congress Working Committee decision withdrawing the movement' }],
        examples: ['Jamia Millia Islamia', 'Kashi Vidyapith', 'Gujarat Vidyapith'],
      },
      quiz: [
        { id: 'n1', prompt: 'At which Congress session was the Non-Cooperation programme ratified in December 1920?', options: ['Calcutta', 'Nagpur', 'Lahore', 'Belgaum'], answer: 1, explanation: 'The Calcutta special session approved it in September 1920; the Nagpur session ratified it in December 1920.' },
        { id: 'n2', prompt: 'Chauri Chaura, where the 1922 incident took place, is in which present-day district?', options: ['Gorakhpur', 'Champaran', 'Kheda', 'Bardoli'], answer: 0, explanation: 'Chauri Chaura is in the Gorakhpur district of Uttar Pradesh.' },
        { id: 'n3', prompt: 'Which of the following was NOT part of the Non-Cooperation programme?', options: ['Surrender of titles', 'Boycott of legislatures', 'Breaking the salt laws', 'Boycott of foreign cloth'], answer: 2, explanation: 'Breaking the salt laws belongs to the Civil Disobedience Movement of 1930.' },
        { id: 'n4', prompt: 'The Swaraj Party was formed by:', options: ['Gandhi and Patel', 'C.R. Das and Motilal Nehru', 'Tilak and Annie Besant', 'Nehru and Bose'], answer: 1, explanation: 'C.R. Das and Motilal Nehru founded the Swaraj Party to contest elections and oppose the government from within the legislatures.' },
      ],
      compare: {
        title: 'Non-Cooperation and Civil Disobedience', columns: ['Non-Cooperation (1920–22)', 'Civil Disobedience (1930–34)'],
        rows: [
          { aspect: 'Core idea', values: ['Withdraw cooperation from the government', 'Deliberately break unjust laws'] },
          { aspect: 'Stated goal', values: ['Swaraj; redress of Punjab and Khilafat wrongs', 'Purna Swaraj (complete independence)'] },
          { aspect: 'Signature action', values: ['Boycott of schools, courts, cloth', 'Salt March to Dandi'] },
          { aspect: 'Muslim participation', values: ['High, through the Khilafat alliance', 'Comparatively lower'] },
          { aspect: 'How it ended', values: ['Withdrawn after Chauri Chaura', 'Gandhi–Irwin Pact; later revived and withdrawn'] },
        ],
      },
      faqs: [
        { keywords: ['khilafat', 'muslim', 'unity'], question: 'Why did Gandhi support the Khilafat movement?', answer: 'He saw it as an opportunity to unite Hindus and Muslims in a common struggle against British rule. The alliance brought large numbers of Muslims into the national movement in 1920–22.' },
        { keywords: ['justified', 'right', 'wrong', 'withdraw'], question: 'Was the withdrawal justified?', answer: 'Historians differ. Supporters stress Gandhi’s commitment to non-violence and the risk of brutal repression. Critics argue that a national movement was halted because of one local incident. A good answer presents both views.' },
        { keywords: ['swaraj party', 'pro-changer', 'no-changer'], question: 'Who were the pro-changers and no-changers?', answer: 'After 1922, pro-changers such as C.R. Das and Motilal Nehru wanted to enter the legislatures and obstruct them from within. No-changers such as Vallabhbhai Patel and C. Rajagopalachari preferred constructive work in villages.' },
      ],
    },
  },
];
