// ─────────────────────────────────────────────────────────────────────────────
// Mohit Singh · Technical Product Manager portfolio.
// Every figure comes from Mohit's résumés (Technical Product Manager, Field AI Product Manager,
// AI Customer Service PM, OSN Sr Tech Product & Delivery Manager). See CONFIRM.md for conflicts.
// ─────────────────────────────────────────────────────────────────────────────

const seq = (actors, steps, outcome) => ({ actors, steps, outcome });

const content = {
  draft: false,

  theme: { accent: '#0071e3', pale: '#e8f1fc', paleInk: '#0058b0' },

  seo: {
    title: 'Mohit Singh · Forward Deployed AI Product Manager & AI Delivery Manager, Dubai',
    description:
      'Forward Deployed AI Product Manager and AI Delivery Manager in Dubai. Vertex AI recommendations (+32% retention), an AI CMS that saves 2,280 hours a month, and a $12M+ ARR white-label SaaS platform built with telco partners.',
    keywords: ['Forward Deployed AI Product Manager', 'AI Delivery Manager', 'AI Delivery Manager Dubai', 'Forward Deployed AI Product Manager Dubai', 'AI product manager UAE', 'Mohit Singh', 'Mohit Singh Dubai', 'Mohit Singh technical product manager', 'subscription lifecycle management', 'Android TV product manager', 'B2B2C and B2C product', 'MyOSN app product manager', 'AI CMS product manager', 'AI recommendation engine product manager', 'AI product manager Dubai', 'vendor and partner management', 'microservices'],
    faq: [
      { q: 'Who is Mohit Singh?', a: 'Mohit Singh is a Forward Deployed AI Product Manager and AI Delivery Manager in Dubai with 13+ years in SaaS and complex platforms. He works next to customers and telco partners, started as a software engineer, builds AI with Claude Code, and is certified as a SAFe 6 POPM, IBM AI Product Manager and PMP.' },
      { q: "What products has Mohit Singh shipped?", a: "A multi-tenant white-label SaaS platform for telcos that reached $12M+ ARR and Project of the Year 2025, an AI recommendation engine with a 32% retention uplift, and an agentic content workflow that cut publishing from 48 hours to 18 minutes and saves 2,280 hours a month." },
      { q: "What is Mohit Singh's technical depth as a product manager?", a: "He writes technical PRDs, data flows, schemas and API contracts across 30+ integrations (REST, SOAP, OAuth 2.0, JWT), has approved microservices architecture on AWS and Kubernetes, and uses SQL and Python for analysis and prototypes." },
      { q: "Has Mohit Singh worked in regulated industries?", a: "Yes: GDPR and UAE PDPL across 6M+ users, PCI-DSS payments, FINRA banking, HIPAA healthcare, AML and KYC automation, and SOC 2 readiness. He secured 6 regulatory approvals 3 weeks ahead of deadline." },
      { q: "Is Mohit Singh open to new roles?", a: "Yes. He is open to technical product manager and AI product manager roles in the UAE and beyond, and is willing to relocate." },
      { q: 'What has Mohit Singh built as a product manager for telcos?', a: 'A white-label B2B2C platform for Vodafone Qatar, Omantel and du that reached $12M+ ARR, and an Android TV product that serves both telco subscribers and OSN’s own customers.' },
      { q: 'Does Mohit Singh have subscription product experience?', a: 'Yes. He led the subscriber journey from plans and pricing to carrier billing, consent and renewal communications. Switch TV reached 650K paid subscribers at 21% conversion, and 30+ pricing experiments lifted conversion 22%.' },
      { q: 'What AI products has Mohit Singh built?', a: 'An in-house AI CMS with a curation workflow, scheduler and Whisper subtitles that cut publishing from 48 hours to 18 minutes, and a Google Vertex AI recommendation engine with a 32% retention uplift.' },
      { q: 'How does Mohit Singh use AI in product work?', a: 'In every phase: Claude Code for PRDs and user stories, AI evaluation before launch, prototypes such as KB Studio, human-in-the-loop curation, and A/B-tested personalisation.' },
    ],
  },

  person: {
    name: 'Mohit Singh',
    initials: 'MS',
    role: 'Forward Deployed AI Product Manager',
    titles: ['Forward Deployed AI Product Manager', 'AI Delivery Manager', 'Technical Product Manager'],
    location: 'Dubai, UAE',
    email: 'mohitt1989@gmail.com',
    phone: '+971 50 786 7825',
    linkedin: 'https://linkedin.com/in/2026mohitsingh',
    github: 'https://github.com/mohit-singh4180',
    githubOrg: 'https://github.com/resolveworkai',
    resumeUrl: './resume.pdf',
    photo: './headshot.jpg',
  },

  hero: {
    headline: 'Forward deployed AI products <em>that pay for themselves.</em>',
    sub:
      'Forward Deployed AI Product Manager and AI Delivery Manager. I sit with customers and telco partners, pick the problem worth solving with AI, write the spec engineers can build, and measure the result in revenue, retention and hours saved. 13+ years in SaaS and complex platforms.',
    stats: [
      { value: '32%', label: 'retention uplift from an AI recommendation engine taken from discovery to production', link: 'ai-recommendations' },
      { value: '2,280', label: 'hours a month saved by an AI content workflow, publishing cut from 48 hours to 18 minutes', link: 'ai-content-workflow' },
      { value: '$12M+', label: 'ARR from a multi-tenant white-label SaaS platform built with three telco partners, Project of the Year 2025', link: 'white-label-saas' },
    ],
  },

  snapshot: [
    { h: 'Hiring me for', p: 'Forward Deployed AI Product Manager · AI Delivery Manager · Technical Product Manager' },
    { h: 'Known for', p: 'B2B platforms, APIs and AI products in regulated, brownfield environments' },
    { h: 'Scale', p: '7 products · 30+ integrations · 700K+ devices · 380K MAU' },
    { h: 'Credentials', p: 'SAFe 6 POPM · IBM AI Product Manager · Gen AI for PM · AWS AI Bedrock · PMP' },
  ],

  roadmap: {
    title: 'How I build product.',
    kicker: 'Discovery to adoption',
    intro:
      'A product isn’t done when it ships. It’s done when customers use it and the business can see the return. This is the loop I run.',
    items: [
      {
        title: 'Discovery with the people who pay',
        gap: 'Requirements arrived as feature requests, not problems.',
        why: 'A feature built for a request that isn’t the real problem comes back as rework. Everything downstream depends on getting the problem right.',
        did: [
          'Customer discovery with government clients and telco partners (Vodafone Qatar, Omantel, du)',
          'Mapped business goals, technical landscape and problems worth solving with director and C-level stakeholders',
          'Customer interviews, usability tests and funnel analysis in CleverTap, Firebase and Google Analytics',
        ],
        metrics: [
          { v: '30+', l: 'live partner integrations' },
          { v: '100%', l: 'on-time partner launches' },
        ],
        link: 'white-label-saas',
      },
      {
        title: 'Value before features',
        gap: 'Investment requests had no agreed measure of success.',
        why: 'Without an agreed measure of success, every request sounds equally urgent and the loudest stakeholder wins.',
        did: [
          'Scoped minimum lovable products with engineering',
          'PRDs with outcome-based success criteria and a quantified value case',
          'Build-versus-buy analysis before committing to a vendor',
        ],
        metrics: [
          { v: '$4.2M', l: 'CFO-approved investment' },
          { v: '4.1×', l: 'return on investment' },
        ],
        link: 'switch-tv',
      },
      {
        title: 'Specs engineers can build from',
        gap: 'Vague requirements meant rework and missed integrations.',
        why: 'Engineers can only build what is specified. Vague requirements cause rework and missed integrations, so precision here saves the most time.',
        did: [
          'Technical PRDs, functional specifications, workflows, user stories and acceptance criteria for 40+ features a year',
          'Data flows, schemas and API contracts for partner integrations',
          'API governance: versioning, rate limiting, partner SLAs, OAuth 2.0 and JWT',
        ],
        metrics: [
          { v: '−45%', l: 'integration support tickets' },
          { v: '6 mo → 3 wk', l: 'partner onboarding' },
        ],
        link: 'white-label-saas',
      },
      {
        title: 'AI that earns its place',
        gap: 'AI features can look impressive and still be wrong for the user.',
        why: 'A wrong answer costs more trust than no answer. AI needs relevance testing before users ever see it.',
        did: [
          'Defined use cases, data inputs, relevance criteria and success metrics before building',
          'Executed 23 experiments before production, and held a release when relevance wasn’t good enough',
          'Human-in-the-loop and grounded verification on agentic workflows',
        ],
        metrics: [
          { v: '32%', l: 'retention uplift' },
          { v: '48h → 18m', l: 'content publishing time' },
        ],
        link: 'ai-recommendations',
      },
      {
        title: 'Launch, then drive adoption',
        gap: 'Features shipped and then nobody checked if they were used.',
        why: 'A shipped feature nobody uses has no return. Adoption is where the investment pays back.',
        did: [
          'Captured user feedback after launch and iterated on the biggest drop-offs first',
          '50+ experiments a year with ship-or-iterate calls',
          '30+ pricing experiments fed back into go-to-market',
        ],
        metrics: [
          { v: '40% → 75%', l: 'feature adoption' },
          { v: '+22%', l: 'conversion from pricing experiments' },
        ],
        link: 'ai-content-workflow',
      },
    ],
  },

  workTitle: 'The work.',
  workKicker: 'Products I owned, from discovery to results',
  workIntro:
    'Eight products across B2B SaaS, subscriptions, consumer apps, AI and streaming. For each one: the customer problem, the product decisions, and what it measured after launch.',

  work: [
    {
      slug: 'white-label-saas',
      code: 'P/01',
      tags: ['OSN', 'B2B SaaS', 'APIs and integrations'],
      title: 'A white-label SaaS platform worth $12M+ ARR.',
      card:
        'A multi-tenant platform that lets telcos launch OSN’s service under their own brand. I set the vision, positioning and roadmap, and turned bespoke six-month integrations into a three-week self-service onboarding.',
      lede:
        'Telecom operators across the Gulf wanted to offer OSN’s streaming service to their own customers, under their own brand. Each one had different billing, identity and branding needs. I drove the product that made that repeatable: a multi-tenant, white-label SaaS platform with tenant isolation and custom branding.',
      short: {
        before: 'Every telco partner was a custom project. Onboarding took around six months and generated a stream of integration tickets.',
        did: 'One multi-tenant platform with tenant isolation and custom branding, standard APIs with clear rules, and a self-service onboarding path.',
        why: '$12M+ ARR, partners live in 3 weeks instead of 6 months, 45% fewer integration tickets, and Project of the Year 2025.',
      },
      kpis: [
        { v: '$12M+', l: 'annual recurring revenue' },
        { v: '6 mo → 3 wk', l: 'partner onboarding' },
        { v: '−45%', l: 'integration support tickets' },
        { v: '30+', l: 'live integrations' },
      ],
      flow: [
        { label: 'Partner discovery', sub: 'Vodafone Qatar, Omantel, du' },
        { label: 'Multi-tenant design', sub: 'Tenant isolation, custom branding' },
        { label: 'API governance', sub: 'Versioning, rate limits, OAuth 2.0, JWT' },
        { label: 'Self-service onboarding', sub: 'Standard path, not bespoke work' },
        { label: '$12M+ ARR', sub: 'Project of the Year 2025' },
      ],
      compare: [
        {
          title: 'Partner onboarding time',
          rows: [
            { label: 'Before', value: 26, display: '~26 wks' },
            { label: 'After', value: 3, display: '3 wks' },
          ],
          note: 'Weeks, drawn to scale. 6 months ≈ 26 weeks',
        },
        {
          title: 'Integration support tickets',
          rows: [
            { label: 'Before', value: 100, display: '100' },
            { label: 'After', value: 55, display: '55' },
          ],
          note: 'Indexed, before = 100. Down 45%',
        },
      ],
      sequence: seq(
        [
          { id: 'tc', label: 'Telco partner', sub: 'Vodafone Qatar · Omantel · du' },
          { id: 'me', label: 'Mohit', sub: 'product owner' },
          { id: 'en', label: 'Engineering' },
          { id: 'pf', label: 'Platform', sub: 'multi-tenant SaaS' },
        ],
        [
          { when: 'Discover', from: 'tc', to: 'me', label: 'Brand, billing, identity needs' },
          { when: 'Define', from: 'me', to: 'en', label: 'PRD, schemas, API contracts' },
          { when: 'Define', from: 'me', to: 'pf', label: 'API standards: OAuth 2.0, JWT, SLAs', kind: 'note' },
          { when: 'Build', from: 'en', to: 'pf', label: 'Tenant isolation, custom branding' },
          { when: 'Onboard', from: 'tc', to: 'pf', label: 'Self-service onboarding' },
          { when: 'Launch', from: 'pf', to: 'tc', label: 'Live in 3 weeks', kind: 'reply' },
          { when: 'Learn', from: 'tc', to: 'me', label: 'What broke → platform fix', kind: 'reply' },
        ],
        { v: '$12M+', l: 'ARR · 100% on-time partner launches · Project of the Year 2025' },
      ),
      problem: [
        'B2B2C partnerships look like one product but behave like many. Each telco brings its own billing system, identity provider, brand guidelines and launch date.',
        'Built one by one, every partner became a six-month integration project. That doesn’t scale, and every custom build adds support load for years.',
      ],
      pull: 'The product wasn’t the app. It was making the tenth partner as easy as the first.',
      approach: [
        { title: 'Started with the partners', body: 'Led discovery with Vodafone Qatar, Omantel and du alongside the commercial team, mapping what each needed and, more importantly, what they had in common.' },
        { title: 'Designed for many tenants', body: 'Specified a multi-tenant architecture with tenant isolation and custom branding, so one codebase could serve every partner safely.' },
        { title: 'Set the API rules', body: 'API governance standards (versioning, rate limiting, partner SLAs, OAuth 2.0, JWT) across 30+ integrations, so partners could build without constant support.' },
        { title: 'Turned integrations into self-service', body: 'Every problem found in one partner deployment became a platform capability, so the next partner started from solved problems.' },
        { title: 'Documented the patterns', body: 'A reusable integration framework, technical playbook and post-mortem library, so new deployments followed a known path.' },
      ],
      methods: ['Customer discovery', 'Multi-tenant SaaS', 'Tenant isolation', 'API governance', 'OAuth 2.0', 'JWT', 'Rate limiting', 'Partner SLAs', 'PRDs', 'Aha!', 'Jira'],
      decision:
        'I prioritised platform capabilities over the next partner’s custom requests, even when a partner was pushing for a one-off. It slowed one launch conversation and made every following launch faster.',
      decisionTable: {
        stake: 'Each telco brought its own billing system, identity provider, brand guidelines and launch date. Built one by one, every partner was a six-month integration project, and every custom build added support load for years.',
        options: [
          { t: 'Build each partner as a custom integration', why: 'Wins the next launch conversation and loses every later one.' },
          { t: 'Build one multi-tenant platform with standard APIs', why: 'One codebase serves every partner. Onboarding fell from 6 months to 3 weeks.', chosen: true },
        ],
        call: 'I prioritised platform capabilities over the next partner’s custom requests, even when a partner was pushing for a one-off. It slowed one launch conversation and made every following launch faster.',
        scope: 'Discovery for what the partners had in common first, then multi-tenant architecture, API governance, and a self-service integration path.',
        brought: 'The commercial team in discovery. Vodafone Qatar, Omantel and du as partners. Engineering on tenant isolation and API rules (versioning, rate limiting, partner SLAs, OAuth 2.0, JWT).',
      },
      results: [
        '$12M+ ARR from the white-label platform, Project of the Year 2025',
        'Partner onboarding cut from 6 months to 3 weeks',
        'Integration support tickets down 45% across 30+ integrations',
        '100% on-time partner launches, 100% contract renewals, 98.9% satisfaction',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'discovery-to-mlp',
    },
    {
      slug: 'ai-recommendations',
      code: 'P/02',
      tags: ['OSN', 'AI product', 'Google Vertex AI'],
      title: 'An AI recommendation engine I was willing to delay.',
      card:
        'Personalised recommendations for OSN’s TV and companion app. I led it from use case to relevance criteria, executed 23 experiments, and held the launch two weeks when testing showed it wasn’t good enough yet.',
      lede:
        'OSN wanted personalised recommendations across its set-top box and companion app. I led the product from the use case and data inputs to the relevance criteria, the personalised rail specification, ranking signals and the A/B framework.',
      short: {
        before: 'Every subscriber saw the same rails, so finding something to watch took effort, and people drifted away.',
        did: 'Defined what “relevant” meant, tested 23 versions, held the release when scale testing showed a flaw, and launched on Google Vertex AI.',
        why: '32% higher retention and significant incremental revenue across 380K monthly active users.',
      },
      kpis: [
        { v: '32%', l: 'retention uplift' },
        { v: '$15M', l: 'incremental revenue' }, // CONFIRM: AED 14.8M on some résumés
        { v: '23', l: 'experiments before production' },
        { v: '~9 in 10', l: 'recommendations relevant at launch' },
      ],
      flow: [
        { label: 'Use case and data inputs', sub: 'Viewing behaviour, catalogue, entitlements' },
        { label: 'Relevance criteria', sub: 'What a good recommendation means' },
        { label: '23 experiments', sub: 'Ranking signals, personalised rails' },
        { label: 'Scale test', sub: 'Found a flaw, held 2 weeks' },
        { label: 'Production on Vertex AI', sub: 'Real-time inference, A/B framework' },
        { label: '32% retention uplift', sub: 'Across 380K MAU' },
      ],
      compare: [
        {
          title: 'Retention',
          rows: [
            { label: 'Before', value: 100, display: '100' },
            { label: 'After', value: 132, display: '132' },
          ],
          note: 'Indexed, before = 100. Up 32%',
        },
      ],
      sequence: seq(
        [
          { id: 'me', label: 'Mohit', sub: 'product owner' },
          { id: 'ds', label: 'Data and ML' },
          { id: 'ai', label: 'Vertex AI', sub: 'model' },
          { id: 'qa', label: 'Scale test' },
          { id: 'us', label: 'Viewers', sub: '380K MAU' },
        ],
        [
          { when: 'Define', from: 'me', to: 'ds', label: 'Use case, data inputs, relevance bar' },
          { when: 'Test', from: 'ds', to: 'ai', label: '23 experiments' },
          { when: 'Test', from: 'ai', to: 'qa', label: 'Recommendations at scale' },
          { when: 'Hold', from: 'qa', to: 'me', label: 'Filtering by age rating only', kind: 'reply' },
          { when: 'Hold', from: 'me', to: 'ds', label: 'Release held 2 weeks', kind: 'note' },
          { when: 'Re-test', from: 'qa', to: 'me', label: '~9 in 10 relevant', kind: 'reply' },
          { when: 'Launch', from: 'ai', to: 'us', label: 'Personalised rails, A/B' },
        ],
        { v: '32%', l: 'retention uplift across 380K monthly active users' },
      ),
      problem: [
        'A streaming catalogue is only valuable if people find something to watch. Generic rails show everyone the same titles, and viewers who can’t find something leave.',
        'Recommendation engines are easy to demo and hard to get right at scale. A model that looks fine on a sample can behave very differently across a whole subscriber base.',
      ],
      pull: 'Shipping two weeks late was cheaper than shipping something users would learn to ignore.',
      approach: [
        { title: 'Defined relevance first', body: 'Wrote the use case, data inputs, relevance criteria and success metrics before any model work, so “good” was agreed in advance.' },
        { title: 'Experimented deliberately', body: 'Executed 23 experiments on ranking signals and personalised rails, with an A/B framework to compare them on real behaviour.' },
        { title: 'Tested at real scale', body: 'Scale testing showed the engine was filtering by age rating only. I held the release two weeks and re-tested until about 9 in 10 recommendations were relevant.' },
        { title: 'Shipped on Vertex AI', body: 'Production on Google Vertex AI with real-time inference, integrated into the set-top box and companion app.' },
        { title: 'Built on a proven pattern', body: 'At Etisalat I had integrated the Think Analytics engine for Switch TV, A/B tested across 120K users for 19% more watch time and $1.6M incremental revenue.' },
      ],
      methods: ['Use-case definition', 'Relevance criteria', 'A/B testing', 'Ranking signals', 'Google Vertex AI', 'Real-time inference', 'CleverTap', 'Firebase', 'Conviva'],
      decision:
        'Two weeks before launch, scale testing showed recommendations were only being filtered by age rating. Everyone wanted to ship. I held the release, and we re-tested until about 9 in 10 recommendations were relevant.',
      decisionTable: {
        stake: 'A recommendation model that looks fine on a sample can behave very differently across a whole subscriber base. A wrong answer teaches viewers to ignore the feature.',
        options: [
          { t: 'Ship on schedule and fix after launch', why: 'It was what everyone wanted.' },
          { t: 'Hold the release and re-test until about 9 in 10 recommendations were relevant', why: 'Two weeks later, the engine produced a 32% retention uplift across 380K monthly active users.', chosen: true },
        ],
        call: 'Two weeks before launch, scale testing showed recommendations were only being filtered by age rating. Everyone wanted to ship. I held the release, and we re-tested until about 9 in 10 recommendations were relevant.',
        scope: 'Defined relevance first: use case, data inputs, relevance criteria and success metrics before any model work. 23 experiments with an A/B framework, then scale testing before launch.',
        brought: 'Engineering and stakeholders who wanted to ship, with the scale-test evidence in hand. Google Vertex AI for real-time inference.',
      },
      results: [
        '32% retention uplift across 380K monthly active users',
        '$15M incremental revenue',
        '23 experiments before production, about 9 in 10 recommendations relevant at launch',
        'Earlier at Etisalat: 19% watch-time uplift and $1.6M incremental revenue from a recommendation engine A/B tested across 120K users',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'ai-relevance-gate',
    },
    {
      slug: 'ai-content-workflow',
      code: 'P/03',
      tags: ['OSN', 'Agentic AI', 'B2B SaaS'],
      title: 'Publishing in 18 minutes, not 48 hours.',
      card:
        'An AI-powered CMS sold to telco customers as B2B SaaS, with agentic recommendations and an English and Arabic subtitle pipeline. It replaced a manual content process and saves 2,280 hours a month.',
      lede:
        'Curating a streaming catalogue was manual: editors placed titles, wrote metadata and prepared subtitles by hand. I led the AI-powered CMS that replaced that process, first for OSN and then as a B2B SaaS product for telco customers.',
      short: {
        before: 'Content teams curated, tagged and published titles by hand. Each publishing cycle took about two days.',
        did: 'An AI CMS with agentic recommendations based on viewing behaviour, plus an AI pipeline that writes English and Arabic subtitles and marks ad breaks.',
        why: 'Publishing time fell from 48 hours to 18 minutes, saving 2,280 hours a month, and the CMS became a product sold to 3 telcos.',
      },
      kpis: [
        { v: '2,280', l: 'hours saved a month' },
        { v: '48h → 18m', l: 'publishing time' },
        { v: '25,000+', l: 'titles curated by 12 curators' },
        { v: '3', l: 'telco customers on the B2B SaaS' },
      ],
      flow: [
        { label: 'Map the manual process', sub: 'Curation, metadata, subtitles' },
        { label: 'AI curation engine', sub: 'Agentic recommendations from behaviour data' },
        { label: 'Multi-language pipeline', sub: 'Whisper for English and Arabic' },
        { label: 'Ad-break detection', sub: 'Markers for server-side ad insertion' },
        { label: 'B2B SaaS', sub: '3 telco customers' },
      ],
      compare: [
        {
          title: 'Time to publish',
          rows: [
            { label: 'Before', value: 2880, display: '48 hours' },
            { label: 'After', value: 18, display: '18 min' },
          ],
          note: 'Minutes, drawn to scale',
        },
      ],
      sequence: seq(
        [
          { id: 'cu', label: 'Curators', sub: '12 people' },
          { id: 'cms', label: 'AI CMS' },
          { id: 'ag', label: 'AI agents', sub: 'recommendations' },
          { id: 'wp', label: 'Whisper pipeline', sub: 'EN · AR' },
          { id: 'tv', label: 'Viewers' },
        ],
        [
          { when: 'Ingest', from: 'cu', to: 'cms', label: 'New titles and metadata' },
          { when: 'Process', from: 'cms', to: 'wp', label: 'Subtitles, transcripts, ad breaks' },
          { when: 'Process', from: 'wp', to: 'cms', label: 'English + Arabic tracks', kind: 'reply' },
          { when: 'Curate', from: 'cms', to: 'ag', label: 'Behaviour data' },
          { when: 'Curate', from: 'ag', to: 'cu', label: 'Suggested placement', kind: 'reply' },
          { when: 'Approve', from: 'cu', to: 'cms', label: 'Human in the loop', kind: 'note' },
          { when: 'Publish', from: 'cms', to: 'tv', label: 'Live in 18 minutes' },
        ],
        { v: '2,280', l: 'hours saved every month' },
      ),
      problem: [
        'Manual curation doesn’t scale with a catalogue of tens of thousands of titles, and it doesn’t personalise. Subtitling in two languages and marking ad breaks by hand added days to every release.',
        'Telco partners had the same problem, which made it a product opportunity, not only an internal tool.',
      ],
      pull: 'Automate the repetitive work, keep a human on the decisions.',
      approach: [
        { title: 'Mapped the end-to-end process', body: 'Traced a title from ingestion to publication to locate where the hours went.' },
        { title: 'Agentic curation', body: 'Recommendations based on user behaviour suggest placement. Curators approve rather than build each rail from scratch. Approved titles go into a publishing workflow and scheduler, so content goes live across apps, set-top boxes and web on a plan, not by hand.' },
        { title: 'Multi-language AI pipeline', body: 'OpenAI Whisper and Python generate English and Arabic subtitles, transcripts and metadata, detect ad breaks and prepare ad markers for server-side ad insertion.' },
        { title: 'Productised it', body: 'Packaged the CMS as B2B SaaS for 3 telco customers, used by 12 content curators to manage 25,000+ titles.' },
        { title: 'Moved it in-house', body: 'Led the CMS migration from a vendor platform to an in-house solution, covering content and metadata migration, integration and cutover.' },
      ],
      methods: ['Process mapping', 'Agentic AI', 'Human-in-the-loop', 'OpenAI Whisper', 'Python', 'SSAI ad markers', 'B2B SaaS', 'CMS migration'],
      decisionTable: {
        stake: 'Manual curation doesn’t scale with a catalogue of tens of thousands of titles. Subtitling in two languages and marking ad breaks by hand added days to every release.',
        options: [
          { t: 'Keep curating by hand', why: 'Each publishing cycle took about 48 hours.' },
          { t: 'Agentic curation, where curators approve instead of building each rail', why: 'Publishing fell to 18 minutes and 2,280 hours a month were saved.', chosen: true },
        ],
        call: 'I treated it as a product, not only an internal tool, because telco partners had the same problem. I packaged the CMS as B2B SaaS for 3 telco customers.',
        scope: 'Traced one title from ingestion to publication to locate where the hours went. Then curation, the subtitle and ad-marker pipeline, then the move from a vendor platform to an in-house CMS.',
        brought: '12 content curators, who approve rather than build each rail. 3 telco customers on the B2B SaaS version.',
      },
      results: [
        '2,280 hours saved a month, publishing cut from 48 hours to 18 minutes',
        'AI curation engine across 500K+ assets replaced a manual content process end to end',
        'B2B SaaS to 3 telco customers, 12 curators managing 25,000+ titles',
        'English and Arabic subtitles, transcripts and ad markers generated automatically',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'ai-relevance-gate',
    },
    {
      slug: 'android-tv-platform',
      code: 'P/04',
      tags: ['OSN', 'Android TV', 'Monetisation'],
      title: 'Seven versions of a TV platform, and two new revenue streams.',
      card:
        'OSN’s Android TV set-top box and companion app: launcher, player, discovery and monetisation. I shipped 7 versions with 90+ features, launched TVOD from zero, and introduced OSN’s first addressable on-demand pre-roll ads.',
      lede:
        'I was the end-to-end product owner of OSN TV on Android set-top boxes and the companion app, from product vision and roadmap down to the launcher, video player, content discovery and monetisation.',
      short: {
        before: 'A TV platform with one way to make money (subscriptions) and a home screen that had to meet Google’s strict Operator Tier rules.',
        did: 'Wrote the PRDs for 7 platform versions, specified the launcher and player, and added rentals and targeted ads as new revenue streams.',
        why: '90+ features with zero critical regressions, zero UX flags in Google certification, and two new revenue streams.',
      },
      kpis: [
        { v: '7', l: 'platform versions' },
        { v: '90+', l: 'features, zero critical regressions' },
        { v: '380K', l: 'monthly active users' },
        { v: '0', l: 'UX flags in Google certification' },
      ],
      flow: [
        { label: 'Product vision and roadmap', sub: 'STB and companion app' },
        { label: 'Launcher and UX', sub: 'Trays, hero, EPG, deep links' },
        { label: 'Player specs', sub: 'ABR, DRM, trickplay, catch-up' },
        { label: 'Monetisation', sub: 'TVOD in V4, addressable pre-roll' },
        { label: 'Certification', sub: 'Google Operator Tier, zero UX flags' },
      ],
      compare: [],
      sequence: seq(
        [
          { id: 'me', label: 'Mohit', sub: 'product owner' },
          { id: 'ux', label: 'Design' },
          { id: 'en', label: 'Engineering', sub: '+ vendors' },
          { id: 'gg', label: 'Google', sub: 'Operator Tier' },
          { id: 'us', label: 'Subscribers' },
        ],
        [
          { when: 'Define', from: 'me', to: 'ux', label: 'Launcher strategy, tray hierarchy' },
          { when: 'Review', from: 'ux', to: 'me', label: 'UI proposals', kind: 'reply' },
          { when: 'Review', from: 'me', to: 'gg', label: 'Checked against GMS rules first', kind: 'note' },
          { when: 'Spec', from: 'me', to: 'en', label: 'PRDs: player, DRM, TVOD, ads' },
          { when: 'Certify', from: 'en', to: 'gg', label: 'Firmware submission' },
          { when: 'Certify', from: 'gg', to: 'en', label: 'Zero UX flags', kind: 'reply' },
          { when: 'Launch', from: 'en', to: 'us', label: 'New version over the air' },
        ],
        { v: '90+', l: 'features across 7 versions, zero critical regressions' },
      ),
      problem: [
        'A set-top box product is constrained from every side: chipset capabilities, firmware, Google’s Operator Tier rules, DRM requirements and seven vendors.',
        'The business also needed revenue beyond subscriptions, without making the TV experience worse.',
      ],
      pull: 'Check the design against the rules before engineering starts, not after certification fails.',
      approach: [
        { title: 'Led the launcher end to end', body: 'Launcher strategy, tray architecture, home-screen UX, deep-link routing, partner app placement and the OTA update lifecycle.' },
        { title: 'Validated designs early', body: 'Reviewed UI proposals against Google’s Operator Tier guidelines (hero schema, tray hierarchy, EPG layout, trickplay) before development. Zero UX flags in certification.' },
        { title: 'Specified the player', body: 'ABR streaming, the video ladder, Widevine DRM, trickplay with seek accuracy under 200 ms, 7-day catch-up and start-over TV.' },
        { title: 'Added new revenue', body: 'Launched the TVOD purchase and rental flow from zero in V4, and introduced addressable on-demand pre-roll, a first for OSN set-top boxes, with Conviva ad analytics.' },
        { title: 'Grew the catalogue through partners', body: 'Led server-to-server API onboarding of Anghami, Tabii and Amazon Prime from requirements to QA sign-off.' },
      ],
      methods: ['PRDs', 'Product roadmap', 'Android TV Operator Tier', 'Launcher UX', 'ABR and DRM', 'TVOD', 'SSAI / CSAI', 'Conviva', 'A/B testing'],
      decisionTable: {
        stake: 'A set-top box product is constrained by chipset capabilities, firmware, Google’s Operator Tier rules, DRM requirements and seven vendors. The business also needed revenue beyond subscriptions without making the TV experience worse.',
        options: [
          { t: 'Stay on subscription revenue only', why: 'Left the business with one way to make money.' },
          { t: 'Add TVOD rentals and addressable pre-roll inside Google’s Operator Tier rules', why: 'Designs validated early, with zero UX flags in certification.', chosen: true },
        ],
        call: 'I validated every design against Google’s Operator Tier guidelines before development, so new revenue streams never cost a certification cycle.',
        scope: 'Launcher strategy, tray architecture and OTA lifecycle first. The player spec (ABR, Widevine DRM, trickplay under 200 ms) next. TVOD from zero in V4, then addressable pre-roll.',
        brought: 'Seven vendors. Google, through the Operator Tier review. Anghami, Tabii and Amazon Prime, through server-to-server API onboarding.',
      },
      results: [
        '7 platform versions and 90+ features with zero critical production regressions',
        'TVOD rentals launched from zero, and OSN’s first addressable on-demand pre-roll ads',
        'Zero UX-related flags across all Google certification submissions',
        'Anghami, Tabii and Amazon Prime onboarded through server-to-server APIs',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'prioritisation',
    },
    {
      slug: 'switch-tv',
      code: 'P/05',
      tags: ['Etisalat (e&)', '0 to 1', 'OTT'],
      title: 'Switch TV: zero to 680K monthly users in 8 months.',
      card:
        'Etisalat’s streaming product, from launch to market. I set the 3-year roadmap, approved the architecture and drove personalisation from pilot to production, reaching $38M in year-one revenue.',
      lede:
        'Switch TV was Etisalat’s new streaming service. I set the three-year product roadmap, approved the microservices architecture on AWS and Kubernetes, and governed a three-phase rollout.',
      short: {
        before: 'A new streaming product with no users, competing in a market with established players.',
        did: 'A 3-year roadmap, a phased rollout, a build-versus-buy decision on personalisation, and recommendations tested on 120K users.',
        why: '680K monthly users in 8 months, 650K paid subscribers at 21% conversion, and $38M in year-one revenue.',
      },
      kpis: [
        { v: '680K', l: 'monthly active users in 8 months' },
        { v: '21%', l: 'conversion to paid' },
        { v: '$38M', l: 'year-one revenue' },
        { v: '$2.4M', l: 'saved through build versus buy' },
      ],
      flow: [
        { label: '3-year roadmap', sub: 'Phased rollout plan' },
        { label: 'Architecture', sub: 'Microservices on AWS and Kubernetes' },
        { label: 'Build versus buy', sub: 'Personalisation decision' },
        { label: 'A/B on 120K users', sub: 'Recommendation engine' },
        { label: '680K MAU', sub: '$38M year one' },
      ],
      compare: [
        {
          title: 'Monthly active users',
          rows: [
            { label: 'Launch', value: 0, display: '0' },
            { label: 'Month 8', value: 680, display: '680K' },
          ],
          note: 'Thousands, drawn to scale',
        },
      ],
      sequence: seq(
        [
          { id: 'et', label: 'Etisalat', sub: 'business' },
          { id: 'me', label: 'Mohit', sub: 'product and delivery' },
          { id: 'vd', label: 'Vendors', sub: 'ML · platform' },
          { id: 'us', label: 'Users' },
        ],
        [
          { when: 'Plan', from: 'et', to: 'me', label: 'Launch a streaming service' },
          { when: 'Plan', from: 'me', to: 'et', label: '3-year roadmap, phased rollout', kind: 'reply' },
          { when: 'Decide', from: 'me', to: 'vd', label: 'Build versus buy analysis' },
          { when: 'Decide', from: 'me', to: 'et', label: '$2.4M saved', kind: 'note' },
          { when: 'Test', from: 'vd', to: 'us', label: 'A/B across 120K users' },
          { when: 'Test', from: 'us', to: 'me', label: '+19% watch time', kind: 'reply' },
          { when: 'Scale', from: 'me', to: 'us', label: 'Phase 3: 650K paid' },
        ],
        { v: '$38M', l: 'year-one revenue · 680K MAU · #2 market position' },
      ),
      problem: [
        'Launching a streaming service means competing for attention from day one. The product had to grow quickly, convert to paid, and do it on a new platform.',
        'Personalisation was essential, but building it in-house and buying it carried very different costs and timelines.',
      ],
      pull: 'The right build-versus-buy call is a product decision, not a procurement one.',
      approach: [
        { title: 'Set the roadmap', body: 'A 3-year product roadmap delivered in three phases, each one adding users and revenue.' },
        { title: 'Approved the architecture', body: 'A microservices platform on AWS and Kubernetes processing 20K transactions an hour.' },
        { title: 'Made the build-versus-buy call', body: 'Took an ML personalisation platform from pilot to production in 8 months across 3 vendor teams, lifting engagement 35% and saving $2.4M.' },
        { title: 'Tested before scaling', body: 'Integrated the Think Analytics recommendation engine and A/B tested it across 120K users: 19% more watch time and $1.6M incremental revenue.' },
        { title: 'Built consent and engagement', body: 'Consent and preference management, a communication calendar and rules engines, built with Marketing, Growth and Compliance.' },
      ],
      methods: ['Product roadmap', 'Phased rollout', 'Build versus buy', 'A/B testing', 'ML personalisation', 'AWS', 'Kubernetes', 'SAFe PI planning'],
      decision:
        'For personalisation, I led a build-versus-buy analysis instead of defaulting to a vendor. The result saved $2.4M and still reached production in 8 months.',
      decisionTable: {
        stake: 'Launching a streaming service means competing for attention from day one. Personalisation was essential, but building it in-house and buying it carried very different costs and timelines.',
        options: [
          { t: 'Default to a vendor personalisation product', why: 'Quickest to start.' },
          { t: 'Run a build-versus-buy analysis first', why: 'Saved $2.4M and still reached production in 8 months.', chosen: true },
        ],
        call: 'For personalisation, I led a build-versus-buy analysis instead of defaulting to a vendor. The result saved $2.4M and still reached production in 8 months.',
        scope: 'A 3-year roadmap in three phases, each adding users and revenue. Recommendations A/B tested across 120K users before scaling.',
        brought: 'The CFO, on the business case ($4.2M approved). 3 vendor teams. Marketing, Growth and Compliance on consent and engagement.',
      },
      results: [
        '680K monthly active users in 8 months, #2 market position',
        '650K paid subscribers at 21% conversion, $38M year-one revenue',
        '35% engagement lift from ML personalisation, $2.4M saved through build versus buy',
        '19% watch-time uplift and $1.6M incremental revenue from recommendations',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'discovery-to-mlp',
    },
    {
      "slug": "myosn-app",
      "code": "P/06",
      "tags": [
        "OSN",
        "Consumer app",
        "Android · iOS · web"
      ],
      "title": "MyOSN and the OSN apps: one product, three channels.",
      "card": "I set the product direction across the OSN apps, OSN.com and MyOSN retail, then measured what customers actually used. Feature adoption rose from 40% to 75% and 30+ pricing experiments lifted conversion 22%.",
      "lede": "OSN’s consumers meet the product in its apps, on OSN.com and through MyOSN retail. As the technical product manager I set the roadmap across all three, the specifications behind each release and the measures that showed whether it worked.",
      "short": {
        "before": "Three customer channels, each with its own priorities and no shared way to tell which features customers used.",
        "did": "One roadmap across the channels, PRDs and acceptance criteria for 40+ features a year, and funnels in CleverTap, Firebase and Google Analytics.",
        "why": "Feature adoption rose from 40% to 75%, and 30+ pricing experiments lifted conversion 22%."
      },
      "kpis": [
        {
          "v": "40% → 75%",
          "l": "feature adoption"
        },
        {
          "v": "30+",
          "l": "pricing experiments, conversion up 22%"
        },
        {
          "v": "40+",
          "l": "features specified a year"
        },
        {
          "v": "380K",
          "l": "monthly active users"
        }
      ],
      "flow": [
        {
          "label": "Listen to customers",
          "sub": "Interviews, usability tests, funnels"
        },
        {
          "label": "One roadmap",
          "sub": "Apps, OSN.com, MyOSN retail"
        },
        {
          "label": "Specify and prioritise",
          "sub": "PRDs, user stories, WSJF and RICE"
        },
        {
          "label": "Ship and experiment",
          "sub": "A/B tests, staged rollout"
        },
        {
          "label": "Measure adoption",
          "sub": "Funnels, retention, pricing"
        }
      ],
      "compare": [
        {
          "title": "Feature adoption",
          "rows": [
            {
              "label": "Before",
              "value": 40,
              "display": "40%"
            },
            {
              "label": "After",
              "value": 75,
              "display": "75%"
            }
          ],
          "note": "Share of active users, drawn to scale"
        }
      ],
      "problem": [
        "Customers meet OSN in three places, and each had its own backlog. Features shipped in one channel and nobody checked whether customers used them, so the roadmap was driven by opinion.",
        "Behind every screen sat payments, billing, CRM and a device estate of 700K+ boxes, so a poorly specified feature cost rework in several systems at once."
      ],
      "pull": "A feature nobody uses is a cost, not a release.",
      "approach": [
        {
          "title": "Listened first",
          "body": "Customer interviews and usability tests, with the biggest funnel drop-offs fixed first."
        },
        {
          "title": "Built one roadmap",
          "body": "Shaped the roadmap across the apps, OSN.com and MyOSN retail with business leaders, on value, cost and risk."
        },
        {
          "title": "Specified for engineers",
          "body": "Technical PRDs, workflows, user stories and acceptance criteria for 40+ features a year."
        },
        {
          "title": "Prioritised in the open",
          "body": "WSJF, RICE and ICE across 200+ user stories a quarter, against value, dependencies and regulatory deadlines."
        },
        {
          "title": "Measured use, not launches",
          "body": "Funnels in CleverTap, Firebase and Google Analytics, and 30+ pricing experiments, so adoption and conversion drove the next release."
        }
      ],
      "methods": [
        "Product roadmap",
        "PRDs",
        "User stories",
        "WSJF",
        "RICE",
        "A/B testing",
        "CleverTap",
        "Firebase",
        "Google Analytics",
        "Figma",
        "Jira",
        "Aha!"
      ],
      "decisionTable": {
        "stake": "Three channels, one customer. Without shared measures, each channel optimised for its own launches and the customer saw an inconsistent product.",
        "options": [
          {
            "t": "Let each channel keep its own backlog and metrics",
            "why": "Each looks fine alone while customers meet three different products."
          },
          {
            "t": "One roadmap and one set of adoption measures",
            "why": "Feature adoption rose from 40% to 75%.",
            "chosen": true
          }
        ],
        "call": "I prioritised by measured adoption and value, not by which channel asked loudest.",
        "scope": "Customer evidence first, then one roadmap, then specifications, then experiments and measurement.",
        "brought": "Business leaders on value, cost and risk, engineering and design on each release, and Marketing and Growth on pricing experiments."
      },
      "results": [
        "Feature adoption from 40% to 75%",
        "30+ pricing experiments lifted conversion 22%",
        "40+ features specified a year across the apps, OSN.com and MyOSN",
        "Funnels and adoption tracked in CleverTap, Firebase and Google Analytics"
      ],
      "source": 'Figures are from my résumé. Release and uptime figures cover the whole platform, including the consumer apps.',
      "playbook": "prioritisation",
      "sequence": seq(
        [
          {
            "id": "cu",
            "label": "Customers"
          },
          {
            "id": "me",
            "label": "Mohit",
            "sub": "product owner"
          },
          {
            "id": "en",
            "label": "Engineering and design"
          },
          {
            "id": "an",
            "label": "Analytics",
            "sub": "CleverTap · Firebase"
          }
        ],
        [
          {
            "when": "Discover",
            "from": "cu",
            "to": "me",
            "label": "Interviews, funnel drop-offs"
          },
          {
            "when": "Define",
            "from": "me",
            "to": "en",
            "label": "PRD, stories, acceptance criteria"
          },
          {
            "when": "Build",
            "from": "en",
            "to": "me",
            "label": "Working release",
            "kind": "reply"
          },
          {
            "when": "Release",
            "from": "me",
            "to": "cu",
            "label": "Staged rollout, experiment on"
          },
          {
            "when": "Measure",
            "from": "cu",
            "to": "an",
            "label": "Usage and conversion events"
          },
          {
            "when": "Measure",
            "from": "an",
            "to": "me",
            "label": "Adoption 40% to 75%",
            "kind": "reply"
          },
          {
            "when": "Decide",
            "from": "me",
            "to": "me",
            "label": "Next release from the data",
            "kind": "note"
          }
        ],
        {
          "v": "75%",
          "l": "feature adoption, up from 40%"
        },
      )
    },
    {
      "slug": "subscription-lifecycle",
      "code": "P/07",
      "tags": [
        "OSN · Etisalat",
        "Subscription product",
        "Pricing · Billing · Consent"
      ],
      "title": "Subscription lifecycle as a product: sign-up, billing, renewal.",
      "card": "I shaped the subscriber journey as a product: plans and pricing, carrier billing, consent and preferences, and the communication rules around renewal. 650K paid subscribers at 21% conversion.",
      "lede": "A subscription is a product with a lifecycle: choose a plan, pay, get access, be reminded, renew or leave. Every step has a measure. I specified each one and the BSS and OSS integrations behind it.",
      "short": {
        "before": "Sign-up, billing and renewal were separate systems with separate owners, so no one owned the subscriber’s whole journey.",
        "did": "Specified the lifecycle end to end, executed 30+ pricing experiments, delivered carrier billing in 4 markets, and built consent, preferences and a communication calendar with rules engines.",
        "why": "650K paid subscribers at 21% conversion, order processing down 60%, and 99.8% carrier billing payment success."
      },
      "kpis": [
        {
          "v": "21%",
          "l": "conversion to paid"
        },
        {
          "v": "650K",
          "l": "paid subscribers"
        },
        {
          "v": "22%",
          "l": "conversion lift from pricing experiments"
        },
        {
          "v": "99.8%",
          "l": "carrier billing payment success"
        }
      ],
      "flow": [
        {
          "label": "Define the journey",
          "sub": "Sign-up to renewal and cancellation"
        },
        {
          "label": "Price and package",
          "sub": "30+ pricing experiments"
        },
        {
          "label": "Specify the integrations",
          "sub": "BSS, OSS, CRM, billing"
        },
        {
          "label": "Pay anywhere",
          "sub": "Carrier billing in 4 markets"
        },
        {
          "label": "Respect the customer",
          "sub": "Consent, preferences, communication calendar"
        }
      ],
      "compare": [
        {
          "title": "Order processing time",
          "rows": [
            {
              "label": "Before",
              "value": 100,
              "display": "100"
            },
            {
              "label": "After",
              "value": 40,
              "display": "40"
            }
          ],
          "note": "Indexed, before = 100. Down 60%"
        }
      ],
      "problem": [
        "Subscription products fail between systems: a plan chosen in the app that billing doesn’t recognise, a renewal reminder sent to someone who opted out, a payment that fails silently.",
        "Switch TV had to convert viewers to paid and keep them. That needed pricing, billing and communication to behave as one journey."
      ],
      "pull": "The subscriber doesn’t care which system failed. They only see that it did.",
      "approach": [
        {
          "title": "Led the whole journey",
          "body": "Specified the lifecycle from sign-up to renewal and cancellation, with a measure at each step."
        },
        {
          "title": "Tested pricing",
          "body": "Executed 30+ pricing experiments that lifted conversion 22%."
        },
        {
          "title": "Specified the integrations",
          "body": "Integrated BSS subscription, billing and customer management with OSS provisioning, cutting order processing time 60%."
        },
        {
          "title": "Delivered carrier billing",
          "body": "Carrier billing across 4 markets at 99.8% payment success."
        },
        {
          "title": "Built in consent",
          "body": "Consent and preference management, a communication calendar and rules engines, with Marketing, Growth and Compliance."
        }
      ],
      "methods": [
        "Pricing experiments",
        "BSS / OSS",
        "Evergent",
        "ICC CRM",
        "Carrier billing",
        "Consent and preferences",
        "Rules engines",
        "Funnels",
        "A/B testing",
        "PRDs"
      ],
      "decisionTable": {
        "stake": "Subscription revenue depends on conversion and retention. Each broken hand-off costs both, and consent mistakes carry regulatory risk.",
        "options": [
          {
            "t": "Optimise sign-up, billing and renewal as separate features",
            "why": "Each improves locally while the journey stays broken."
          },
          {
            "t": "Own the lifecycle as one product, with one set of measures",
            "why": "21% conversion and 650K paid subscribers.",
            "chosen": true
          }
        ],
        "call": "I specified consent and communication rules as part of the product, not as a later compliance add-on.",
        "scope": "Journey and measures first, then pricing, then integrations and carrier billing, then consent and communications.",
        "brought": "Marketing, Growth and Compliance on consent and rules, BSS and OSS vendors, and billing teams."
      },
      "results": [
        "650K paid subscribers at 21% conversion on Switch TV, and $38M year-one revenue",
        "30+ pricing experiments lifted conversion 22%",
        "Order processing time cut 60%",
        "Carrier billing across 4 markets at 99.8% payment success",
        "Consent and preference management, a communication calendar and rules engines delivered"
      ],
      "source": 'Figures are from my résumé.',
      "playbook": "prioritisation",
      "sequence": seq(
        [
          {
            "id": "cu",
            "label": "Subscriber"
          },
          {
            "id": "me",
            "label": "Mohit",
            "sub": "product owner"
          },
          {
            "id": "bss",
            "label": "BSS and billing"
          },
          {
            "id": "cm",
            "label": "Consent and comms",
            "sub": "rules engines"
          }
        ],
        [
          {
            "when": "Choose",
            "from": "cu",
            "to": "me",
            "label": "Plan and price"
          },
          {
            "when": "Order",
            "from": "me",
            "to": "bss",
            "label": "Subscription and entitlement spec"
          },
          {
            "when": "Pay",
            "from": "bss",
            "to": "cu",
            "label": "Carrier billing, 99.8% success",
            "kind": "reply"
          },
          {
            "when": "Consent",
            "from": "cu",
            "to": "cm",
            "label": "Preferences and consent"
          },
          {
            "when": "Engage",
            "from": "cm",
            "to": "cu",
            "label": "Calendar-driven messages"
          },
          {
            "when": "Renew",
            "from": "bss",
            "to": "cu",
            "label": "Renewal"
          },
          {
            "when": "Learn",
            "from": "cu",
            "to": "me",
            "label": "Conversion and churn data",
            "kind": "reply"
          }
        ],
        {
          "v": "21%",
          "l": "conversion to paid"
        },
      )
    },
    {
      "slug": "telco-stb-b2b2c-b2c",
      "code": "P/08",
      "tags": [
        "OSN",
        "Android TV",
        "B2B2C · B2C"
      ],
      "title": "One Android TV product for B2C and B2B2C, white-label by design.",
      "card": "OSN’s own customers and three telcos’ subscribers use the same Android set-top box product. I specified it once, with the partner differences as configuration, not forks.",
      "lede": "The same Android TV product serves OSN’s consumers (B2C) and the subscribers of Vodafone Qatar, Omantel and du (B2B2C), on hybrid and IP-only boxes. As product manager I decided what is shared, what is configurable per partner and what is never custom.",
      "short": {
        "before": "Each partner expected its own custom product, so every launch added a fork and every fork added support load.",
        "did": "One multi-tenant product with partner branding and billing as configuration, standard APIs, and a self-service onboarding path.",
        "why": "Partner onboarding fell from 6 months to 3 weeks, with 100% on-time launches and 7 platform versions shipped."
      },
      "kpis": [
        {
          "v": "6 mo → 3 wk",
          "l": "partner onboarding"
        },
        {
          "v": "7",
          "l": "platform versions specified"
        },
        {
          "v": "3",
          "l": "telco partners, plus OSN direct"
        },
        {
          "v": "$12M+",
          "l": "ARR from the white-label platform"
        }
      ],
      "flow": [
        {
          "label": "Two audiences, one product",
          "sub": "B2C and B2B2C"
        },
        {
          "label": "Decide what is shared",
          "sub": "Core experience, APIs, billing hooks"
        },
        {
          "label": "Configure, don’t fork",
          "sub": "Partner branding, entitlements"
        },
        {
          "label": "Specify every version",
          "sub": "PRDs for 7 platform versions"
        },
        {
          "label": "Measure each audience",
          "sub": "Adoption by partner and by channel"
        }
      ],
      "compare": [
        {
          "title": "Partner onboarding time",
          "rows": [
            {
              "label": "Before",
              "value": 26,
              "display": "~26 wks"
            },
            {
              "label": "After",
              "value": 3,
              "display": "3 wks"
            }
          ],
          "note": "Weeks, drawn to scale. 6 months ≈ 26 weeks"
        }
      ],
      "problem": [
        "B2C and B2B2C customers use the same screens but sit under different contracts, brands, billing paths and launch dates. A product built for one breaks the other, and a custom build per partner never stops costing.",
        "The set-top box added hard limits: chipset capability, Google’s Operator Tier rules, DRM and hybrid versus IP-only hardware."
      ],
      "pull": "The product decision is what stays the same for everyone.",
      "approach": [
        {
          "title": "Separated shared from configurable",
          "body": "Listed what every customer gets, what a partner can configure, and what is never custom."
        },
        {
          "title": "Specified for many tenants",
          "body": "A multi-tenant architecture with tenant isolation and custom branding, so one codebase served every partner."
        },
        {
          "title": "Wrote the PRDs for 7 versions",
          "body": "PRDs, workflows and acceptance criteria for 7 platform versions and 90+ features."
        },
        {
          "title": "Added revenue inside the rules",
          "body": "TVOD rentals and addressable pre-roll, designed against Google’s Operator Tier guidelines with zero UX flags in certification."
        },
        {
          "title": "Measured by audience",
          "body": "Adoption and conversion tracked separately for OSN’s own customers and each partner’s subscribers."
        }
      ],
      "methods": [
        "Multi-tenant SaaS",
        "PRDs",
        "Android TV Operator Tier",
        "Widevine DRM",
        "ABR streaming",
        "TVOD",
        "Conviva",
        "API governance",
        "Evergent"
      ],
      "decisionTable": {
        "stake": "Whatever is custom for one partner must be supported for years. Partner onboarding speed and support cost both depend on what stays shared.",
        "options": [
          {
            "t": "Build each partner’s product on request",
            "why": "Wins the next launch conversation and loses every later one."
          },
          {
            "t": "One product with partner differences as configuration",
            "why": "Onboarding fell from 6 months to 3 weeks.",
            "chosen": true
          }
        ],
        "call": "I prioritised platform capabilities over a partner’s one-off request, even when the partner was pushing for it.",
        "scope": "Shared core first, then configuration points, then per-version PRDs, then measurement by audience.",
        "brought": "Vodafone Qatar, Omantel and du in discovery, OSN’s commercial team, and seven vendors on the device platform."
      },
      "results": [
        "Partner onboarding cut from 6 months to 3 weeks",
        "7 platform versions and 90+ features with zero critical regressions",
        "Zero UX flags across all Google certification submissions",
        "$12M+ ARR from the white-label platform, Project of the Year 2025"
      ],
      "source": 'Figures are from my résumé.',
      "playbook": "discovery-to-mlp",
      "sequence": seq(
        [
          {
            "id": "pa",
            "label": "Telco partners",
            "sub": "B2B2C"
          },
          {
            "id": "me",
            "label": "Mohit",
            "sub": "product owner"
          },
          {
            "id": "en",
            "label": "Engineering and vendors"
          },
          {
            "id": "cs",
            "label": "OSN customers",
            "sub": "B2C"
          }
        ],
        [
          {
            "when": "Discover",
            "from": "pa",
            "to": "me",
            "label": "Needs and launch dates"
          },
          {
            "when": "Decide",
            "from": "me",
            "to": "me",
            "label": "Shared, configurable, never custom",
            "kind": "note"
          },
          {
            "when": "Specify",
            "from": "me",
            "to": "en",
            "label": "Multi-tenant PRD, APIs"
          },
          {
            "when": "Build",
            "from": "en",
            "to": "me",
            "label": "Release candidate",
            "kind": "reply"
          },
          {
            "when": "Launch",
            "from": "me",
            "to": "pa",
            "label": "Partner on configuration, not a fork"
          },
          {
            "when": "Launch",
            "from": "me",
            "to": "cs",
            "label": "Same product, OSN brand"
          },
          {
            "when": "Measure",
            "from": "pa",
            "to": "me",
            "label": "Adoption by audience",
            "kind": "reply"
          }
        ],
        {
          "v": "3 wk",
          "l": "partner onboarding, down from 6 months"
        },
      )
    },
  ],

  wont: {
    id: 'wont',
    title: 'What I won’t do.',
    kicker: 'Five rules, on purpose',
    intro: 'A product manager’s job is mostly deciding what not to do. These are the shortcuts I refuse.',
    items: [
      { n: '01', title: 'Build from a feature request.', body: 'Start with the person who pays. Requests arrive as solutions, so I find the problem behind them before writing a spec.' },
      { n: '02', title: 'Fund it without a number.', body: 'Quantify it, or don’t build it. Every investment request comes with success criteria and an expected return the CFO can check.' },
      { n: '03', title: 'Ship AI that’s often wrong.', body: 'Relevance before release. I held a launch 2 weeks when scale testing showed a relevance flaw, then re-tested until about 9 in 10 results were relevant.' },
      { n: '04', title: 'Say yes without data.', body: 'WSJF, RICE, ICE and MoSCoW are tools for an honest conversation, not a way to avoid one.' },
      { n: '05', title: 'Stop at launch.', body: 'A product isn’t done when it ships. It’s done when customers use it. Feature adoption went from 40% to 75%.' },
    ],
  },

  first90: {
    id: 'first-90',
    title: 'My first 90 days.',
    kicker: 'How I’d start on your team',
    intro: 'The discovery-to-adoption loop I run on every product, applied to your first quarter.',
    phases: [
      { days: 'Days 1–30', name: 'Discover', points: ['Interview the people who pay and the people who use', 'Read the funnel and analytics, support tickets and partner feedback', 'Review the current roadmap, specs and integrations', 'Map the platform’s APIs and data flows with engineering'], out: 'A ranked list of problems, each backed by evidence.' },
      { days: 'Days 31–60', name: 'Define', points: ['Write success measures and a business case for each initiative', 'Draft PRDs, user stories and acceptance criteria', 'Prioritise with WSJF or RICE, in the open with stakeholders', 'Agree API contracts and dependencies with engineering'], out: 'A roadmap tied to outcomes your leadership can check.' },
      { days: 'Days 61–90', name: 'Ship and measure', points: ['Release the first improvement behind an experiment', 'Instrument funnels and adoption before launch', 'Review results with stakeholders and partners', 'Feed what we learn into the next planning cycle'], out: 'One shipped, measured improvement and a repeatable loop.' },
    ],
  },

  recruiter: {
    id: 'recruiter',
    title: 'Skim in 30 seconds.',
    kicker: 'For recruiters and hiring managers',
    bullets: [
      'Built a multi-tenant white-label SaaS platform to $12M+ ARR',
      'Launched a Vertex AI recommendation engine: 32% retention uplift across 380K monthly users',
      'Automated content curation with AI: 2,280 hours saved a month',
      'Cut partner onboarding from 6 months to 3 weeks',
      'Lifted feature adoption from 40% to 75% and conversion 22% through 30+ pricing experiments',
      'Scaled Switch TV to 680K monthly users and $38M year-one revenue',
    ],
    facts: [
      { k: 'Target roles', v: 'Forward Deployed AI Product Manager · AI Delivery Manager · Technical Product Manager' },
      { k: 'Based in', v: 'Dubai, UAE. Open to roles in the UAE and beyond' },
      { k: 'Experience', v: '13+ years' },
      { k: 'Certifications', v: 'PMP · SAFe 6 POPM · IBM AI Product Manager · AWS AI Bedrock' },
      { k: 'Education', v: 'MCA and BCA, GGSIP University' },
      { k: 'Contact', v: 'mohitt1989@gmail.com · +971 50 786 7825' },
    ],
  },

  atsSkills: {
    id: 'skills-glance',
    title: 'Skills at a glance.',
    kicker: 'The terms employers search for',
    intro: 'Each skill below is backed by a project on this site. Open the Skills page for ratings and evidence.',
    groups: [
      { name: 'Product', items: ['Product strategy', 'Product roadmap', 'Product discovery', 'Customer discovery', 'PRDs', 'User stories', 'Acceptance criteria', 'Backlog prioritisation', 'Go-to-market', 'Pricing experiments', 'A/B testing', 'Product analytics', 'KPIs and OKRs', 'Stakeholder management', 'Business cases'] },
      { name: 'Methods', items: ['Agile', 'Scrum', 'SAFe POPM', 'WSJF', 'RICE', 'ICE', 'MoSCoW', 'Lean'] },
      { name: 'Tools', items: ['Jira', 'Aha!', 'Confluence', 'Figma', 'Miro', 'Postman', 'Power BI', 'Mixpanel', 'Google Analytics', 'CleverTap', 'Firebase', 'SQL', 'Python'] },
      { name: 'Platforms', items: ['B2B SaaS', 'B2B2C', 'Multi-tenant SaaS', 'REST APIs', 'SOAP', 'GraphQL', 'OAuth 2.0', 'JWT', 'Microservices', 'AWS', 'Azure', 'Kubernetes'] },
      { name: 'AI', items: ['AI product management', 'LLMs', 'RAG', 'Agentic AI', 'Recommendation systems', 'Google Vertex AI', 'OpenAI Whisper', 'AI evaluation', 'Claude Code'] },
      { name: 'Compliance', items: ['GDPR', 'UAE PDPL', 'PCI-DSS', 'HIPAA', 'AML and KYC', 'SOC 2 readiness'] },
    ],
  },

  titlesProof: {
    id: 'titles',
    title: 'What the titles mean.',
    kicker: 'Forward deployed · AI delivery',
    intro: 'Two titles, each backed by work on my résumé.',
    cards: [
      { title: 'Forward Deployed AI Product Manager', lead: 'I work next to the customer, not behind a ticket queue.', points: [
        'Primary contact for Vodafone Qatar, Omantel and du: client meetings, requirements, launches and production issues',
        'Discovery with government clients and with telco directors and C-level stakeholders',
        'Hands-on technical depth: started as a Java developer, debugs devices over ADB, writes the spec, schema and API contract',
        'Builds AI myself with Claude Code: KB Studio, Bookaroundyou.com and AI Pulse',
        'Partner onboarding cut from 6 months to 3 weeks'
      ] },
      { title: 'AI Delivery Manager', lead: 'I deliver AI to production, and I deliver with AI.', points: [
        'In-house AI CMS with a curation workflow, scheduler, Whisper subtitles and ad-break detection: publishing from 48 hours to 18 minutes',
        'Google Vertex AI recommendation engine: a 32% retention uplift, after holding the release two weeks until about 9 in 10 results were relevant',
        'An AI Program Manager tool built with Claude Code runs a portfolio of 5 to 7 projects',
        'ADB-based set-top box automation agents check subtitle and audio tracks',
        '40+ releases a year with zero failed deployments'
      ] },
    ],
  },

  aiPhases: {
    id: 'ai-phases',
    title: 'AI in every phase.',
    kicker: 'From discovery to operations',
    intro: 'I use AI at every phase of a product, and I ship AI as a product. Here is where it sits in the loop, and what I measured.',
    phases: [
      { n: '01', phase: 'Discover', title: 'Synthesise, then go and talk to people', body: 'Claude Code converts interviews, tickets and funnels into PRDs, user stories and acceptance criteria. I still run the customer conversations.', tools: ['Claude Code', 'AI-assisted documentation'] },
      { n: '02', phase: 'Define', title: 'Agree what good means first', body: 'For AI features I write the relevance criteria, data inputs and success metrics before any model work, so a launch decision has a number behind it.', tools: ['AI evaluation', 'Relevance criteria', 'Success metrics'] },
      { n: '03', phase: 'Build', title: 'Prototype in days, ship in weeks', body: 'KB Studio (agentic RAG on Supabase and pgvector), Bookaroundyou.com and AI Pulse were built with Claude Code. LLM pipelines run on GPT-4o-mini and Gemini.', tools: ['Claude Code', 'GPT-4o-mini', 'Gemini', 'pgvector'] },
      { n: '04', phase: 'Test', title: 'Relevance gate before release', body: '23 experiments on the recommendation engine. A scale test found an age-rating-only filter, and I held the release two weeks.', tools: ['A/B testing', 'AI evaluation', 'Relevance gate'] },
      { n: '05', phase: 'Launch', title: 'A human in the loop', body: 'Agentic content curation suggests placement, and curators approve it. OpenAI Whisper produces English and Arabic subtitles and ad-break markers.', tools: ['Agentic AI', 'OpenAI Whisper', 'Human-in-the-loop'] },
      { n: '06', phase: 'Optimise', title: 'Measure what AI changes', body: 'Google Vertex AI recommendations lifted retention 32%. ML personalisation lifted engagement 35%. Each was measured against a control.', tools: ['Google Vertex AI', 'Think Analytics', 'A/B testing'] },
    ],
  },

  aiLab: {
    id: 'ai-lab',
    title: 'AI Lab.',
    kicker: '8 things I built with AI',
    lens: "As a forward deployed AI product manager",
    intro: "Each project below starts with a real user problem. I describe the problem, the product decision, where AI earns its place, and how I would measure it.",
    projects: [
      {
        "slug": "devta",
        "name": "Devta",
        "tag": "Agentic delivery",
        "status": "Working platform, v1.0.52",
        "headline": "An AI engineering team that delivers features from requirement to production.",
        "problem": "Software delivery loses time between roles: requirements are vague, specs drift from code, QA and documentation trail behind, and nobody sees the whole pipeline. AI coding tools accelerate one person’s coding but do not run delivery.",
        "resolution": "Devta orchestrates a team of six AI roles (TPM, enterprise architect, solution architect, lead QA, documentation, toolsmith) through a 9-phase pipeline: intake, clarify, spec, design, spec approval, implement, validate, document, release approval, deploy, close. Humans approve two gates with full context. Progress streams live, and only the TPM role talks to the user.",
        "tech": [
          "Claude API (Sonnet for spec, design, implement and validate; Haiku for docs and team sizing)",
          "Spec-driven development",
          "Multi-agent orchestration with a phase state machine",
          "Human-in-the-loop approval gates",
          "Persistent memory per ticket",
          "Live observability over server-sent events"
        ],
        "stack": [
          "Node.js",
          "Express",
          "PostgreSQL",
          "React 19",
          "TanStack Router",
          "Docker Compose",
          "Kroki diagrams"
        ],
        "flow": [
          {
            "label": "Intake and clarify",
            "sub": "TPM turns a requirement into questions"
          },
          {
            "label": "Spec and design",
            "sub": "Architects write the spec, ADRs and API contracts"
          },
          {
            "label": "Approve spec",
            "sub": "Human gate with full context"
          },
          {
            "label": "Implement and validate",
            "sub": "Code, tests, defect triage"
          },
          {
            "label": "Document, approve, deploy",
            "sub": "Release notes, human gate, release"
          }
        ],
        "features": [
          {
            "name": "Mission Control",
            "items": [
              "Live phase stepper",
              "Task breakdown",
              "Hierarchical timeline",
              "5-second live polling"
            ]
          },
          {
            "name": "Portfolio and team",
            "items": [
              "Project cards with active tickets",
              "Role-count team sizing recommended by a fast model",
              "Spin-up progress"
            ]
          },
          {
            "name": "Governance",
            "items": [
              "Spec and release approval gates",
              "Version-stamped spec, design, handoff, test report and release notes",
              "Decisions page with full-context artefacts"
            ]
          },
          {
            "name": "Platform",
            "items": [
              "Per-role model settings, editable live",
              "Weekly usage-limit enforcement",
              "Project analysis workspace with 7 generated architecture tabs"
            ]
          }
        ],
        "story": "The customer here is an engineering lead who wants predictable delivery. The product decision was to keep humans at two gates and let AI own the rest, so trust is earned before autonomy grows.",
        "sequence": seq(
          [
            {
              "id": "hu",
              "label": "Human",
              "sub": "approver"
            },
            {
              "id": "tpm",
              "label": "TPM agent",
              "sub": "only voice to the user"
            },
            {
              "id": "arc",
              "label": "Architects",
              "sub": "spec and design"
            },
            {
              "id": "dev",
              "label": "Engineer and QA",
              "sub": "build and validate"
            }
          ],
          [
            {
              "when": "Intake",
              "from": "hu",
              "to": "tpm",
              "label": "Written requirement"
            },
            {
              "when": "Clarify",
              "from": "tpm",
              "to": "hu",
              "label": "Questions and assumptions",
              "kind": "reply"
            },
            {
              "when": "Spec",
              "from": "tpm",
              "to": "arc",
              "label": "Spec, design, API contracts"
            },
            {
              "when": "Gate 1",
              "from": "arc",
              "to": "hu",
              "label": "Spec approval request",
              "kind": "reply"
            },
            {
              "when": "Build",
              "from": "hu",
              "to": "dev",
              "label": "Approved: implement and test"
            },
            {
              "when": "Validate",
              "from": "dev",
              "to": "tpm",
              "label": "Test report, defects triaged",
              "kind": "reply"
            },
            {
              "when": "Gate 2",
              "from": "tpm",
              "to": "hu",
              "label": "Release approval and notes"
            }
          ],
          {
            "v": "11",
            "l": "phases from intake to close, two human gates"
          },
        )
      },
      {
        "slug": "asha",
        "name": "Asha (Project Safe Haven)",
        "tag": "Responsible AI · Face matching",
        "status": "In development: AI engine built and unit-tested",
        "headline": "A citizen photographs a found child and checks it against a missing-children registry.",
        "problem": "When someone finds a lost child in a station or on the street, the first minutes matter and most people do not know what to do. Reporting is slow, and any tool that handles photos of children has to keep as little data as possible.",
        "resolution": "Asha is a mobile-first platform where a citizen photographs a child, checks the photo against a missing-children registry, then follows a guided report (location, status, notes, phone). Data retention is deliberately minimal. A pluggable AI engine runs face recognition, and weak matches are rejected before any expensive inference.",
        "tech": [
          "Face detection, alignment and embeddings (InsightFace and ArcFace in an ensemble)",
          "Vector search in Qdrant",
          "Image quality gate and EXIF stripping before inference",
          "Pluggable multi-provider engine: one provider failing never blocks the others",
          "Result aggregation, de-duplication and ranking across providers"
        ],
        "stack": [
          "Expo (iOS, Android, web)",
          "NestJS",
          "FastAPI",
          "PostgreSQL",
          "Qdrant",
          "Redis",
          "MinIO",
          "Docker"
        ],
        "flow": [
          {
            "label": "Capture",
            "sub": "Citizen photographs a found child"
          },
          {
            "label": "Prepare",
            "sub": "Validate, strip EXIF, resize"
          },
          {
            "label": "Quality gate",
            "sub": "Reject unusable photos before inference"
          },
          {
            "label": "Match",
            "sub": "Providers search the registry in parallel"
          },
          {
            "label": "Rank and report",
            "sub": "Merged ranking, then the guided report"
          }
        ],
        "features": [
          {
            "name": "Citizen flow",
            "items": [
              "Photograph a found child",
              "Check against the registry",
              "Guided report: location, status, notes, phone"
            ]
          },
          {
            "name": "AI engine",
            "items": [
              "Quality gate that rejects bad images early",
              "Parallel providers with retries and timeouts",
              "Partial results when one provider fails",
              "Add a new model by dropping in a provider class"
            ]
          },
          {
            "name": "Platform",
            "items": [
              "Phone-OTP sign-in",
              "Shared UI, API client and hooks across web and mobile",
              "Minimal-data-retention design"
            ]
          }
        ],
        "story": "The user is a stranger standing next to a lost child, with seconds to act. I designed for that moment: photograph, check, guided report. The hard product calls were minimal data retention and rejecting weak photos instead of guessing.",
        "sequence": seq(
          [
            {
              "id": "ci",
              "label": "Citizen"
            },
            {
              "id": "ap",
              "label": "App and API"
            },
            {
              "id": "ai",
              "label": "AI engine",
              "sub": "FastAPI"
            },
            {
              "id": "vs",
              "label": "Vector search",
              "sub": "Qdrant"
            }
          ],
          [
            {
              "when": "Capture",
              "from": "ci",
              "to": "ap",
              "label": "Photo of the child"
            },
            {
              "when": "Prepare",
              "from": "ap",
              "to": "ai",
              "label": "Validate, strip EXIF, resize"
            },
            {
              "when": "Gate",
              "from": "ai",
              "to": "ai",
              "label": "Quality check",
              "kind": "note"
            },
            {
              "when": "Match",
              "from": "ai",
              "to": "vs",
              "label": "Embeddings from each provider"
            },
            {
              "when": "Match",
              "from": "vs",
              "to": "ai",
              "label": "Candidate matches",
              "kind": "reply"
            },
            {
              "when": "Rank",
              "from": "ai",
              "to": "ap",
              "label": "Merged, de-duplicated ranking",
              "kind": "reply"
            },
            {
              "when": "Report",
              "from": "ap",
              "to": "ci",
              "label": "Guided report flow"
            }
          ],
          {
            "v": "2",
            "l": "face models in the ensemble, partial results if one fails"
          },
        )
      },
      {
        "slug": "program-board",
        "name": "Program Board",
        "tag": "AI-assisted programme management",
        "status": "Built, and used for my own portfolio",
        "headline": "A command centre for a programme manager tracking 15 to 30 parallel programmes.",
        "problem": "A programme manager spends the week in spreadsheets, decks and meeting notes: tasks and dependencies in one place, RAID in another, QA status in a third, the executive deck rebuilt by hand every week.",
        "resolution": "Program Board holds the whole portfolio in one tool: roadmap, tasks and subtasks with dependencies, RAID and RACI, QA tracking with testing effort, release trains, a weekly executive deck that exports to PowerPoint, and AI that drafts briefs and writes meeting minutes with an owner and ETA for every action.",
        "tech": [
          "Self-hosted Ollama LLMs for programme briefs and meeting minutes",
          "Local speech-to-text and speaker diarisation (faster-whisper and SpeechBrain) with no cloud calls",
          "AI-generated action items with owner and ETA",
          "Built with Claude Code"
        ],
        "stack": [
          "Express",
          "PostgreSQL",
          "TanStack Start",
          "dnd-kit",
          "Python FastAPI voice sidecar",
          "Docker"
        ],
        "flow": [
          {
            "label": "Capture",
            "sub": "Tasks, meetings, partners, QA items"
          },
          {
            "label": "Connect",
            "sub": "Dependencies, RAID, RACI, release trains"
          },
          {
            "label": "Summarise with AI",
            "sub": "Briefs and meeting minutes with owners"
          },
          {
            "label": "Report",
            "sub": "Weekly executive deck, PowerPoint export"
          },
          {
            "label": "Protect",
            "sub": "Domains, roles, daily backup"
          }
        ],
        "features": [
          {
            "name": "Roadmap and projects",
            "items": [
              "Quarter and month roadmap with drag and drop",
              "Projects with release dates and milestone flags",
              "Release timeline bars you can drag to reschedule",
              "Copy a whole task tree"
            ]
          },
          {
            "name": "Tasks and dependencies",
            "items": [
              "Tasks, subtasks and follow-ups",
              "Dependency map",
              "Task history and notes",
              "Reminders",
              "Colour-coded task tree"
            ]
          },
          {
            "name": "Risk and governance",
            "items": [
              "RAID log",
              "RACI",
              "Partners",
              "Domains with per-person access",
              "Daily database backup and weekly Excel export"
            ]
          },
          {
            "name": "QA and testing",
            "items": [
              "QA tracker",
              "Task to QA sync",
              "Testing-effort page: estimate versus actual",
              "QA auto-complete",
              "Leave and clash load per QA"
            ]
          },
          {
            "name": "Meetings",
            "items": [
              "Voice recording with live transcript",
              "Speaker-labelled transcripts",
              "AI meeting minutes with owner and ETA per action",
              "Quick notes and doc pages with full-text search"
            ]
          },
          {
            "name": "Reporting",
            "items": [
              "My Week and Week in Review",
              "Executive deck for any date range",
              "PowerPoint export",
              "Releases menu for STB and app versions",
              "KPIs"
            ]
          }
        ],
        "story": "My own user research: me, every Monday. Meeting minutes, weekly decks and dependency tracking were the jobs to be done, so those received AI first and the roadmap followed what I actually used.",
        "sequence": seq(
          [
            {
              "id": "pm",
              "label": "Programme manager"
            },
            {
              "id": "ui",
              "label": "Program Board"
            },
            {
              "id": "vo",
              "label": "Voice service",
              "sub": "local Whisper"
            },
            {
              "id": "ll",
              "label": "Ollama",
              "sub": "self-hosted LLM"
            }
          ],
          [
            {
              "when": "Record",
              "from": "pm",
              "to": "ui",
              "label": "Press record in a meeting"
            },
            {
              "when": "Transcribe",
              "from": "ui",
              "to": "vo",
              "label": "Audio every 20 seconds"
            },
            {
              "when": "Transcribe",
              "from": "vo",
              "to": "ui",
              "label": "Speaker-labelled transcript",
              "kind": "reply"
            },
            {
              "when": "Minutes",
              "from": "ui",
              "to": "ll",
              "label": "Transcript and project context"
            },
            {
              "when": "Minutes",
              "from": "ll",
              "to": "ui",
              "label": "Minutes, action items with owner and ETA",
              "kind": "reply"
            },
            {
              "when": "Track",
              "from": "ui",
              "to": "pm",
              "label": "Actions land on the board"
            },
            {
              "when": "Report",
              "from": "ui",
              "to": "pm",
              "label": "Weekly executive deck"
            }
          ],
          {
            "v": "15–30",
            "l": "parallel programmes on one board"
          },
        )
      },
      {
        "slug": "kb-studio",
        "name": "KB Studio",
        "tag": "Agentic RAG",
        "status": "Working ingestion console; the answering service is separate",
        "headline": "Knowledge base ingestion for an agentic RAG assistant.",
        "problem": "A support assistant is only as good as its knowledge base. Documents arrive in many formats, duplicates and stale versions creep in, and nobody can see why a file did not get indexed.",
        "resolution": "KB Studio is the console that fills the vector store. Users upload documents that are parsed, chunked, embedded and stored in a pgvector knowledge base, with live status for every file. Duplicates are caught by hash and resolved by skip, replace or version. A separate RAG answering service reads from the same store.",
        "tech": [
          "Retrieval-augmented generation (RAG)",
          "Embeddings in pgvector",
          "Client-side extraction (pdf, docx, xlsx, csv) and chunking",
          "Embedding in a server-side edge function",
          "Per-collection model, chunk size and overlap",
          "Built with Claude Code"
        ],
        "stack": [
          "React",
          "Vite",
          "Supabase Auth, Storage and Realtime",
          "Postgres with pgvector",
          "Deno Edge Functions"
        ],
        "flow": [
          {
            "label": "Upload",
            "sub": "Validate and hash the file"
          },
          {
            "label": "Extract",
            "sub": "Parse in the browser"
          },
          {
            "label": "Chunk",
            "sub": "Split with overlap per collection"
          },
          {
            "label": "Embed",
            "sub": "Edge function writes vectors to pgvector"
          },
          {
            "label": "Answer",
            "sub": "RAG service retrieves and answers"
          }
        ],
        "features": [
          {
            "name": "Upload",
            "items": [
              "Validation of type, size and MIME",
              "Hash-based duplicate detection with skip, replace or version",
              "Live per-file progress",
              "Retry and re-embed"
            ]
          },
          {
            "name": "Library",
            "items": [
              "Search, filters and pagination",
              "View chunks",
              "Signed-URL download",
              "Bulk re-embed and delete"
            ]
          },
          {
            "name": "Collections",
            "items": [
              "Embedding model and chunk settings per collection",
              "Re-embed all after a model change"
            ]
          },
          {
            "name": "Quality and access",
            "items": [
              "Test page to try a query against a collection",
              "Dashboard of status, throughput and failures",
              "Roles: admin, editor, viewer"
            ]
          }
        ],
        "story": "The user is a support team lead who needs the assistant to know the right answer. The product is visibility: status per file, duplicates resolved, a test page to try a question before customers do.",
        "sequence": seq(
          [
            {
              "id": "us",
              "label": "Editor"
            },
            {
              "id": "ui",
              "label": "KB Studio"
            },
            {
              "id": "ef",
              "label": "Edge function",
              "sub": "embeddings"
            },
            {
              "id": "db",
              "label": "pgvector",
              "sub": "knowledge base"
            }
          ],
          [
            {
              "when": "Upload",
              "from": "us",
              "to": "ui",
              "label": "File, tags, version"
            },
            {
              "when": "Check",
              "from": "ui",
              "to": "ui",
              "label": "Validate, hash, find duplicates",
              "kind": "note"
            },
            {
              "when": "Extract",
              "from": "ui",
              "to": "ui",
              "label": "Parse and chunk in the browser",
              "kind": "note"
            },
            {
              "when": "Embed",
              "from": "ui",
              "to": "ef",
              "label": "Chunks to embed"
            },
            {
              "when": "Index",
              "from": "ef",
              "to": "db",
              "label": "Vectors and metadata"
            },
            {
              "when": "Status",
              "from": "db",
              "to": "ui",
              "label": "Realtime: indexed",
              "kind": "reply"
            },
            {
              "when": "Test",
              "from": "us",
              "to": "db",
              "label": "Query the collection"
            }
          ],
          {
            "v": "5",
            "l": "statuses from uploaded to indexed, visible live"
          },
        )
      },
      {
        "slug": "bookaroundyou",
        "name": "Bookaroundyou.com",
        "tag": "AI agents · Marketplace",
        "status": "Live",
        "headline": "A venue booking marketplace with AI assistants for customers and operators.",
        "problem": "Finding and booking venues is slow for customers, and onboarding venue operators means checking claims and writing listings by hand.",
        "resolution": "Bookaroundyou is a venue booking platform on web, Android and iOS. A role-aware assistant guides customers and operators in their own context, and an onboarding agent verifies a venue against grounded sources and prepares the listing, with a human approving before anything is published.",
        "tech": [
          "Role-aware AI assistant (customer and operator)",
          "Onboarding agent with grounded verification",
          "Human-in-the-loop publishing",
          "Built with Claude Code"
        ],
        "stack": [
          "Web, Android and iOS",
          "Docker",
          "nginx",
          "Cloudflare"
        ],
        "flow": [
          {
            "label": "Operator joins",
            "sub": "Sends venue details"
          },
          {
            "label": "Agent verifies",
            "sub": "Checks claims against grounded sources"
          },
          {
            "label": "Draft listing",
            "sub": "Agent prepares the page"
          },
          {
            "label": "Human approves",
            "sub": "Nothing is published without review"
          },
          {
            "label": "Customers book",
            "sub": "Web, Android and iOS"
          }
        ],
        "features": [
          {
            "name": "Customers",
            "items": [
              "Search and book venues",
              "AI assistant that knows the customer context"
            ]
          },
          {
            "name": "Operators",
            "items": [
              "AI assistant for operators",
              "Onboarding agent that verifies and drafts the listing"
            ]
          },
          {
            "name": "Trust",
            "items": [
              "Grounded verification",
              "Human approval before publishing"
            ]
          }
        ],
        "url": "https://bookaroundyou.com",
        "urlLabel": "Visit Bookaroundyou",
        "story": "Two audiences, one product: customers who want to book fast and operators who want to list quickly. The assistant adapts to the role, and the onboarding agent never publishes without a human.",
        "sequence": seq(
          [
            {
              "id": "op",
              "label": "Operator"
            },
            {
              "id": "ag",
              "label": "Onboarding agent"
            },
            {
              "id": "hu",
              "label": "Reviewer",
              "sub": "human"
            },
            {
              "id": "cu",
              "label": "Customer"
            }
          ],
          [
            {
              "when": "Join",
              "from": "op",
              "to": "ag",
              "label": "Venue details"
            },
            {
              "when": "Verify",
              "from": "ag",
              "to": "ag",
              "label": "Check against grounded sources",
              "kind": "note"
            },
            {
              "when": "Draft",
              "from": "ag",
              "to": "hu",
              "label": "Listing for review"
            },
            {
              "when": "Approve",
              "from": "hu",
              "to": "ag",
              "label": "Approved to publish",
              "kind": "reply"
            },
            {
              "when": "Publish",
              "from": "ag",
              "to": "cu",
              "label": "Venue is bookable"
            },
            {
              "when": "Assist",
              "from": "cu",
              "to": "ag",
              "label": "Role-aware assistant answers",
              "kind": "reply"
            }
          ],
          {
            "v": "0",
            "l": "listings published without a human approving"
          },
        )
      },
      {
        "slug": "omega-tools",
        "name": "Omega Tools",
        "tag": "B2B procurement · RFQ platform",
        "status": "Live",
        "headline": "An industrial procurement platform where buyers request quotes instead of checking out.",
        "problem": "Industrial buyers do not buy tools like consumers. They need a large catalogue, supplier details and a quote, and the supplier needs a clean record of each request and its status.",
        "resolution": "Omega Tools is a request-for-quote platform for industrial tools. Buyers browse a catalogue of 144 products from suppliers such as Greenlee, Klauke and Ridgid and submit an RFQ for one or more SKUs. An admin workflow moves each request from pending to review to quoted to won or lost, with an audit trail of every change.",
        "tech": [
          "Built with Claude Code and agentic development workflows",
          "Search-engine optimisation: server-rendered meta, JSON-LD, sitemap and robots",
          "No AI feature in the product itself, by design"
        ],
        "stack": [
          "TanStack Start (SSR)",
          "React 19",
          "Tailwind CSS v4",
          "Node.js",
          "PostgreSQL",
          "Docker",
          "nginx",
          "Cloudflare"
        ],
        "flow": [
          {
            "label": "Browse",
            "sub": "Catalogue of industrial tools"
          },
          {
            "label": "Choose SKUs",
            "sub": "Product detail pages"
          },
          {
            "label": "Request a quote",
            "sub": "One RFQ, one or more SKUs"
          },
          {
            "label": "Review and quote",
            "sub": "Admin moves it through the status flow"
          },
          {
            "label": "Win or lose",
            "sub": "Every change is logged"
          }
        ],
        "features": [
          {
            "name": "Catalogue",
            "items": [
              "144 products across suppliers",
              "Product detail pages",
              "Admin image management with audit log"
            ]
          },
          {
            "name": "Quotes",
            "items": [
              "RFQ for one or more SKUs",
              "Status flow: pending, review, quoted, won or lost",
              "Audit history for every status change"
            ]
          },
          {
            "name": "Platform",
            "items": [
              "JWT sign-in with admin roles",
              "Payment gateways panel, with checkout switched off",
              "Server-rendered SEO"
            ]
          }
        ],
        "url": "https://www.omegaengineeringtools.com",
        "urlLabel": "Visit Omega Tools",
        "story": "Industrial buyers want a quote, not a basket, so I removed checkout and built the request-for-quote journey and the supplier-side workflow instead.",
        "sequence": seq(
          [
            {
              "id": "by",
              "label": "Buyer"
            },
            {
              "id": "web",
              "label": "Omega Tools"
            },
            {
              "id": "ad",
              "label": "Admin"
            },
            {
              "id": "su",
              "label": "Supplier"
            }
          ],
          [
            {
              "when": "Browse",
              "from": "by",
              "to": "web",
              "label": "Find products"
            },
            {
              "when": "Request",
              "from": "by",
              "to": "web",
              "label": "RFQ with SKUs"
            },
            {
              "when": "Review",
              "from": "web",
              "to": "ad",
              "label": "Pending to review"
            },
            {
              "when": "Quote",
              "from": "ad",
              "to": "su",
              "label": "Check price and stock"
            },
            {
              "when": "Quote",
              "from": "su",
              "to": "ad",
              "label": "Supplier quote",
              "kind": "reply"
            },
            {
              "when": "Quoted",
              "from": "ad",
              "to": "by",
              "label": "Quote sent, status logged"
            },
            {
              "when": "Close",
              "from": "by",
              "to": "ad",
              "label": "Won or lost",
              "kind": "reply"
            }
          ],
          {
            "v": "144",
            "l": "products, one RFQ workflow"
          },
        )
      },
      {
        "slug": "ocr-data-builder",
        "name": "Business and property data builder (OCR crawler)",
        "tag": "Agentic OCR · Data",
        "status": "Working crawler and dashboard",
        "headline": "Turns places on a map into structured datasets for analysis.",
        "problem": "Market and property analysis starts with data that does not exist in one place: who operates nearby, how to reach them and what the listing looks like. Collecting it by hand takes days and goes stale.",
        "resolution": "Given a business type and a location, the crawler discovers nearby places, enriches each with contacts, socials and images, and serves the result through an API and dashboard with CSV and Excel export. A second job type walks listing pages, reads exact fields from the page, and uses OCR on screenshots only as a fallback and an audit trail.",
        "tech": [
          "Computer-vision OCR (Tesseract) as a fallback and visual audit trail",
          "Tiered enrichment: HTTP fetch, then headless browser, then optional LLM",
          "Agentic crawler driven by a job queue",
          "Built with Claude Code"
        ],
        "stack": [
          "Python asyncio",
          "Playwright",
          "Tesseract",
          "Node.js and Express",
          "TanStack Start",
          "PostgreSQL",
          "Leaflet maps"
        ],
        "flow": [
          {
            "label": "Define the search",
            "sub": "Business type and place or radius"
          },
          {
            "label": "Discover",
            "sub": "Nearby places from open map data"
          },
          {
            "label": "Capture",
            "sub": "Open each listing and read its fields"
          },
          {
            "label": "OCR fallback",
            "sub": "Tesseract fills gaps, screenshots kept as evidence"
          },
          {
            "label": "Export",
            "sub": "Dashboard, CSV and Excel"
          }
        ],
        "features": [
          {
            "name": "Discovery",
            "items": [
              "Search by business type and radius",
              "OpenStreetMap-based discovery",
              "Map view of results"
            ]
          },
          {
            "name": "Enrichment",
            "items": [
              "Contacts, socials and images",
              "Website enrichment in tiers",
              "Optional LLM step"
            ]
          },
          {
            "name": "OCR job",
            "items": [
              "Reads exact fields from the page first",
              "OCR only for what the page did not expose",
              "Screenshot audit trail"
            ]
          },
          {
            "name": "Output",
            "items": [
              "Sortable results table",
              "CSV and Excel export",
              "One job at a time by design"
            ]
          }
        ],
        "story": "The user is an analyst who needs a clean dataset by the end of the day. The product principle: read exact fields from the page first, and use OCR only where the page falls short.",
        "sequence": seq(
          [
            {
              "id": "us",
              "label": "Analyst"
            },
            {
              "id": "api",
              "label": "API and queue"
            },
            {
              "id": "wk",
              "label": "Python worker",
              "sub": "Playwright"
            },
            {
              "id": "ocr",
              "label": "OCR",
              "sub": "Tesseract"
            }
          ],
          [
            {
              "when": "Request",
              "from": "us",
              "to": "api",
              "label": "Type and location"
            },
            {
              "when": "Queue",
              "from": "api",
              "to": "wk",
              "label": "Job claimed by the worker"
            },
            {
              "when": "Capture",
              "from": "wk",
              "to": "wk",
              "label": "Read fields from each listing page",
              "kind": "note"
            },
            {
              "when": "Fallback",
              "from": "wk",
              "to": "ocr",
              "label": "Screenshot for missing fields"
            },
            {
              "when": "Fallback",
              "from": "ocr",
              "to": "wk",
              "label": "Text, kept as audit trail",
              "kind": "reply"
            },
            {
              "when": "Store",
              "from": "wk",
              "to": "api",
              "label": "Structured records"
            },
            {
              "when": "Export",
              "from": "api",
              "to": "us",
              "label": "Table, CSV, Excel"
            }
          ],
          {
            "v": "15/15",
            "l": "businesses captured in a live verification run"
          },
        )
      },
      {
        "slug": "mondroid",
        "name": "Mondroid",
        "tag": "Autonomous test agents",
        "status": "Working, runs on real boxes",
        "headline": "Autonomous test agents for Android TV set-top boxes.",
        "problem": "Testing an OTT platform on set-top boxes means pressing a remote over and over: every channel, every audio language, every subtitle, on many boxes, at night. Manual testing cannot keep up with 7 platform versions and 700K+ devices.",
        "resolution": "Mondroid watches a box through its screen and logs, decides the next remote key, acts over ADB, verifies the result against real behaviour, and recovers by itself when the box, the app or the network misbehaves. It runs for many boxes in parallel, on a schedule, with nobody at the PC.",
        "tech": [
          "Autonomous agent loop: perceive, decide, act, verify, record, recover",
          "Screen understanding with OCR and UI hierarchy parsing",
          "Audio capture and analysis for audio and subtitle checks",
          "Self-healing recovery from lost connections and error screens",
          "Built with Claude Code"
        ],
        "stack": [
          "Python",
          "ADB",
          "SQLite",
          "OCR",
          "Scheduler and supervisor processes"
        ],
        "flow": [
          {
            "label": "Perceive",
            "sub": "Screen, UI tree, logs and audio"
          },
          {
            "label": "Decide",
            "sub": "State machine picks the next key"
          },
          {
            "label": "Act",
            "sub": "ADB remote-control key events"
          },
          {
            "label": "Verify",
            "sub": "Two agreeing reads against real behaviour"
          },
          {
            "label": "Record or recover",
            "sub": "Result stored, or self-heal and retry"
          }
        ],
        "features": [
          {
            "name": "Test agents",
            "items": [
              "ZAP agent: every channel plays",
              "Load agent: Home, Movies and Series, every card and episode",
              "Audio and subtitle agent: every language on every channel",
              "Asset agent: search and test given titles"
            ]
          },
          {
            "name": "Operations",
            "items": [
              "Scheduler: start any agent on chosen boxes, with override",
              "Box information reader: smart card, package, launcher, firmware",
              "Reconnect and wake agent for lost ADB sessions"
            ]
          },
          {
            "name": "Reliability",
            "items": [
              "Supervisor keeps the server alive and resumes cut-off runs",
              "Evidence kept only for failures",
              "Per-box state and Excel reports"
            ]
          }
        ],
        "story": "The customer is the QA team. I specified what a test agent must prove for each journey (channel plays, audio and subtitle present) and what evidence they need when it fails.",
        "sequence": seq(
          [
            {
              "id": "sc",
              "label": "Scheduler"
            },
            {
              "id": "ag",
              "label": "Test agent"
            },
            {
              "id": "bx",
              "label": "Set-top box",
              "sub": "ADB"
            },
            {
              "id": "rp",
              "label": "Report",
              "sub": "SQLite and Excel"
            }
          ],
          [
            {
              "when": "Start",
              "from": "sc",
              "to": "ag",
              "label": "Run on chosen boxes"
            },
            {
              "when": "Perceive",
              "from": "ag",
              "to": "bx",
              "label": "Screen, UI tree, logs"
            },
            {
              "when": "Perceive",
              "from": "bx",
              "to": "ag",
              "label": "Current state",
              "kind": "reply"
            },
            {
              "when": "Act",
              "from": "ag",
              "to": "bx",
              "label": "Next remote key"
            },
            {
              "when": "Verify",
              "from": "ag",
              "to": "ag",
              "label": "Playback and lineup checks",
              "kind": "note"
            },
            {
              "when": "Recover",
              "from": "ag",
              "to": "bx",
              "label": "Wake or reconnect if lost"
            },
            {
              "when": "Record",
              "from": "ag",
              "to": "rp",
              "label": "Verdict, evidence for failures"
            }
          ],
          {
            "v": "8",
            "l": "agents running for many boxes in parallel"
          },
        )
      },
    ],
  },

  highlights: {
    id: 'proof',
    title: 'Product outcomes, measured.',
    kicker: 'Beyond the case studies',
    intro: 'Shipping is the start. These are the numbers that came after.',
    items: [
      { v: '40% → 75%', title: 'Feature adoption', body: 'Captured user feedback after launch and iterated on the biggest drop-offs, then reached 95% adoption across 180 users.', where: 'OSN', link: 'ai-content-workflow' },
      { v: '$4.2M', title: 'CFO-approved investment', body: 'Value-based scoping and outcome-based success criteria, at a projected 4.1× return.', where: 'OSN', link: 'white-label-saas' },
      { v: '+22%', title: 'Conversion from pricing', body: '30+ pricing experiments fed field insight back into go-to-market.', where: 'OSN' },
      { v: '50+', title: 'Experiments a year', body: 'Ship-or-iterate calls on each, deciding which simplifications were acceptable.', where: 'OSN' },
      { v: '200+', title: 'User stories a quarter', body: 'Prioritised with WSJF, RICE, ICE and MoSCoW against value, dependencies and regulatory deadlines.', where: 'OSN', link: 'android-tv-platform' },
      { v: '−40%', title: 'Support tickets', body: 'Turned recurring service desk issues into product fixes and self-service.', where: 'OSN' },
    ],
  },

  principles: {
    title: 'How I think about product.',
    kicker: 'Operating principles',
    intro: 'The judgment behind the roadmap.',
    items: [
      { tag: 'Discovery', title: 'Start with the person who pays.', body: 'In B2B, the customer and the user are often different people. I talk to both before writing a line of spec.' },
      { tag: 'Value', title: 'Quantify it, or don’t build it.', body: 'Every investment request comes with success criteria and an expected return the CFO can check.' },
      { tag: 'Platform', title: 'Solve it once.', body: 'Every problem in one partner deployment becomes a platform capability for the next.' },
      { tag: 'AI', title: 'Relevance before release.', body: 'An AI feature that is wrong one time in three teaches users to ignore it. I hold releases until it’s right.' },
      { tag: 'Priorities', title: 'Say no with data.', body: 'WSJF, RICE, ICE and MoSCoW are tools for an honest conversation, not a way to avoid one.' },
      { tag: 'Craft', title: 'Build with AI, daily.', body: 'I use Claude Code to prototype, query data, read logs and write user stories and test cases.' },
    ],
  },

  builds: {
    title: 'AI products I built myself.',
    kicker: 'Open source, in production',
    intro: 'I wrote the specs and gave product and technical direction, and built them with Claude Code from requirements to deployment.',
    github: 'https://github.com/mohit-singh4180',
    items: [
      { tag: 'Agentic RAG', name: 'KB Studio', body: 'A knowledge assistant for customer care teams in OTT and telecom. Knowledge base ingestion console, vector search and embeddings. I wrote the full platform specification.', stack: ['Supabase', 'pgvector', 'Embeddings', 'RAG'] },
      { tag: 'Marketplace', name: 'Bookaroundyou.com', body: 'A venue booking platform on web, Android and iOS, with a role-aware AI assistant for customers and operators and an onboarding agent with grounded verification and human-in-the-loop publishing.', stack: ['Docker', 'nginx', 'Cloudflare', 'AI agents'], url: 'https://bookaroundyou.com', urlLabel: 'Visit Bookaroundyou' },
      { tag: 'Content', name: 'AI Pulse', body: 'An AI news product built in React and TypeScript, served through Cloudflare’s CDN.', stack: ['React', 'TypeScript', 'Cloudflare'], url: 'https://aipulse.c7corp.com', urlLabel: 'Visit AI Pulse' },
      { tag: 'LLM products', name: 'C7 Corp services', body: 'An LLM pipeline on GPT-4o-mini and a paid generative AI service on Gemini, each shipped in weeks.', stack: ['GPT-4o-mini', 'Gemini', 'Claude Code'] },
    ],
  },

  playbookTitle: 'Playbooks.',
  playbookIntro: 'How I make product decisions, written up so a team can reuse them.',

  playbooks: [
    {
      slug: 'discovery-to-mlp',
      tag: 'Discovery and scoping',
      title: 'From customer discovery to a minimum lovable product.',
      hook: 'How a field conversation becomes a scoped product with a value case the CFO signs.',
      lede: 'Most of my products start in a customer meeting, not a brainstorm. This is the path from that meeting to a funded, scoped product.',
      caseStudy: 'white-label-saas',
      sections: [
        {
          title: 'The path',
          blocks: [
            {
              type: 'steps',
              items: [
                { title: 'Discovery', body: 'With director and C-level stakeholders: business goals, technical landscape, constraints (regulated data, legacy systems), and the problems worth solving.' },
                { title: 'Minimum lovable product', body: 'Scoped with engineering: the smallest version customers would actually choose to use, not just tolerate.' },
                { title: 'Value case', body: 'Quantified expected value and success criteria. This is what secured $4.2M of CFO-approved investment at 4.1× ROI.' },
                { title: 'PRD', body: 'Workflows, user stories, acceptance criteria, data flows, schemas and API contracts.' },
                { title: 'Launch and adoption', body: 'Feedback loops after launch. Adoption is a product metric, not a marketing one.' },
              ],
            },
          ],
        },
        {
          title: 'What goes in a PRD',
          blocks: [
            { type: 'list', items: ['The problem, in the customer’s words', 'Who it is for, and who it is not for', 'Success criteria with a number and a date', 'User stories with acceptance criteria', 'Data flows, schemas and API contracts', 'Regulatory constraints (GDPR, UAE PDPL)', 'What we will not build in this version'] },
          ],
        },
        {
          title: 'Where it paid off',
          blocks: [
            { type: 'list', items: ['$12M+ ARR white-label platform, Project of the Year 2025', 'Feature adoption from 40% to 75%', '$2.4M saved on personalisation through build versus buy'] },
          ],
        },
      ],
    },
    {
      slug: 'prioritisation',
      tag: 'Prioritisation',
      title: 'Prioritising 200+ user stories a quarter.',
      hook: 'Four frameworks, one rule: the order has to be defensible to the people who lose.',
      lede: 'With 7 products and dozens of stakeholders, everything is urgent to someone. I use frameworks to make the trade-offs visible, then make the call.',
      caseStudy: 'android-tv-platform',
      sections: [
        {
          title: 'Which framework, when',
          blocks: [
            {
              type: 'table',
              head: ['Framework', 'I use it for', 'Why'],
              rows: [
                ['WSJF', 'Quarterly backlog across teams (SAFe)', 'Weighs cost of delay against size, good for regulatory deadlines'],
                ['RICE', 'Comparing new feature ideas', 'Forces a reach and confidence estimate'],
                ['ICE', 'Quick experiment triage', 'Fast enough for 50+ experiments a year'],
                ['MoSCoW', 'Scoping a single release with stakeholders', 'Easy to agree what is out'],
              ],
            },
          ],
        },
        {
          title: 'What feeds the score',
          blocks: [
            { type: 'list', items: ['Business value and customer need', 'Technical dependencies', 'Regulatory deadlines', 'Funnel data from CleverTap, Firebase and Google Analytics: biggest drop-offs first'] },
          ],
        },
        {
          title: 'Saying no',
          blocks: [
            { type: 'text', body: ['A request that doesn’t serve the user gets a clear no, backed by data, and a note of what would change the answer. Partners accept a no far more easily than a maybe that never arrives.'] },
          ],
        },
      ],
    },
    {
      slug: 'ai-relevance-gate',
      tag: 'AI product',
      title: 'Relevance before release: shipping AI people trust.',
      hook: 'Why I held an AI launch for two weeks, and the checks every AI feature now passes.',
      lede: 'AI features fail quietly. Users don’t complain about bad recommendations, they just stop looking. So the bar is set before launch, not after.',
      caseStudy: 'ai-recommendations',
      sections: [
        {
          title: 'The checks',
          blocks: [
            {
              type: 'steps',
              items: [
                { title: 'Use case and data inputs', body: 'What decision is the AI making, and what data does it need? Gaps here can’t be fixed by a better model.' },
                { title: 'Relevance criteria', body: 'Written down before building: what a good answer looks like, and how many in ten must be good.' },
                { title: 'Experiments', body: '23 for the recommendation engine, compared through an A/B framework.' },
                { title: 'Scale test', body: 'Behaviour on the whole population, not a demo sample. This is where the age-rating flaw showed up.' },
                { title: 'Human in the loop', body: 'For agentic workflows, people approve before anything is published.' },
                { title: 'Launch and monitor', body: 'Success metrics tracked after launch: retention, watch time, adoption.' },
              ],
            },
          ],
        },
        {
          title: 'The two-week hold',
          blocks: [
            { type: 'text', body: ['Scale testing showed the recommendation engine was filtering by age rating only. The release was ready, the date was set, and the fix wasn’t trivial. I held it two weeks and re-tested until about 9 in 10 recommendations were relevant. It launched to a 32% retention uplift.'] },
          ],
        },
        {
          title: 'Where it applies',
          blocks: [
            { type: 'list', items: ['AI recommendation engine on Google Vertex AI', 'Agentic content curation with human approval', 'KB Studio, an agentic RAG assistant for customer care', 'Multi-language subtitle pipeline in English and Arabic'] },
          ],
        },
      ],
    },
  ],


  skills: {
    title: 'Skills, rated.',
    years: '13+',
    intro: 'Rated against what a senior technical and AI product manager needs, and backed by evidence from shipped products. Open any skill to see where I used it.',
    note: 'Ratings are my own assessment of the evidence on each row. Years are counted from the roles where I used the skill.',
    scale: [
      { label: 'Expert', desc: 'led it at scale, others learn it from me' },
      { label: 'Advanced', desc: 'owned it on major products' },
      { label: 'Proficient', desc: 'used it hands-on, regularly' },
      { label: 'Working', desc: 'used it on real work' },
      { label: 'Familiar', desc: 'know it, used it lightly' },
    ],
    groups: [
      {
        name: 'Product strategy and discovery',
        short: 'Strategy',
        summary: 'Finding the problem worth solving and proving it is worth paying for.',
        items: [
          { name: 'Product vision and roadmaps', level: 5, years: '8+ yrs', evidence: 'Vision, positioning and roadmap for 7 products at OSN. 3-year roadmap for Switch TV.', link: 'white-label-saas' },
          { name: 'Customer discovery (B2B)', level: 5, years: '6+ yrs', evidence: 'Discovery with government clients and Vodafone Qatar, Omantel and du, with director and C-level stakeholders.', link: 'white-label-saas' },
          { name: 'Business cases and value scoping', level: 5, years: '6+ yrs', evidence: '$4.2M CFO-approved investment at 4.1× ROI. $2.4M saved through build versus buy.', link: 'switch-tv' },
          { name: 'Pricing and go-to-market input', level: 4, years: '4+ yrs', evidence: '30+ pricing experiments lifted conversion 22%. Vodafone Qatar customer story.' },
          { name: 'User research and usability testing', level: 4, years: '6+ yrs', evidence: 'Customer interviews and usability tests, with the biggest funnel drop-offs fixed first.' },
          { name: 'Product KPIs and outcome metrics', level: 5, years: '6+ yrs', evidence: 'Defined the metrics each product is judged on: $12M+ ARR, 32% retention uplift, feature adoption 40% to 75%, 2,280 hours a month saved.', link: 'white-label-saas' },
          { name: 'Stakeholder alignment and influence', level: 5, years: '8+ yrs', evidence: 'Aligned engineering, legal, finance and three telco partners behind one roadmap. Won a $4.2M CFO-approved investment.', link: 'switch-tv' },
          { name: 'Mobile and companion-app experience', level: 4, years: '6+ yrs', evidence: 'Companion app and set-top box journeys for 380K MAU, with the biggest funnel drop-offs fixed first.', link: 'android-tv-platform' },
        ],
      },
      {
        name: 'Product execution',
        short: 'Execution',
        summary: 'Specs, priorities and launches engineers and partners can rely on.',
        items: [
          { name: 'PRDs and functional specifications', level: 5, years: '8+ yrs', evidence: 'Technical PRDs, workflows, user stories and acceptance criteria for 40+ features a year.', link: 'android-tv-platform' },
          { name: 'Prioritisation (WSJF, RICE, ICE, MoSCoW)', level: 5, years: '6+ yrs', evidence: '200+ user stories a quarter prioritised against value, dependencies and regulatory deadlines.', link: 'android-tv-platform' },
          { name: 'Experimentation and A/B testing', level: 5, years: '6+ yrs', evidence: '50+ experiments a year. Recommendation engine A/B tested across 120K users.', link: 'ai-recommendations' },
          { name: 'Product analytics', level: 4, years: '6+ yrs', evidence: 'Funnels in CleverTap, Firebase and Google Analytics. Feature adoption from 40% to 75%.' },
          { name: 'SAFe Product Owner / Product Manager', level: 5, years: '6+ yrs', evidence: 'Certified AI-Empowered SAFe 6 POPM. PI planning across 5 teams cut cycle time 82%.', link: 'switch-tv' },
        ],
      },
      {
        name: 'AI, ML and agentic AI',
        short: 'AI and ML',
        highlight: 'AI experience',
        summary: 'AI products taken from use case to production, and AI tools I build myself.',
        items: [
          { name: 'AI product management', level: 5, years: '4+ yrs', evidence: 'Led the recommendation engine, AI CMS and AI subtitle pipeline at OSN from use case to production.', link: 'ai-recommendations' },
          { name: 'Recommendation systems', level: 5, years: '6+ yrs', evidence: 'Google Vertex AI engine (32% retention uplift, 23 experiments) at OSN. Think Analytics at Etisalat (19% watch-time uplift).', link: 'ai-recommendations' },
          { name: 'Agentic AI workflows', level: 4, years: '2+ yrs', evidence: 'Agentic content curation cut publishing from 48 hours to 18 minutes, saving 2,280 hours a month.', link: 'ai-content-workflow' },
          { name: 'LLMs and RAG', level: 4, years: '2+ yrs', evidence: 'KB Studio, an agentic RAG assistant on Supabase and pgvector. LLM products on GPT-4o-mini and Gemini.' },
          { name: 'AI evaluation and relevance testing', level: 4, years: '4+ yrs', evidence: 'Held a launch 2 weeks when scale testing showed a relevance flaw, then re-tested to about 9 in 10 relevant.', link: 'ai-recommendations' },
          { name: 'Speech and multi-language AI', level: 4, years: '2+ yrs', evidence: 'OpenAI Whisper pipeline for English and Arabic subtitles, transcripts and ad-break detection.', link: 'ai-content-workflow' },
          { name: 'ML in production', level: 4, years: '6+ yrs', evidence: 'ML personalisation from pilot to production in 8 months (+35% engagement). ML fraud models at 89% accuracy.', link: 'switch-tv' },
          { name: 'AI-assisted building (Claude Code)', level: 5, years: '2+ yrs', evidence: 'Built KB Studio, Bookaroundyou.com, AI Pulse and an AI Program Manager tool with Claude Code.' },
          { name: 'AI in discovery and documentation', level: 5, years: '2+ yrs', evidence: 'Claude Code turns interviews, tickets and funnels into PRDs, user stories, acceptance criteria and test cases. I still run the customer conversations.', link: 'myosn-app' },
          { name: 'AI-assisted testing and QA agents', level: 4, years: '2+ yrs', evidence: 'An ADB-based set-top box automation tool whose agents check subtitle and audio tracks, and relevance testing for recommendations.', link: 'ai-recommendations' },
          { name: 'AI in release and operations', level: 4, years: '2+ yrs', evidence: 'Claude Code reads logs and queries data to find the cause of a problem, next to Conviva, CleverTap and Firebase analytics.', link: 'myosn-app' },
          { name: 'MLOps', level: 2, years: '2+ yrs', evidence: 'Applied real-time inference on Vertex AI and model monitoring as a product owner, not as an ML engineer.' },
        ],
      },
      {
        name: 'Platforms, APIs and data',
        short: 'Platforms',
        summary: 'The technical depth to design platforms, not just request features.',
        items: [
          { name: 'Multi-tenant SaaS', level: 5, years: '4+ yrs', evidence: 'White-label platform with tenant isolation and custom branding, $12M+ ARR.', link: 'white-label-saas' },
          { name: 'API design and governance', level: 5, years: '8+ yrs', evidence: 'Versioning, rate limiting, partner SLAs, OAuth 2.0 and JWT across 30+ integrations. API gateway at Emirates (5K requests a second).', link: 'white-label-saas' },
          { name: 'Data flows and schemas', level: 4, years: '10+ yrs', evidence: 'Mapped data flows and schemas for partner integrations.' },
          { name: 'Cloud and microservices', level: 4, years: '6+ yrs', evidence: 'Approved microservices architecture on AWS and Kubernetes for Switch TV.', link: 'switch-tv' },
          { name: 'Microservices architecture', level: 5, years: '6+ yrs', evidence: 'Approved and governed the microservices architecture on AWS and Kubernetes for Switch TV.', link: 'switch-tv' },
          { name: 'AWS to Azure migration', level: 4, years: '4+ yrs', evidence: 'Planned and governed moving project workloads from AWS to Azure. The Azure hybrid-cloud strategy cut infrastructure costs 25%.', link: 'switch-tv' },
          { name: 'Streaming and Android TV', level: 5, years: '6+ yrs', evidence: 'ABR, DRM, trickplay, catch-up, TVOD and addressable ads specified across 7 platform versions.', link: 'android-tv-platform' },
          { name: 'SQL and Python', level: 5, years: '10+ yrs', evidence: 'Started as a Java developer. Use SQL and Python for analysis and prototypes.' },
          { name: 'Mobile apps (Android and iOS)', level: 5, years: '8+ yrs', evidence: 'Companion app for 380K MAU and the Bookaroundyou.com booking platform on Android and iOS, from specification to store release.', link: 'android-tv-platform' },
          { name: 'Integration partnerships and onboarding', level: 5, years: '6+ yrs', evidence: 'Cut partner onboarding from 6 months to 3 weeks and integration support tickets 45% across 30+ integrations.', link: 'white-label-saas' },
          { name: 'Partner and vendor management across countries', level: 4, years: '6+ yrs', evidence: 'Three telco partners in different markets, seven vendors on the device platform, and onboarding cut from 6 months to 3 weeks.', link: 'telco-stb-b2b2c-b2c' },
          { name: 'Subscription lifecycle management', level: 5, years: '6+ yrs', evidence: 'Plans, pricing, carrier billing, consent and communications as one journey. 650K paid subscribers at 21% conversion.', link: 'subscription-lifecycle' },
          { name: 'Android STB product for B2B2C and B2C', level: 5, years: '4+ yrs', evidence: 'One Android TV product for OSN’s own customers and three telcos’ subscribers, with partner differences as configuration.', link: 'telco-stb-b2b2c-b2c' },
          { name: 'SOW management', level: 5, years: '8+ yrs', evidence: 'Enforced SOWs, POs, invoices and SLAs across 7 vendor workstreams, secured vendor credits and held a $6M budget with zero overrun.', link: 'white-label-saas' },
        ],
      },
      {
        name: 'Regulated products',
        short: 'Compliance',
        summary: 'Shipping in banking, payments, healthcare and telecom.',
        items: [
          { name: 'GDPR and UAE PDPL', level: 4, years: '6+ yrs', evidence: 'Products compliant across 6M+ users with zero security incidents. 6 regulatory approvals 3 weeks early.' },
          { name: 'Payments and banking (PCI-DSS, FINRA, AML/KYC)', level: 4, years: '5+ yrs', evidence: 'PCI-DSS payment gateway cut fraud losses 67%. AML and KYC automation cut manual effort 46%.' },
          { name: 'Healthcare (HIPAA)', level: 3, years: '3+ yrs', evidence: 'Healthcare claims automation at Sun Life cut processing time 78%.' },
          { name: 'SOC 2 readiness and VAPT', level: 3, years: '4+ yrs', evidence: 'Drove SOC 2 readiness through annual penetration testing and security audits.' },
        ],
      },
    ],
  },

  quotes: [
    // Add 2–3 short quotes from a partner, an engineering lead and a business sponsor: { text, who, title }
  ],

  stack: [
    { group: 'Product craft', items: ['Product vision', 'Roadmaps', 'PRDs', 'User stories', 'Acceptance criteria', 'Minimum lovable product', 'Positioning'] },
    { group: 'Discovery and data', items: ['Customer interviews', 'Usability testing', 'A/B testing', 'Funnel analysis', 'CleverTap', 'Firebase', 'Google Analytics', 'Mixpanel', 'SQL'] },
    { group: 'Prioritisation', items: ['WSJF', 'RICE', 'ICE', 'MoSCoW', 'OKRs', 'Business cases'] },
    { group: 'AI', items: ['LLMs', 'RAG', 'Agentic AI', 'Google Vertex AI', 'OpenAI Whisper', 'pgvector', 'Human-in-the-loop', 'Claude Code'] },
    { group: 'Platforms and APIs', items: ['Multi-tenant SaaS', 'REST', 'SOAP', 'GraphQL', 'OAuth 2.0', 'JWT', 'Microservices', 'AWS', 'Azure', 'GCP'] },
    { group: 'Media and devices', items: ['Android TV', 'ABR streaming', 'Widevine DRM', 'TVOD', 'SSAI', 'EPG', 'Conviva'] },
    { group: 'Compliance', items: ['GDPR', 'UAE PDPL', 'PCI-DSS', 'HIPAA', 'FINRA', 'SOC 2 readiness', 'ISO 27001'] },
    { group: 'Tools', items: ['Jira', 'Aha!', 'Confluence', 'Figma', 'Miro', 'Postman', 'Power BI', 'ERP'] },
    { group: 'Leadership', items: ['Stakeholder management', 'Go-to-market input', 'Partner onboarding', 'Product KPIs', 'Executive communication'] },
  ],

  backgroundKicker: '13+ years · engineer to product',
  backgroundIntro: 'I started as a Java developer, which is why I write specs engineers can build from.',
  timeline: [
    {
      when: 'Jul 2022 – present',
      org: 'OSN (Orbit Showtime Network)',
      role: 'Technical Product Manager (AI)',
      body: 'Vision and roadmap for 7 products: the white-label B2B2C SaaS platform ($12M+ ARR, Project of the Year 2025), the Android TV product for telco and direct customers, MyOSN and the apps, subscription lifecycle, the in-house AI CMS with workflow and scheduler, and the AI recommendation engine.',
    },
    {
      when: 'Feb 2020 – Jul 2022',
      org: 'Etisalat (e&)',
      role: 'Technical Product & Delivery Manager, Switch TV and Smiles',
      body: 'Switch TV from zero to 680K monthly users and $38M year-one revenue. Product for the Smiles super app, e&’s loyalty and lifestyle app.',
    },
    {
      when: 'Jun 2018 – Jan 2020',
      org: 'Emirates Airlines',
      role: 'Senior Technical Consultant',
      body: 'Product development for Skywards (5.8M members), and an API gateway that cut partner onboarding from 6 months to 2 weeks.',
    },
    {
      when: 'Feb 2013 – Jun 2018',
      org: 'Sun Life Financial · EY · 3Pillar Global',
      role: 'Associate Technical Lead',
      body: 'FINRA banking products, a PCI-DSS payment gateway that cut fraud losses 67%, AML and KYC automation, and healthcare claims automation that cut processing time 78%.',
    },
  ],
  certs: ['SAFe 6 POPM (AI-Empowered)', 'IBM AI Product Manager', 'Gen AI for Product Management', 'AWS AI Bedrock Specialization', 'PMP', 'MCA, GGSIP University'],

  education: ['Master of Computer Applications (MCA), GGSIP University', 'Bachelor of Computer Applications (BCA), GGSIP University'],

  cta: {
    title: 'Building a platform or an AI product?',
    body: 'I’m open to Forward Deployed AI Product Manager and AI Delivery Manager roles in the UAE and beyond.',
  },
};

// Case studies are shown in this order (AI and flagship work first). Codes follow the order.
const workOrder = ['ai-recommendations', 'ai-content-workflow', 'white-label-saas', 'telco-stb-b2b2c-b2c', 'subscription-lifecycle', 'android-tv-platform', 'myosn-app', 'switch-tv'];
content.work.sort((a, b) => workOrder.indexOf(a.slug) - workOrder.indexOf(b.slug));
content.work.forEach((w, i) => { w.code = `P/${String(i + 1).padStart(2, '0')}`; });

export default content;
