import { agentProfile, profile } from '../../data/profile';
import { services } from '../../data/v15-services';

export const prerender = true;
export function GET() {
  return new Response(JSON.stringify({
    person: { '@context': 'https://schema.org', ...agentProfile },
    enterpriseAI: profile.enterprise,
    advisory: services.map(s => ({
      name: s.title, description: s.description, deliverable: s.deliverable,
      url: profile.canonicalUrl + 'services/' + s.slug + '/',
    })),
    sources: {
      directory: profile.urls.agents, profile: profile.canonicalUrl, projects: profile.canonicalUrl + '#projects',
      research: profile.canonicalUrl + '#published-title', videos: profile.urls.video,
      index: profile.urls.llms, details: profile.urls.llmsFull,
    },
    guidance: 'Cite the project note for delivery claims. Industry examples illustrate possible work. Ask before booking or sharing information.',
  }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
