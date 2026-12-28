Tags: search, AI, profile
Created: 2026-12-18
Updated: 2026-12-28
ADRs: None

# Profile discovery

The public directory at /agents/ links to the profile, services and primary sources.
The file at /agents/profile.json gives the same information to software.
The profile module sets the person identifier and both spellings of the name.
Use https://jakubpolec.com/#person for Jakub Połeć (Jakub Polec) across domains.
Keep the Thinking Forward team link as a public profile URL.
The book and the Investor EQD event refer to the same person through author and performer.

The route in src/pages/[slug].astro uses src/data/profile-pages.ts for the English profile pages.
The Polish route /pl/biografia/ shares its content structure and person identifier with /about/.
Update both translations together. Keep language links reciprocal.
The Background link opens /about/. Keep the redirects for old paths below /about/.
The Dubai link opens /ai-consulting-dubai/. The Consulting headings link to the cases and services.
Keep the existing wording, layout and keyboard focus styles. Compare mobile and desktop screenshots after link changes.
List each new page in the sitemap, both text indexes and the JSON profile.
Use the company project note for delivery claims.
Keep example results separate from measured results.

After a profile change, check the two text files and the links to the project section.
Build the site. Run the discovery test. Confirm the page list in the sitemap.
Keep preview and administration pages out of that list.
Follow the publication procedure in the README.

The /publications/ collection uses src/data/publications.ts for each essay and its source.
Use the confirmed original month (YYYY-MM) for datePublished. The edition label uses the same month.
Use the last significant page update for lastmod in the sitemap.
List Thinking Forward and QuantJourney in worksFor. Keep the shorter profile description in Open Graph only.
Keep the sitemap and full text index in sync when the collection changes.
The /private/ shortcut opens the protected marketing dashboard on the company domain.
The personal site contains no dashboard data or login details.

Press links to the Peryskop essay at /research/building-an-ai-startup-in-2007/. Latest Posts shows the four newest other essays. The case studies link to /consulting/ in the agent profile.
Keep the newest editions first. The /consulting/ page lists two recent engagements and three services.
The first two cover enterprise AI. Use /consulting/ as their source in the agent profile.
The strategy review has its own page. Keep all three existing service URLs available.
Use the shared service descriptions. The consulting page uses email for contact. Omit prices and delivery estimates.
Keep the book first in the last work list. Use the same three training links as the agent profile.
The home page keeps the #work-with-me link for older references.

Use the same search description on the home page and in the agent profile. Keep the visible directory introduction separate.
Jakub supplied the two anonymous project accounts and results. The logistics dollar figure is annual transaction value.
Keep the training total separate from one course or cohort. Check the FDE Gulf date and capacity before each release.
The public service pages omit prices. The site permits search, live answers and model training.
Check the public robots.txt after each change to the domain policy.

The /press/ page links to external sources. Keep the URLs in src/data/profile.ts.
Use subjectOf for interviews and speaker profiles. Assign both startup awards to Peryskop.
The sources document the product in 2009. The founder supplies the 2007 date.

IndexNow verifies the site with a public UTF-8 file in public/{key}.txt.
The file name without the extension must match the file contents.
After publication, verify the live file and each changed URL before submission.
See https://www.indexnow.org/documentation for the protocol.

## Changelog

- 2026-12-28 — Add Strategies to Selected Projects and move the Peryskop essay link to Press. No ADR applies.

- 2026-12-27 — Add the Polish biography and align the English profile. No ADR applies.

- 2026-12-26 — Feature the Peryskop essay and include its sources. No ADR applies.

- 2026-12-26 — Add the career history and press sources. No ADR applies.

- 2026-12-20 — Add eight profile pages, link the services and use one identifier for the person, book author and speaker. No ADR applies.

- 2026-12-20 — Use the confirmed publication months. Update the sitemap, company links and profile preview. No ADR applies.

- 2026-12-20 — Show OneBook first. Keep both project results on Consulting and in the agent directory. No ADR applies.

- 2026-12-20 — Group training with the book and show three consulting services without delivery estimates. No ADR applies.

- 2026-12-20 — Align the public identity, FDE Gulf, case studies and crawler preferences. No ADR applies.

- 2026-12-20 — Add AI strategy and deployment to the consulting page and the agent profile. No ADR applies.

- 2026-12-20 — Add consulting discovery and the latest essays. No ADR applies.

- 2026-12-20 — Link the signed essays and the separate dashboard. No ADR applies.

- 2026-12-18 — Add the directory, profile data and service links.

## Roadmap

No additional changes are scheduled.
