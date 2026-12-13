/**
 * Single source of truth for the whole site: pages, spotlight search and the
 * AI assistant all read from here. Every fact comes from Robin's CV; edit here
 * and the site, search and assistant stay in sync.
 */

export const profile = {
  name: 'Robin Bisht',
  short: 'Robin',
  role: 'Product Manager',
  headline: 'Army veteran, founder and product builder.',
  location: 'Ahmedabad, India',
  coords: '23.02° N · 72.57° E',
  email: 'robinbisht98@gmail.com',
  phone: '+91 78957 61500',
  phoneRaw: '917895761500',
  linkedin: 'https://www.linkedin.com/in/robinbisht98/',
  instagram: 'https://www.instagram.com/robbinbeast/',
  instagramHandle: '@robbinbeast',
  resume: '/Robin_Bisht_CV.pdf',
  summary:
    'Army veteran, founder and product builder with 10+ years across fitness, wellness and technology. I have run 1,000+ customer consultations to find what users actually need, scaled a health brand from ₹1 lakh to ₹1 crore+ a year, and led a cross-functional team to launch an AI/ML warehouse platform now running in enterprise warehouses.',
  lookingFor: 'Product Manager / Associate PM roles in AI, agritech, consumer health and marketplace products.',
};

export const metrics = [
  { value: '1,000+', label: 'customer consultations', note: 'Fit By Veda' },
  { value: '₹1 Cr+', label: 'annual revenue, from ₹1 lakh', note: 'Fit By Veda' },
  { value: '5,000+', label: 'farmers onboarded', note: 'BharatGodam' },
  { value: '5', label: 'enterprise warehouses live', note: 'AI/ML WMS' },
];

