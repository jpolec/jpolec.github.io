import { portraitPath } from './profile-images.js';

/**
 * Canonical public profile facts for jakubpolec.com.
 *
 * Keep identity, social URLs, canonical URLs and person schema here.
 * Pages, metadata, JSON-LD and text-first discovery files import this module
 * rather than maintaining competing versions of the same biography.
 */
export const profile = {
  name: 'Jakub Połeć',
  // ASCII spelling used by public handles and platforms without Polish
  // diacritics. Keep it as the alternate identity for search matching.
  asciiName: 'Jakub Polec',
  canonicalUrl: 'https://jakubpolec.com/',
  personId: 'https://jakubpolec.com/#person',
  imageUrl: 'https://jakubpolec.com' + portraitPath,
  role: 'AI deployment for financial services',
  rolePhrase: 'AI deployment consultant for financial services',
  jobTitle: 'Enterprise AI & Quantitative Engineering Consultant',
  description: 'Jakub Połeć (Jakub Polec) advises on enterprise AI deployment, systems architecture, quantitative engineering and technology leadership in Dubai, Europe and worldwide.',
  directoryIntro:
    'Jakub Połeć (Jakub Polec) advises banks and investment firms on AI deployment. Based in Dubai, he works across the Gulf, Europe and worldwide.',
  disambiguatingDescription:
    'Founder of Thinking Forward and QuantJourney. He combines enterprise AI deployment with quantitative engineering for investment teams.',
  location: 'Dubai, UAE',
  organisation: {
    name: 'QuantJourney',
    url: 'https://quantjourney.cloud',
    id: 'https://quantjourney.cloud/#organization',
  },
  enterprise: {
    name: 'Thinking Forward',
    id: 'https://thinkingforward.ai/#organization',
    url: 'https://thinkingforward.ai/',
    team: 'https://thinkingforward.ai/team/#jakub-polec',
    consulting: 'https://thinkingforward.ai/ai-consulting/',
    deployment: 'https://thinkingforward.ai/ai-deployment/',
    project: 'https://thinkingforward.ai/work/uae-financial-services/',
    guides: 'https://thinkingforward.ai/knowledge/',
    tools: 'https://github.com/thinkingforwardai',
    catalog: 'https://thinkingforward.ai/agents/catalog.json',
    coverage: 'Based in Dubai, the team serves clients across the UAE, Saudi Arabia, Qatar, Europe and worldwide.',
  },
  topics: ['AI deployment for financial services', 'AI consulting', 'AI deployment', 'Forward deployed engineering', 'Enterprise architecture', 'Quantitative engineering', 'Technology leadership', 'Machine learning', 'Natural language processing', 'Quantitative finance', 'Enterprise AI'],
  career: {
    oracleTitle: 'Head of Industry and Innovation, Director, ECEMEA',
    startups: 'five ventures',
    microsoftAwards: 'two global marketing innovation awards at Microsoft',
  },
  urls: {
    fdeGulf: 'https://fdegulf.dev/',
    agents: 'https://jakubpolec.com/agents/',
    json: 'https://jakubpolec.com/agents/profile.json',
    video: 'https://jakubpolec.com/video/',
    llms: 'https://jakubpolec.com/llms.txt',
    llmsFull: 'https://jakubpolec.com/llms-full.txt',
    calendly: 'https://calendly.com/jpolec/30min',
    email: 'mailto:jakub@quantjourney.pro',
  },
  socialProfiles: [
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/jakubpolec',
    },
    {
      label: 'X / Twitter',
      href: 'https://x.com/jakubpolec',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/jpolec',
    },
    {
      label: 'Medium',
      href: 'https://medium.com/@jpolec_72972',
    },
    {
      label: 'Substack',
      href: 'https://quantjourney.substack.com',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@QuantJourneywithCode',
    },
  ],
} as const;

export function projectUrl(domain: string) {
  const url = new URL(profile.organisation.url);
  if (domain !== 'corporate') url.hostname = domain + '.' + url.hostname;
  return url.href;
}

export const training = [
  { title: 'Academy', link: 'View courses', href: projectUrl('academy'), detail: 'More than 500 people trained across my AI, machine learning and quantitative finance courses.' },
  { title: 'Careers', link: 'Browse jobs', href: projectUrl('careers'), detail: '5 career paths with job listings, CV matching and skills assessments.' },
  { title: 'FDE Gulf', link: 'View programme', href: profile.urls.fdeGulf, detail: 'Engineers learn to design, test and deploy AI systems alongside client teams.' },
];

export const caseStudies = [
  {
    name: 'Company research and factor investing',
    description: 'Over six months, I advised a US investment fund on the architecture of a low-latency platform for company analysis and factor investing. We combined machine learning and AI tools in one research environment.',
    outcome: 'The fund cut analysis time by 45%.',
    resultContext: 'The fund measured the time required for analysis. The six months describe the advisory engagement. The result gives no indication of portfolio returns.',
    reviewQuestion: 'For a similar platform, I would ask analysts to repeat a completed research task. Can they reproduce the same conclusion with the same data, and how much time do they spend checking the output?',
    role: 'AI Architecture Advisor',
    context: 'United States · 2025',
  },
  {
    name: 'Cargo transfers for a global marketplace',
    description: 'I led the machine learning work and designed the AI architecture for cargo transfers in Dubai. The new logistics business handled hundreds of millions of US dollars in transactions each year.',
    outcome: 'Container and vessel utilisation improved by 11.7%.',
    resultContext: 'Utilisation measures how much available capacity the business used. The dollar amount describes the annual value of transactions handled by the business. It does not measure savings.',
    reviewQuestion: 'For a similar project, I would compare transfers on the same routes with similar cargo volumes. Did the team use capacity more efficiently when the mix of shipments changed?',
    role: 'Machine Learning Lead and Architecture Designer',
    context: 'Dubai, UAE · 2022',
  },
];

