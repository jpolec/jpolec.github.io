import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const read = path => readFileSync(new URL('../dist/'+path, import.meta.url), 'utf8');
const site = 'https://jakubpolec.com/';
const identity = site + '#person';
const graph = page => JSON.parse(page.match(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1]);

test('discovery files identify the same person, companies and source pages', () => {
  const agent = JSON.parse(read('agents/profile.json'));
  assert.equal(agent.person['@id'],identity);
  assert.equal(agent.person.name,'Jakub Połeć');
  assert.equal(agent.person.alternateName,'Jakub Polec');
  assert.deepEqual(agent.person.worksFor.map(org=>org.name),['Thinking Forward','QuantJourney']);
  assert.equal(agent.person.worksFor[0]['@id'],agent.enterpriseAI.id);
  assert.equal(agent.person.worksFor[0].founder['@id'],identity);
  assert.deepEqual(graph(read('index.html'))['@graph'][1].worksFor,agent.person.worksFor);
  assert.deepEqual(graph(read('agents/index.html')).about.worksFor,agent.person.worksFor);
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
  const dedicated=agent.advisory.filter(s=>s.url!==agent.sources.consulting);
  assert.equal(dedicated.length,1);
  assert.equal(dedicated[0].url,site+'services/strategy-review/');
  const pages=[...read('sitemap.xml').matchAll(/<loc>([^<]+\/services\/[^<]+)<\/loc>/g)].map(m=>m[1]);
  assert.equal(pages.length,3);
  for(const url of pages){
    const page=read(url.slice(site.length)+'index.html');
    assert.doesNotMatch(page,/>Timing<|\d+[-–]\d+ weeks|scope and timing|\$(7,500|18,000|15,000)/i);
    assert.ok(page.includes('href="/consulting/"'));
    const data=graph(page);
    assert.equal(data.provider['@id'],identity);
    assert.equal(data.url,url);
  }
});

test('mobile portrait keeps its intrinsic height at all phone breakpoints', () => {
  const source=readFileSync(new URL('../src/pages/index.astro',import.meta.url),'utf8');
  const mobile=source.slice(source.indexOf('@media (max-width: 820px)'));
  for (const selector of ['figure','img']) {
    const rules=[...mobile.matchAll(new RegExp('\\.portrait-statement '+selector+'\\s*\\{([^}]*)\\}', 'g'))];
    const heights=rules.flatMap(rule=>[...rule[1].matchAll(/(?:^|;)\s*height:\s*([^;]+)/g)].map(m=>m[1].trim()));
    assert.deepEqual(heights,['auto']);
  }
});

test('social cards identify the profile and keep the search description', () => {
  const home=read('index.html');
  const meta=(key)=>home.match(new RegExp('(?:property|name)="'+key+'" content="([^"]+)"'))[1];
  assert.equal(meta('og:site_name'),'Jakub Połeć');
  assert.equal(meta('og:type'),'profile');
  assert.equal(home.match(/property="og:type"/g).length,1);
  assert.match(read('consulting/index.html'),/property="og:type" content="website"/);
  assert.equal(meta('description'),JSON.parse(read('agents/profile.json')).person.description);
  assert.ok(meta('og:description').length<=125);
  assert.match(meta('og:description'),/AI deployment/);
  assert.equal(meta('twitter:description'),meta('description'));
  assert.equal(meta('twitter:card'),'summary_large_image');
  assert.equal(meta('og:image'),meta('twitter:image'));
  assert.equal(meta('twitter:image:alt'),meta('og:image:alt'));
  const image = new URL(meta('og:image'));
  const portrait = new URL(home.match(/<img[^>]+src="([^"]*jakub-polec-seated\.webp[^"]*)"/)[1],site);
  for (const asset of [image,portrait]) {
    assert.equal(asset.origin,new URL(site).origin);
    const bytes=readFileSync(new URL('../dist'+asset.pathname,import.meta.url));
    assert.equal(asset.searchParams.get('v'),createHash('sha256').update(bytes).digest('hex').slice(0,12));
    if (asset === image) {
      assert.equal(bytes.subarray(1,4).toString(),'PNG');
      assert.equal(bytes.readUInt32BE(16),1200);
      assert.equal(bytes.readUInt32BE(20),630);
      assert.equal(meta('og:image:width'),'1200');
      assert.equal(meta('og:image:height'),'630');
    }
  }
});