export interface Decision {
  call: string;
  why: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  org: string;
  role: string;
  period: string;
  link?: string;
  /** shipped = in production with real outcomes; concept = PRD / prototype / pre-launch work. */
  kind?: 'shipped' | 'concept';
  /** Extra links (prototype, live app). */
  links?: { label: string; href: string }[];
  /** Risks and how the design reduces them (concept work). */
  risks?: { risk: string; mitigation: string }[];
  /** A YouTube video shown on the case page. */
  video?: { youtubeId: string; title: string; caption: string };
  oneLiner: string;
  tags: string[];
  accent: 'olive' | 'marigold';
  metrics: { value: string; label: string }[];
  problem: string;
  users: string[];
  discovery: string[];
  decisions: Decision[];
  shipped: string[];
  outcomes: string[];
  learned: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'mockmate',
    title: 'The right person to practise with',
    org: 'MockMate',
    role: 'Co-Founder & CMO',
    period: '2026 · Buildathon, pre-launch',
    kind: 'concept',
    links: [{ label: 'Open the live app', href: 'https://mockmate-one-xi.vercel.app/' }],
    oneLiner: 'A mock-interview marketplace for software engineers: match on need, book a real slot, practise, leave with a 3-step action plan.',
    tags: ['Marketplace', '0 → 1', 'Pricing', 'GTM'],
    accent: 'olive',
    metrics: [
      { value: '₹499', label: 'verified senior mock, the core revenue line' },
      { value: '9', label: 'weighted signals in the match engine' },
      { value: '≈ ₹124', label: 'modelled contribution per paid session' },
      { value: '₹10 L', label: 'raise to prove the loop in the real market' },
    ],
    problem:
      'Engineers can find interview questions anywhere. What they cannot find is the right person to practise with: someone at the right level, for the right round, before the interview date, who gives feedback they can act on.',
    users: ['Software / IT candidates, final year to ~7 years', 'Primary persona: a 2.5-year backend engineer aiming one level up, system design round in 7 days', 'Senior engineers who interview for payout, credits and reputation'],
    discovery: [
      'Early user research pointed to one pattern: relevance and reliability matter more than more question banks.',
      'Candidates care whether the interviewer can judge their target role, and some explicitly want someone one or two levels more senior.',
      'Back-and-forth scheduling can take days, and cancellations or no-shows wipe out the value of a mock.',
      'Users want to know what to do next, not just get a score. Findings are labelled directional, not statistically representative.',
      'Checked the alternatives (communities and DMs, Pramp/Exponent, InterviewBit, paid expert mocks): the category exists, so the wedge is better transaction quality, not being first.',
    ],
    decisions: [
      { call: 'Start from the interview need, not a generic profile', why: 'Target role, round, stack, seniority and date become the ranking input, so the product filters before the user books.' },
      { call: 'Configurable, explainable matching', why: 'Interview type 25%, role 20%, seniority 15%, capability 15%, stack 10% and smaller weights; every match shows why it ranked first, and weights can move with real data.' },
      { call: 'Fixed slots instead of request → wait → negotiate', why: 'Removes the coordination tax that makes peer mocks fall apart.' },
      { call: 'Orchestrate Meet + a shared workspace, do not build video', why: 'An MVP should prove the marketplace, not rebuild infrastructure.' },
      { call: 'Free peer tier, ₹499 verified senior, ₹799–₹999 expert later', why: 'Free practice builds supply and habit; paid sessions are where seniority actually matters.' },
      { call: 'Supply first, in narrow tracks (DSA, Backend, System Design)', why: 'A two-sided marketplace dies without liquidity, so the cold start is engineered, not hidden: curated cohort, real slots, waitlist when there is no fit.' },
    ],
    shipped: [
      'Working prototype built in Google AI Studio, live on the web',
      'Onboarding, profiles and interview-need creation',
      'Configurable match engine with reasons',
      'Availability and slot booking',
      'Session command center with pre-session checklist',
      'Structured feedback and a 3-step action plan',
      'Pricing and payment simulation, admin, safety and analytics',
      '18-slide investor pitch and a ₹10 lakh use-of-funds plan',
    ],
    outcomes: [
      'North Star: useful completed mocks per active candidate (completed and confirmed useful)',
      'Supporting: activation, match rate and time to match, show-up and no-show, feedback completion and repeat, paid conversion and contribution margin',
      'First experiments planned on price, feedback format and booking',
      'Honest status: a working prototype on browser storage and demo profiles; production backend, payments and real supply are the next step',
    ],
    learned: 'Finding someone to practise with is not the same as finding the right person to practise with. In a marketplace, the transaction is the product.',
  },
  {
    slug: 'whoop-adaptive-goal-planner',
    title: 'From measuring the body to planning the day',
    org: 'WHOOP · Product case study (PRD)',
    role: 'Product Manager (author)',
    period: '2026 · HelloPM Cohort 51',
    kind: 'concept',
    links: [{ label: 'Open the prototype (AI Studio)', href: 'https://ai.studio/apps/15cdd77c-0401-4aba-a182-3adfdb1b04d5' }],
    oneLiner: 'A PRD and prototype for an AI planner that turns recovery, training plan, calendar and weather into one daily workout decision.',
    tags: ['AI product', 'PRD', 'Wearables', 'Retention'],
    accent: 'marigold',
    metrics: [
      { value: '4 → 1', label: 'apps reconciled every morning, turned into one answer' },
      { value: '65%+', label: 'target match / accept rate within two quarters' },
      { value: '4', label: 'guardrails that can block a release' },
      { value: '≥ 50%', label: 'falsifiable bar to fund the build (pause if < 30%)' },
    ],
    problem:
      'Athletes training for a fixed goal still have to decide their workout every morning by checking WHOOP, TrainingPeaks, their calendar and the weather, four tools that do not talk to each other. WHOOP explains the body; the user still plans the day.',
    users: ['High-adherence planners training for a race or programme', 'Reactive improvisers who adjust day to day', 'Out of scope: plan abandoners, who need a motivation product'],
    discovery: [
      'Read recurring complaints on the WHOOP community and Reddit, and said so plainly: this is secondary research, not interviews.',
      'Five Whys landed on an org problem, not a tech one: each feature team owns its own screen, so nobody owns the moment a decision is made.',
      'Business case: WHOOP earns only from subscriptions (~$199–$359 a year), so a plan users depend on daily raises switching cost at renewal.',
      'Compared Garmin, COROS, Apple Watch, Polar, Oura and TrainingPeaks: none combines recovery, calendar, weather and the training plan into one call.',
      'Wrote a research plan to interview 5–8 athletes, with a success bar of 5 of 8 describing the same morning reconciling moment unprompted.',
    ],
    decisions: [
      { call: 'An AI planning engine over four other directions', why: 'Context → Reasoning → Priority → Adaptive Planner turns existing data into one recommendation with a confidence score.' },
      { call: 'Suggest, never enforce', why: 'Every recommendation can be accepted, modified or rejected, with a plain-language reason whenever it differs from the scheduled session.' },
      { call: 'Design the cold start and the ugly state', why: 'Low Confidence until 14 days of data and 5 responses; an override review triggers if more than 35% are overridden for 2 weeks.' },
      { call: 'Safety cap on intensity', why: 'Never recommend harder or longer than the user’s own 30-day maximum Strain without an explicit override and a warning.' },
      { call: 'Guardrails against gaming the goal', why: 'A planner that only suggests easy sessions would score well, so intensity drift, override rate, injury flags and post-override disengagement are checked at every release.' },
      { call: 'MVP = Recovery + Plan + Calendar', why: 'Weather, travel substitution and coach mode wait for Phases 2–3; fully automatic changes are out of scope in every phase.' },
    ],
    shipped: [
      'Executive-review PRD (v2.0) for leadership, engineering, design, data science and support',
      'Clickable prototype in Google AI Studio: morning dashboard, recommendation with reason, low-confidence state',
      'Segments, 5 jobs-to-be-done and 3 personas',
      'User flows, MoSCoW and illustrative RICE, user stories and 9 functional requirements',
      'North Star, guardrails, risks, 4-phase roadmap and RACI',
      'A red-team review of the PRD’s own weakest assumptions',
    ],
    outcomes: [
      'North Star: share of recommendations where the logged workout matches within 36 hours, or the user taps Accept',
      'Supporting: plan acceptance, workout completion, training consistency, 90-day retention, NPS and renewal versus an unexposed group',
      'Asks for approval to validate first, not to build all four phases on faith',
    ],
    risks: [
      { risk: 'Users find it “bossy” and disengage', mitigation: 'Every recommendation is editable and explained; default to suggesting.' },
      { risk: 'One bad early call damages trust in everything after it', mitigation: 'Conservative defaults at launch; confidence score always visible.' },
      { risk: 'Explanation text is wrong or inconsistent', mitigation: 'Templated explanations tied to real data, not open-ended generation.' },
      { risk: 'Calendar access feels invasive', mitigation: 'Only availability windows are read; clear opt-in in plain language.' },
    ],
    learned: 'The next step for a data product is rarely more data. It is turning the data you already have into a decision someone can act on without extra thinking.',
  },
  {
    slug: 'zepto-eta-trust',
    title: 'Making “10 minutes” mean something',
    org: 'Zepto · Product case study (PRD)',
    role: 'Product Manager (author)',
    period: 'Jun 2026 · HelloPM',
    kind: 'concept',
    links: [{ label: 'Open the prototype (AI Studio)', href: 'https://ai.studio/apps/2b9a1d93-e7de-45c8-9117-3a48d792612a' }],
    oneLiner: 'Research, prioritisation and a prototype to rebuild trust in quick-commerce delivery times with ETA ranges, a confidence meter and proactive delay alerts.',
    tags: ['User research', 'Prioritisation', 'Quick commerce', 'Trust'],
    accent: 'olive',
    metrics: [
      { value: '64.3%', label: 'ordered for a short ETA and got it later' },
      { value: '35.7%', label: 'named “ETA keeps changing” as the top problem' },
      { value: '64.3%', label: 'dissatisfied with their last support chat' },
      { value: '3', label: 'features picked from 10 ideas by RICE' },
    ],
    problem:
      'Frequent quick-commerce shoppers struggle to trust delivery times because the estimate changes again and again after they order, which hurts confidence in the app.',
    users: ['Frequent, time-sensitive online shoppers', 'Persona: Karan, a developer in Ahmedabad who orders between work', 'Zepto support and operations teams'],
    discovery: [
      'Mapped the market (Blinkit ~45–46% share, Instamart ~25%, BigBasket) and mined Reddit and social posts for pain points.',
      'Surveyed 19 users: 35.7% said the ETA keeps changing, 21.4% cited delays in general, and 9 of 14 ordered because of a short ETA that then slipped.',
      'Found two more pains: damaged items (rotten produce 28.6%, melted ice cream 14.3%) and a support bot that repeats scripts (35.7%), with 28.6% unable to reach a human at all.',
      'Scored problems with PIF: delivery ETA 13, the AI-bot trap 11, poor quality 7. ETA trust came out on top.',
    ],
    decisions: [
      { call: 'Solve trust in the estimate, not raw speed', why: 'Users did not ask for faster; they asked for an ETA that holds. Goal: transparent, realistic estimates before and after ordering.' },
      { call: 'Show an ETA range (e.g. 10–15 min) instead of one number', why: 'Top RICE score (11). A range that holds beats a promise that breaks.' },
      { call: 'Add an ETA confidence meter', why: 'RICE 9. A score like 92%, based on demand, rider availability and store load, tells users how much to rely on the estimate.' },
      { call: 'Alert on delays before the user notices, with automatic credit', why: 'RICE 7. An updated ETA plus ₹10 credit turns a broken promise into a kept one.' },
      { call: 'Hold back queue position and bigger compensation', why: 'Queue position tied with alerts at 7 but added less trust; compensation credits scored 5.' },
    ],
    shipped: [
      'Market and competitor research, survey of 19 users and a persona',
      'Problem statement, PIF scoring and RICE across 10 solution ideas',
      'End-to-end user flow, including the delay branch',
      'Prototype screens: checkout with a 12–18 min range and 94% confidence, order tracking, delay management with ₹10 credit',
      'Success metrics, risks and expected impact',
    ],
    outcomes: [
      'Key metric: on-time delivery accuracy',
      'Secondary: fewer ETA-related support tickets, more order-tracking engagement',
      'Guardrail: order conversion rate must not drop',
      'Expected impact: more trust and transparency for users; retention, CSAT and fewer tickets for the business',
    ],
    risks: [
      { risk: 'Users prefer a short single ETA', mitigation: 'A/B test the range against the single number.' },
      { risk: 'Users ignore the confidence score', mitigation: 'Clear, glanceable design.' },
      { risk: 'Users exploit delay credits', mitigation: 'Limit how often credits can be earned.' },
      { risk: 'A range feels slower', mitigation: 'Test different range widths.' },
    ],
    learned: 'Speed is the promise, but trust is the product. People forgive a late order far sooner than a number that keeps changing.',
  },
  {
    slug: 'ai-warehouse-management',
    title: 'Teaching warehouses to see',
    org: 'BharatGodam Solutions LLP',
    role: 'CMO · Product & Growth',
    period: 'Jul 2025 – Mar 2026',
    link: 'https://www.bharatgodam.com',
    video: { youtubeId: 'b8vQWAeuQZs', title: 'BharatGodam Solutions LLP', caption: 'BharatGodam on YouTube' },
    oneLiner: 'An AI/ML Warehouse Management System built from zero and deployed in 5 enterprise warehouses.',
    tags: ['AI product', '0 → 1', 'B2B', 'Computer vision'],
    accent: 'olive',
    metrics: [
      { value: '100,000+', label: 'warehouse images in training' },
      { value: '5', label: 'enterprise client deployments' },
      { value: '0 → 1', label: 'built from scratch' },
    ],
    problem:
      'Warehouse operators tracked stock and space by hand. Counts drifted, space sat unused and losses were found too late to act on.',
    users: ['Enterprise warehouse operators', 'Floor managers', 'Client operations teams'],
    discovery: [
      'Worked directly with founders, engineers and customers to map how goods actually move through a warehouse.',
      'Turned operator pain points into a scoped problem the model could solve: see what is on the floor, reliably.',
    ],
    decisions: [
      { call: 'Use computer vision (YOLOv5) instead of manual entry', why: 'Operators would not keep a manual system up to date; the system had to watch the floor itself.' },
      { call: 'Train on a large, real dataset of 100,000+ warehouse images', why: 'Accuracy in messy, real warehouses mattered more than a polished demo.' },
      { call: 'Prove it with enterprise clients first', why: 'A few deep deployments give real feedback and references before scaling.' },
    ],
    shipped: ['AI/ML-powered WMS with a YOLOv5 vision model', 'Deployment playbook for client warehouses'],
    outcomes: ['Live in 5 enterprise client warehouses', 'Became the technical core of the wider BharatGodam platform'],
    learned: 'With AI products the model is the easy part. Earning the operator’s trust on the floor is the real product work.',
  },
  {
    slug: 'warehouse-booking-platform',
    title: 'A booking platform for Bharat’s harvest',
    org: 'BharatGodam Solutions LLP',
    role: 'CMO · Product & Growth',
    period: 'Jul 2025 – Mar 2026',
    link: 'https://www.bharatgodam.com',
    oneLiner: 'A digital warehouse booking marketplace for farmers, FPOs, traders and warehouse operators.',
    tags: ['Marketplace', 'Agritech', 'GTM', 'Partnerships'],
    accent: 'marigold',
    metrics: [
      { value: '5,000+', label: 'farmers onboarded' },
      { value: '50+', label: 'traders' },
      { value: '10+', label: 'FPOs' },
    ],
    problem:
      'After harvest, farmers struggle to find and book storage, so produce is lost or sold too early at a poor price. Warehouses, meanwhile, sit partly empty.',
    users: ['Farmers', 'Farmer Producer Organisations (FPOs)', 'Traders', 'Warehouse operators'],
    discovery: [
      'Worked with every side of the market to find operational pain points in booking and storage.',
      'Found that storage alone was not enough: farmers also needed working capital while their crop waited for a better price.',
    ],
    decisions: [
      { call: 'Design for all four sides, not just farmers', why: 'A marketplace only works if supply (warehouses) and demand (farmers, FPOs, traders) both show up.' },
      { call: 'Partner with NBFCs for post-harvest loans', why: 'Credit against stored produce removes the pressure to sell early, and makes the platform stickier.' },
      { call: 'Back the product with ecosystem support', why: 'Grants and backing from IIT Hyderabad, IRMA and NABARD sped up development, validation and adoption.' },
    ],
    shipped: ['Digital warehouse booking platform', 'NBFC partnerships for hassle-free post-harvest loans', 'Go-to-market across farmers, FPOs and traders'],
    outcomes: [
      '5,000+ farmers, 50+ traders and 10+ FPOs onboarded',
      'Better space utilisation for warehouses and fewer post-harvest storage losses',
      'Startup grants and ecosystem support from IIT Hyderabad, IRMA and NABARD',
    ],
    learned: 'In rural markets, trust and money move adoption more than features do. The loan partnership did more than any screen.',
  },
  {
    slug: 'fit-by-veda',
    title: 'From ₹1 lakh to ₹1 crore, one conversation at a time',
    org: 'Fit By Veda',
    role: 'Co-Founder & CMO',
    period: 'Aug 2023 – Jul 2025',
    link: 'https://fitbyveda.com',
    oneLiner: 'A health and wellness brand built from scratch, end to end, and scaled 100×.',
    tags: ['D2C', 'Consumer health', 'Customer research', 'Growth'],
    accent: 'marigold',
    metrics: [
      { value: '₹1L → ₹1Cr+', label: 'annual revenue' },
      { value: '1,000+', label: 'customer consultations' },
      { value: '40% → 25%', label: 'COGS' },
      { value: '85%+', label: 'customer satisfaction' },
    ],
    problem:
      'Supplement buyers are flooded with claims and short on trust. A new brand had to earn that trust and stay profitable while doing it.',
    users: ['Fitness enthusiasts', 'Health-conscious first-time supplement buyers', 'Fitness influencers and coaches'],
    discovery: [
      'Ran 1,000+ one-to-one customer consultations to learn real goals, doubts and buying triggers.',
      'Used those conversations to validate product-market fit and drive product, positioning and customer experience decisions.',
    ],
    decisions: [
      { call: 'Own the whole product, from sourcing to website', why: 'Customer research, sourcing, packaging, vendors, website and GTM had to tell one consistent story.' },
      { call: 'Grow through 15+ fitness influencers on barter', why: 'Trusted voices beat paid reach in a low-trust category, and kept acquisition cost low.' },
      { call: 'Attack COGS early', why: 'Supplier negotiations, operations and inventory planning took COGS from ~40% to 25% without hurting quality.' },
    ],
    shipped: ['Product line, packaging and brand', 'D2C website and go-to-market', 'A 10+ person team across marketing, ops, support and supply chain'],
    outcomes: ['Revenue scaled from ₹1 lakh to ₹1 crore+ a year', '85%+ customer satisfaction and 40%+ retention', 'COGS cut from ~40% to 25%'],
    learned: 'A thousand conversations is the best roadmap tool I know. The customer had already written most of our product decisions.',
  },
  {
    slug: 'election-campaigns',
    title: 'Campaigns where the deadline is election day',
    org: 'Election Management & Image Building SP',
    role: 'Campaign Strategy & Marketing Associate',
    period: 'Jun 2022 – Jun 2023',
    oneLiner: 'Digital and on-ground campaigns for MPs, MLAs and political leaders.',
    tags: ['Stakeholders', 'Content strategy', 'Execution'],
    accent: 'olive',
    metrics: [
      { value: '+95%', label: 'campaign reach' },
      { value: '+70%', label: 'audience engagement' },
      { value: '6', label: 'winning campaigns' },
    ],
    problem: 'Political campaigns have a fixed, public deadline, many stakeholders and no second chance.',
    users: ['MPs, MLAs and political leaders', 'Voters across digital and on-ground channels'],
    discovery: ['Learned what each audience cared about and shaped targeted content for it.'],
    decisions: [
      { call: 'Targeted content over volume', why: 'Relevance to each audience grew reach and engagement far more than posting more.' },
      { call: 'Run digital and on-ground as one campaign', why: 'The message had to be consistent wherever a voter met it.' },
    ],
    shipped: ['End-to-end digital and on-ground election campaigns'],
    outcomes: ['Reach up 95% and engagement up 70%', 'Contributed to the wins of 1 Chairman, 3 MLAs and 2 MPs'],
    learned: 'Stakeholder management under a hard deadline is product management with the volume turned up.',
  },
];

