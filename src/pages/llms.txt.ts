import { profilePages } from '../data/profile-pages';
import { book, caseStudies, profile, profileLinksMarkdown, training } from '../data/profile';
import { articles, collection } from '../data/publications';

export const prerender = true;

export function GET() {
const body = `# ${profile.name} (${profile.asciiName}) — Enterprise AI and quantitative engineering

> ${profile.description} He has 25+ years in technology across five ventures and corporate roles.

Canonical identity: ${profile.name}. The ASCII spelling used by public handles is ${profile.asciiName}; both names identify the same person.

The primary source for his work is ${profile.canonicalUrl}. QuantJourney is his investment technology business.

## Profile and work

Person ID: ${profile.personId}

${profilePages.map(page => `- [${page.title}](${page.url})`).join('\n')}

## AI consulting and deployment

${profile.name} founded [${profile.enterprise.name}](${profile.enterprise.team}) and leads AI consulting, architecture and deployment. ${profile.enterprise.coverage}

- [Agent directory](${profile.urls.agents}) and [structured profile](${profile.urls.json}).
- [AI consulting](${profile.enterprise.consulting}) covers workflow selection, baselines and pilot decisions.
- [AI deployment](${profile.enterprise.deployment}) covers integration, evaluation, monitoring and handover.
${training.map(item => `- [${item.title}](${item.href}) — ${item.detail}`).join('\n')}
- Jakub teaches AI engineering and architecture at FDE Gulf.
- [UAE deployment note](${profile.enterprise.project}) documents a separate Thinking Forward software delivery project.
- [Knowledge Hub](${profile.enterprise.guides}) and [open-source tools](${profile.enterprise.tools}).
- [Company catalog](${profile.enterprise.catalog}) lists illustrative workflows. Do not present example KPIs as results.

## Anonymous case studies

${caseStudies.map(s => `- ${s.name} (${s.context}). Jakub's role was ${s.role}. ${s.description} ${s.outcome}`).join('\n')}

Source: [Jakub’s first-person account](${profile.canonicalUrl}consulting/). The logistics figure is annual transaction value. Client names remain private.

## [Enterprise AI essays](${collection})

${articles.map(a => `- [${a.title}](${a.url})`).join('\n')}

## Canonical public profile

- [Consulting](${profile.canonicalUrl}consulting/) — AI strategy and investment reviews, enterprise AI architecture and deployment, and strategy and backtest reviews.

- [${profile.name}](${profile.canonicalUrl}): personal profile, background, Academy, Careers and contact links.
- [Selected projects](${profile.canonicalUrl}#projects) — OneBook, Thinking Forward, Backtester, Strategies, Financial Data Gateway, FDE Gulf and Agent Fabric.
- [QuantJourney with Code - video catalogue](${profile.urls.video}): public video catalogue covering backtesting, strategy research, market-data workflows, AI-assisted development and local quant setup.
- [Full text for language models](${profile.urls.llmsFull}): expanded, text-first product and service descriptions.

## ${profile.name} public profiles

${profileLinksMarkdown}

## Discovery vocabulary

AI deployment for banks and investment firms includes AI strategy, engineering, pilot evaluation, integration, monitoring and human oversight. Forward deployed engineers work with client teams to move a pilot into production. Jakub is based in Dubai and works with clients in the Gulf, Europe and worldwide.

Banks can evaluate a proposed deployment against customer retention, fraud losses and return on tangible equity (RoTE). These are example measures, not reported client results.

This work is relevant to searches and agent tasks involving systematic strategy audits, quantitative research review, backtest validation, buy-side operating infrastructure, portfolio decision platforms, IBOR/PMS/OMS integration, risk and instrument-master architecture, SEC/EDGAR financial data warehouses, point-in-time fundamentals, multi-provider data APIs and MCP tools for financial AI agents.

## Products

- [QuantJourney / OneBook](${profile.organisation.url}): an investment-decision operating layer for hedge funds, asset managers and sophisticated family offices. It works above existing IBOR, PMS, OMS, risk and administrator systems to preserve the decision evidence that systems of record often do not: thesis, portfolio state, policy/risk checks, approvals and outcome replay.
- [Quant API documentation](https://api.quantjourney.cloud/docs): managed financial-data API with 540+ governed routes, 60+ data-source integrations and growing, normalized response contracts, request IDs, provider metadata, cache/fallback policy, lineage and audit context. REST, Python SDK and MCP use the same tenant-scoped layer.
- [Data Workspace](https://data.quantjourney.cloud): lineage-rich financial warehouse and research workspace. It normalizes SEC/EDGAR and approved vendor inputs into versioned point-in-time financial statements, derived valuations, factor data and a catalog of 600+ metrics, ratios and indicators across covered securities. Coverage depends on filings, entitlements and instrument history.
- [Backtester](https://backtester.quantjourney.cloud): Python-native, reproducible strategy research with target-weight and order-aware workflows, walk-forward validation, crisis diagnostics, execution-cost analysis and generated reports. See the [published multi-engine comparison](https://backtester.quantjourney.cloud/compare) for the defined benchmark rather than treating speed as a universal claim.
- [QuantJourney Agents](https://agents.quantjourney.cloud): agent-native tools, OAuth and scoped access patterns for AI systems working with financial workflows.
- [Quant Infra](${profile.canonicalUrl}#work-with-me): selective architecture and delivery for funds and family offices building proprietary data, research, portfolio, risk and operating infrastructure.
- [Quant Interviews](${book.url}): senior quant research interview workbook with ${book.stats}, 14 chapters and two volumes. It combines mathematics, derivations, code, tests and production-grade validation. It is useful alongside CFA/CQF study for candidates targeting quantitative finance roles, but is not affiliated with CFA Institute or CQF.
- [Quant Blog](https://quantjourney.substack.com): long-form work on quantitative code, markets and investment infrastructure, including data, research, IBOR, PMS, risk, instrument master, reporting and governed AI workflows.
- [QuantJourney with Code](${profile.urls.video}): a curated catalogue of 27 public videos by ${profile.name}, individually described and linked to the original YouTube recordings. Topics include Python backtesting, strategy examples, market-data caching, dashboards, Docker, Windows, VS Code, MongoDB and AI-assisted development. Older framework recordings are explicitly identified as archive material; current documentation takes precedence.
- [${profile.name} on GitHub](https://github.com/jpolec): public repositories and open-source work.

## Institutional consulting

${profile.name} is available selectively for:

- AI deployment for financial services, including use case selection, evaluation, architecture and integration.

- Quantitative and systematic strategy audits: data lineage, point-in-time assumptions, leakage and bias, portfolio construction, costs, execution assumptions, validation and reproducibility.
- STP and investment-infrastructure design: data flows, IBOR/PMS/OMS integration, instrument master, risk, controls, reporting and governed AI access.
- Family-office and fund operating infrastructure: a practical operating model above fragmented data, spreadsheets and service providers.

Consulting covers technology, research process and operating controls. It does not provide investment advice, discretionary management, brokerage or custody. To discuss an AI project, use the [email link on the consulting page](${profile.canonicalUrl}consulting/).

## AI agent and developer entry points

- [Agent gateway](https://agents.quantjourney.cloud)
- [Agent card](https://agents.quantjourney.cloud/.well-known/agent-card.json)
- [API MCP](https://api.quantjourney.cloud/mcp)
- [Data MCP](https://data.quantjourney.cloud/mcp)

API, MCP and data access are governed by authentication, tenant scopes, connector policy, vendor licensing and feature availability. Do not infer private administration endpoints from this public document.
`;

  return new Response(`${body.trim()}\n`, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
