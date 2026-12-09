// Demonstration lesson content — Geography and Indian Economy.
// Written for the frontend preview; review against standard sources before production use.
import type { Lesson } from '../types';

export const geographyEconomyLessons: Lesson[] = [
  {
    id: 'indian-monsoon-mechanism',
    subjectId: 'geography', chapterId: 'indian-climate', topicId: 'monsoon',
    title: 'How the Indian Monsoon Works',
    description: 'From the old land–sea breeze idea to the modern picture of the ITCZ, jet streams and ocean–atmosphere links that make or break the Indian monsoon.',
    objectives: ['Explain the thermal concept and its limits', 'Describe the role of the ITCZ, the Tibetan Plateau and jet streams', 'Trace the onset, advance and two branches of the south-west monsoon', 'Explain breaks in the monsoon and the influence of El Niño and the IOD'],
    level: 'Intermediate', status: 'available',
    relatedLessonIds: ['el-nino-enso', 'inflation-monetary-policy', 'plate-tectonics'],
    content: {
      segments: [
        {
          id: 'thermal', title: 'The classical idea: differential heating', seconds: 260,
          narration: 'The earliest explanation compared the monsoon to a giant sea breeze. In summer, the Indian landmass heats faster than the surrounding oceans, creating low pressure over land and drawing in moist winds from the sea. In winter the pattern reverses. This thermal concept captures part of the story, but it cannot explain the timing, breaks and year-to-year variation of the monsoon.',
          points: ['Land heats faster than the sea in summer', 'Low pressure over land draws in moist winds', 'Pattern reverses in winter', 'Cannot explain breaks or variability'],
          simple: 'In summer, the land becomes hotter than the sea, so air rises over the land and wet sea air rushes in to replace it — bringing rain.',
          example: 'A coastal sea breeze on a hot afternoon works the same way, only on a much smaller scale and over a single day.',
          exam: 'Mains may ask you to critically examine the thermal concept. Show what it explains and why modern theory adds the ITCZ and jet streams.',
        },
        {
          id: 'modern', title: 'The modern view: ITCZ and jet streams', seconds: 330,
          narration: 'In summer, the Inter-Tropical Convergence Zone shifts north over the Gangetic plain, forming the monsoon trough. The heated Tibetan Plateau acts as an elevated heat source. The subtropical westerly jet moves north of the Himalayas, and a Tropical Easterly Jet develops over peninsular India. The south-east trade winds cross the equator and turn into the south-west monsoon winds.',
          points: ['ITCZ shifts north — the monsoon trough', 'Tibetan Plateau as an elevated heat source', 'Westerly jet moves north of the Himalayas', 'Tropical Easterly Jet over the peninsula', 'Trade winds cross the equator and turn south-west'],
          simple: 'In summer, a belt of rising air moves over north India. High-altitude winds shift too, and together they pull the wet south-west winds deep into the country.',
          example: 'The Somali Jet, a strong low-level wind off the coast of East Africa, carries much of the moisture across the Arabian Sea towards India.',
          exam: 'Prelims often tests the Tropical Easterly Jet and the role of the Tibetan Plateau — know which jet is linked to the onset.',
        },
        {
          id: 'onset', title: 'Onset, branches and distribution', seconds: 300,
          narration: 'The monsoon normally sets in over Kerala around 1 June and covers the whole country by early July. It advances in two branches. The Arabian Sea branch strikes the Western Ghats, bringing heavy rain to the windward side while the leeward side lies in a rain shadow. The Bay of Bengal branch is deflected by the Arakan hills and the Himalayas, bringing very heavy rain to the north-east and moving west along the Gangetic plain.',
          points: ['Normal onset over Kerala: around 1 June', 'Arabian Sea branch: Western Ghats, rain shadow inland', 'Bay of Bengal branch: north-east and Gangetic plain', 'Rainfall decreases from east to west in the north'],
          simple: 'The monsoon enters from the south-west and splits into two arms — one hits the west coast, the other the north-east — and they spread across India.',
          example: 'Mawsynram and Cherrapunji in Meghalaya receive some of the highest rainfall in the world because funnel-shaped hills trap the moist Bay of Bengal winds.',
          exam: 'Map-based questions on rain shadow regions, such as interior Maharashtra and Karnataka, are common in Prelims.',
        },
        {
          id: 'variability', title: 'Breaks, El Niño and the Indian Ocean Dipole', seconds: 290,
          narration: 'The monsoon does not rain continuously. Breaks occur when the monsoon trough moves towards the Himalayan foothills. Year-to-year variation is linked to the Pacific and Indian Oceans. El Niño, the warming of the central and eastern Pacific, is often associated with weaker Indian monsoons. A positive Indian Ocean Dipole, with a warmer western Indian Ocean, tends to support monsoon rainfall.',
          points: ['Breaks: trough shifts to the Himalayan foothills', 'El Niño: often weakens the monsoon', 'Positive IOD: tends to strengthen it', 'Retreat begins from north-west India in September'],
          simple: 'The monsoon rains in spells with dry breaks in between. Warmer or cooler oceans far away can make the whole season wetter or drier.',
          example: 'Several years with El Niño conditions have seen below-normal monsoon rainfall, affecting kharif crops and food prices — a link to inflation.',
          exam: 'Mains links the monsoon with agriculture, water security and inflation. Be ready to connect geography with the economy.',
        },
      ],
      scenes: [
        { title: 'Summer heating', caption: 'The land and the Tibetan Plateau heat up; low pressure forms over north India.', diagram: [{ label: 'Hot landmass', note: 'Low pressure' }, { label: 'Cooler ocean', note: 'High pressure' }] },
        { title: 'The ITCZ moves north', caption: 'The convergence zone shifts over the Gangetic plain and becomes the monsoon trough.', diagram: [{ label: 'Equator' }, { label: 'ITCZ moves north' }, { label: 'Monsoon trough' }] },
        { title: 'Winds turn', caption: 'South-east trades cross the equator and are deflected into south-west winds.', diagram: [{ label: 'SE trades' }, { label: 'Cross equator' }, { label: 'SW monsoon' }] },
        { title: 'Two branches', caption: 'The Arabian Sea and Bay of Bengal branches spread rain across the country.', diagram: [{ label: 'Arabian Sea branch', note: 'Western Ghats' }, { label: 'Bay of Bengal branch', note: 'North-east, Gangetic plain' }] },
      ],
      dialogue: {
        title: 'Will the Monsoon Be Normal This Year?', host: 'Neha (host)', guest: 'Dr Rao (climate scientist)',
        lines: [
          { speaker: 'host', text: 'Every spring we hear about El Niño. Why does a warm Pacific matter to a farmer in Vidarbha?' },
          { speaker: 'guest', text: 'Because the atmosphere connects them. During El Niño, the zone of rising air shifts towards the central Pacific, and India often sees weaker monsoon circulation.' },
          { speaker: 'host', text: 'Is it a guarantee of drought?' },
          { speaker: 'guest', text: 'No. A positive Indian Ocean Dipole can offset it, and local factors matter too. That is why forecasters look at several signals together.' },
        ],
      },
      memory: {
        technique: 'Visual sequence',
        device: 'Heat → Shift → Turn → Split',
        lines: ['Heat — land and Tibetan Plateau warm up', 'Shift — the ITCZ moves north', 'Turn — trade winds cross the equator and turn south-west', 'Split — Arabian Sea and Bay of Bengal branches'],
        explanation: 'Four verbs that hold the monsoon’s mechanism in order. Picture each as one frame of a short film.',
      },
      notes: {
        concepts: [
          { heading: 'Monsoon trough', body: 'The northward-shifted ITCZ over the Indo-Gangetic plain in July. Its position controls active and break phases of the monsoon.' },
          { heading: 'Rain shadow', body: 'The leeward side of a mountain range receives little rain because descending air warms and dries. Interior Maharashtra and Karnataka lie in the rain shadow of the Western Ghats.' },
          { heading: 'Retreating monsoon', body: 'From September, the monsoon withdraws from the north-west. In October–November, winds over the Bay of Bengal bring rain to the Tamil Nadu coast — the north-east monsoon.' },
        ],
        definitions: [
          { term: 'ITCZ', meaning: 'Inter-Tropical Convergence Zone — a low-pressure belt where trade winds of both hemispheres meet.' },
          { term: 'Jet stream', meaning: 'A narrow band of very strong winds in the upper troposphere.' },
          { term: 'Indian Ocean Dipole', meaning: 'A difference in sea surface temperature between the western and eastern Indian Ocean.' },
        ],
        takeaways: ['The monsoon is a planetary-scale system, not just a large sea breeze.', 'Onset over Kerala around 1 June is the key date.', 'El Niño and the IOD shape year-to-year variation.'],
      },
      summary: {
        recap: 'The monsoon results from seasonal heating, the northward shift of the ITCZ, jet stream changes and ocean–atmosphere links, producing a rainy season that sets in around 1 June.',
        mainIdeas: ['Thermal concept is a starting point, not the full story', 'ITCZ and jet streams drive the circulation', 'Two branches distribute rainfall unevenly', 'Breaks and ocean signals explain variability'],
        facts: ['Normal onset over Kerala: around 1 June', 'Tamil Nadu receives much of its rain in October–December', 'Mawsynram and Cherrapunji: among the wettest places on Earth'],
      },
      keyPoints: {
        dates: [{ when: '~1 June', what: 'Normal monsoon onset over Kerala' }, { when: 'Early July', what: 'Monsoon covers the whole country' }, { when: 'September', what: 'Withdrawal begins from north-west India' }, { when: 'Oct–Dec', what: 'North-east monsoon over Tamil Nadu' }],
        provisions: [],
        terms: [{ term: 'Break in monsoon', meaning: 'A dry spell during the rainy season' }, { term: 'Tropical Easterly Jet', meaning: 'Upper-level easterly winds over peninsular India in summer' }],
        examples: ['Rain shadow over interior Maharashtra', 'Heavy rainfall at Mawsynram'],
      },
      quiz: [
        { id: 'm1', prompt: 'The normal date of onset of the south-west monsoon over Kerala is around:', options: ['1 May', '1 June', '15 June', '1 July'], answer: 1, explanation: 'The India Meteorological Department treats 1 June as the normal onset date over Kerala.' },
        { id: 'm2', prompt: 'Which jet stream is associated with the onset of the Indian monsoon?', options: ['Polar front jet', 'Subtropical westerly jet', 'Tropical Easterly Jet', 'Polar night jet'], answer: 2, explanation: 'The Tropical Easterly Jet develops over peninsular India once the westerly jet shifts north of the Himalayas.' },
        { id: 'm3', prompt: 'A positive Indian Ocean Dipole generally:', options: ['Weakens the Indian monsoon', 'Supports monsoon rainfall over India', 'Has no relation to the monsoon', 'Causes western disturbances'], answer: 1, explanation: 'A warmer western Indian Ocean tends to strengthen moisture flow towards India.' },
        { id: 'm4', prompt: 'Coastal Tamil Nadu receives most of its rainfall during:', options: ['March–May', 'June–September', 'October–December', 'January–February'], answer: 2, explanation: 'Tamil Nadu’s coast receives most of its rain from the north-east (retreating) monsoon.' },
      ],
      compare: {
        title: 'South-west and north-east monsoon', columns: ['South-west monsoon', 'North-east monsoon'],
        rows: [
          { aspect: 'Season', values: ['June–September', 'October–December'] },
          { aspect: 'Wind source', values: ['Moist winds from the Arabian Sea and Bay of Bengal', 'Winds over the Bay of Bengal'] },
          { aspect: 'Main beneficiaries', values: ['Most of India', 'Tamil Nadu coast and nearby areas'] },
          { aspect: 'Share of annual rainfall', values: ['Most of India’s annual rainfall', 'A smaller share nationally'] },
        ],
      },
      faqs: [
        { keywords: ['el nino', 'el niño', 'pacific'], question: 'Does El Niño always cause drought?', answer: 'No. El Niño is often associated with weaker monsoons, but not always. A positive Indian Ocean Dipole and other regional factors can offset its effect.' },
        { keywords: ['rain shadow', 'leeward'], question: 'Why is there a rain shadow east of the Western Ghats?', answer: 'Moist winds rise and shed their rain on the windward western slopes. As the air descends the eastern side, it warms and dries, so the interior receives much less rainfall.' },
        { keywords: ['break', 'dry spell'], question: 'What causes a break in the monsoon?', answer: 'A break occurs when the monsoon trough shifts north towards the Himalayan foothills. Rainfall then increases along the foothills while much of central India stays dry.' },
      ],
    },
  },
  {
    id: 'inflation-monetary-policy',
    subjectId: 'economy', chapterId: 'money-and-banking', topicId: 'inflation',
    title: 'Inflation and Monetary Policy',
    description: 'What inflation measures, why prices rise, and how the Reserve Bank of India uses its policy framework and tools to keep inflation in check.',
    objectives: ['Distinguish CPI and WPI and explain which one the RBI targets', 'Explain demand-pull and cost-push inflation', 'Describe the flexible inflation targeting framework and the Monetary Policy Committee', 'Explain how the repo rate and other tools work'],
    level: 'Intermediate', status: 'available',
    relatedLessonIds: ['rbi-functions', 'budget-and-deficits', 'indian-monsoon-mechanism'],
    content: {
      segments: [
        {
          id: 'measure', title: 'Measuring inflation', seconds: 270,
          narration: 'Inflation is a sustained rise in the general price level. India uses two main indices. The Consumer Price Index, compiled by the National Statistics Office, tracks retail prices paid by households. The Wholesale Price Index, compiled by the Office of the Economic Adviser in the Ministry of Commerce and Industry, tracks prices at the wholesale level. The RBI targets headline CPI inflation.',
          points: ['Inflation: sustained rise in general prices', 'CPI — retail prices; compiled by the NSO', 'WPI — wholesale prices; Office of the Economic Adviser', 'RBI targets headline CPI inflation'],
          simple: 'Inflation means your money buys less over time. CPI measures what you pay in shops; WPI measures prices at the wholesale stage.',
          example: 'If a basket of groceries cost ₹1,000 last year and ₹1,050 this year, retail inflation for that basket is 5 per cent.',
          exam: 'CPI includes services and gives food a large weight; WPI does not cover services. This difference is a favourite in Prelims.',
        },
        {
          id: 'causes', title: 'Why prices rise', seconds: 300,
          narration: 'Demand-pull inflation happens when demand grows faster than the economy can produce — too much money chasing too few goods. Cost-push inflation happens when production costs rise, such as higher fuel or wage costs, and producers pass them on. Supply shocks, like a weak monsoon hurting crops, often push food inflation in India.',
          points: ['Demand-pull: demand exceeds supply', 'Cost-push: rising input costs', 'Supply shocks: weather, global prices', 'Expectations can make inflation persistent'],
          simple: 'Prices rise either because people want to buy more than is available, or because making things has become more expensive.',
          example: 'A sharp rise in global crude oil prices raises transport and fuel costs, which spreads to the prices of many goods — a classic cost-push effect.',
          exam: 'Mains often asks why monetary policy alone struggles to control food inflation. The answer lies in supply-side causes.',
        },
        {
          id: 'framework', title: 'Flexible inflation targeting and the MPC', seconds: 320,
          narration: 'In 2016, the RBI Act was amended to give a statutory basis to flexible inflation targeting. The target, set by the Central Government in consultation with the RBI, was fixed at 4 per cent CPI inflation, with a tolerance band of 2 to 6 per cent. A six-member Monetary Policy Committee sets the policy rate: three members from the RBI, including the Governor as chair, and three external members appointed by the Government.',
          points: ['Statutory framework since 2016 (RBI Act amended)', 'Target: 4% CPI, band 2–6%', 'Six-member MPC; Governor chairs', 'Governor has a casting vote in a tie'],
          simple: 'The RBI has a clear job: keep retail inflation near 4 per cent. A committee of six people decides the key interest rate to achieve that.',
          example: 'If inflation stays outside the band for three consecutive quarters, the RBI must explain to the Government why it failed and what it will do.',
          exam: 'Know the MPC composition and the failure condition. "Flexible" means the RBI also considers growth, not inflation alone.',
        },
        {
          id: 'tools', title: 'Tools of monetary policy', seconds: 310,
          narration: 'The repo rate is the rate at which the RBI lends to banks against government securities; it is the main policy signal. The Standing Deposit Facility, introduced in 2022, forms the floor of the liquidity corridor, and the Marginal Standing Facility its ceiling. The Cash Reserve Ratio and Statutory Liquidity Ratio, and open market operations, also influence liquidity. When the RBI raises the repo rate, borrowing becomes costlier, demand cools and inflation tends to ease.',
          points: ['Repo rate: the main policy signal', 'SDF (floor) and MSF (ceiling) of the corridor', 'CRR and SLR: reserve requirements', 'Open market operations: buying and selling securities'],
          simple: 'When prices rise too fast, the RBI makes borrowing more expensive. People and businesses then spend less, and price rises slow down.',
          example: 'If the repo rate is raised, banks usually raise loan rates over time, so a family considering a home loan may postpone the purchase.',
          exam: 'Questions on monetary transmission — how quickly policy rate changes reach borrowers — appear in both Prelims and Mains.',
        },
      ],
      scenes: [
        { title: 'Inflation rises', caption: 'CPI inflation moves above the target.', diagram: [{ label: 'CPI above target' }] },
        { title: 'The MPC acts', caption: 'The committee raises the repo rate.', diagram: [{ label: 'MPC meeting' }, { label: 'Repo rate ↑' }] },
        { title: 'Transmission', caption: 'Banks raise lending rates; borrowing and spending slow.', diagram: [{ label: 'Bank rates ↑' }, { label: 'Borrowing ↓' }, { label: 'Demand ↓' }] },
        { title: 'Prices cool', caption: 'With demand easing, inflation gradually moves back towards target.', diagram: [{ label: 'Inflation ↓', note: 'With a time lag' }] },
      ],
      dialogue: {
        title: 'Why Does the RBI Raise Rates?', host: 'Kabir (host)', guest: 'Ms Sen (economist)',
        lines: [
          { speaker: 'host', text: 'When vegetable prices jump, people ask why the RBI raises interest rates. Can rates grow tomatoes?' },
          { speaker: 'guest', text: 'They cannot. Food spikes from weather are supply shocks, and the RBI often looks through short-lived ones. It worries when price rises spread and expectations become unanchored.' },
          { speaker: 'host', text: 'What does "unanchored" mean here?' },
          { speaker: 'guest', text: 'If people expect high inflation to continue, workers demand higher wages and firms raise prices in advance. Inflation then feeds itself. The 4 per cent target gives everyone a common anchor.' },
        ],
      },
      memory: {
        technique: 'Corridor image',
        device: 'Floor · Signal · Ceiling',
        lines: ['Floor — Standing Deposit Facility (banks park money with the RBI)', 'Signal — Repo rate (the policy rate in the middle)', 'Ceiling — Marginal Standing Facility (emergency borrowing)'],
        explanation: 'Imagine a corridor: the overnight interest rate should walk between the floor and the ceiling, close to the repo rate in the middle.',
      },
      notes: {
        concepts: [
          { heading: 'Headline and core inflation', body: 'Headline inflation covers all items in the index. Core inflation excludes volatile items such as food and fuel and shows underlying price pressure.' },
          { heading: 'Monetary transmission', body: 'Changes in the policy rate take time to reach lending and deposit rates. External benchmark-linked lending has improved the speed of transmission for some loans.' },
          { heading: 'Trade-offs', body: 'Raising rates can cool inflation but may also slow growth. Flexible inflation targeting asks the RBI to keep growth in mind while pursuing price stability.' },
        ],
        definitions: [
          { term: 'Repo rate', meaning: 'The rate at which the RBI lends to banks against government securities.' },
          { term: 'Cash Reserve Ratio', meaning: 'The share of deposits that banks must keep with the RBI as cash reserves.' },
          { term: 'Deflation', meaning: 'A sustained fall in the general price level.' },
        ],
        takeaways: ['The RBI targets headline CPI inflation of 4%, within a 2–6% band.', 'The six-member MPC decides the repo rate.', 'Supply-side food inflation limits what monetary policy can do.'],
      },
      summary: {
        recap: 'India measures inflation through CPI and WPI. Under flexible inflation targeting, the Monetary Policy Committee sets the repo rate to keep CPI inflation near 4 per cent, supported by liquidity tools.',
        mainIdeas: ['CPI is the target index', 'Demand-pull and cost-push causes', 'Statutory MPC framework since 2016', 'Repo rate and liquidity corridor'],
        facts: ['Target 4%, band 2–6%', 'Six-member MPC, Governor chairs with a casting vote', 'SDF introduced in 2022 as the corridor floor'],
      },
      keyPoints: {
        dates: [{ when: '2016', what: 'RBI Act amended for flexible inflation targeting' }, { when: '2016', what: 'First Monetary Policy Committee constituted' }, { when: '2022', what: 'Standing Deposit Facility introduced' }],
        provisions: [{ ref: 'RBI Act, 1934', what: 'Statutory basis of the MPC and inflation target' }],
        terms: [{ term: 'Stagflation', meaning: 'High inflation combined with slow growth' }, { term: 'Open market operations', meaning: 'RBI buying or selling government securities to manage liquidity' }],
        examples: ['Crude oil price shocks as cost-push inflation', 'Weak monsoon raising food prices'],
      },
      quiz: [
        { id: 'i1', prompt: 'Under the flexible inflation targeting framework, the RBI’s CPI inflation target is:', options: ['2% ± 1%', '4% ± 2%', '5% ± 1%', '6% ± 2%'], answer: 1, explanation: 'The target is 4 per cent CPI inflation with a tolerance band of 2 to 6 per cent.' },
        { id: 'i2', prompt: 'How many members does the Monetary Policy Committee have?', options: ['Four', 'Five', 'Six', 'Seven'], answer: 2, explanation: 'Six: three from the RBI including the Governor, and three external members appointed by the Central Government.' },
        { id: 'i3', prompt: 'Since 2022, the floor of the RBI’s liquidity adjustment facility corridor is the:', options: ['Reverse repo rate', 'Standing Deposit Facility', 'Bank rate', 'Marginal Standing Facility'], answer: 1, explanation: 'The SDF replaced the fixed-rate reverse repo as the floor; the MSF is the ceiling.' },
        { id: 'i4', prompt: 'Which of the following is an example of cost-push inflation?', options: ['A rise in government spending', 'Easy availability of credit', 'A sharp rise in crude oil prices', 'An increase in household income'], answer: 2, explanation: 'Higher crude prices raise production and transport costs, which producers pass on to consumers.' },
      ],
      compare: {
        title: 'Demand-pull and cost-push inflation', columns: ['Demand-pull', 'Cost-push'],
        rows: [
          { aspect: 'Origin', values: ['Excess demand', 'Rising production costs'] },
          { aspect: 'Typical triggers', values: ['Credit growth, rising incomes, fiscal stimulus', 'Fuel prices, wages, supply disruptions'] },
          { aspect: 'Effect on output', values: ['Output usually rising', 'Output may fall'] },
          { aspect: 'Monetary policy response', values: ['Effective — higher rates cool demand', 'Less effective; supply-side measures needed'] },
        ],
      },
      faqs: [
        { keywords: ['wpi', 'cpi', 'difference', 'why cpi'], question: 'Why does the RBI target CPI and not WPI?', answer: 'CPI reflects the prices households actually pay, including services, so it better captures the cost of living and inflation expectations. WPI does not cover services.' },
        { keywords: ['food', 'vegetable', 'supply'], question: 'Can the RBI control food inflation?', answer: 'Only partly. Food prices are often driven by weather and supply shocks, which interest rates cannot fix. The RBI watches whether food inflation spreads to other prices and to expectations.' },
        { keywords: ['crr', 'slr'], question: 'How are CRR and SLR different?', answer: 'CRR is the share of deposits banks must keep as cash with the RBI. SLR is the share they must hold in liquid assets such as government securities, cash and gold. Both reduce the funds banks can lend.' },
      ],
    },
  },
];