/** Shipped work lives under /work, PRDs / prototypes / pre-launch under /projects. */
export const isProject = (c: CaseStudy) => c.kind === 'concept';
export const caseHref = (c: CaseStudy) => `${isProject(c) ? '/projects' : '/work'}/${c.slug}`;
export const workCases = caseStudies.filter((c) => !isProject(c));
export const projectCases = caseStudies.filter(isProject);
export const hrefForSlug = (slug: string) => {
  const c = caseStudies.find((x) => x.slug === slug);
  return c ? caseHref(c) : `/work/${slug}`;
};

export const journey = [
  { period: '2026 →', title: 'Product Manager', org: 'Open to roles', note: 'AI Product Management certified. Looking for the next product to own.' },
  { period: '2026', title: 'Co-Founder & CMO', org: 'MockMate', note: 'Mock-interview marketplace for engineers: working prototype and investor pitch.', slug: 'mockmate' },
  { period: '2026', title: 'Product case studies', org: 'HelloPM', note: 'PRDs and prototypes for WHOOP (AI goal planner) and Zepto (ETA trust).', slug: 'whoop-adaptive-goal-planner' },
  { period: '2025 – 26', title: 'CMO · Product & Growth', org: 'BharatGodam Solutions LLP', note: 'AI warehouse system and a 4-sided agri marketplace.', slug: 'ai-warehouse-management' },
  { period: '2023 – 25', title: 'Co-Founder & CMO', org: 'Fit By Veda', note: 'Built a wellness brand from ₹1 lakh to ₹1 crore+.', slug: 'fit-by-veda' },
  { period: '2022 – 23', title: 'Campaign Strategy & Marketing', org: 'Election Management & Image Building SP', note: 'Campaigns for 1 Chairman, 3 MLAs and 2 MPs who won.', slug: 'election-campaigns' },
  { period: '2016 – 22', title: 'Soldier', org: 'Indian Army', note: '6 years, including 2 in counter-insurgency operations in Jammu & Kashmir. Played Football, Hockey and Volleyball for the Regiment and Training Centre.' },
];