test('sitemap lists public HTML pages with canonical links and consistent discovery metadata', () => {
  const urls=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
  assert.equal(new Set(urls).size,35);
  assert.equal(urls.length,35);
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
  const featured = '/research/building-an-ai-startup-in-2007/';
  assert.doesNotMatch(home, /Featured Article|featured-title/);
  assert.ok(!home.includes('href="'+featured+'"'));
  assert.ok(read('press/index.html').includes('href="'+featured+'"'));
  const story = read(featured.slice(1)+'index.html');
  assert.match(story, /We subsequently sold Peryskop. The new owner discontinued the public service/);
  assert.equal(graph(story).about.founder['@id'],identity);
  assert.equal(graph(story).citation.length,3);
  assert.doesNotMatch(story, /antyweb|technofobia|Kurasiński/i);
  for (const citation of graph(story).citation) assert.ok(story.includes('href="'+citation+'"'));
  for (const essay of publications.filter(p => !p.url.endsWith(featured)).slice(0,4))
    assert.ok(home.includes('href="'+new URL(essay.url).pathname+'"'));
  assert.match(home,/href="\/consulting\/"/);
  assert.doesNotMatch(home,/class="service-row"/);
  assert.equal((consulting.match(/class="service-row"/g) || []).length,3);
  assert.equal((consulting.match(/class="engagement"/g) || []).length,2);
  assert.match(consulting,/Recent engagements[\s\S]+How I can help/);
  assert.match(consulting,/Discuss an AI project/);
  assert.ok(consulting.includes('href="https://thinkingforward.ai/#industries"'));
  assert.doesNotMatch(consulting,/Investment systems architecture|Technology due diligence|>Timing<|Schedule agreed|\d+[-–]\d+ weeks/i);
  assert.deepEqual(advisory.slice(0,2).map(s=>s.name),[
    'AI Strategy & Investment Review', 'Enterprise AI Architecture & Deployment',
  ]);
  assert.deepEqual(graph(consulting).itemListElement.map(s=>s.name),advisory.map(s=>s.name));
  const headings=[...consulting.split("How I can help")[1].matchAll(/<h3[^>]*><a [^>]+>([^<]+)<\/a><\/h3>/g)].map(m=>m[1].replaceAll('&amp;', '&'));
  assert.deepEqual(headings.map(h=>h.trim()),advisory.map(s=>s.name));
  for (const service of advisory.slice(0,2)) assert.equal(service.url,sources.consulting);
  for (const service of advisory.slice(2)) {
    const path=new URL(service.url).pathname;
    assert.ok(consulting.includes(service.name));
    assert.ok(consulting.includes('href="'+path+'"'));
    assert.ok(read(path.slice(1)+'index.html').includes('href="/consulting/"'));
  }
  assert.doesNotMatch(consulting, /full scope|\$[0-9]|\bfees?\b|calendly/i);
  assert.equal((consulting.match(/href="mailto:/g) || []).length,1);
  assert.doesNotMatch(home,/Compare services, timing and fees/);
  for (const file of ['sitemap.xml','llms.txt','llms-full.txt'])
    assert.ok(read(file).includes(sources.consulting));
});

test('enterprise AI profile, public examples and fee-free services stay consistent', () => {
  const agent=JSON.parse(read('agents/profile.json'));
  const home=read('index.html');
  assert.equal(agent.person.jobTitle,'Enterprise AI & Quantitative Engineering Consultant');
  assert.equal(graph(home)['@graph'][1].description,agent.person.description);
  assert.equal(agent.caseStudies.length,2);
  assert.equal(agent.sources.fdeGulf,'https://fdegulf.dev/');
  for (const file of ['index.html','agents/index.html','llms.txt','llms-full.txt']) {
    const text=read(file);
    assert.ok(text.includes(agent.sources.fdeGulf));
    assert.match(text,/25\+/);
    assert.match(text,/five ventures/i);
    assert.ok(text.includes('500 people'));
    assert.doesNotMatch(text,/11 January 2027|25 seats/);
    assert.match(text,/forward deployed engineers/i);
  }
  assert.match(home,/Discuss an AI project/);
  assert.doesNotMatch(home,/Customer count reported by the founder|>Investment technology</);
  assert.match(home,/Selected Research[\s\S]*Trainings &amp; Book[\s\S]*Quant Interviews[\s\S]*Academy[\s\S]*Careers[\s\S]*FDE Gulf/);
  assert.doesNotMatch(home,/Training &amp; talent pipeline/);
  for(const file of ['agents/index.html','llms.txt','llms-full.txt']) assert.doesNotMatch(read(file),/timelines/i);
  assert.match(home,/I build enterprise AI systems and quantitative investment platforms/);
  assert.match(home,/Latest Posts/);
  assert.doesNotMatch(home,/RoTE|View my career history|I work with clients across the Gulf|Case studies|Latest Essays|45%|11\.7%/i);
  const projects = home.split('id="projects"')[1].split('</section>')[0];
  assert.match(projects.split('</article>')[0],/OneBook/);
  assert.doesNotMatch(projects, /Careers/);
  const company = new URL(agent.person.worksFor.find(org => org.name === 'QuantJourney').url);
  const projectIcon = domain => {
    const url = new URL(company);
    url.hostname = domain + '.' + company.hostname;
    const row = projects.split('</article>').find(item => item.includes('href="'+url.href+'"'));
    assert.ok(row, url.href);
    return row.match(/<svg\b.*?<\/svg>/s)[0];
  };
  assert.equal(projectIcon('strategies'), projectIcon('backtester'));
  assert.match(home,/Programme ↗/);
  assert.match(home,/All Posts/);
  assert.equal((home.match(/Read post /g) || []).length,4);
  for (const file of ['consulting/index.html','agents/index.html','llms.txt','llms-full.txt']) {
    const text=read(file);
    assert.match(text,/factor investing/i);
    assert.match(text,/cargo transfers/i);
    assert.ok(text.includes('45%'));
    assert.ok(text.includes('11.7%'));
  }
  for (const study of agent.caseStudies) assert.equal(study.source,agent.sources.consulting);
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
  assert.equal(new Set(publications.map(p=>p.url)).size,16);
  assert.deepEqual(publications.map(p=>p.datePublished), [
    '2026-12','2026-12','2026-12','2026-11','2026-11','2026-10','2026-10','2026-09','2026-09',
    '2026-08','2026-08','2026-07','2026-07','2026-06','2026-05','2026-04',
  ]);
  const modified=new Map([...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(m=>[m[1],m[2]]));
  for (const url of [site+'publications/',...publications.map(p=>p.url)]) {
    assert.match(modified.get(url) || '',/^\d{4}-\d{2}-\d{2}$/,url);
  }
  for(const item of publications){
    const html=read(item.url.slice(site.length)+'index.html');
    const data=graph(html);
    assert.equal(data['@type'],'Article');
    assert.equal(data.author['@id'],identity);
    assert.equal(data.headline,item.title);
    assert.equal(data.datePublished,item.datePublished);
    const [year,month]=item.datePublished.split('-');
    assert.equal(item.edition,'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[Number(month)-1]+' '+year);
    assert.equal(data.url,item.url);
    assert.ok(html.includes(item.edition+' edition'));
    if (item.url.endsWith('/cern-to-enterprise-ai/')) {
      const agent = JSON.parse(read('agents/profile.json'));
      const links = new Map([...html.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(m=>[m[2],m[1]]));
      assert.equal(links.get('Thinking Forward'),agent.enterpriseAI.url);
      assert.equal(links.get('QuantJourney'),agent.person.worksFor.find(org=>org.name==='QuantJourney').url);
    }
    assert.ok(html.includes('G-T0TQ8M1WQ6'));
    assert.ok(read('publications/index.html').includes('href="'+new URL(item.url).pathname+'"'));
    for (const file of ['sitemap.xml','llms.txt','llms-full.txt'])
      assert.ok(read(file).includes(item.url),file);
  }
  assert.ok(read('private/index.html').includes('https://thinkingforward.ai/private/marketing'));
});

test('the profile links the book, conference and videos to the same person', () => {
  const home = read('index.html');
  assert.match(home, /<title>Jakub Polec \| Enterprise AI &amp; Quantitative Engineering<\/title>/);
  assert.deepEqual([...home.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/g)].map(m => m[1]), ['Jakub Połeć']);
  const entities = graph(home)['@graph'];
  const agent = JSON.parse(read('agents/profile.json'));
  assert.equal(entities.find(e => e['@type'] === 'Person')['@id'], identity);
  assert.equal(graph(read('video/index.html'))['@graph'].find(e => e['@type'] === 'Person')['@id'], identity);
  assert.deepEqual(entities.find(e => e['@type'] === 'Book'), agent.book);
  assert.equal(agent.book.author['@id'], identity);
  assert.equal(agent.book.publisher['@id'], agent.person.worksFor[1]['@id']);
  assert.ok(home.includes('href="'+agent.book.url+'"'));
  assert.deepEqual(entities.find(e => e['@type'] === 'Event'), agent.event);
  assert.equal(agent.event.performer['@id'], identity);
  for (const date of [agent.event.startDate,agent.event.endDate]) assert.ok(home.includes('datetime="'+date+'"'));
});

test('ten profile pages are reachable from the homepage and connect to all service details', () => {
  const slugs = ['about','pl/biografia','press','enterprise-ai','ai-agent-engineering','quantitative-finance',
    'technology-leadership','ai-consulting-dubai','case-studies','open-source'];
  const agent = JSON.parse(read('agents/profile.json'));
  assert.deepEqual(agent.pages.map(p => p.url).sort(), slugs.map(s => site+s+'/').sort());
  assert.doesNotMatch(read('_redirects'), /^\/about(?:\/\*?)?\s/m);
  const routes = new Set([...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]));
  const reachable = new Set([site]);
  for (const url of reachable) {
    const page = read(url.slice(site.length)+'index.html');
    for (const [,path] of page.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)) {
      const target = new URL(path,site);
      target.hash = '';
      if (routes.has(target.href)) reachable.add(target.href);
      else if (slugs.includes(new URL(url).pathname.split('/')[1])) assert.fail(url+' links to '+path);
    }
  }
  for (const url of routes) if (url.startsWith(site+'services/')) assert.ok(reachable.has(url),url);
  for (const {url,description} of agent.pages) {
    assert.ok(reachable.has(url),url);
    const html = read(url.slice(site.length)+'index.html');
    assert.equal(graph(html).author['@id'],identity);
    assert.equal(graph(html).description,description);
    assert.equal(html.match(/<h1\b/g)?.length,1);
    for(const file of ['llms.txt','llms-full.txt']) assert.ok(read(file).includes(url),url);
  }
  for (const study of agent.caseStudies) assert.ok(read('case-studies/index.html').includes(study.outcome));
});

test('press sources support the biography and distinguish company awards', () => {
  assert.match(read('index.html').match(/<nav\b.*?<\/nav>/s)[0], /href="\/press\/"[^>]*>Press<\/a>/);
  const page = read('press/index.html');
  const person = graph(read('about/index.html')).mainEntity;
  assert.equal(graph(page).about['@id'], identity);
  assert.match(page, /Founder, CIO and CTO.*Thomas Schmelzer and Golam Sakline/);
  assert.match(page, /sovereign wealth funds, asset managers, family offices/);
  for (const url of ['https://eqderivatives.com/speaker/jakub-polec', 'https://eqderivatives.com/event/investor-eqd-abu-dhabi-2026']) {
    assert.ok(graph(page).citation.includes(url));
    assert.ok(page.includes('href="'+url+'"'));
  }
  for (const file of ['index.html','about/index.html','press/index.html','agents/profile.json'])
    assert.doesNotMatch(read(file), /antyweb|technofobia|Kurasiński/i);
  const company = person.alumniOf.find(org => org.name === 'Peryskop');
  assert.equal(company.founder['@id'], identity);
  assert.deepEqual(company.award, ['Mini Seedcamp Prague 2010', 'Aulery 2010']);
  assert.equal(person.award, undefined);
  for (const {url} of [...person.subjectOf, ...company.subjectOf]) {
    assert.ok(graph(page).citation.includes(url));
    assert.ok(page.includes('href="'+url+'"'));
  }
  for (const file of ['index.html','about/index.html','consulting/index.html'])
    assert.ok(read(file).includes('href="/press/"'));
});

test('both biographies identify one person and reference both languages', () => {
  for (const [lang, path] of [['pl','pl/biografia/'], ['en','about/']]) {
    const html = read(path+'index.html');
    const data = graph(html);
    assert.ok(html.includes('<html lang="'+lang+'"'));
    assert.ok(html.includes('rel="canonical" href="'+site+path+'"'));
    assert.ok(html.includes('rel="alternate" hreflang="en" href="'+site+'about/"'));
    assert.ok(html.includes('rel="alternate" hreflang="pl" href="'+site+'pl/biografia/"'));
    assert.equal(data['@type'], 'ProfilePage');
    assert.equal(data.inLanguage, lang);
    assert.equal(data.mainEntity['@id'], identity);
    assert.equal(data.mainEntity.name, 'Jakub Połeć');
    assert.equal(data.mainEntity.alternateName, 'Jakub Polec');
    assert.equal(data.mainEntity.url, site);
    assert.equal(html.match(/<h2\b/g)?.length, 10);
    for (const url of graph(read('press/index.html')).citation) assert.ok(html.includes(url), url);
  }
  for (const path of ['', 'about/', 'press/', 'publications/', 'enterprise-ai/', 'quantitative-finance/'])
    assert.ok(read(path+'index.html').includes('href="/pl/biografia/"'), path);
});