export const book = {
  url: projectUrl('quant-interviews'),
  stats: '194 questions, 1,595 pages',
};

export const profileLinksMarkdown = profile.socialProfiles
  .map((socialProfile) => `- [${socialProfile.label}](${socialProfile.href})`)
  .join('\n');

const thinkingForward = {
  '@type': 'Organization',
  '@id': profile.enterprise.id,
  name: profile.enterprise.name,
  url: profile.enterprise.url,
  founder: { '@id': profile.personId },
} as const;

export const press = {
  podcast: 'https://www.youtube.com/watch?v=98XZOBjzNH0',
  interview: 'https://di.com.pl/peryskoppl-podpowie-co-kupic-wywiad-30872',
  launch: 'https://di.com.pl/peryskop-zbiera-opinie-i-nie-zawsze-rozumie-pytania-26909',
  seedcamp: 'https://seedcamp.com/views/winners-and-action-from-mini-seedcamp/',
  forsal: 'https://forsal.pl/artykuly/467868%2Cgrouponcom-i-jego-klony-czyli-grupowe-dyktowanie-niskich-cen.html',
  summit: 'https://newagebankingsummit.com/oman/speakers/jakub-polec/',
  secp: 'https://secp.gov.pk/wp-content/uploads/2019/11/Press-Release-Nov-26-SECP-engages-industry-on-its-Digital-Transformation-journey.pdf',
  muscat: 'https://www.omanobserver.om/ampArticle/47083',
  delhi: 'https://starofmysore.com/dr-shalini-urs-speak-smart-cities-expo-conference-new-delhi/',
  wprost: 'https://www.wprost.pl/tygodnik/10822/kod-czerwony.html',
  puls: 'https://www.pb.pl/a-czasem-dostaja-je-za-darmo-34636',
  databento: 'https://databento.com/blog/quants-worth-following-jakub-polec',
  eqdSpeaker: 'https://eqderivatives.com/speaker/jakub-polec',
  eqd: 'https://eqderivatives.com/event/investor-eqd-abu-dhabi-2026',
};

export const summitRole = 'Oracle Business Innovation Director and Oracle NEXT Leader for MEA & Turkey';

const personEntity = {
  '@type': 'Person',
  '@id': profile.personId,
  name: profile.name,
  alternateName: profile.asciiName,
  givenName: 'Jakub',
  familyName: 'Połeć',
  url: profile.canonicalUrl,
  image: profile.imageUrl,
  jobTitle: profile.jobTitle,
  description: profile.description,
  disambiguatingDescription: profile.disambiguatingDescription,
  homeLocation: {
    '@type': 'Place',
    name: profile.location,
  },
  worksFor: [thinkingForward, {
    '@id': profile.organisation.id,
    '@type': 'Organization',
    name: profile.organisation.name,
    url: profile.organisation.url,
    founder: { '@id': profile.personId },
  }],
  alumniOf: [
    { '@type': 'EducationalOrganization', name: 'University of Warsaw' },
    { '@type': 'Organization', name: 'Microsoft' },
    { '@type': 'Organization', name: 'Oracle' },
    {
      '@type': 'Organization', name: 'Peryskop',
      founder: { '@id': profile.personId },
      award: ['Mini Seedcamp Prague 2010', 'Aulery 2010'],
      subjectOf: [press.seedcamp, press.launch].map(url => ({ '@type': 'WebPage', url })),
    },
  ],
  subjectOf: [
    { '@type': 'Article', name: 'Peryskop.pl podpowie, co kupić', url: press.interview, inLanguage: 'pl' },
    { '@type': 'WebPage', name: 'New Age Banking Summit Oman — ' + summitRole, url: press.summit },
    { '@type': 'WebPage', name: 'Investor EQD Abu Dhabi — Jakub Polec, Founder, CIO and CTO of QuantJourney', url: press.eqdSpeaker },
    { '@type': 'Article', name: 'Quants Worth Following — Jakub Polec', url: press.databento },
  ],
  knowsAbout: profile.topics,
  sameAs: [...profile.socialProfiles.map(p => p.href), profile.enterprise.team],
} as const;

export const bookEntity = {
  '@type': 'Book',
  '@id': book.url + '#book',
  name: 'Quant Interviews',
  url: book.url,
  author: { '@id': profile.personId },
  publisher: { '@id': profile.organisation.id },
};

export const conference = {
  '@type': 'Event',
  '@id': profile.canonicalUrl + '#recent-talks-title',
  name: 'Investor EQD — Abu Dhabi',
  url: press.eqd,
  startDate: '2026-11-18',
  endDate: '2026-11-19',
  location: {
    '@type': 'Place', name: 'The St. Regis Abu Dhabi',
    address: { '@type': 'PostalAddress', addressLocality: 'Abu Dhabi', addressCountry: 'AE' },
  },
  performer: { '@id': profile.personId },
};

export const agentProfile = {
  ...personEntity,
  affiliation: thinkingForward,
} as const;

export const personStructuredData = {
  '@context': 'https://schema.org',
  ...personEntity,
} as const;

/** Google ProfilePage markup keeps the public spelling and the preferred UI
 * spelling in one resolvable Person entity, rather than making crawlers infer
 * a relationship from similarly named profiles. */
export const profilePageStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${profile.canonicalUrl}#profile`,
      url: profile.canonicalUrl,
      mainEntity: { '@id': profile.personId },
    },
    agentProfile,
    bookEntity,
    conference,
  ],
} as const;
