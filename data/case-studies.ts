import { CaseStudy } from "@/types/case-study";

export const caseStudies: CaseStudy[] = [
  {
    projectId: "nyc-mental-health-gaps",
    subtitle: "Finding the NYC neighborhoods where mental health need is highest and care is hardest to reach, and making the case to fund a standing decision tool",
    role: "Problem framing · Gap criteria · Group 4 (Columbia APAN 5800)",
    stack: ["Tableau Public", "CDC PLACES", "NYS OMH program data", "Census ACS", "Resampling"],
    timeline: "Fall 2026",
    status: "Interactive briefing and executive presentation",
    overview: "This group project for Columbia's Storytelling with Data and AI course was built for the NYC Department of Health and Mental Hygiene. It started from my memo, \"Mapping Unmet Mental Health Needs in NYC\", which the group chose as its brief.\n\nThe question was simple to state and hard to answer: across the city's 2,231 census tracts, where does high mental distress overlap with little nearby care? The result is an interactive Tableau briefing and an executive presentation. Both separate confirmed gaps from those that need verification, and both end with a concrete funding request.",
    problem: "Mental health need in New York is unevenly spread, and the city's picture of it is dated:\n\n• About 46% of NYC adults with serious psychological distress reported an unmet need for treatment in 2023.\n\n• East Harlem's psychiatric hospitalization rate is six times that of SoHo–Greenwich Village.\n\n• RAND's 2022 study of service availability relies on 2019 data and covers 42 neighborhoods rather than individual tracts.\n\nHigher distress also does not reliably mean less care. The Bronx has the highest median distress (17.3%), yet only 4% of its high-distress tracts lack a clinic within a mile; in Queens it is 35%. Leadership needed a tract-level view to decide where to act.",
    goals: {
      goals: [
        "Define a transparent, repeatable test for a potential service gap",
        "Show how confident we are in each flagged tract, not just where it is",
        "Surface barriers beyond distance, such as uninsurance and limited English",
        "Give a non-technical executive a clear decision and a first step"
      ],
      nonGoals: [
        "Measuring clinic capacity or wait times (not in public data)",
        "Travel-time routing; distance is measured in a straight line",
        "Recommending specific clinic sites"
      ]
    },
    approach: [
      {
        title: "Defining a gap (my workstream)",
        description: "I defined the criteria the whole analysis rests on. A tract is high need if its estimated rate of frequent mental distress is at least 17.5%, the top 20% of the city's tracts. It is low access if no state-listed adult outpatient clinic lies within one mile of the tract's center.\n\nOnly tracts that meet both tests are flagged, which keeps the definition simple enough for an executive to repeat and strict enough to act on."
      },
      {
        title: "Building a clean clinic layer",
        description: "The team started from 1,931 NYC program records in the NYS Office of Mental Health directory and kept outpatient programs listed as serving adults, including mixed-age programs. That left 222 programs at 211 clinic locations.\n\nEach street address was counted once, because a second program at the same building does not bring care any closer to residents."
      },
      {
        title: "Testing whether the gaps are real",
        description: "The CDC distress figures are model estimates with confidence intervals, so a tract just above the threshold could be noise. We redrew each tract's estimate 1,000 times from its 95% interval and called a gap stable if it stayed flagged in at least 80% of draws. 24 of the 37 gaps passed.\n\nTo check that the estimates reflect real outcomes, we compared them with psychiatric hospitalization rates across 42 NYC neighborhoods and found a correlation of 0.72."
      },
      {
        title: "Looking beyond distance",
        description: "Distance is not the only barrier. 43% of the 37 gap tracts also have high uninsurance, against only 8% with high limited-English rates. Among high-distress tracts that do have a clinic nearby, 58% have high uninsurance, compared with 11% of all other tracts. In those places, coverage outreach may matter as much as a new site."
      },
      {
        title: "Designing for the decision-maker",
        description: "The dashboard leads with a message headline and three numbers before any chart. Only gap tracts carry strong color: red for stable gaps, orange for uncertain ones, gray for everything else. Selecting a borough highlights its tracts on the map.\n\nA single distance toggle shows how sensitive the result is: gaps rise from 37 at one mile (about a 20-minute walk) to 171 at half a mile."
      }
    ],
    technicalDecisions: [
      {
        title: "Top-20% distress threshold",
        description: "A relative cut-off focuses attention on the city's highest-need tracts and stays meaningful when the CDC publishes new estimates."
      },
      {
        title: "Stable vs. uncertain, not a single list",
        description: "Showing uncertainty as two colors and two counts lets leadership start with the 24 defensible tracts and verify the other 13 before acting."
      },
      {
        title: "One location per address",
        description: "Counting buildings rather than program listings avoids overstating access where several programs share one site."
      },
      {
        title: "Public data only",
        description: "Every input is public, so the method can be rerun each year without new data agreements and audited by anyone."
      }
    ],
    tradeoffs: "We chose a method the Department could reuse over one that was as precise as possible:\n\n• Straight-line distance from each tract's center, not travel time.\n\n• Clinic locations, not capacity or accepted insurance, because the state list does not include them.\n\n• Model-based CDC estimates, with the stable/uncertain split reflecting that uncertainty.\n\nEach limitation is stated in the briefing and maps directly to one of the proposed next investments.",
    results: [
      "37 potential service gaps, home to about 85,500 adults, out of 2,231 NYC census tracts",
      "24 gaps stable across 1,000 resamples; 13 flagged for verification",
      "17 of the 37 gaps in Queens, the largest share of any borough",
      "A clear funding ask: clinic capacity data, an annual refresh and 10 analyst hours a week to keep the tool running"
    ],
    nextSteps: [
      "Verify capacity at the 24 stable-gap tracts using Department caseload and Medicaid data",
      "Pilot a targeted response in Queens: a new site or mobile team, plus insurance enrollment support where uninsurance is high",
      "Replace straight-line distance with transit travel time",
      "Refresh annually with new CDC estimates and report how many gap tracts have closed"
    ],
    reflection: "The most valuable design choice was showing uncertainty instead of hiding it. Separating the 24 gaps we could defend from the 13 we could not turned a map into a decision: leadership knows where to act first, and what to check before acting anywhere else."
  },
  {
    projectId: "market-news-dashboard",
    subtitle: "An end-to-end data pipeline that puts filings, prices and news coverage for 25 public companies in one place",
    role: "Data Engineering · SEC EDGAR ingestion · Team project (Columbia)",
    stack: ["Python", "requests", "PostgreSQL (Neon)", "Flask", "VADER", "GitHub Actions", "Vercel"],
    timeline: "Fall 2026",
    status: "Live, refreshed daily",
    overview: "Market News & Earnings Intelligence is a group term project for Columbia's Data Engineering course. The brief was to design an ETL pipeline and data warehouse; we chose to build one around a question analysts ask every earnings season: how do a company's reported fundamentals, its share price and the tone of its news coverage move together?\n\nThe pipeline pulls quarterly financials from SEC EDGAR, daily prices from a market data API, and headlines from news APIs, lands everything in a single PostgreSQL warehouse, scores headline sentiment, and serves it through a dashboard covering 25 companies across 8 sectors. I owned the SEC EDGAR ingestion and set up the team's shared database.",
    problem: "The information needed to understand a company's quarter lives in three disconnected places:\n\n• Fundamentals are buried in SEC filings, in XBRL facts with inconsistent tags and reporting periods across companies.\n\n• Prices sit in market data APIs with their own tickers, calendars and rate limits.\n\n• News coverage is unstructured text with no reliable link to the company it mentions.\n\nAnalysts typically stitch these together by hand in spreadsheets. The engineering challenge was to integrate all three into one consistent, queryable model that refreshes itself without manual work.",
    goals: {
      goals: [
        "Ingest three heterogeneous sources directly from their APIs into one warehouse",
        "Model the data so fundamentals, prices and news join cleanly on company and date",
        "Refresh automatically on a schedule, with no notebook re-runs",
        "Present the result in a dashboard a non-technical user can navigate in seconds"
      ],
      nonGoals: [
        "Generating trading signals or investment recommendations",
        "Real-time, intraday market data",
        "Full-text analysis of entire filings (we focus on reported financial facts)"
      ]
    },
    approach: [
      {
        title: "SEC EDGAR ingestion (my workstream)",
        description: "I built the ingestion layer for company filings, pulling financial facts for each company from EDGAR's APIs and standardizing them into quarterly records (revenue, net income and EPS) that the dashboard uses for margins and year-over-year growth.\n\nThe main difficulty is consistency. Companies report the same concept under different tags and fiscal calendars, so facts have to be standardized before they can be compared across companies. The warehouse now holds 1,637 quarterly reports."
      },
      {
        title: "A single warehouse, loaded straight from the APIs",
        description: "Data flows from the APIs through Python's requests library directly into PostgreSQL, with no intermediate files. I set up the shared database on Neon so every teammate wrote to the same source of truth from day one.\n\nCompanies, daily prices, quarterly financials and news articles are separate tables keyed on ticker and date, which lets the dashboard compute returns, year-over-year growth and 30-day news tone with plain SQL."
      },
      {
        title: "News coverage and sentiment",
        description: "Headlines from NYT and NewsAPI are matched to companies and scored with VADER, a lexicon-based sentiment model. Each company's last 30 days of coverage rolls up into an average tone (positive, neutral or negative) shown alongside its price and earnings. The warehouse holds more than 61,000 articles."
      },
      {
        title: "Automation and delivery",
        description: "A scheduled GitHub Actions job re-runs ingestion daily, so prices, filings and news stay current without anyone opening a notebook. A Flask app on Vercel serves the dashboard: a market overview with sector performance and the biggest daily moves, a sortable company table, and a page for each company covering price history, financials and headlines."
      }
    ],
    technicalDecisions: [
      {
        title: "PostgreSQL as the only database",
        description: "The course offered MongoDB, Neo4j and Spark as well. Our data is relational and modest in size, so one well-modeled Postgres warehouse kept joins simple and avoided syncing between stores."
      },
      {
        title: "Managed Postgres on Neon",
        description: "A hosted, shared instance meant the team, the scheduled job and the dashboard all read and write the same database."
      },
      {
        title: "VADER for sentiment",
        description: "Fast, transparent and free to run on every headline in a scheduled job. We accepted lower nuance than a finance-tuned language model in exchange for speed and explainability."
      },
      {
        title: "Flask on Vercel",
        description: "A lightweight server-rendered app on top of SQL, so the dashboard stays thin and the logic lives in the warehouse."
      }
    ],
    tradeoffs: "We kept the scope tight so the core pipeline would be reliable:\n\n• 25 companies rather than a full index, chosen to cover 8 sectors.\n\n• Headline-level sentiment rather than full article text.\n\n• A daily batch refresh rather than streaming.\n\nThese choices kept the pipeline simple enough to run unattended every day.",
    results: [
      "A live dashboard covering 25 companies across 8 sectors",
      "1,637 quarterly reports from SEC EDGAR, 2,500 daily price records and more than 61,000 news articles in one warehouse",
      "Automatic daily refresh through GitHub Actions, with no manual steps",
      "Fundamentals, price moves and news tone visible side by side for every company"
    ],
    nextSteps: [
      "Sharper entity matching, so headlines that only mention a company in passing are filtered out",
      "A finance-tuned sentiment model to compare against the VADER baseline",
      "Testing whether shifts in news tone lead or lag price moves around earnings",
      "Data-quality checks and alerts when a source fails during the daily refresh"
    ],
    reflection: "Most of the work in this project was not the dashboard. It was making three messy sources agree on what a company, a quarter and a date mean. Owning the EDGAR layer taught me how much analytical credibility depends on data modeling decisions made long before anyone sees a chart."
  },
  {
    projectId: "consulting-case-simulator",
    subtitle: "Designing an AI-assisted system to practice structured thinking under ambiguity",
    role: "Product · Design · Engineering",
    stack: ["Next.js", "TypeScript", "OpenAI API", "PostgreSQL", "Vercel"],
    timeline: "2–3 weeks",
    status: "Active, iterating",
    overview: "Consulting case interviews test how candidates think — not just whether they reach the right answer. Yet most preparation tools focus on memorized frameworks, static case books, or expensive coaching, making it difficult to practice independently and get objective feedback.\n\nI built the Consulting Case Simulator to replicate the experience of a real case interview: guiding users through structured problem-solving, evaluating their reasoning, and delivering clear, actionable feedback.",
    problem: "Aspiring consultants face three main challenges when preparing for case interviews:\n\n• Lack of structure: Practice often jumps straight to analysis without clarifying objectives or constraints.\n\n• Limited feedback: Solo practice provides no signal on why an answer was strong or weak.\n\n• Accessibility: High-quality prep resources are expensive and difficult to scale.\n\nMost tools optimize for correctness. I wanted to optimize for clarity of thinking.",
    goals: {
      goals: [
        "Enable users to practice consulting cases independently",
        "Emphasize structured thinking over \"right answers\"",
        "Provide interviewer-style feedback that is specific and constructive",
        "Create an end-to-end experience that mirrors a real interview"
      ],
      nonGoals: [
        "Replacing live mock interviews",
        "Teaching industry trivia or trick cases",
        "Optimizing for speed or gamification"
      ]
    },
    approach: [
      {
        title: "Case Flow Design",
        description: "I structured each case to follow the natural progression of a real interview:\n\n• Clarifying the objective — Users must ask the right questions before analyzing anything.\n\n• Market sizing / demand estimation — Focus on assumptions and logic rather than exact numbers.\n\n• Revenue and cost drivers — Identify what actually matters to the business.\n\n• Risks and tradeoffs — Demonstrate judgment and business intuition.\n\n• Final recommendation — Synthesize insights clearly and confidently.\n\nThis flow reinforces disciplined thinking and prevents users from jumping ahead prematurely."
      },
      {
        title: "Scoring Philosophy",
        description: "Rather than grading answers as \"correct\" or \"incorrect,\" responses are evaluated across four dimensions:\n\n• Structure: Clear, MECE thinking and logical organization\n\n• Logic: Step-by-step reasoning and defensible assumptions\n\n• Business Insight: Relevance of drivers and risks identified\n\n• Communication: Clarity and conciseness of explanation\n\nThis mirrors how interviewers actually assess candidates."
      },
      {
        title: "AI Feedback Strategy",
        description: "The AI acts as a case interviewer, not a tutor.\n\nKey design principles:\n\n• Feedback is framed in a consulting tone\n\n• Explanations focus on why something worked or didn't\n\n• Generic praise is avoided in favor of concrete suggestions\n\n• Emphasis is placed on framing and prioritization\n\nPrompting was iterated to balance consistency with nuanced evaluation."
      }
    ],
    technicalDecisions: [
      {
        title: "Next.js (App Router)",
        description: "Enabled clean separation of client and server logic"
      },
      {
        title: "Server-side AI calls",
        description: "Prevented API key exposure and improved reliability"
      },
      {
        title: "PostgreSQL",
        description: "Structured storage for cases, responses, and scoring"
      },
      {
        title: "Vercel deployment",
        description: "Fast iteration and production-ready hosting"
      }
    ],
    tradeoffs: "To ship a focused MVP, I intentionally deferred several features:\n\n• Voice-based mock interviews\n\n• Adaptive difficulty based on past performance\n\n• Peer benchmarking and leaderboards\n\nI chose depth over breadth — ensuring a complete, polished core experience rather than a wide but shallow feature set.",
    results: [
      "Users can complete a full case end-to-end independently",
      "Feedback latency averages under a few seconds",
      "The system consistently highlights structural strengths and weaknesses",
      "Early users report clearer understanding of how interviewers evaluate responses"
    ],
    nextSteps: [
      "Adaptive case difficulty based on prior performance",
      "Voice input to simulate live interviews",
      "Benchmarking against anonymized peer performance",
      "More granular rubric calibration for scoring"
    ],
    reflection: "Building this project forced me to formalize instincts I had developed through consulting experience and coursework. Translating \"good thinking\" into a system made clear how much of problem-solving is about framing, not answers."
  },
  {
    projectId: "capital-markets-ai-lab",
    subtitle: "AI-Driven Stress Intelligence & Risk Analytics Platform",
    role: "Product · Design · Engineering",
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "Supabase", "Tailwind CSS", "Recharts"],
    timeline: "Ongoing",
    status: "Active",
    overview: "Capital Markets AI Lab is an AI-powered decision engine designed to simulate financial fragility under macroeconomic stress and translate complex financial disclosures into actionable risk intelligence.\n\nThe platform combines quantitative modeling (Monte Carlo simulations, stress testing, capital ratio impact) with AI-driven disclosure analysis to generate executive-level risk briefings.\n\nThis project sits at the intersection of Financial Services Risk & Regulatory, Capital Markets Transformation, Quantitative Finance, and Applied AI.",
    problem: "Financial institutions and investors rely on fragmented systems to assess risk:\n\n• Excel-based stress testing\n\n• Manual review of 10-K risk disclosures\n\n• Separate dashboards for liquidity, capital, and earnings\n\nThese workflows are time-consuming and siloed. More importantly, they lack an integrated intelligence layer that connects quantitative stress modeling with qualitative disclosure analysis.\n\nAs macro volatility increases and regulatory scrutiny tightens, the ability to quickly assess capital fragility and disclosure risk becomes critical. I wanted to build a system that bridges that gap.",
    goals: {
      goals: [
        "Provide a unified interface for stress testing, disclosure analysis, and executive briefings",
        "Bridge quantitative stress modeling with qualitative disclosure analysis",
        "Transform static financial data into forward-looking risk insight",
        "Enable capital fragility and disclosure risk assessment in seconds"
      ],
      nonGoals: [
        "Replacing dedicated regulatory reporting systems",
        "Full Basel-style capital adequacy modeling (initially)",
        "Real-time market data integration in MVP"
      ]
    },
    approach: [
      {
        title: "Stress Testing Engine",
        description: "The engine supports interest rate shock simulation, revenue contraction modeling, debt servicing capacity recalculation, and liquidity runway analysis.\n\n• Monte Carlo Value-at-Risk simulation\n\n• Fragility scoring (0–100 risk index)\n\nUsers can run macro stress scenarios (e.g., rate shocks, revenue contraction, liquidity freezes) and simulate capital deterioration and liquidity burn."
      },
      {
        title: "AI Disclosure Analysis",
        description: "The platform parses 10-K risk factors and applies sentiment analysis of regulatory language.\n\n• Litigation and compliance keyword clustering\n\n• Earnings quality red flag detection\n\n• Disclosure density scoring\n\nThis layer turns complex disclosures into structured risk signals."
      },
      {
        title: "Executive Brief Generator",
        description: "Generates board-ready risk summaries in seconds.\n\n• Capital ratio impact visualization\n\n• Liquidity deterioration charts\n\n• AI-generated strategic recommendations\n\nThe goal is to make complex risk intelligence decision-ready for leadership."
      }
    ],
    technicalDecisions: [
      {
        title: "Frontend (Next.js, TypeScript)",
        description: "Tailwind CSS for styling; Recharts for interactive visualizations. Clean separation of UI and data flow."
      },
      {
        title: "Backend (Python, FastAPI)",
        description: "Pandas / NumPy for financial modeling; Monte Carlo simulation engine; NLP processing for disclosure analysis."
      },
      {
        title: "Database (Supabase / Postgres)",
        description: "Structured storage for scenarios, results, and disclosure metadata. Designed to scale into peer benchmarking and portfolio-level aggregation."
      }
    ],
    tradeoffs: "The system is structured to scale into peer benchmarking, Basel-style capital modeling, and portfolio-level aggregation. The MVP prioritizes a single-entity stress and disclosure workflow over multi-entity or real-time market data integration.",
    results: [
      "Practical application of risk modeling concepts (VaR, duration, capital adequacy)",
      "Integration of AI into financial analytics workflows",
      "Demonstrated understanding of regulatory and capital markets infrastructure",
      "Ability to design institutional-grade systems from first principles",
      "Tools that reframe how risk is understood and communicated"
    ],
    nextSteps: [
      "Peer benchmarking and comparative analytics",
      "Basel-style capital modeling expansion",
      "Portfolio-level aggregation",
      "Tighter integration of disclosure signals with stress scenarios"
    ],
    reflection: "Building this platform deepened my understanding of the relationship between macro shocks and capital fragility, how disclosure language signals underlying operational risk, and the gap between quantitative finance theory and real-world implementation. It reinforced that AI can augment, but not replace, human financial judgment — and that I care deeply about building tools that make complex systems more transparent and decision-ready."
  }
];
