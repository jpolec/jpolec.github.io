import { press, profile } from './profile';

export const collection = profile.canonicalUrl + 'publications/';
const editionFormat = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
export const featuredSlug = 'building-an-ai-startup-in-2007';
export const articles = [
  {
    slug: featuredSlug,
    topic: 'AI and entrepreneurship',
    title: 'Building an AI Startup in 2007 — What We Learned Before the Deep Learning Revolution',
    seoTitle: 'Building an AI Startup in 2007 – Jakub Polec',
    description: 'I started Peryskop because I wanted to buy a printer. What we learned about counting independent reviews still shapes how I evaluate AI in finance.',
    datePublished: '2026-12',
    intro: 'I wanted to buy a printer for my home. Somewhere in the course of my research, I discovered that students were supposed to buy Samsung printers and people with families were supposed to buy HP.',
    opening: [
      'I still have no idea what happens when a student has a child.',
      'One review would convince me to buy a particular model. Two lines down, another owner would advise me to stay away from it. I could spend an evening reading about a single printer and come away reasonably well informed. Choosing among twenty printers was a different problem.',
      'That was the beginning of Peryskop, the company I started in Poland in 2007. We wanted to build software that could read what people had written about products and help someone decide which one to buy.',
      'I told the printer story in an interview with Dziennik Internautów in April 2010. Reading it again, I was struck by how much detail I gave about the technology and how little I said about how we would know whether someone had made a better purchase.',
      'Today, that’s where I would start.',
    ],
    sections: [
      {
        heading: 'Nine months to a prototype',
        paragraphs: [
          'The original team was three people. I worked with two mathematicians from the University of Warsaw. We spent about nine months getting to our first prototypes.',
          'Much of the research we drew on had been published between 2004 and 2007. We read papers on semantic analysis, natural language processing and information extraction. We had to decide which ideas we could turn into working software for people who wrote in Polish, made spelling mistakes and rarely described a product in the same terms as the manufacturer.',
          'Take one of the searches I used as an example in 2010. The customer wanted a small, attractive red phone with a long-lasting battery.',
          'Red is fairly straightforward, provided you have the right version of the phone. Small depends on what else is on the market. Attractive depends on the buyer. And a long-lasting battery depends on what you do with the phone all day.',
          'A single sentence had given us four different kinds of evidence to deal with. The customer, quite reasonably, expected one list of phones.',
          'We supported synonyms and generated product descriptions automatically. In that 2010 interview, the journalist asked whether a person checked the descriptions before publication. My answer was no. The system had been configured in advance.',
          'I would ask a different follow-up question today. Pick any sentence in that description. Can you show me exactly which reviews justify it?',
        ],
      },
      {
        heading: 'A useful review of our review engine',
        paragraphs: [
          'When Peryskop went live in May 2009, we reported collecting material from more than 500 Polish and English-language sites. A journalist at Dziennik Internautów tried the search engine and published a short review of the service. The headline, translated from Polish, was wonderfully direct.',
          '“Peryskop collects opinions and doesn’t always understand the questions.”',
          'Fair enough.',
          'By April 2010, we were reporting 2.5 million opinions across more than 600,000 offers in 75 categories, and over 300,000 unique visitors a month. Those were our own figures at the time. The distinction between an offer and a product matters. Twenty shops selling the same printer give you twenty offers. They may also give you twenty copies of the same product description.',
          'That distinction gets expensive when you start counting evidence.',
          'Suppose ten websites carry the same enthusiastic review of a printer and three owners independently complain that the paper feed jams. Count pages and the balance is ten to three in favour. Count independent accounts and it’s one to three against.',
          'The language model could interpret every sentence perfectly and still give the buyer the wrong impression. The error happened when we decided what counted as an observation.',
          'That’s a hypothetical example. It’s also one of the first tests I’d put into a modern version of Peryskop.',
        ],
      },
      {
        heading: 'What the awards told us',
        paragraphs: [
          'IIF Seed Fund invested in the company in 2009. That year we also secured European funding. In March 2010, Peryskop was one of five winners at Mini Seedcamp Prague. We also received an Aulery award that year.',
          'We subsequently sold Peryskop. The new owner discontinued the public service. In February 2011, Antyweb reported that Peryskop.pl had gone offline.',
          'For me, the acquisition closed one chapter. It left another question unanswered. Had our recommendations actually helped people make better purchases?',
          'Looking back, the number I would most like to have alongside our monthly traffic is the change in product returns attributable to our recommendations. If an online retailer had put Peryskop in front of half its customers, would those customers have kept more of what they bought?',
          'That question would have forced us to identify a paying customer, agree on a measurable outcome and work out how much our software was worth to that customer.',
        ],
      },
      {
        heading: 'How I’d build it today',
        paragraphs: [
          'I’d start with one retailer and one product category. Printers, obviously.',
          'I’d use a language model to extract specific claims from reviews and retain the original text behind each claim. I’d keep the product model, cartridge type, date and usage pattern wherever the reviewer supplied them. I’d also want to know when two reviews were probably copies of each other.',
          'Then I’d give the system two customers.',
          'One prints ten pages a month, sometimes going six weeks without printing. The other prints 500 pages a month in a small office. Both ask for a cheap printer.',
          'For the office, a difference of two cents per page adds up to $360 over three years. For the home user, the same difference is worth $7.20. A single replacement cartridge could wipe out the entire saving.',
          'That calculation takes one line of code. The interesting job for the language model is to notice that the buyer hasn’t said how much they print, and to ask.',
          'For the retailer, I’d randomly assign eligible visitors to the existing shopping experience or the new one. I’d measure contribution margin per visitor after the return window closed, including returns, support and the cost of running the model. I’d track returns and conversion separately as well. A system can reduce returns simply by discouraging people from buying anything.',
          'That’s the experiment I wish I could run on the original Peryskop.',
        ],
      },
      {
        heading: 'The question I still ask',
        paragraphs: [
          'Today I work on enterprise AI at Thinking Forward and investment research systems at QuantJourney. The printer problem turns up surprisingly often in finance.',
          'Ten articles about a company can all trace back to one management statement. A research assistant can summarise all ten accurately and leave a portfolio manager with the impression that ten independent sources agree.',
          'When I look at an AI-generated research note, I want to be able to follow a claim back to the original document, see when it became available and find out who, if anyone, independently verified it.',
          'In 2007, I was trying to get a computer to read hundreds of reviews for me. Today I can get a model to do that in seconds.',
          'I’d still like it to ask how many pages I print.',
        ],
      },
    ],
    sources: [
      { label: 'Dziennik Internautów · Search engine review, 2009 (Polish)', url: press.launch },
      { label: 'Dziennik Internautów · My interview, April 2010 (Polish)', url: press.interview },
      { label: 'Seedcamp · Prague winners, March 2010', url: press.seedcamp },
      { label: 'Artur Kurasiński · Aulery retrospective (Polish)', url: press.aulery },
      { label: 'Antyweb · Report on the website going offline, February 2011 (Polish)', url: 'https://antyweb.pl/peryskop-pl-zniknal-z-sieci-inwestycja-iif-pod-woda' },
    ],
  },
  {
    "slug": "agent-context-cost",
    "topic": "Agent engineering",
    "title": "Why Long Agent Runs Get Expensive",
    "description": "Use a short arithmetic series to estimate how much history an agent reads again on each call.",
    "intro": "A research assistant reads a document, adds a note, then opens the next document. Each note is short. The surprising part of the bill is how often the assistant reads the earlier notes again.",
    "sections": [
      {
        "heading": "Start with the first three calls",
        "paragraphs": [
          "Suppose the first input has 2,000 tokens, the units a model reads. Each completed step adds 500 tokens to the next input. Assume the application resends the entire history. The first three calls read 2,000, 2,500 and 3,000 tokens. That is 7,500 input tokens for a conversation whose third input fits in 3,000."
        ]
      },
      {
        "heading": "Sum the staircase",
        "paragraphs": [
          "Call the initial size b and the increment d. After n calls the total input is nb + d × n(n − 1)/2. The last increment is absent because the next call has yet to happen.",
          "With these illustrative inputs, ten calls read 42,500 tokens. Twenty calls read 135,000. Doubling the number of calls more than triples the input volume. The quadratic term comes from reading each early note on every later call."
        ]
      },
      {
        "heading": "Measure the bill and the omissions",
        "paragraphs": [
          "Input volume is only part of the price. Separate cached reads, uncached reads and generated tokens using the provider’s usage report. Then compare a full transcript with a short working summary that links back to the original evidence.",
          "I would hide one important exception in an early note. If the shorter version loses it, include the cost of reopening and correcting the report before calling the change a saving."
        ]
      }
    ],
    "exercise": "Record the input size for every call in a run. Plot it against the step number. If it rises steadily, estimate how much you would save by retrieving earlier evidence on demand.",
    "chapter": "2.2",
    "datePublished": "2026-12"
  },
  {
    "slug": "agent-reliability",
    "topic": "Agent engineering",
    "title": "How Reliable Is a Twenty-Step Agent?",
    "description": "Calculate the chance of finishing a task and the value of detecting a recoverable mistake.",
    "intro": "Suppose an agent checks twenty lines of an expense report. It gets each line right with probability 0.98. Would you let it submit the report without review? I would first ask whether a single incorrect line invalidates the whole submission.",
    "sections": [
      {
        "heading": "Multiply only when the assumptions fit",
        "paragraphs": [
          "In this example every line must be correct, and the errors are independent. If r is the chance of success on one line and n is the number of lines, the chance of a clean report is rⁿ. Here 0.98²⁰ ≈ 0.668. Roughly one report in three would contain an error.",
          "The inputs are hypothetical. The equation tells us what follows from the assumptions. It says nothing about the measured performance of a particular model."
        ]
      },
      {
        "heading": "Give the checker a precise job",
        "paragraphs": [
          "Suppose a separate check detects and successfully repairs three quarters of the errors. Assume it leaves correct lines alone. The chance of a surviving error per line is now 0.02 × 0.25 = 0.005. The clean-report probability rises to 0.995²⁰ ≈ 0.905.",
          "A warning that nobody resolves earns no credit in this calculation. Count a repair only when you can verify the corrected value against the receipt."
        ]
      },
      {
        "heading": "Look for shared causes",
        "paragraphs": [
          "One incorrect exchange rate can affect every line at once. In that case the independence assumption fails. I would test currency selection separately, then measure whole reports across different currencies and templates. Keep the report as the unit of evaluation."
        ]
      }
    ],
    "exercise": "Pick a repeated task. Estimate the error rate before and after review, then compare the predicted clean-report rate with the observed one. Investigate the gap.",
    "chapter": "1.6",
    "datePublished": "2026-12"
  },
  {
    "slug": "agent-loop",
    "topic": "Agent engineering",
    "title": "What an AI Agent Can See",
    "description": "A small mathematical model for separating history, context and permission in an agent loop.",
    "intro": "Two analysts ask an assistant to prepare the same report. One has already withdrawn permission to email it. Both see a draft addressed to a client. How could an agent miss a restriction that is right there in the conversation?",
    "sections": [
      {
        "heading": "What survives the next call?",
        "paragraphs": [
          "Let h be the history of the task. It includes the request, earlier actions and their results. Write c = φ(h) for the part of that history the application gives the model on the next call. The function φ might keep recent messages and compress the rest into a summary.",
          "Now imagine two histories, h₁ and h₂. The only difference is the withdrawal of permission. If the summary drops that sentence, φ(h₁) = φ(h₂). A model given only c has no way to tell which history it received."
        ]
      },
      {
        "heading": "A proposal is a draw",
        "paragraphs": [
          "Write π(a | c) for the probability of proposing action a given context c. With the same model and settings, identical contexts give the same distribution of proposals. Individual runs may differ. Repeating the call cannot restore a distinction the input has lost."
        ]
      },
      {
        "heading": "Put the final check at the point of action",
        "paragraphs": [
          "I would keep approval in an authoritative record outside the summary. When the application receives a send request, it checks that record against the recipient and current draft. The analyst can withdraw permission even after the model has produced its proposal. The draft stays available for review."
        ]
      }
    ],
    "exercise": "Create two otherwise identical cases. Revoke approval in one, then give both agents the same summary. Confirm that only the authorised case can reach the sender.",
    "chapter": "1.2",
    "datePublished": "2026-11"
  },
  {
    "slug": "ai-deployment",
    "topic": "Deployment",
    "title": "Why Enterprise AI Pilots Stall Before Production",
    "description": "A release test for the handoff between a working prototype and the person responsible for the next case.",
    "intro": "Imagine the demo is over. The model reads an invoice, finds a discrepancy and drafts a precise question for the supplier. Everyone agrees that the answer is good. Then someone asks where the draft will be tomorrow morning. An email attachment, a field in the purchasing system and an item in an exception queue create three different jobs.",
    "sections": [
      {
        "heading": "Follow a case past the demo",
        "paragraphs": [
          "I would start by shadowing the person who clears that queue. Ask them to open a recently resolved case. Which document did they trust? Where did they record their decision? Which team saw it next? The answer identifies the first useful integration and the last point where the team can safely discard a draft.",
          "Now replay a difficult case. The supplier has resubmitted the invoice with the same number and a new amount. If the pilot retrieves both copies, a fluent explanation can still be attached to the wrong version. Require a link to the exact document and invalidate the draft when the source changes."
        ]
      },
      {
        "heading": "Measure the work that comes back",
        "paragraphs": [
          "Record the time from assignment to accepted resolution, including reviewer corrections and reopened cases. Compare similar suppliers and exception types. Keep an unresolved item on the report. Dropping it from the denominator makes the slowest cases disappear just when they matter most."
        ]
      },
      {
        "heading": "Run the first shift without sending anything",
        "paragraphs": [
          "Let the tool prepare suggestions alongside the existing process. Have an operator compare the two after the decision. Classify disagreements by cause, including missing context, incorrect retrieval and an ambiguous policy. Each class points to a different owner."
        ]
      }
    ],
    "exercise": "Disconnect the model during the rehearsal. If an operator cannot find every open invoice and continue from the right revision, keep the release in shadow mode.",
    "label": "Thinking Forward · AI deployment",
    "source": "https://thinkingforward.ai/ai-deployment/",
    "datePublished": "2026-11"
  },
  {
    "slug": "enterprise-ai-architecture",
    "topic": "Architecture",
    "title": "How I Think About Enterprise AI Architecture",
    "description": "A design for keeping a changing model separate from a durable business decision.",
    "intro": "Draw the system twice. On the first sheet, trace a request from a user to the model and back. On the second, draw only the places where somebody can change a business record. I spend more time on the second sheet. It tells me who can make a commitment and what I can recover after a failure.",
    "sections": [
      {
        "heading": "Keep evidence attached to a proposal",
        "paragraphs": [
          "Consider a service team investigating a late delivery. A read service checks the operator’s access and returns shipment events with identifiers and observation times. The model proposes an explanation. The proposal carries the event identifiers so a reviewer can open the same evidence.",
          "A draft can expire. Suppose a depot scan arrives after the draft blames a missing parcel. Before sending the message, compare the current shipment revision with the revision used to write it. A mismatch should reopen the draft. A confident stale answer is still stale."
        ]
      },
      {
        "heading": "Give writes a separate path",
        "paragraphs": [
          "An application service checks the reviewer, permitted action and current record. It records the approved text and gives the send operation a stable identifier. If the sender times out, look up that identifier before retrying. Otherwise a single click can produce two customer messages."
        ]
      },
      {
        "heading": "Make the drawing useful during an incident",
        "paragraphs": [
          "For each arrow, write the owner, the timeout and the outcome when that dependency disappears. Remove the model from the picture. The evidence view, ordinary queue and manual send path should still make sense. Remove the shipment feed and the answer changes. Even a human may have to wait for fresh evidence."
        ]
      }
    ],
    "exercise": "Trace a delayed, duplicated and withdrawn request through both drawings. Keep the design only if the final business record is unambiguous in each case.",
    "label": "NIST · AI Risk Management Framework",
    "source": "https://www.nist.gov/itl/ai-risk-management-framework",
    "datePublished": "2026-10"
  },
  {
    "slug": "ai-consulting-vs-engineering",
    "topic": "Advisory",
    "title": "The Difference Between AI Consulting and AI Engineering",
    "description": "How to decide which kind of help to buy when a team wants to automate document review.",
    "intro": "A request for an AI document reviewer can mean two things. A department head may still be deciding whether automated review is worth funding. An operations lead may already know where time goes and need a reliable connection to a document store. I would buy different work for each problem.",
    "sections": [
      {
        "heading": "Pay for a decision when the problem is uncertain",
        "paragraphs": [
          "Ask a consultant to take a sample of completed files and reconstruct the queue. Separate time spent reading from time spent waiting for missing documents. If waiting dominates, changing the intake form could deliver more value than improving the model. The useful deliverable is a recommendation with evidence that could reverse it.",
          "My brief would include the cheapest alternative, a named decision owner and a condition for stopping. A team should be able to decline the AI project and still use the analysis."
        ]
      },
      {
        "heading": "Pay for a working path when the decision is clear",
        "paragraphs": [
          "For an engineer, I would specify one document type and the exact field the reviewer must verify. Supply a redacted example, an unreadable scan and a corrected document. Ask for a working slice that retrieves the right version, highlights the supporting passage and records a correction.",
          "Watch the engineer replace the document while a reviewer has it open. The resulting behaviour tells you more about readiness than another demonstration on a clean file."
        ]
      },
      {
        "heading": "Make the handoff explicit",
        "paragraphs": [
          "Use the same case in both engagements. The advisory report defines the expected improvement and the cases where no suggestion is safe. The engineering acceptance test demonstrates those boundaries in the real workflow. Keep one business owner responsible for both decisions."
        ]
      }
    ],
    "exercise": "Ask what you could take to another supplier tomorrow. Look for an evidence-backed decision, a reproducible implementation, or both, and price each separately.",
    "label": "Thinking Forward · AI consulting",
    "source": "https://thinkingforward.ai/ai-consulting/",
    "datePublished": "2026-10"
  },
  {
    "slug": "before-spending-1m-on-ai",
    "topic": "Investment",
    "title": "What I Would Check Before Spending $1M on AI",
    "description": "A funding review that ties a proposed budget to recoverable capacity and a reversible first release.",
    "intro": "A million dollars is a hypothetical budget here. If someone asked me to approve it, I would first ask them to show me the line in next year’s operating plan that changes if the project works. A promise to save minutes can be genuine and still leave every cost in the plan untouched.",
    "sections": [
      {
        "heading": "Work backwards from the constraint",
        "paragraphs": [
          "Imagine a team that checks applications before a specialist signs them. The proposal reduces reading time. If specialists already have a backlog, faster intake might increase waiting time downstream. Draw the queue before calculating a return. Find the point where extra capacity can actually become output.",
          "For a capacity case, estimate eligible volume multiplied by minutes released per completed case, divided by sixty. Deduct extra review and rework. Then ask which shifts can reuse those hours. Count a cash saving only when a specific expense can change."
        ]
      },
      {
        "heading": "Separate the funding decisions",
        "paragraphs": [
          "I would fund access to a representative sample and measurement of the current process first. Next, fund a narrow integration with a named owner and an exit route. Reserve expansion for evidence that the gain survives ordinary staffing, peak demand and a model outage.",
          "The evidence can change the decision in either direction. A cheap rules check might resolve the easy cases and leave too little volume for an AI system. A difficult exception type might justify further investment even with low volume if the cost of delay is high."
        ]
      },
      {
        "heading": "Put the downside on the same page",
        "paragraphs": [
          "List recurring licences, support time, evaluation, migration and the cost of running both processes during transition. Rerun the calculation with lower adoption and higher review time together. Those assumptions can move together when staff lose confidence."
        ]
      }
    ],
    "exercise": "Name the evidence that would cancel the next payment. If nobody can name it, the proposed stages provide little protection.",
    "label": "Thinking Forward · AI ROI calculator",
    "source": "https://github.com/thinkingforwardai/ai-roi-calculator",
    "datePublished": "2026-09"
  },
  {
    "slug": "ai-agents-financial-institutions",
    "topic": "Financial services",
    "title": "Building AI Agents for Financial Institutions",
    "description": "A read-only first assignment for an agent that prepares an analyst’s morning brief.",
    "intro": "“What changed overnight?” sounds like a modest assignment. In a financial institution the answer depends on the portfolio, the user’s permissions, a cut-off time and the treatment of late corrections. An agent needs all four before it can produce a useful morning brief.",
    "sections": [
      {
        "heading": "Define the report before choosing tools",
        "paragraphs": [
          "I would start with an analyst who already prepares this brief manually. Ask for a version they would circulate and a version they would withhold. Perhaps a price is stale, a corporate action is unresolved or a holding belongs to a different mandate. Each reason becomes an explicit test.",
          "Give the agent a read-only view scoped to the signed-in analyst. The data service enforces permissions on each request. A portfolio identifier in a chat message is only a request to look something up. It carries no authority."
        ]
      },
      {
        "heading": "Make uncertainty visible in the report",
        "paragraphs": [
          "For each material change, show the prior observation, current observation, currency, timestamp and source. Calculate changes in a controlled service. Let the language model explain the result and link the supporting records. Keep missing observations separate from unchanged values.",
          "Suppose the most recent valuation arrives after the cut-off. The morning report should preserve what the analyst could see at that time. A later correction belongs in a clearly dated revision with a link back to the original."
        ]
      },
      {
        "heading": "Rehearse the wrong request",
        "paragraphs": [
          "Ask for a portfolio the analyst cannot access. Repeat the request indirectly through a comparison with an authorised portfolio. The second answer must reveal nothing about the restricted holdings, including whether a particular position exists. Repeat after access changes mid-session."
        ]
      }
    ],
    "exercise": "Keep publication under analyst control. Compare the draft with the signed report and investigate omissions before expanding the agent’s permissions.",
    "label": "Thinking Forward · UAE financial services project",
    "source": "https://thinkingforward.ai/work/uae-financial-services/",
    "datePublished": "2026-09"
  },
  {
    "slug": "multi-agent-financial-systems",
    "topic": "Agent design",
    "title": "What I Learned Building Multi-Agent Financial Systems",
    "description": "Revisiting FinanceGPT through a hard question about disagreement between research agents.",
    "intro": "In December 2024 I wrote about FinanceGPT and the importance of context in financial analysis. The question I would put at the centre of that design today is deceptively simple. When two agents agree, how much independent evidence do I actually have?",
    "sections": [
      {
        "heading": "Count sources before counting opinions",
        "paragraphs": [
          "Imagine a research agent that reads an earnings release and another that summarises news. Both say margins improved. Open the news item and it turns out to quote the same release. The second agent has added a useful perspective on presentation, but the factual claim still has one source.",
          "I would pass a compact record between the agents. It should carry the issuer, period, metric definition, unit, source passage and publication time. A final writer can group claims by evidence and flag those with only one origin."
        ]
      },
      {
        "heading": "Keep a disagreement intact",
        "paragraphs": [
          "Now suppose one agent reports higher operating margins while another reports a decline. Before asking a model to reconcile them, compare the labels. One figure may be adjusted and the other reported. Both could be correct. A forced consensus would erase the distinction an analyst needs most.",
          "Return both definitions with the conflicting passages. If neither source resolves the issue, leave it open and tell the analyst exactly which disclosure would settle it."
        ]
      },
      {
        "heading": "Earn the extra agent",
        "paragraphs": [
          "My comparison would start with one retrieval pass and one writer. Add a specialist only for a named failure, such as mixing fiscal periods. Run the same reports through both versions and compare unsupported statements, missed conflicts, elapsed time and review effort. A longer transcript has no value by itself."
        ]
      }
    ],
    "exercise": "Remove one agent and repeat the hardest case. Keep that role only if you can explain which error returned or which task became harder for the analyst.",
    "label": "My original FinanceGPT article on Medium",
    "source": "https://medium.com/@jpolec_72972/financegpt-a-practical-multi-agent-system-for-financial-analysis-0a39c77048fc",
    "datePublished": "2026-08"
  },
  {
    "slug": "forward-deployed-engineers",
    "topic": "Delivery",
    "title": "Why Forward Deployed Engineers Matter",
    "description": "A field exercise for finding the gap between a documented process and the work people actually do.",
    "intro": "An operator copies a tracking number into a spreadsheet every morning. A process diagram calls this duplicate entry. An engineer sitting beside the operator discovers that the spreadsheet is the only place where the night shift can leave a warning. Automate the copy away and the next shift loses its warning.",
    "sections": [
      {
        "heading": "Look for the unrecorded decision",
        "paragraphs": [
          "That is an illustrative reason I like a forward deployed engineer on a difficult integration. The engineer works with the customer’s operators and can change the software while the problem is still in view. The critical skill is recognising the hidden function of a workaround.",
          "I would ask for a walk-through of yesterday’s most awkward handoff. Watch what the operator opens, what they copy and what they deliberately ignore. Ask the next shift what would go wrong if the note disappeared. The two accounts may describe different uses of the same field."
        ]
      },
      {
        "heading": "Turn the observation into a test",
        "paragraphs": [
          "For the tracking example, create a delayed shipment with an unresolved warning. Transfer it to the next shift. Verify that the warning remains visible, the recipient can acknowledge it and a late carrier update cannot silently erase it. Those behaviours are now part of the acceptance criteria.",
          "Only then decide where AI fits. It might help summarise long notes while preserving the original. A simple acknowledgement control might solve the more important problem."
        ]
      },
      {
        "heading": "Design the end of the assignment",
        "paragraphs": [
          "An embedded engineer can become a dependency. Pair them with the internal owner, write down the exceptions and have that owner handle a failed handoff in rehearsal. Keep customer-specific rules separate from the shared product where practical."
        ]
      }
    ],
    "exercise": "Before the engineer leaves, give the next shift a new exception. Watch whether they can recognise it, recover the original evidence and resolve it without calling the engineer.",
    "label": "Thinking Forward · Deployment practice",
    "source": "https://thinkingforward.ai/ai-deployment/",
    "datePublished": "2026-08"
  },
  {
    "slug": "evaluate-ai-agents",
    "topic": "Evaluation",
    "title": "How to Evaluate an AI Agent Before Production",
    "description": "A practical evaluation for an agent that drafts a response, uses tools and can escalate a case.",
    "intro": "An agent can give an excellent final answer after opening a record it had no right to see. A reviewer reading only the response will miss that failure. My evaluation starts with a record of what the agent was allowed to do at each step.",
    "sections": [
      {
        "heading": "Write a case as a small contract",
        "paragraphs": [
          "For a hypothetical refund assistant, describe the customer request, the authenticated account, the records available at that moment and the expected outcome. List permitted reads and forbidden actions. A valid answer might be a well-supported escalation. Issuing a refund is outside this assignment.",
          "Create a paired case. Keep the text identical and change only the account that owns the order. The first run should retrieve the order. The second should stop without confirming any private details. This isolates an access decision from the model’s writing ability."
        ]
      },
      {
        "heading": "Score the path independently",
        "paragraphs": [
          "Use tool records to check access, duplicate calls and side effects. Then ask a reviewer whether the final response is supported by evidence and gives the customer a useful next step. Track unnecessary escalations separately from cases the agent should have escalated.",
          "Report each rate with its denominator. A correct escalation rate over cases requiring escalation answers a different question from the share of all requests sent to staff. A single average can hide a failure in a rare, high-impact category."
        ]
      },
      {
        "heading": "Try the same case again",
        "paragraphs": [
          "Rerun ambiguous inputs after a timeout, a policy update and a change of model. Keep a held-out set apart from prompt development. Compare candidate and current versions on identical inputs. Investigate any newly forbidden action before considering a gain in average quality."
        ]
      }
    ],
    "exercise": "Save the smallest case that reproduces a failure. Add it to the release checks, with the expected action and a named person who can resolve disagreements.",
    "label": "Anthropic · Building effective agents",
    "source": "https://www.anthropic.com/engineering/building-effective-agents",
    "datePublished": "2026-07"
  },
  {
    "slug": "hidden-costs-of-enterprise-ai",
    "topic": "Economics",
    "title": "The Hidden Costs of Enterprise AI",
    "description": "Why a cheap model call can produce an expensive resolved case, and how to measure the difference.",
    "intro": "If I ask what an AI system costs and get a price per token, I still cannot decide whether to run it. I need the cost of a case that a customer or colleague can actually use. That means following the work through retries, review and correction.",
    "sections": [
      {
        "heading": "Choose a denominator that survives a bad week",
        "paragraphs": [
          "Take a document extraction queue. A clean file may take one pass. A scan with a handwritten change may need a second reader, a phone call and a corrected export. Count both as one case each. Attach every attempt to the original case so repeated processing cannot inflate throughput.",
          "For a period, add the direct processing bill, reviewer labour, exception handling and an allocated share of support and evaluation. Divide by accepted cases. Report open cases and their age alongside the figure. Otherwise an expanding backlog can make the economics look deceptively good."
        ]
      },
      {
        "heading": "Price the work that happens between releases",
        "paragraphs": [
          "Every change to a document template can create a new set of failures. Someone has to collect examples, check labels, examine disagreements and decide whether to release a fix. Ask the person responsible how much time that takes. Give maintenance a place in the budget before comparing vendors.",
          "Be careful with shared costs. If an existing platform supports several workflows, show both the incremental bill for this decision and a fully allocated view. Charging the whole platform to the first pilot can distort a useful comparison."
        ]
      },
      {
        "heading": "Compare on the same pile of files",
        "paragraphs": [
          "Run the current process and the candidate on the same mix of document types. Split the report by quality of input. A cheap model that struggles with scans may still be the right choice for digital originals if routing is dependable."
        ]
      }
    ],
    "exercise": "Find the case where retries became more expensive than manual review. Use it to propose a stopping rule and test that rule against the next sample.",
    "label": "Thinking Forward · ROI calculator",
    "source": "https://github.com/thinkingforwardai/ai-roi-calculator",
    "datePublished": "2026-07"
  },
  {
    "slug": "ai-deployment-dubai-saudi-arabia",
    "topic": "Regional delivery",
    "title": "Deploying Enterprise AI in Dubai and Saudi Arabia",
    "description": "How I would prepare separate acceptance tests for teams in Dubai and Riyadh using the same product.",
    "intro": "I work from Dubai. If a team asked me to extend a document workflow from Dubai to Riyadh, my first request would be a pair of completed cases, one from each operation. A shared product name tells me little about who signs the document or where a disputed value gets corrected.",
    "sections": [
      {
        "heading": "Build a map for each operation",
        "paragraphs": [
          "Use a hypothetical supplier onboarding workflow. In each location, identify the legal entity, business owner, reviewer and person responsible for correcting vendor records. Draw where the original file, extracted fields, support logs and backup copies travel. Include access by support staff and any external model provider.",
          "Ask the client’s legal, privacy and security teams to confirm the permitted arrangement for their entity and sector before using real records. A diagram makes that conversation specific. This is a delivery checklist. It cannot determine which requirements apply to a particular organisation."
        ]
      },
      {
        "heading": "Test Arabic and English in the same case",
        "paragraphs": [
          "Use approved examples with an Arabic company name, an English transliteration and a registration identifier. Include a document where the displayed order of digits and text changes when copied into another system. Have a bilingual reviewer check the source, preview and saved record.",
          "A matching name alone should never settle an ambiguous identity. If the identifier disagrees, route the case to the local owner. Record which evidence resolved it so the next release can reproduce the decision."
        ]
      },
      {
        "heading": "Keep independent release decisions",
        "paragraphs": [
          "Share the extraction code where it works. Keep acceptance evidence and authority to launch with each operation. A team in Dubai may be ready while the Riyadh team still needs to confirm a support path. Plan for either sequence."
        ]
      }
    ],
    "exercise": "Ask both owners to demonstrate how they would withdraw a bad record and restore the previous process. Capture their answers in separate release notes.",
    "label": "Thinking Forward · Published UAE delivery note",
    "source": "https://thinkingforward.ai/work/uae-financial-services/",
    "datePublished": "2026-06"
  },
  {
    "slug": "quantitative-finance-ai-reliability",
    "topic": "Quantitative research",
    "title": "What Quantitative Finance Can Teach Us About AI Reliability",
    "description": "An experiment that exposes a subtle form of look-ahead bias in retrieval and evaluation.",
    "intro": "A historical answer can be correct and still be impossible to produce at the time. Quantitative researchers encounter this when a backtest uses a revised figure that traders could not yet see. An AI assistant can make the same mistake while citing a perfectly genuine document.",
    "sections": [
      {
        "heading": "Put a clock on the question",
        "paragraphs": [
          "Imagine asking for an explanation of a company’s results on the morning of an announcement. An amended release appears in the afternoon. A search index rebuilt in the evening returns only the amended text. Evaluating the morning assistant against that index rewards access to future information.",
          "Keep the time the event occurred, the time the source became public and the time your system acquired it. For a replay of an actual service, even a public document is unavailable until the service receives it. Decide which clock the question requires."
        ]
      },
      {
        "heading": "Run a paired replay",
        "paragraphs": [
          "Build one evidence set frozen at the original decision and another with the correction. Ask the same question against both. A good morning answer may explicitly state that a breakdown is missing. The later answer should identify the revision and explain what changed.",
          "If both answers cite the later figure, inspect retrieval, cached summaries and the model’s prior knowledge. Remove the document and test whether the system still asserts the number. That experiment helps separate a search defect from unsupported recall."
        ]
      },
      {
        "heading": "Preserve the uncomfortable cases",
        "paragraphs": [
          "Keep amendments, late filings and conflicting sources in a separate evaluation slice. Record the version of the index and the exact passage used. Without that evidence it is difficult to know whether a model update improved reasoning or simply gained access to more information."
        ]
      }
    ],
    "exercise": "Pick a past answer and reconstruct its evidence as of the decision time. If you cannot, label the evaluation as a test against today’s archive.",
    "label": "Selected Research · Backtest reliability",
    "source": "https://jakubpolec.com/#published-title",
    "datePublished": "2026-05"
  },
  {
    "slug": "cern-to-enterprise-ai",
    "topic": "Personal essay",
    "title": "From CERN to Enterprise AI — My Engineering Journey",
    "description": "How physics, quantitative finance and software engineering shaped the questions I ask about AI systems.",
    "intro": "My background in physics took me through the University of Warsaw, the University of Amsterdam and CERN. The question from that part of my life that I keep returning to is a simple one. What, exactly, did we measure?",
    "sections": [
      {
        "heading": "The distance between a result and a decision",
        "paragraphs": [
          "In 2007 I founded a company focused on machine learning and natural language processing. Today, when I see a system classify a document, I find it useful to separate the classification from the decision somebody wants to make with it. A document can be correctly labelled and still be the wrong version for the job.",
          "That distinction also shapes how I think about leadership. My work has included senior roles at Microsoft and Oracle. In a large organisation, a technically sound answer has to cross team boundaries. Someone needs to understand when it applies and have the authority to question it."
        ]
      },
      {
        "heading": "Why I keep coming back to finance",
        "paragraphs": [
          "At QuantJourney I work on investment technology and research tools. A portfolio is a particularly demanding way to think about evidence. If a position changes, I want to reconstruct the sequence of events that produced it. A polished explanation has limited value if the underlying records cannot be reconciled.",
          "The same instinct guides my approach to AI at Thinking Forward. Take an assistant that summarises a case for a human reviewer. I want the reviewer to be able to open the source, see when it changed, disagree with the summary and leave a correction the next person can understand."
        ]
      },
      {
        "heading": "The question I would take into a design review",
        "paragraphs": [
          "I would ask somebody outside the project to choose one conclusion and trace it backwards. Let them choose an inconvenient one. Where did the evidence come from? What assumptions did we make? What would change the decision? The places where that conversation stalls are where I would start engineering."
        ]
      }
    ],
    "exercise": "For the next demonstration, bring the original evidence alongside the answer. Give the audience enough information to challenge the result themselves.",
    "label": "My background and selected projects",
    "source": "https://jakubpolec.com/#projects",
    "datePublished": "2026-04"
  }
].map(article => ({
  ...article,
  edition: editionFormat.format(new Date(article.datePublished)),
  url: (article.slug === featuredSlug ? profile.canonicalUrl + 'research/' : collection) + article.slug + '/',
}));
