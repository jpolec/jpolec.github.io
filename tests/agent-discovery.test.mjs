import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../dist/'+path, import.meta.url), 'utf8');
const site = 'https://jakubpolec.com/';
const identity = site + '#jakub-polec';
const graph = page => JSON.parse(page.match(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1]);

test('discovery files identify the same person, companies and source pages', () => {
  const agent = JSON.parse(read('agents/profile.json'));
  assert.equal(agent.person['@id'],identity);
  assert.equal(agent.person.name,'Jakub Połeć');
  assert.equal(agent.person.alternateName,'Jakub Polec');
  assert.equal(agent.person.worksFor.name,'QuantJourney');
  assert.equal(agent.person.affiliation.name,'Thinking Forward');
  assert.equal(graph(read('agents/index.html')).about['@id'],identity);
  assert.equal(graph(read('index.html'))['@graph'][0].mainEntity['@id'],identity);
  for(const file of ['llms.txt','llms-full.txt','agents/index.html']){
    const text=read(file);
    assert.ok(text.includes(agent.enterpriseAI.deployment));
    assert.ok(text.includes(agent.enterpriseAI.consulting));
    assert.ok(text.includes(site+'agents/profile.json'));
    assert.ok(!text.includes('#what-i-build'));
  }
  for(const id of ['projects','published-title','work-with-me']) assert.ok(read('index.html').includes('id="'+id+'"'));
  assert.equal(agent.advisory.length,5);
  const dedicated=agent.advisory.filter(s=>s.url!==agent.sources.consulting);
  assert.equal(dedicated.length,3);
  for(const service of dedicated){
    const data=graph(read(service.url.slice(site.length)+'index.html'));
    assert.equal(data.provider['@id'],identity);
    assert.equal(data.url,service.url);
  }
});