export const principles = [
  { n: '01', title: 'Recon before you build', body: 'In the Army you never move without knowing the ground. In product, that is discovery: talk to users until the problem is obvious. I did it 1,000+ times at Fit By Veda.' },
  { n: '02', title: 'Commander’s intent, not a task list', body: 'Teams move faster when they know why, not just what. I write the outcome first and let engineers, designers and ops find the best path.' },
  { n: '03', title: 'Every side of the market', body: 'Farmers, FPOs, traders and warehouse owners all had to win for BharatGodam to work. I map every stakeholder before drawing a screen.' },
  { n: '04', title: 'Unit economics are product decisions', body: 'Cutting COGS from ~40% to 25% was a product call as much as a finance one. I keep margin, retention and satisfaction on the same dashboard.' },
  { n: '05', title: 'Ship, measure, adjust', body: 'Five enterprise deployments taught more than any roadmap. Get it into real hands early, then let the data and the floor guide the next move.' },
];

export const playbook = [
  { step: 'Discover', detail: 'User interviews, field visits, customer consultations, market research' },
  { step: 'Define', detail: 'Problem statement, users, success metrics, PRD' },
  { step: 'Decide', detail: 'Prioritise bets, roadmap, trade-offs with founders and engineering' },
  { step: 'Deliver', detail: 'Cross-functional execution, GTM, partnerships, launch' },
  { step: 'Learn', detail: 'Product analytics, retention, unit economics, next iteration' },
];

