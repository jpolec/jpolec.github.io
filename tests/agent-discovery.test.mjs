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
  assert.equal(agent.advisory.length,3);
  for(const service of agent.advisory){
    const data=graph(read(service.url.slice(site.length)+'index.html'));
    assert.equal(data.provider['@id'],identity);
    assert.equal(data.url,service.url);
  }
});

test('sitemap lists public HTML pages with canonical links and consistent discovery metadata', () => {
  const urls=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  assert.equal(new Set(urls).size,7);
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
