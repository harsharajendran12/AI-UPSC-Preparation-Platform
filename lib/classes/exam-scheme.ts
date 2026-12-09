/**
 * Scheme of the UPSC Civil Services Examination, from the Commission's
 * "Scheme and Subjects for the Preliminary and Main Examination" (Sections I–III).
 * Check against the current year's notification on upsc.gov.in before relying on it.
 */

export type SchemePaper = { name: string; detail?: string; marks: number; duration?: string; counted: boolean; note?: string; syllabusAnchor?: string };

export const prelimsPapers: SchemePaper[] = [
  { name: 'Paper I — General Studies', marks: 200, duration: '2 hours', counted: true, note: 'Objective (multiple choice). Marks decide qualification for the Main examination.', syllabusAnchor: 'prelims-gs' },
  { name: 'Paper II — General Studies (CSAT)', marks: 200, duration: '2 hours', counted: false, note: 'Objective. Qualifying: minimum 33%.', syllabusAnchor: 'prelims-csat' },
];

export const prelimsNotes = [
  'Both papers are objective (multiple choice) and set in Hindi and English.',
  'Appearing in both papers is mandatory; a candidate who misses either is disqualified.',
  'Prelims is a screening test: its marks are not counted in the final ranking.',
];

export const mainsPapers: SchemePaper[] = [
  { name: 'Paper A — Indian Language', detail: 'One language from the Eighth Schedule, chosen by the candidate', marks: 300, duration: '3 hours', counted: false, note: 'Qualifying: minimum 25%. Matriculation standard.', syllabusAnchor: 'mains-qual-a' },
  { name: 'Paper B — English', marks: 300, duration: '3 hours', counted: false, note: 'Qualifying: minimum 25%. Matriculation standard.', syllabusAnchor: 'mains-qual-b' },
  { name: 'Paper I — Essay', marks: 250, duration: '3 hours', counted: true, syllabusAnchor: 'mains-essay' },
  { name: 'Paper II — General Studies I', detail: 'Indian Heritage and Culture, History and Geography of the World and Society', marks: 250, duration: '3 hours', counted: true, syllabusAnchor: 'mains-gs1' },
  { name: 'Paper III — General Studies II', detail: 'Governance, Constitution, Polity, Social Justice and International relations', marks: 250, duration: '3 hours', counted: true, syllabusAnchor: 'mains-gs2' },
  { name: 'Paper IV — General Studies III', detail: 'Technology, Economic Development, Bio-diversity, Environment, Security and Disaster Management', marks: 250, duration: '3 hours', counted: true, syllabusAnchor: 'mains-gs3' },
  { name: 'Paper V — General Studies IV', detail: 'Ethics, Integrity and Aptitude', marks: 250, duration: '3 hours', counted: true, syllabusAnchor: 'mains-gs4' },
  { name: 'Paper VI — Optional Subject, Paper 1', marks: 250, duration: '3 hours', counted: true, syllabusAnchor: 'optional' },
  { name: 'Paper VII — Optional Subject, Paper 2', marks: 250, duration: '3 hours', counted: true, syllabusAnchor: 'optional' },
];

export const totals = { written: 1750, personality: 275, grand: 2025 };

export const mainsNotes = [
  'Papers A and B are of qualifying nature; their marks are not counted for ranking. The Essay, General Studies and Optional papers of a candidate are taken into account only if the candidate scores at least 25% in each of Papers A and B.',
  'Paper A is not compulsory for candidates from Arunachal Pradesh, Manipur, Meghalaya, Mizoram, Nagaland and Sikkim, nor for candidates with benchmark disability (hearing impairment sub-category) who have been exempted from 2nd or 3rd language courses by their education board or university, on a self-declaration.',
  'Only marks in Papers I–VII count for merit; the Commission may fix qualifying marks in any or all of these papers.',
  'Papers are of conventional (essay) type and each lasts three hours.',
  'Candidates may answer all papers except Papers A and B in any language of the Eighth Schedule or in English; even then, optional papers may be answered in English. Question papers other than literature papers are set in Hindi and English.',
  'General Studies questions are set so that a well-educated person can answer them without specialised study. Optional subjects are broadly of honours-degree level (between bachelor’s and master’s); for Engineering, Medical Science and Law, of bachelor’s level.',
];

export const generalRules = [
  'Candidates must write in their own hand. Persons with Benchmark Disabilities in specified categories may use a scribe and get compensatory time of twenty minutes per hour, as set out in the notification.',
  'Marks are deducted if handwriting is not easily legible, and are not allotted for mere superficial knowledge.',
  'Credit is given for orderly, effective and exact expression combined with due economy of words.',
  'SI units are used in question papers where required; answers must use the international form of Indian numerals (1, 2, 3 …).',
  'Scientific (non-programmable) calculators are allowed in the conventional (essay) papers, but not in objective papers.',
  'Irrelevant matter or marks that could reveal a candidate’s identity lead to deduction of marks or non-evaluation of the script.',
];

export const personalityTest = {
  marks: 275,
  summary: 'A Board with a record of the candidate’s career assesses personal suitability for public service through a natural, directed and purposive conversation on matters of general interest. It is not a test of specialised or general knowledge.',
};

/** Literature optionals available under item (xxvi) of the list of optional subjects. */
export const literatureLanguages = ['Assamese', 'Bengali', 'Bodo', 'Dogri', 'Gujarati', 'Hindi', 'Kannada', 'Kashmiri', 'Konkani', 'Maithili', 'Malayalam', 'Manipuri', 'Marathi', 'Nepali', 'Odia', 'Punjabi', 'Sanskrit', 'Santhali', 'Sindhi', 'Tamil', 'Telugu', 'Urdu', 'English'];

export const SCHEME_SOURCE_NOTE =
  'Summarised from the UPSC Civil Services Examination “Scheme and Subjects for the Preliminary and Main Examination”. Rules change from year to year — always confirm with the current notification on upsc.gov.in.';