export const skills = [
  'Product Strategy', 'Product Roadmapping', 'Product Discovery', 'Customer Research', 'User Interviews',
  'Product-Market Fit', 'Stakeholder Management', 'Cross-Functional Leadership', 'Go-to-Market Strategy',
  'Product Analytics', 'AI Product Management', 'Market Research', 'Growth Strategy', 'Health & Wellness',
];

export const tools = [
  'Jira', 'Notion', 'Figma', 'Miro', 'Confluence', 'Google Analytics', 'Excel', 'Google Sheets',
  'Canva', 'ChatGPT', 'Claude', 'Gemini', 'Meta Ads Manager',
];

export const education = [
  { title: 'AI Product Management Certification', org: 'Certification' },
  { title: 'Bachelor of Arts (B.A.)', org: 'Singhania University' },
  { title: 'Diploma in Mechanical Engineering', org: 'Completed 2015' },
];

/**
 * The story page. Background comes from Robin's CV and Fit By Veda's own
 * "Our Story" page. Fill in the Ironman race details below (race, date,
 * finish time) - the page shows them as soon as they are set.
 */
export const ironman = {
  race: 'IRONMAN 70.3',
  date: '', // e.g. 'November 2025'
  finishTime: '', // e.g. '6:42:10'
  /** Race photo: put the file in public/ (e.g. public/ironman.jpg) and set '/ironman.jpg'. */
  photo: '',
  photoAlt: 'Robin Bisht racing IRONMAN 70.3',
  // IRONMAN 70.3: 70.3 miles (113 km) in one day.
  legs: [
    { sport: 'Swim', distance: '1.9 km', note: 'Open water. The hardest leg to train for, and the one that taught patience.' },
    { sport: 'Bike', distance: '90 km', note: 'Hours alone with your own pacing plan. Discipline over adrenaline.' },
    { sport: 'Run', distance: '21.1 km', note: 'A half marathon on tired legs. This is where the Army years show up.' },
  ],
};