test('sitemap lists public HTML pages with canonical links and consistent discovery metadata', () => {
  const urls=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  assert.equal(new Set(urls).size,24);
  assert.equal(urls.length,24);
  assert.ok(urls.includes(site+'agents/'));
  assert.ok(read('robots.txt').includes('Sitemap: '+site+'sitemap.xml'));
  for(const url of urls){
    assert.ok(url.startsWith(site));
    const page=read(url.slice(site.length)+'index.html');
    assert.ok(page.includes('rel="canonical" href="'+url+'"'),url);
    assert.ok(page.includes(site+'agents/profile.json'));
    assert.doesNotMatch(page,/content="noindex/);
    assert.equal(page.match(/name="robots"/g)?.length,1,url);
  }
  for(const path of ['_v15/','_v4/strategy-review/','private/','admin/']){
    assert.ok(!urls.includes(site+path));
    assert.match(read(path+'index.html'),/content="noindex/);
  }
});

test('homepage previews the newest essays and links to the full consulting comparison', () => {
  const {publications, advisory, sources}=JSON.parse(read('agents/profile.json'));
  const home=read('index.html');
  const consulting=read('consulting/index.html');
  assert.equal(sources.consulting,site+'consulting/');
  assert.equal((home.match(/href="\/publications\/[^"]+\/"/g) || []).length,4);
  for (const essay of publications.slice(0,4))
    assert.ok(home.includes('href="'+new URL(essay.url).pathname+'"'));
  assert.match(home,/href="\/consulting\/"/);
  assert.doesNotMatch(home,/class="service-row"/);
  assert.equal((consulting.match(/class="service-row"/g) || []).length,5);
  assert.deepEqual(advisory.slice(0,2).map(s=>s.name),[
    'AI Strategy & Investment Review', 'Enterprise AI Architecture & Deployment',
  ]);
  assert.deepEqual(graph(consulting).itemListElement.map(s=>s.name),advisory.map(s=>s.name));
  const headings=[...consulting.matchAll(/<h2[^>]*>([^<]+)<\/h2>/g)].map(m=>m[1].replaceAll('&amp;', '&'));
  assert.deepEqual(headings.map(h=>h.trim()),advisory.map(s=>s.name));
  for (const service of advisory.slice(0,2)) assert.equal(service.url,sources.consulting);
  for (const service of advisory.slice(2)) {
    const path=new URL(service.url).pathname;
    assert.ok(consulting.includes(service.name));
    assert.ok(!consulting.includes('href="'+path+'"'));
    assert.ok(read(path.slice(1)+'index.html').includes('href="/consulting/"'));
  }
  assert.doesNotMatch(consulting, /full scope|\$[0-9]|\bfees?\b|calendly/i);
  assert.equal((consulting.match(/href="mailto:/g) || []).length,1);
  assert.doesNotMatch(home,/Compare services, timing and fees/);
  for (const file of ['sitemap.xml','llms.txt','llms-full.txt'])
    assert.ok(read(file).includes(sources.consulting));
});

test('financial AI profile, public examples and fee-free services stay consistent', () => {
  const agent=JSON.parse(read('agents/profile.json'));
  const home=read('index.html');
  assert.match(agent.person.jobTitle,/AI Deployment Consultant for Financial Services/);
  assert.equal(graph(home)['@graph'][1].description,agent.person.description);
  assert.equal(agent.caseStudies.length,2);
  assert.equal(agent.sources.fdeGulf,'https://fdegulf.dev/');
  for (const file of ['index.html','agents/index.html','llms.txt','llms-full.txt']) {
    const text=read(file);
    assert.ok(text.includes(agent.sources.fdeGulf));
    assert.match(text,/25\+/);
    assert.match(text,/five ventures/i);
    assert.match(text,/factor investing/i);
    assert.match(text,/cargo transfers/i);
    assert.ok(text.includes('45%'));
    assert.ok(text.includes('11.7%'));
    assert.ok(text.includes('500 people'));
    assert.ok(text.includes('11 January 2027'));
    assert.ok(text.includes('25 seats'));
  }
  assert.match(home,/Discuss an AI project/);
  assert.doesNotMatch(home,/Customer count reported by the founder|>Investment technology</);
  assert.match(home,/Training &amp; talent pipeline/);
  assert.match(home,/RoTE/);
  assert.ok(agent.person.description.includes('Europe'));
  assert.equal(agent.training.length,3);
  assert.doesNotMatch(read('consulting/index.html'),/By agreement/);
  for (const study of agent.caseStudies) assert.ok(read('consulting/index.html').includes(study.outcome));
  for (const tag of ['og:image','twitter:image']) {
    const image=home.match(new RegExp(tag+'" content="([^"]+)"'))[1];
    assert.equal(new URL(image).pathname,'/og-ai-deployment.png');
    assert.ok(readFileSync(new URL('../dist/og-ai-deployment.png',import.meta.url)).length>0);
    assert.ok(new URL(image).searchParams.get('v'));
  }
  for (const service of agent.advisory) {
    const page=read(service.url.slice(site.length)+'index.html');
    assert.doesNotMatch(page,/\$(7,500|18,000|15,000)/);
  }
  for(const entry of graph(read('consulting/index.html')).itemListElement)
    assert.equal(entry.item.provider['@id'],identity);
  assert.match(read('robots.txt'),/search=yes, ai-input=yes, ai-train=yes/);
});

test('all essays identify the author and appear in every public index', () => {
  const {publications}=JSON.parse(read('agents/profile.json'));
  assert.equal(new Set(publications.map(p=>p.url)).size,15);
  for(const item of publications){
    const html=read(item.url.slice(site.length)+'index.html');
    const data=graph(html);
    assert.equal(data['@type'],'Article');
    assert.equal(data.author['@id'],identity);
    assert.equal(data.headline,item.title);
    assert.equal(data.url,item.url);
    assert.ok(html.includes(item.edition+' edition'));
    if (item.url.endsWith('/cern-to-enterprise-ai/')) {
      const agent = JSON.parse(read('agents/profile.json'));
      const links = new Map([...html.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(m=>[m[2],m[1]]));
      assert.equal(links.get('Thinking Forward'),agent.enterpriseAI.url);
      assert.equal(links.get('QuantJourney'),agent.person.worksFor.url);
    }
    assert.ok(html.includes('G-T0TQ8M1WQ6'));
    assert.ok(read('publications/index.html').includes('href="'+new URL(item.url).pathname+'"'));
    for (const file of ['sitemap.xml','llms.txt','llms-full.txt'])
      assert.ok(read(file).includes(item.url),file);
  }
  assert.ok(read('private/index.html').includes('https://thinkingforward.ai/private/marketing'));
});
