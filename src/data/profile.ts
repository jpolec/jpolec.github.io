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
  personId: 'https://jakubpolec.com/#jakub-polec',
  imageUrl: 'https://jakubpolec.com/jakub-polec-seated.webp',
  role: 'AI deployment for financial services',
  rolePhrase: 'AI deployment consultant for financial services',
  jobTitle: 'AI Deployment Consultant for Financial Services',
  description:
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
  topics: ['AI deployment for financial services', 'AI consulting', 'AI deployment', 'Forward deployed engineering', 'Enterprise architecture', 'Quantitative engineering', 'Technology leadership'],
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
    role: 'AI Architecture Advisor',
    context: 'United States · 2025',
  },
  {
    name: 'Cargo transfers for a global marketplace',
    description: 'I led the machine learning work and designed the AI architecture for cargo transfers in Dubai. The new logistics business handled hundreds of millions of US dollars in transactions each year.',
    outcome: 'Container and vessel utilisation improved by 11.7%.',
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
  }],
  knowsAbout: profile.topics,
  sameAs: [...profile.socialProfiles.map(p => p.href), profile.enterprise.team],
} as const;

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
  ],
} as const;
