import { book, caseStudies, press, profile, projectUrl, summitRole } from './profile';

type Section = {
  heading: string;
  paragraphs: string[];
  entries?: { title: string; text: string; sources?: [label: string, url: string][] }[];
  links?: [label: string, href: string][];
};
type ProfilePage = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: Section[];
};

const pages: ProfilePage[] = [
  {
    slug: 'about',
    title: 'About Jakub Połeć',
    description: 'From physics at CERN to leading technology teams at Microsoft and Oracle, founding Thinking Forward and building QuantJourney.',
    intro: 'I work from Dubai on two questions. Can a team trust the output of an AI system? Can an investment researcher reproduce a decision using only what was known at the time?',
    sections: [
      {
        heading: 'From physics to software',
        paragraphs: [
          'My background in physics took me to the University of Warsaw, the University of Amsterdam and CERN. Physics gave me a habit I still use in design reviews. When someone shows me a result, I ask how they measured it.',
          'Polish publications use my name Jakub Połeć. You’ll also find me listed as Jakub Polec in international conference programmes.',
        ],
        links: [['From CERN to enterprise AI', '/publications/cern-to-enterprise-ai/']],
      },
      {
        heading: '2000–2001 · Microsoft',
        paragraphs: ['At Microsoft, I spoke to Puls Biznesu about database software and to Wprost about the limits of software security guarantees.'],
        links: [['Puls Biznesu · Polish', press.puls], ['Wprost · Polish', press.wprost]],
      },
      {
        heading: '2007–2010 · Peryskop',
        paragraphs: [
          'In 2007, I founded a company working on machine learning and natural language processing. Our product, Peryskop, helped shoppers compare products by analysing what people wrote in reviews.',
          'In 2009, Dziennik Internautów reported on our use of semantic analysis. A year later, I explained how our software generated product descriptions. Peryskop won recognition at both Mini Seedcamp Prague and the Aulery awards in 2010.',
        ],
        links: [['Peryskop interview · Polish', press.interview], ['Seedcamp winners', press.seedcamp]],
      },
      {
        heading: '2017–2019 · Oracle',
        paragraphs: [
          'In 2017, the Smart Cities conference in New Delhi listed me as an Oracle speaker. In 2018, Bank Muscat announced me as a speaker on technology in banking.',
          'In 2019, the New Age Banking Summit listed me as ' + summitRole + '. I worked with customers across the Middle East, Africa and Turkey to design new products and services.',
          'That year, I also co-led a workshop for Pakistan’s Securities and Exchange Commission. We used design thinking to identify problems in the services the regulator provided.',
        ],
        links: [['Summit profile', press.summit], ['Regulator’s release · PDF', press.secp], ['All press, talks and recognition', '/press/']],
      },
      {
        heading: 'The companies I lead',
        paragraphs: [
          'At Thinking Forward, I help teams choose an AI project and decide what would justify a wider rollout. At QuantJourney, I build software for investment research and portfolio management.',
          'My work across five ventures and more than 25 years in technology has combined writing software with building the teams that run it.',
        ],
        links: [['Technology leadership', '/technology-leadership/'], ['Enterprise AI', '/enterprise-ai/'], ['Quantitative finance', '/quantitative-finance/']],
      },
      {
        heading: 'Teaching and writing',
        paragraphs: [
          'I teach engineers how to work alongside client teams at FDE Gulf. My two-volume book Quant Interviews covers quantitative finance through questions, derivations and code in Python, C++ and SQL.',
        ],
        links: [['Quant Interviews', book.url], ['FDE Gulf', profile.urls.fdeGulf], ['My essays', '/publications/'], ['Open-source tools', '/open-source/']],
      },
    ],
  },
  {
    slug: 'press',
    title: 'Press, Talks & Recognition',
    description: 'Interviews, talks and awards tracing Jakub Połeć (Jakub Polec) from Microsoft and Peryskop through Oracle to QuantJourney.',
    intro: 'I’m Jakub Połeć, also listed as Jakub Polec. These interviews, conference programmes and award announcements document my work in technology and finance since 2000.',
    sections: [
      {
        heading: 'AI and entrepreneurship',
        paragraphs: [],
        entries: [
          { title: '2010 · How Peryskop wrote product descriptions', text: 'I explained how we used natural language processing to turn consumer reviews into product descriptions and help shoppers search in their own words.', sources: [['Dziennik Internautów interview · Polish', press.interview]] },
          { title: '2010 · Mini Seedcamp Prague', text: 'Peryskop, the company I founded, was one of five winners selected by popular vote in Prague.', sources: [['Seedcamp announcement', press.seedcamp]] },
          { title: '2010 · Aulery awards', text: 'Aula Polska recognised Peryskop in its annual startup awards.' },
          { title: '2010 · Group buying in Poland', text: 'Forsal quoted me as the founder of Peryskop on why shoppers were turning to group discounts.', sources: [['Forsal · Polish', press.forsal]] },
          { title: '2009 · Searching product reviews', text: 'Dziennik Internautów tested how Peryskop interpreted questions about products and reported where the search still fell short.', sources: [['Dziennik Internautów review · Polish', press.launch]] },
        ],
      },
      {
        heading: 'Enterprise technology and banking',
        paragraphs: [],
        entries: [
          { title: '2019 · Securities and Exchange Commission of Pakistan', text: 'As part of Oracle Dubai, I co-led a workshop on digital transformation for Pakistan’s capital markets regulator.', sources: [['SECP press release · PDF', press.secp]] },
          { title: '2019 · New Age Banking Summit, Oman', text: 'The organisers described my work with large customers as ' + summitRole + '.', sources: [['Speaker profile', press.summit]] },
          { title: '2018 · Bank Muscat Technology Evolution', text: 'The conference announcement listed me as Digital Innovation Director for Oracle in the Middle East, Africa and Turkey.', sources: [['Oman Observer', press.muscat]] },
          { title: '2017 · Smart Cities Expo, New Delhi', text: 'Star of Mysore listed me on the programme as Oracle’s digital transformation programme manager for the Middle East and Africa.', sources: [['Star of Mysore', press.delhi]] },
          { title: '2001 · Software security', text: 'I spoke on behalf of Microsoft about what a software supplier can guarantee when it comes to security.', sources: [['Wprost · Polish', press.wprost]] },
          { title: '2000 · Database software', text: 'Puls Biznesu quoted me at Microsoft on the release of database software and how it would be sold.', sources: [['Puls Biznesu · Polish', press.puls]] },
        ],
      },
      {
        heading: 'Quantitative finance',
        paragraphs: [],
        entries: [
          {
            title: '2026 · Investor EQD Abu Dhabi — AI infrastructure for institutional investing',
            text: 'Representing QuantJourney as Founder, CIO and CTO, I joined Thomas Schmelzer and Golam Sakline for a panel on AI infrastructure in institutional investment management. The conference brought together sovereign wealth funds, asset managers, family offices and quantitative investment professionals.',
            sources: [['Official speaker profile', press.eqdSpeaker], ['Investor EQD programme', press.eqd]],
          },
          { title: '2025 · Quants Worth Following', text: 'I spoke with Christina Qi about moving from particle physics at CERN to systematic investing and building QuantJourney.', sources: [['Databento interview', press.databento]] },
        ],
        links: [['Read my career history', '/about/']],
      },
    ],
  },
  {
    slug: 'enterprise-ai',
    title: 'Enterprise AI deployment',
    description: 'Jakub Połeć advises teams on AI investment, enterprise architecture, pilot evaluation and the move from a working prototype to production.',
    intro: 'As an enterprise AI deployment consultant, I start with a decision someone has to make. I ask to see a completed case, the evidence behind it and the work it took to correct mistakes.',
    sections: [
      {
        heading: 'Which project deserves funding?',
        paragraphs: [
          'Compare the cost of the current process with the cost of handling the same work through the proposed system. Include review time, retries and corrections. A faster first draft can still leave the team with more work.',
          'For fraud detection, I would examine fraud losses alongside legitimate payments blocked in error. Agree on both measures before selecting a model.',
        ],
        links: [['How I review an AI investment', '/publications/before-spending-1m-on-ai/'], ['Consulting services', '/consulting/']],
      },
      {
        heading: 'AI architecture for financial services',
        paragraphs: [
          'I trace a request from the source record to the final decision. Which version of the record was current? Who could read it? Which actions required human approval? The answers determine where the software needs access controls and where it must keep evidence.',
          'An AI due diligence consultant should be able to trace a vendor’s claim through the same steps. For an investment platform, I also examine data rights, model validation and the cost of maintaining the system.',
        ],
        links: [['Technology due diligence', '/services/technology-due-diligence/'], ['AI agent engineering', '/ai-agent-engineering/']],
      },
      {
        heading: 'Before the first live case',
        paragraphs: [
          'I ask the operations team to show how it would detect an incorrect result, withdraw it and resume the original process. The deployment plan should identify who can make each decision and what they need to see.',
        ],
        links: [['Why pilots stall', '/publications/ai-deployment/'], ['Case studies', '/case-studies/'], ['AI consulting in Dubai', '/ai-consulting-dubai/']],
      },
    ],
  },
  {
    slug: 'ai-agent-engineering',
    title: 'AI agent engineering',
    description: 'How Jakub Połeć designs AI agent permissions, evaluates tool use and tests reliability for financial and enterprise workflows.',
    intro: 'An agent can give an accurate answer after opening a record it had no right to see. I review the actions that produced the answer as carefully as the answer itself.',
    sections: [
      {
        heading: 'What may the agent do?',
        paragraphs: [
          'When I work as an AI agent architecture consultant, I separate three decisions. What information may enter the conversation? What may the agent retrieve? What may it change?',
          'For an investment briefing, the analyst may need prices, positions and recent filings. Preparing the briefing does not require permission to place orders. I keep those permissions separate at the tool boundary.',
        ],
        links: [['Building agents for financial institutions', '/publications/ai-agents-financial-institutions/'], ['What an AI agent can see', '/publications/agent-loop/']],
      },
      {
        heading: 'My AI agent evaluation framework',
        paragraphs: [
          'Start with two cases that differ only in the owner of the record. Check that the agent can complete the authorised request and refuses the other one without disclosing whether the record exists.',
          'Then check the tool history for duplicate calls and unintended changes. Score the final answer separately. A reviewer should be able to follow each important claim back to the record the agent actually saw.',
        ],
        links: [['Evaluation before production', '/publications/evaluate-ai-agents/'], ['Reliability over twenty steps', '/publications/agent-reliability/']],
      },
      {
        heading: 'When a step fails',
        paragraphs: [
          'A timeout can leave the result of an action unknown. Before repeating the action, the system must check whether it already took effect. Where the evidence is incomplete, the operator needs a clear way to take over.',
        ],
        links: [['Multi-agent financial systems', '/publications/multi-agent-financial-systems/'], ['Enterprise AI deployment', '/enterprise-ai/']],
      },
    ],
  },
  {
    slug: 'quantitative-finance',
    title: 'Quantitative finance',
    description: 'Quantitative investment infrastructure, independent backtest reviews and investment technology assessments by Jakub Połeć.',
    intro: 'Choose a position from a past portfolio. Can the team reconstruct the signal, the order, the fill and the resulting cash balance using the records available that day?',
    sections: [
      {
        heading: 'Quantitative investment infrastructure',
        paragraphs: [
          'For a fund, I map how market data reaches research, how a signal becomes a target position and how execution reports return to the portfolio. When records disagree, I want to know which system can correct them.',
          'A hedge fund technology consultant should be able to explain that sequence to researchers and operations staff using the same trade. At QuantJourney, I work on the software behind these decisions.',
        ],
        links: [['Investment systems architecture', '/services/systems-architecture/'], ['OneBook', projectUrl('onebook')]],
      },
      {
        heading: 'Backtesting audit services',
        paragraphs: [
          'I check when the strategy could first have seen each input. A revised figure can make an old trading decision look much better in a replay. I then examine the number of strategies tried, the assumed execution price and the cost of trading at the intended size.',
          'The review identifies which conclusions survive those checks and which need another experiment.',
        ],
        links: [['Strategy and backtest review', '/services/strategy-review/'], ['Open-source tools', '/open-source/']],
      },
      {
        heading: 'Before investing in a platform',
        paragraphs: [
          'I examine whether another engineer can reproduce a result, whether the firm can keep using its data and where a key process depends on one person. These questions help a buyer estimate the work that follows a transaction.',
        ],
        links: [['Technology due diligence', '/services/technology-due-diligence/'], ['Investment research case study', '/case-studies/'], ['Research videos', '/video/']],
      },
    ],
  },
  {
    slug: 'technology-leadership',
    title: 'Technology leadership',
    description: 'How Jakub Połeć approaches engineering leadership, platform decisions and the handover from a project team to operations.',
    intro: 'Across five ventures and senior roles at Microsoft and Oracle, I have worked on both sides of a technology decision. I have had to justify the investment and help engineers deliver it.',
    sections: [
      {
        heading: 'Build, buy or reuse',
        paragraphs: [
          'I start with what the team already operates. If an existing platform can do the work, I ask the engineers to show where it falls short before we fund a replacement.',
          'For a new component, I compare the cost of integration, the right to use the data and the effort required to change suppliers. I also ask which part of the design gives the business a reason to own the code.',
        ],
        links: [['Enterprise AI architecture', '/publications/enterprise-ai-architecture/'], ['Technology due diligence', '/services/technology-due-diligence/']],
      },
      {
        heading: 'Who can stop a release?',
        paragraphs: [
          'Before a pilot starts, I want the business owner and engineering lead to agree on a failure that would stop the release. They should be able to recognise it in the same records and agree on who can restart the process.',
        ],
        links: [['Review an AI investment', '/enterprise-ai/']],
      },
      {
        heading: 'The handover',
        paragraphs: [
          'One useful test is to let the receiving team handle an exception while the project engineers observe. If someone has to call the original developer to interpret a log, the handover still needs work.',
        ],
        links: [['Forward deployed engineering', '/publications/forward-deployed-engineers/'], ['My background', '/about/']],
      },
    ],
  },
  {
    slug: 'ai-consulting-dubai',
    title: 'AI consulting in Dubai',
    description: 'Jakub Połeć is an AI consultant based in Dubai. He works with teams in the UAE, Saudi Arabia, Qatar, Europe and worldwide through Thinking Forward.',
    intro: 'I lead Thinking Forward from Dubai. I help teams choose a process for an AI pilot, test it with the people who do the work and decide whether to deploy it.',
    sections: [
      {
        heading: 'A first working session',
        paragraphs: [
          'If you are looking for an AI consultant in Dubai, bring a routine case and one that needed a correction. With the people who handled them, I trace which records they used, who approved the result and how much work the correction required.',
        ],
        links: [['AI strategy and deployment', '/enterprise-ai/'], ['Thinking Forward', profile.enterprise.url]],
      },
      {
        heading: 'Arabic and English in one workflow',
        paragraphs: [
          'For a bilingual document process, I would test the same company name in Arabic and English alongside the registration identifier. The team should compare the source, the preview and the saved record. If the identifier disagrees, the operator needs a way to resolve it.',
          'When a second office adopts the software, I check the local review process again. The same product can have different owners and approval steps in Dubai and Riyadh.',
        ],
        links: [['Regional deployment tests', '/publications/ai-deployment-dubai-saudi-arabia/']],
      },
      {
        heading: 'Working alongside the client team',
        paragraphs: [
          'A forward deployed engineering consultant works directly with operators to find where a design breaks down in daily use. I teach this approach at FDE Gulf. The goal is for the local team to run the process and handle exceptions independently.',
        ],
        links: [['UAE software delivery project', profile.enterprise.project], ['Dubai logistics case study', '/case-studies/'], ['FDE Gulf', profile.urls.fdeGulf]],
      },
    ],
  },
  {
    slug: 'case-studies',
    title: 'Case studies',
    description: 'Jakub Połeć describes two AI projects, a US investment research platform and a cargo transfer system in Dubai, with their reported results.',
    intro: 'The investment fund measured time. The logistics business measured how much of its transport capacity it used. These are my accounts of the two projects. Both clients remain anonymous.',
    sections: [...caseStudies.map((study): Section => ({
      heading: study.name,
      paragraphs: [
        study.context + ' · ' + study.role,
        study.description,
        study.outcome,
        study.resultContext,
        study.reviewQuestion,
      ],
    })), {
      heading: 'How to compare the results',
      paragraphs: [
        'The two percentages answer different questions. For an investment team, the useful unit is a completed analysis. For a logistics team, the available capacity matters. I would agree on that unit with the team before estimating the value of a new project.',
      ],
      links: [['Investment systems architecture', '/services/systems-architecture/'], ['AI consulting in Dubai', '/ai-consulting-dubai/']],
    }],
  },
  {
    slug: 'open-source',
    title: 'Open-source research tools',
    description: 'Explore the QuantJourney Backtester, Python research examples and open-source AI tools from Jakub Połeć and Thinking Forward.',
    intro: 'When I share a research result, I want another engineer to be able to challenge it. The first step is to make the code and assumptions easy to inspect.',
    sections: [
      {
        heading: 'QuantJourney Backtester',
        paragraphs: [
          'The open-source Python engine lets you follow a strategy from signals and target weights to orders and simulated fills. You can inspect transaction costs, individual trades and drawdowns alongside the return series.',
          'To explore the engine, run the same strategy twice with different trading cost assumptions. Compare the trades that account for the difference. This makes the effect of turnover easier to see than a single performance figure.',
        ],
        links: [['Backtester', projectUrl('backtester')], ['Python video walkthroughs', '/video/'], ['Strategy review', '/services/strategy-review/']],
      },
      {
        heading: 'AI engineering tools',
        paragraphs: [
          'Thinking Forward publishes open-source tools on GitHub. For an agent project, I start by checking which records a tool can read and which actions it can take. Then I test what happens when access is denied.',
        ],
        links: [['Thinking Forward on GitHub', profile.enterprise.tools], ['AI agent engineering', '/ai-agent-engineering/']],
      },
      {
        heading: 'More code and research',
        paragraphs: [
          'My GitHub profile collects public repositories. The video catalogue includes older framework tutorials. For installation and supported features, use the documentation for the version you are running.',
        ],
        links: [['My GitHub profile', profile.socialProfiles.find(p => p.label === 'GitHub')!.href], ['Quantitative finance', '/quantitative-finance/']],
      },
    ],
  },
];

export const profilePages = pages.map(page => ({
  ...page, url: profile.canonicalUrl + page.slug + '/',
}));
