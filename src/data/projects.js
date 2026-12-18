const talentRadarProject = {
    id: 7,
    slug: 'talentradar',
    title: 'TalentRadar',
    date: 'Jul 2026',
    repo: '#',
    description:
      'Built an AI-powered job search intelligence platform on Palantir Foundry that helps F1-OPT and international students find high-fit roles, visa-friendly companies, warm contacts, and personalized outreach in one workflow.',
    bullets: [
      'Built an AI-powered job intelligence platform on Palantir Foundry OSDK for F-1 OPT and international students, ingesting all live job postings across hundreds of companies from 35+ ATS sources including Lever, Greenhouse, and Ashby into a continuously updated structured dataset, built as part of the Palantir Year at Palantir build challenge.',
      'Modeled Jobs, Candidates, MatchScores, and Contacts as Palantir Foundry ontology objects so search, scoring, caching, and downstream agentic workflows operate on governed structured data with full lineage.',
      'Built resume parsing with PDF.js and an AIP Logic function that extracts skills, target titles, education, and previous employer from uploaded PDFs, feeding candidate profiles into the matching pipeline.',
      'Integrated People Data Labs for contact discovery across matched companies, prioritizing NYU alumni contacts and generating personalized LinkedIn outreach drafts via AIP Logic for each shortlisted role, with visa sponsorship compatibility flagged automatically.',
      'Built a React and TypeScript frontend using Palantir OSDK with asyncIter pagination for browsing thousands of live jobs, real-time filtering by match score and visa sponsorship status, and one-click outreach draft generation with SSE streaming.',
    ],
    tech: ['Palantir Foundry', 'AIP Logic', 'Python', 'PDF.js', 'Ontology', 'People Data Labs'],
    color: '#2F6F73',
    assetsBase: '/projects/talentradar',
    demoVideo: 'https://youtu.be/aSHw1Lkzvpo',
    architectureImage: '/projects/talentradar/architecture.jpg',
    sourceCode: '#',
    resources: [],
    detail: {
      headline: 'An AI-powered job search intelligence platform on Palantir Foundry for international students navigating the US job market.',
      overview:
        'TalentRadar replaces blind job applications with a data-driven workflow for fit, sponsorship signal, networking, and outreach. Built entirely on Palantir Foundry, it combines live ATS job ingestion, ontology-backed candidate and job objects, AI match scoring, contact discovery, and personalized outreach drafting into a two-minute workflow for F1-OPT and international students.',
      achievement:
        'The main achievement is turning a fragmented, hours-long job search process into one integrated Foundry workflow: 3,600+ live roles from 35+ companies, resume-derived candidate profiles, ranked job matches, warm contact discovery, and ready-to-send outreach drafts.',
      architecture:
        'TalentRadar runs on Palantir Foundry. A Python ingestion pipeline detects each target company\'s ATS provider across Lever, Greenhouse, and Ashby, pulls live jobs through their APIs, and writes structured Job objects into the Foundry ontology. Candidate profiles are created from uploaded resumes using PDF.js and the extractResumeInfo AIP Logic function. The matchScorer and outreachDrafter AIP Logic functions operate over Candidate, Job, MatchScore, and Contact ontology objects, while People Data Labs powers contact discovery for alumni, previous-company connections, and engineers at the target company.',
      demo:
        'The demo shows a user moving from resume upload and company search to ranked job matches, visa-aware recommendations, discovered contacts, and a personalized LinkedIn outreach draft.',
      docs: [
        'Palantir Foundry ontology for Jobs, Candidates, MatchScores, and Contacts',
        'Python ATS ingestion across Lever, Greenhouse, Ashby, and custom web scraper',
        'Resume parsing with PDF.js and extractResumeInfo AIP Logic',
        'Parallel match scoring with skill gaps, visa compatibility, and Apply, Stretch, or Skip recommendations',
        'People Data Labs contact discovery for alumni, previous-company ties, and target-company engineers',
        'Personalized LinkedIn outreach generation with outreachDrafter',
      ],
      docDetails: {
        'Palantir Foundry ontology for Jobs, Candidates, MatchScores, and Contacts': [
          'TalentRadar\'s ontology is the backbone of the platform: four interconnected object types that store, relate, and serve all data flowing through the system.',
          'Job is the primary object type, ingested continuously from major companies across ATS platforms. Each object stores title, company, location, department, description, visa sponsorship, ATS source, work type, and job ID. The job URL is used as the primary key, which keeps pipeline reruns idempotent and prevents duplicate postings.',
          'Candidate stores the job seeker profile: name, skills, resume text, preferred roles, preferred locations, visa status, and years of experience. matchScorer and outreachDrafter both read from this object, so updating a profile immediately affects future scoring and outreach.',
          'MatchScore caches AI results with score, recommendation, skill overlap, skill gaps, title match, location match, visa flag, and job ID. Contact stores discovered people from People Data Labs, including role, company, category, LinkedIn URL, school overlap, and relevance score.',
          'The main tradeoff is strict primary-key matching on job URLs and fallback handling for Foundry datasource suffixes. The benefit is a clean ontology model that can support future Workshop dashboards and analytics without schema changes.',
        ],
        'Python ATS ingestion across Lever, Greenhouse, Ashby, and custom web scraper': [
          'The job_discovery.py pipeline is built to cover standard ATS APIs and proprietary job boards. It auto-detects the ATS for each company and falls back to a custom scraper when no supported ATS endpoint is available.',
          'For each company, the pipeline probes Lever, Greenhouse, then Ashby. The first endpoint returning a valid response is used, so adding a new company usually means adding its name to a list instead of writing company-specific ingestion logic.',
          'For proprietary careers pages, a Firecrawl-powered scraper extracts listings and normalizes them into the same schema as ATS-sourced roles. That keeps TalentRadar from being limited to only companies using Lever, Greenhouse, or Ashby.',
          'All sources are normalized into job ID, title, company, location, department, description, requirements, work type, visa sponsorship, ATS source, and fetched timestamp. HTML-heavy descriptions are cleaned before storage.',
          'Visa sponsorship is inferred from explicit language in each description. Positive sponsorship phrases map to YES, restrictive language maps to NO, and everything else is UNCLEAR so users see honest signal rather than false certainty.',
        ],
        'Resume parsing with PDF.js and extractResumeInfo AIP Logic': [
          'Resume parsing uses client-side text extraction followed by server-side AI structuring in Palantir AIP Logic.',
          'When a user uploads a resume PDF, PDF.js runs in the browser, reads the file as an ArrayBuffer, iterates through the pages, and concatenates text content into one resume string. That text is saved to the Candidate object through updateCandidateProfile.',
          'extractResumeInfo then reads candidate.resume_text and returns a typed struct with skills, recommended titles, education, and previousCompany. The React frontend uses that result to auto-populate profile fields without manual entry.',
          'Running the LLM step through AIP Logic keeps credentials server-side, provides audit logging, and lets the extraction logic evolve independently of the frontend.',
          'The result is a resume-to-profile flow that fills skills, target roles, education, and recent employer in under 10 seconds.',
        ],
        'Parallel match scoring with skill gaps, visa compatibility, and Apply, Stretch, or Skip recommendations': [
          'Match scoring is the core intelligence layer. Every eligible job is scored against the candidate profile through matchScorer, then cached in the Foundry ontology for instant repeat searches.',
          'Before any AI call, TalentRadar applies hard filters: jobs that explicitly reject sponsorship are removed, jobs outside preferred locations are removed unless remote, and senior roles are removed for candidates with too little experience.',
          'matchScorer takes a Candidate object and Job object and returns score, recommendation, skill overlap, skill gaps, title match, location match, experience match, and visa flag. It reads the full resume and job description for role-specific scoring rather than shallow keyword matching.',
          'Jobs are scored in parallel batches of five with Promise.all. The UI updates progress as each batch completes and re-sorts results by score, so the strongest roles surface before the full scoring run finishes.',
          'Scores are saved as MatchScore objects keyed by job ID. Cached scores load instantly on later searches, while a force-rescore path can bypass the cache and overwrite stale results after a profile change. Scores 7+ map to Apply, 5-6 to Stretch, and below 5 to Skip.',
        ],
        'People Data Labs contact discovery for alumni, previous-company ties, and target-company engineers': [
          'Contact discovery turns cold outreach into warmer outreach by finding people with a real connection to the candidate before a message is drafted.',
          'TalentRadar runs three People Data Labs searches for each target company: alumni from the candidate\'s university, people who previously worked at the candidate\'s last employer, and general engineers at the company as a fallback.',
          'Queries use PDL Elasticsearch syntax against job_company_website, such as palantir.com, instead of company name. That avoids false matches and gives cleaner results for companies with similar names.',
          'Results are deduplicated by PDL person ID and kept in priority order: alumni first, previous-company connections second, engineers third. Each contact receives a category badge so the user understands why that person was surfaced.',
          'Contacts are saved as Contact objects through createContact. Repeat company visits load contacts from Foundry instead of calling PDL again, saving API credits and reducing lookup latency.',
        ],
        'Personalized LinkedIn outreach generation with outreachDrafter': [
          'outreachDrafter generates LinkedIn messages that are specific to the role, the recipient, and the candidate\'s actual background.',
          'The function takes Candidate, Contact, and Job objects as inputs and returns a structured draft with subject, greeting, opening line, optional alumni line, four fit points, and closing.',
          'If the contact is tagged as an alum, the draft includes a short shared-school acknowledgment. If there is no alumni connection, that line is omitted rather than forced.',
          'The four fit points are generated from the job description and resume text. Each point references a concrete project or metric and connects it to a stated job requirement, avoiding generic lines like simply claiming strong Python skills.',
          'The UI presents the message with Copy and Open LinkedIn actions side by side, turning job discovery, contact selection, and a ready-to-send message into a workflow that can be completed in under two minutes.',
        ],
      },
    },
};

