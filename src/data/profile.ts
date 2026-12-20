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
  role: 'Quant Systems Architect & Founder of QuantJourney',
  rolePhrase: 'quant systems architect and founder of QuantJourney',
  jobTitle: 'Quant Systems Architect and Founder of QuantJourney',
  description:
    'Jakub Połeć (also written Jakub Polec) is a quant systems architect and founder of QuantJourney, working with investment teams on quantitative systems and investment-decision infrastructure.',
  disambiguatingDescription:
    'Founder of QuantJourney and builder of OneBook; quant systems architect working on research, data, portfolio, risk, and AI infrastructure for investment teams.',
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
    coverage: 'Based in Dubai, the team serves the UAE, Saudi Arabia, Qatar and clients worldwide.',
  },
  topics: ['AI consulting', 'AI deployment', 'Enterprise architecture', 'Quantitative engineering', 'Technology leadership'],
  career: {
    oracleTitle: 'Head of Industry and Innovation, Director, ECEMEA',
    startups: 'three award-winning startups',
    microsoftAwards: 'two global marketing innovation awards at Microsoft',
  },
  urls: {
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
      href: 'https://twitter.com/jakubpolec',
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

export const book = {
  url: projectUrl('quant-interviews'),
  stats: '194 questions, 1,595 pages',
};

export const profileLinksMarkdown = profile.socialProfiles
  .map((socialProfile) => `- [${socialProfile.label}](${socialProfile.href})`)
  .join('\n');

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
  worksFor: {
    '@id': profile.organisation.id,
    '@type': 'Organization',
    name: profile.organisation.name,
    url: profile.organisation.url,
  },
  knowsAbout: profile.topics,
  sameAs: [...profile.socialProfiles.map(p => p.href), profile.enterprise.team],
} as const;

export const agentProfile = {
  ...personEntity,
  affiliation: {
    '@type': 'Organization',
    '@id': profile.enterprise.id,
    name: profile.enterprise.name,
    url: profile.enterprise.url,
    founder: { '@id': profile.personId },
  },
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
    personEntity,
  ],
} as const;
