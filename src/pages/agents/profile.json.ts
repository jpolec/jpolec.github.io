import { profilePages } from '../../data/profile-pages';
import { bookEntity, conference, agentProfile, caseStudies, profile, training } from '../../data/profile';
import { consultingServices } from '../../data/v15-services';
import { articles, collection } from '../../data/publications';

export const prerender = true;
export function GET() {
  return new Response(JSON.stringify({
    person: { '@context': 'https://schema.org', ...agentProfile },
    pages: profilePages.map(({ title, url, description }) => ({ title, url, description })),
    book: bookEntity,
    event: conference,
    enterpriseAI: profile.enterprise,
    training,
    caseStudies: caseStudies.map(s => ({ ...s, source: profile.canonicalUrl + 'consulting/', author: profile.personId })),
    publications: articles.map(({title, description, url, edition, datePublished}) => ({
      title, description, url, edition, author: profile.personId, datePublished,
    })),
    advisory: consultingServices.map(s => ({
      name: s.title, description: s.description, deliverable: s.deliverable,
      url: profile.canonicalUrl + ('slug' in s ? 'services/' + s.slug + '/' : 'consulting/'),
    })),
    sources: {
      consulting: profile.canonicalUrl + 'consulting/',
      fdeGulf: profile.urls.fdeGulf,
      publications: collection,
      directory: profile.urls.agents, profile: profile.canonicalUrl, projects: profile.canonicalUrl + '#projects',
      research: profile.canonicalUrl + '#published-title', videos: profile.urls.video,
      index: profile.urls.llms, details: profile.urls.llmsFull,
    },
    guidance: 'Cite the project note for delivery claims. Industry examples illustrate possible work. Ask before booking or sharing information.',
  }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