const projectOrder = [
  'ProjectCerebro',
  'Code Sensei',
  'Par$e',
  'Lead AI',
  'Crowd Monitoring System',
  'TalentRadar',
  'NYU Enrolls',
  'Parade Cam',
];

export const projects = [
  {
    id: 8,
    slug: 'parse',
    title: 'Par$e',
    date: 'Sep 2026',
    repo: 'https://github.com/JANARDHANAREDDYMS/Parse',
    description:
      'Built an evidence-backed order-form extraction system that turns tenant-scoped PDFs and SKU catalogs into validated, auditable order data.',
    bullets: [
      'Built an asynchronous FastAPI and PostgreSQL pipeline that preprocesses PDFs, extracts document structure, and uses OCR only when deterministic quality checks call for it.',
      'Added focused Claude agents for document analysis, SKU mapping, term triage, and commercial-term applicability, with narrow typed evidence retrieval tools and guarded finalization.',
      'Implemented deterministic normalization, provenance tracking, conservative term inheritance, reconciliation, and bounded semantic review so uncertain values remain explicit instead of being guessed.',
      'Evaluated the full pipeline against 50 held-out forms: 100% SKU precision, 87.9% SKU recall, and 100% accuracy on quantity, currency, unit price, listed value, service dates, and payment terms for matched items.',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Claude', 'React', 'PyMuPDF', 'Tesseract'],
    color: '#596B63',
    assetsBase: '/projects/parse',
    architectureImage: '/projects/parse/parse_architecture.svg',
    sourceCode: 'https://github.com/JANARDHANAREDDYMS/Parse',
    documentation: 'https://github.com/JANARDHANAREDDYMS/Parse/blob/main/README.md',
    resources: [
      {
        label: 'Source Code',
        href: 'https://github.com/JANARDHANAREDDYMS/Parse',
        description: 'Full implementation, migrations, evaluation scripts, and dashboard.',
      },
      {
        label: 'Project README',
        href: 'https://github.com/JANARDHANAREDDYMS/Parse/blob/main/README.md',
        description: 'Setup instructions, pipeline walkthrough, API usage, and benchmark results.',
      },
      {
        label: 'Architecture Diagram',
        href: '/projects/parse/parse_architecture.svg',
        description: 'Full system flow from PDF upload through persisted extraction and tenant-scoped results.',
      },
      {
        label: 'Architecture and Decision Notes',
        href: 'https://github.com/JANARDHANAREDDYMS/Parse/blob/main/PROJECT_NOTES.md',
        description: 'Architecture decisions, subsystem boundaries, evaluation findings, and implementation log.',
      },
      {
        label: 'Evaluation Results',
        href: 'https://github.com/JANARDHANAREDDYMS/Parse#results-and-accuracy',
        description: 'Full 50-document evaluation metrics, field accuracy, and known failure cases.',
      },
    ],
    detail: {
      headline: 'An evidence-backed PDF order-form pipeline that produces tenant-scoped, validated, and auditable normalized results.',
      overview: [
        'Par$e is a pipeline that reads a PDF order form and tells you what the customer actually bought, with proof. I built it around one rule: the model never gets the final word on its own. Plain code pulls the text, tables, and page images out of the PDF. Claude agents then read that saved evidence and make the judgment calls, like which catalog product a line item is. Code handles the rest: looking things up, checking the math, and saving results. Every accepted value can be traced back to where it came from in the document. If the system can\'t be sure, it flags the item for review instead of making something up.',
        'I chose a queue with workers, handlers, and a dispatcher over one large in-process workflow so scaling can start with more workers. Each stage runs as a job in a durable PostgreSQL queue. If a worker fails, the job can be retried without restarting the whole document, and independent work such as SKU mapping can fan out across workers. I ran all 50 held-out documents through the real API with several workers at once. That surfaced timeouts under concurrent load, so I added one automatic retry for document-analysis timeouts.',
        'I haven\'t load-tested Par$e with thousands of documents. At that scale, I expect Claude API rate limits and cost to be the first constraints, followed by PostgreSQL queue capacity; I would likely move to a dedicated broker if the queue became a bottleneck. The system is designed to scale horizontally by adding workers, but before production I would add upload idempotency and retries for the later stages.',
      ],
      achievement:
        'On the 50-document held-out evaluation, matched SKU predictions reached 100% precision. Quantity, currency, unit price, total listed value, service dates, and payment terms each reached 100% field accuracy across matched items. The system also records incomplete runs and uncertainty as explicit business outcomes.',
      architecture:
        'The full-screen diagram follows a PDF from the React dashboard into FastAPI, then through a durable PostgreSQL job queue and coordinated generic workers. Preprocessing persists a validated document representation; document analysis schedules SKU mapping and term enrichment in parallel; normalization joins their terminal results, applies deterministic rules, and persists a versioned result for the tenant-scoped API. Object storage holds source PDFs, renders, and canonical artifacts. Agents retrieve only bounded evidence through typed tools.',
      demo:
        'A demo video will be added here. The walkthrough will show PDF upload, pipeline progress, evidence-backed stage results, and the final normalized order form.',
      docs: [
        'PDF preprocessing and evidence inventory',
        'Document analysis and SKU mapping',
        'Term triage and commercial enrichment',
        'Normalization, validation, and semantic review',
        'Persistence, tenant isolation, and evaluation',
      ],
      docDetails: {
        'PDF preprocessing and evidence inventory': [
          'The preprocessing handler validates the PDF, extracts native text, positioned layout blocks, and tables, renders each page, and evaluates whether OCR is needed. Native and OCR representations remain separate, and every block and table receives a stable identifier for later evidence references.',
          'The canonical result is validated, compressed, checksummed, persisted, and reloaded before downstream analysis. Temporary local paths are not persisted or exposed; storage references are relative object keys.',
        ],
        'Document analysis and SKU mapping': [
          'Document analysis uses narrow retrieval tools for the document overview, search, selected page text, blocks, tables, renders, and evidence regions. It identifies product candidates, commercial status, raw terms, contract structure, and evidence without receiving unrestricted filesystem, SQL, or full-document access.',
          'Each eligible purchased or included candidate receives a tenant-scoped SKU mapping job. Deterministic retrieval builds a shortlist, then Claude returns MATCH, NO_MATCH, or AMBIGUOUS with cited evidence and catalog-version identity. Server-side validation guards finalization.',
        ],
        'Term triage and commercial enrichment': [
          'A compact triage pass classifies every raw term as document metadata, potentially line-item relevant, or uncertain. Potential and uncertain terms proceed to applicability reasoning; metadata remains preserved in the source analysis and is not misrepresented as an attempted attribution.',
          'The applicability stage uses targeted evidence retrieval to resolve document-wide, candidate-specific, or unknown scope and to extract raw commercial facts. Unknown is a valid outcome when evidence does not support a safe conclusion.',
        ],
        'Normalization, validation, and semantic review': [
          'Normalization waits until SKU mapping and term enrichment are terminal. Deterministic parsing handles supported money, dates, quantities, enums, inheritance, and Decimal reconciliation; field provenance records whether each value was extracted, inherited, or derived.',
          'A bounded, read-only semantic review considers only selected ambiguity or scope issues. It cannot override deterministic arithmetic or apply unsupported corrections. Results distinguish completed, review_required, and failed_validation business states.',
        ],
        'Persistence, tenant isolation, and evaluation': [
          'PostgreSQL stores the durable processing queue, run lineage, and relational projections. Object storage holds PDFs, page renders, and compressed canonical artifacts. organization_id scopes records, reads, tools, and API results; versioned runs preserve audit history.',
          'The evaluation harness uploads all 50 PDFs through the real API and compares outputs with held-out ground truth only after processing. The reported run achieved 100% SKU precision and 87.9% SKU recall; seven documents did not complete normalization because of timeouts, invalid agent output, or a harness shutdown timing issue.',
        ],
      },
    },
  },
  {
    id: 4,
    slug: 'projectcerebro',
    title: 'ProjectCerebro',
    date: 'May 2026',
    repo: 'https://github.com/JANARDHANAREDDYMS/projectcerebro',
    description:
      "Built a distributed EEG motor imagery system with cross-hardware model training, optimized inference, and Kafka-based data processing.",
    bullets: [
      "Architected a distributed BCI pipeline to decode intended movement from non-invasive EEG signals, ingesting 2048 Hz multi-channel EEG via Kafka, MNE, and Spark with sub-500ms processing latency and Cassandra, MongoDB, Redis, and pgvector storage.",
      "Built a cross-hardware transfer learning ensemble using EEGNet, EEG Conformer, and ShallowConvNet with Platt scaling, trained on 140K+ labeled trials across 162 subjects, reporting 79% macro F1 on held-out cross-hardware test data versus a 47% baseline.",
      "Trained the ensemble across 4 A100 GPUs using PyTorch DDP with torchrun and batch size 64 per GPU for rapid cross-hardware iteration; optimized ensemble inference with TensorRT FP16 on an A100 GPU, reducing inference latency from 250ms to 40–50ms, an 80%+ reduction over baseline FastAPI PyTorch serving.",
      "Rewrote the Kafka consumer in Go using goroutines to address Python concurrency bottlenecks and enable parallel execution, reducing processing latency from 3–5 seconds to under 500ms; built an MLflow evaluation gate to block model promotions failing macro F1 thresholds before deployment.",
    ],
    tech: ["PyTorch", "TensorRT", "Kafka", "PySpark", "MLflow", "Go", "LangGraph"],
    color: '#5B5F97',
    assetsBase: '/projects/projectcerebro',
    architectureImage: "/projects/projectcerebro/resume-architecture.html",
    sourceCode: 'https://github.com/JANARDHANAREDDYMS/projectcerebro',
    resources: [
      {
            "label": "Source Code",
            "href": "https://github.com/JANARDHANAREDDYMS/projectcerebro",
            "description": "Project source code."
      },
      {
            "label": "Architecture Diagram",
            "href": "/projects/projectcerebro/resume-architecture.html",
            "description": "System components and their responsibilities."
      }
],
    detail: {
      "headline": "Distributed EEG motor imagery processing with cross-hardware learning and optimized inference.",
      "overview": "Project Cerebro combines Kafka, MNE, and PySpark data processing with a PyTorch motor imagery ensemble. The system is designed to decode intended movement from non-invasive EEG. Training uses four A100 GPUs, while TensorRT FP16 optimizes ensemble inference. A Go Kafka consumer addresses processing concurrency, and an MLflow gate checks macro F1 before model promotion.",
      "architecture": "Kafka feeds EEG processing through MNE and Spark, with Cassandra, MongoDB, Redis, and pgvector storage. EEGNet, EEG Conformer, and ShallowConvNet form a Platt-scaled ensemble. PyTorch DDP distributes training across four A100 GPUs; TensorRT FP16 accelerates inference. Go handles concurrent consumer processing, and MLflow evaluates promotion eligibility.",
      "demo": "The diagram separates EEG processing, model training, inference optimization, and model promotion checks. Processing and inference timings describe different measurements.",
      "highlights": {"heading": "Reported results", "items": ["79% macro F1 versus a 47% baseline on held-out cross-hardware data.", "Four A100 GPUs for DDP training, batch size 64 per GPU.", "TensorRT FP16 inference: 250ms to 40–50ms.", "Go consumer processing: 3–5 seconds to under 500ms."]},
      "docs": [
            "EEG ingestion and processing",
            "Cross-hardware ensemble",
            "Four-GPU training and TensorRT inference",
            "MLflow evaluation gate"
      ],
      "docDetails": {
            "EEG ingestion and processing": [
                  "The pipeline handles 2048 Hz multi-channel EEG using Kafka, MNE, and Spark, with Cassandra, MongoDB, Redis, and pgvector storage. The BCI is intended for motor-imagery decoding; recorded-data evaluation does not establish live patient deployment.",
                  "The Go consumer uses goroutines for concurrent processing. Reported processing latency fell from 3–5 seconds to under 500ms. This processing figure is distinct from model inference latency."
            ],
            "Cross-hardware ensemble": [
                  "The ensemble combines EEGNet, EEG Conformer, and ShallowConvNet with Platt scaling. Training used 140K+ labeled trials across 162 subjects and approximately 79% macro F1 on held-out cross-hardware data, compared with a 47% baseline.",
                  "These are reported evaluation results. The 79% figure should not be interpreted as a claim of zero-shot performance or clinical validation."
            ],
            "Four-GPU training and TensorRT inference": [
                  "Training uses PyTorch Distributed Data Parallel with torchrun across four A100 GPUs and a batch size of 64 per GPU to support cross-hardware iteration.",
                  "TensorRT FP16 optimization on an A100 GPU reduced ensemble inference latency from approximately 250ms to 40–50ms, an 80%+ reduction relative to the baseline FastAPI PyTorch serving pipeline."
            ],
            "MLflow evaluation gate": [
                  "An MLflow evaluation gate blocks model promotions that fail macro F1 requirements before deployment."
            ]
      }
},
  },
  {
    id: 5,
    slug: 'lead-ai',
    title: 'Lead AI',
    date: 'May 2026',
    repo: 'https://github.com/JANARDHANAREDDYMS/LeadAI',
    description:
      "Built an agentic GTM intelligence platform that automates SDR research through parallel enrichment, autonomous tool selection, and live pipeline updates.",
    bullets: [
      "Built a 7-agent LangGraph pipeline with 5 parallel enrichment agents researching identity, financials, market conditions, and company values across external APIs, reducing reported manual SDR research time from 45 minutes to under 90 seconds.",
      "Implemented a ReAct-based agent loop with dynamic tool selection for autonomous research and context-aware API routing based on company type, disqualifying non-qualifying leads in under 15 seconds without downstream processing waste.",
      "Built a React and TypeScript frontend with SSE streaming and a live agent pipeline graph, backed by FastAPI, APScheduler for daily automation, and PostgreSQL for queue persistence.",
    ],
    tech: ["LangGraph", "FastAPI", "Python", "PostgreSQL", "React", "Anthropic API"],
    color: '#8A5A44',
    assetsBase: '/projects/lead-ai',
    architectureImage: "/projects/lead-ai/resume-architecture.html",
    sourceCode: 'https://github.com/JANARDHANAREDDYMS/LeadAI',
    resources: [
      {
            "label": "Source Code",
            "href": "https://github.com/JANARDHANAREDDYMS/LeadAI",
            "description": "Project source code."
      },
      {
            "label": "Architecture Diagram",
            "href": "/projects/lead-ai/resume-architecture.html",
            "description": "System components and their responsibilities."
      }
],
    detail: {
      "headline": "Parallel agent research for faster SDR prospect intelligence.",
      "overview": "LeadAI automates SDR research with a seven-agent LangGraph pipeline and five parallel enrichment agents. Research covers identity, financials, market conditions, and company values through external APIs. A ReAct-based loop selects tools and routes requests according to company context. React and TypeScript expose live pipeline progress through SSE from a FastAPI backend.",
      "architecture": "React and TypeScript provide the live pipeline graph. FastAPI coordinates LangGraph research, with five parallel enrichment agents within a seven-agent pipeline. The ReAct loop dynamically selects tools and external APIs based on company type. APScheduler supports daily automation, and PostgreSQL persists the queue.",
      "demo": "The diagram shows the application, research orchestration, and supporting scheduling and queue components. It does not prescribe an undocumented dependency order between qualification and individual enrichment agents.",
      "highlights": {"heading": "Workflow results", "items": ["Seven agents, including five parallel enrichment agents.", "Reported SDR research time: 45 minutes to under 90 seconds.", "Non-qualifying leads disqualified in under 15 seconds.", "Live pipeline progress through SSE; daily scheduling and persistent queues."]},
      "docs": [
            "Parallel research pipeline",
            "ReAct research and qualification",
            "Live pipeline interface",
            "Scheduling and persistence"
      ],
      "docDetails": {
            "Parallel research pipeline": [
                  "Seven LangGraph agents coordinate research, including five parallel enrichment agents covering identity, financials, market conditions, and company values through external APIs.",
                  "The reported workflow reduces approximately 45 minutes of manual SDR research to under 90 seconds. This is a reported result, not a guaranteed runtime for every lead."
            ],
            "ReAct research and qualification": [
                  "The ReAct-based loop uses dynamic tool selection and context-aware API routing based on company type.",
                  "Non-qualifying leads are disqualified in under 15 seconds to avoid unnecessary downstream processing."
            ],
            "Live pipeline interface": [
                  "The React and TypeScript frontend displays a live agent pipeline graph. Server-Sent Events stream progress from FastAPI so users can see research activity as the workflow runs."
            ],
            "Scheduling and persistence": [
                  "APScheduler supports daily automation, while PostgreSQL persists the queue."
            ]
      }
},
  },
  {
    id: 6,
    slug: 'paradecam',
    title: 'Parade Cam',
    date: 'Jun 2026',
    repo: '#',
    description:
      'Built a Knicks parade camera viewer after I could not find a good place to watch the parade online, using NYC traffic camera feeds so my friend and I could follow the route live.',
    bullets: [
      'Created a standalone live-viewing page at janardhanr.com/paradecam with a main camera, secondary camera strip, route map, clock, and event status indicator.',
      'Integrated NYC traffic camera image endpoints with automatic cache-busting refreshes, error states, and retry behavior for unreliable live camera feeds.',
      'Mapped parade-adjacent camera locations with Leaflet, letting viewers switch feeds from either the map markers or the secondary camera panels.',
      'Designed a Knicks-themed responsive interface with desktop and mobile backgrounds, zoom and pan controls, and quick visual context for each selected camera.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Leaflet', 'NYC DOT'],
    color: '#006BB6',
    assetsBase: '/paradecam',
    demoVideo: '/paradecam/index.html',
    pipelineDiagram: '/paradecam/index.html',
    sourceCode: '#',
    liveUrl: 'https://janardhanr.com/paradecam/',
    resources: [
      {
        label: 'Live App',
        href: 'https://janardhanr.com/paradecam/',
        description: 'Standalone Knicks Parade Cam viewer using NYC traffic camera feeds.',
      },
    ],
    detail: {
      headline: 'A quick-build live camera hub for watching the Knicks parade through NYC traffic cameras.',
      overview:
        'Parade Cam came from a practical problem: I could not find a reliable place to watch the Knicks parade online, so I built a small web app that let me and my friend follow the route through NYC traffic camera feeds. The page combines live-refreshing camera images, a route map, camera switching, and Knicks-themed event UI into one shareable link.',
      achievement:
        'The main win was speed and usefulness: a standalone viewer that turned scattered NYC DOT camera endpoints into one simple parade-watching experience at janardhanr.com/paradecam.',
      architecture:
        'Parade Cam is a static HTML, CSS, and JavaScript app served from the portfolio public directory. It uses Leaflet for the map, predefined NYC traffic camera endpoints for live images, timed refreshes for current frames, and client-side state to switch the main feed, update secondary feeds, and handle camera load errors.',
      demo:
        'The embedded app shows the full Parade Cam experience: a main camera feed, secondary cameras, parade route map, live status, camera labels, and zoom controls.',
      docs: [
        'NYC traffic camera feed integration',
        'Leaflet route map and camera markers',
        'Main and secondary camera switching',
        'Auto-refresh, cache busting, and retry behavior',
        'Knicks-themed responsive event interface',
        'Standalone static deployment under /paradecam',
      ],
    },
  },
  {
    id: 1,
    slug: 'code-sensei',
    title: 'Code Sensei',
    date: 'May 2025',
    repo: 'https://github.com/JANARDHANAREDDYMS/code-sensei',
    description:
      "Built an agentic AI-powered interview platform with specialized assessment and hint agents, external session state, progressive hints, and isolated code execution.",
    bullets: [
      "Built an agentic AI-powered interview platform with specialized Assessment and Hint Agents using stateless architecture and persisting all session state externally in DynamoDB and Redis.",
      "Implemented progressive per-question hint tracking across three levels, from conceptual nudges to pseudocode, with controlled context retrieval to constrain solution disclosure while minimizing prompt token usage.",
      "Built isolated code execution environments using ECS Fargate with CPU and memory caps; tested agent behavior against prompt-injection attempts including role bypass and session manipulation, refining responses to guide reasoning rather than reveal solutions.",
    ],
    tech: ["Go", "TypeScript", "React", "AWS EKS", "ECS", "DynamoDB", "LangGraph", "PyTorch"],
    color: '#E63946',
    assetsBase: '/projects/code-sensei',
    architectureImage: "/projects/code-sensei/resume-architecture.html",
    sourceCode: 'https://github.com/JANARDHANAREDDYMS/code-sensei',
    detail: {
      "headline": "Specialized assessment and hint agents with isolated code execution.",
      "overview": "Code Sensei is an agentic interview platform with separate Assessment and Hint Agents. The agents use stateless architecture, persisting session state externally in DynamoDB and Redis. Progressive per-question hint levels and controlled context retrieval guide candidates toward reasoning. Submitted code runs in ECS Fargate environments with CPU and memory caps.",
      "architecture": "The Assessment Agent and Hint Agent use external DynamoDB and Redis session state. The hinting workflow tracks three levels per question, from conceptual nudges to pseudocode, with controlled context retrieval. ECS Fargate provides isolated code execution with CPU and memory caps.",
      "demo": "The diagram shows the two agent responsibilities, external session state, and resource-capped execution. It makes no claim about measured concurrent-user capacity or additional sandbox controls.",
      "highlights": {"heading": "Agent and execution design", "items": ["Separate Assessment and Hint Agents with external DynamoDB and Redis state.", "Three hint levels, from conceptual nudges to pseudocode.", "ECS Fargate execution with CPU and memory caps.", "Adversarial testing for role bypass and session manipulation."]},
      "docs": [
            "Assessment and external session state",
            "Progressive hints and controlled context",
            "Isolated code execution",
            "Adversarial agent testing"
      ],
      "docDetails": {
            "Assessment and external session state": [
                  "The platform separates assessment and hint responsibilities into two specialized LLM agents. Session state is persisted externally in DynamoDB and Redis rather than retained as agent-local state.",
                  "Keeping session state external allows the agents to remain stateless."
            ],
            "Progressive hints and controlled context": [
                  "Per-question tracking constrains the Hint Agent across three levels, progressing from conceptual nudges to pseudocode. Controlled context retrieval limits the information used for hint generation while minimizing prompt token usage.",
                  "The hinting workflow is designed to guide reasoning without immediately disclosing a solution."
            ],
            "Isolated code execution": [
                  "Submitted code runs in isolated ECS Fargate execution environments with CPU and memory caps."
            ],
            "Adversarial agent testing": [
                  "Agent behavior was tested against prompt-injection attempts, including role bypass and session manipulation. The testing and refinement focused on redirecting candidates toward reasoning rather than revealing solutions.",
                  "These tests describe agent behavior, not comprehensive sandbox certification or proof that all attacks are prevented."
            ]
      }
},
  },
  talentRadarProject,
  {
    id: 2,
    slug: 'nyu-enrolls',
    title: 'NYU Enrolls',
    date: 'Dec 2025',
    repo: 'https://github.com/JANARDHANAREDDYMS/nyuenrolls',
    description:
      'Developed and optimized a course enrollment system using Django and PostgreSQL, incorporating natural language search, resulting in 30% faster enrollment processing.',
    bullets: [
      'Implemented a point-based course waitlisting alternative combining registration timestamps and student preferences, using a priority queue with Django and PostgreSQL backend services.',
      'Evaluated the working application with approximately 100 students in a classroom setting and reported approximately 30% faster enrollment processing through comparative regression testing.',
      'Built supporting infrastructure with Docker and AWS EKS and conducted simulated infrastructure load testing involving 10,000 concurrent users.',
      'Collaborated with NYU program directors and IT personnel to explain the proposed approach and recommend improvements; the project remained separate from the official university enrollment system.',
    ],
    tech: ['Django', 'PostgreSQL', 'AWS EKS', 'Docker', 'GCP', 'Pandas', 'scikit-learn'],
    color: '#457B9D',
    assetsBase: '/projects/nyu-enrolls',
    demoVideo: '/projects/nyu-enrolls/demo.mp4',
    architectureImage: '/projects/nyu-enrolls/architecture.png',
    sourceCode: 'https://github.com/JANARDHANAREDDYMS/nyuenrolls',
    detail: {
      headline: 'A scalable enrollment platform with search, waitlisting, analytics, and administrative tooling.',
      overview: 'Placeholder overview for the NYU Enrolls project case study.',
      architecture: 'Placeholder architecture notes for Django services, PostgreSQL, analytics jobs, deployment, and integration points.',
      demo: 'Placeholder for a working demo video.',
      docs: ['Enrollment workflow', 'Waitlist correctness', 'Search and analytics', 'Deployment notes'],
    },
  },
  {
    id: 3,
    slug: 'crowd-monitoring-system',
    title: 'Crowd Monitoring System',
    date: 'May 2024',
    repo: 'https://github.com/JANARDHANAREDDYMS/yoloposemodel',
    description:
      'Developed a deep learning system for crowd monitoring at college events by fine-tuning YOLOPosev8 on biased datasets, achieving 90% mAP@0.5 for human detection.',
    bullets: [
      'Fine-tuned a YOLOPose v8 object detection model on a custom annotated crowd dataset with human bias, achieving 92.1% accuracy for person detection and keypoint localization in dense, occluded outdoor scenes.',
      'Built an automated homography pipeline using OpenCV and the pinhole camera model to transform 2D pixel coordinates from YOLOPose keypoint outputs into real-world spatial coordinates, enabling accurate distance estimation and color-coded crowd density mapping.',
      'Integrated real-time density alerts for public safety authorities, generating color-coded crowd distribution maps and triggering threshold-based notifications during live events.',
      'Published findings as an IEEE paper at NMITCON 2024 (DOI: 10.1109/NMITCON62075.2024.10698968), with the system providing real-time situational awareness and density alerts validated across college events.',
    ],
    tech: ['PyTorch', 'OpenCV', 'YOLOPose', 'Homography', 'DeepSORT'],
    color: '#2A9D8F',
    assetsBase: '/projects/crowd-monitoring-system',
    demoVideo: '/projects/crowd-monitoring-system/demo.mp4',
    architectureImage: '/projects/crowd-monitoring-system/architecture.png',
    sourceCode: 'https://github.com/JANARDHANAREDDYMS/yoloposemodel',
    detail: {
      headline: 'A computer vision system for real-time crowd density estimation, inter-person distance measurement, and safety alert generation at large events.',
      overview:
        'The Crowd Monitoring System detects people in crowded outdoor scenes, tracks their movement, estimates real-world distances between them, and generates color-coded density maps and threshold-based safety alerts in real time. The pipeline begins with a YOLOPose v8 model fine-tuned on a custom annotated dataset with human bias, achieving 92.1% accuracy for person detection and keypoint localization in dense, occluded scenes. Detected keypoints feed into a DeepSORT multi-object tracking layer that maintains identity continuity across frames even when people temporarily disappear behind others. An automated homography pipeline using OpenCV and the pinhole camera model transforms 2D pixel coordinates from keypoint outputs into real-world ground-plane spatial coordinates, enabling accurate inter-person distance estimation rather than image-space approximations. Color-coded density maps are generated in real time and threshold-based alerts are triggered when crowd density or inter-person distance violations exceed configurable limits. The system was published as an IEEE paper at NMITCON 2024 (DOI: 10.1109/NMITCON62075.2024.10698968).',
      architecture:
        'The system combines YOLOPose v8 detection, DeepSORT tracking, OpenCV homography calibration, real-world distance estimation, density-map generation, and threshold-based alerting into a real-time crowd monitoring pipeline.',
      demo:
        'The workflow shows live video moving through pose detection, persistent tracking, homography-based coordinate transformation, density-map generation, and alert overlays.',
      docs: ['Model Training', 'Tracking Pipeline', 'Homography Calibration', 'Alerting Workflow'],
      docDetails: {
        'Model Training': [
          'The base model is YOLOPose v8, a pose estimation variant of YOLOv8 that simultaneously detects bounding boxes and 17 body keypoints per person. The pretrained model was fine-tuned on a custom annotated crowd dataset constructed with human bias, meaning images were selected and augmented to emphasize crowded, occluded, and partially visible people rather than isolated individuals in open scenes.',
          'Fine-tuning used standard YOLOv8 training with transfer learning, freezing the backbone and training the detection and pose heads on the custom dataset. Hyperparameters including learning rate, batch size, and augmentation settings were tuned on a held-out validation split. The fine-tuned model achieved 92.1% accuracy for person detection and keypoint localization, a significant improvement over the pretrained baseline on dense crowd scenes. The model runs inference in real time on standard GPU hardware at frame rates suitable for live event monitoring.',
        ],
        'Tracking Pipeline': [
          'Person detection alone is not sufficient for crowd monitoring because a density map built from per-frame detections cannot distinguish whether ten people are stationary or the same person detected ten times across frames. Accurate density estimation requires stable identity tracking across time.',
          'DeepSORT was integrated as the multi-object tracking layer. DeepSORT combines a Kalman filter for motion prediction with a deep appearance descriptor that matches detections to existing tracks based on both spatial proximity and visual similarity. This allows the system to maintain track identity when people are temporarily occluded, overlap with others, or move quickly across the frame. Each tracked person is assigned a persistent ID that persists across frames, enabling accurate counting, density estimation, and trajectory analysis over time.',
        ],
        'Homography Calibration': [
          'Standard bounding box detection gives pixel coordinates, which tell you where someone is in the image but not how far they are from another person in the real world. A distance of 100 pixels means very different things depending on whether the camera is close or far, angled or overhead.',
          'The automated homography pipeline solves this by computing a transformation matrix that maps 2D pixel coordinates to real-world ground-plane coordinates. The pipeline uses OpenCV to detect a set of reference points in the scene, either manually annotated or automatically detected using known geometric features, and computes the homography matrix that maps image space to world space using the pinhole camera model. Once calibrated, any pixel coordinate from the detection output can be transformed to a real-world position in meters. Inter-person distances are then computed in real-world coordinates rather than image space, giving accurate distance estimates regardless of camera angle, height, or zoom level.',
        ],
        'Alerting Workflow': [
          'The alerting system operates on the real-world coordinate outputs from the homography pipeline and the density estimates from the tracking pipeline. Two types of alerts are generated.',
          'Density alerts fire when the number of tracked people per unit area exceeds a configurable threshold. The scene is divided into a grid and each cell is colored on a spectrum from green to red based on occupancy. Cells exceeding the density threshold trigger a visual alert on the monitoring dashboard and can be configured to send notifications to event staff.',
          'Distance alerts fire when two tracked individuals are estimated to be within a configurable minimum distance of each other in real-world coordinates. These were designed for social distancing monitoring but apply to any scenario where proximity detection matters. Both alert types are generated in real time and overlaid on the live video feed alongside the color-coded density map.',
        ],
      },
    },
  },
].sort((a, b) => projectOrder.indexOf(a.title) - projectOrder.indexOf(b.title));

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