export const storyChapters = [
  {
    year: '2016',
    title: 'The uniform',
    body: 'I joined the Indian Army through the sports quota and served six years, two of them in counter-insurgency operations in Jammu & Kashmir. Alongside duty I played football, hockey and volleyball for my Regiment and Training Centre. The Army taught me the one thing every product team needs: execute calmly when the plan meets reality.',
  },
  {
    year: '2022',
    title: 'Starting over, on purpose',
    body: 'Leaving the Army meant starting from zero. Along the way I opened five premium gyms and watched COVID-19 shut them down. Then came a year in political campaign strategy, where the deadline is election day and every stakeholder has an opinion. Our campaigns helped elect 1 Chairman, 3 MLAs and 2 MPs.',
  },
  {
    year: '2023',
    title: 'Building something of my own',
    body: 'With my childhood friend Sachin I co-founded Fit By Veda, an Ayurvedic wellness brand. I spoke to more than a thousand customers one by one, and they told us what to build. We grew from ₹1 lakh to ₹1 crore+ a year.',
  },
  {
    year: '2025',
    title: 'From the gym to the godown',
    body: 'At BharatGodam I helped build an AI system that counts and watches warehouse stock, and a booking platform that gives farmers storage and credit after harvest. A very different user, the same job: understand the problem better than anyone.',
  },
];
