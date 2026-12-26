// ─────────────────────────────────────────────────────────────────────────────
// Mohit Singh · Technical Program Manager portfolio.
// Every figure comes from Mohit's résumés (Program and Project Manager, Senior Technical Manager IT,
// Technical Project Manager Systems Delivery, OSN STB). See CONFIRM.md for conflicts.
// ─────────────────────────────────────────────────────────────────────────────

const seq = (actors, steps, outcome) => ({ actors, steps, outcome });

const content = {
  draft: false,

  theme: { accent: '#0071e3', pale: '#e8f1fc', paleInk: '#0058b0' },

  seo: {
    title: 'Mohit Singh · AI Delivery Manager & Forward Deployed AI Product Manager, Dubai',
    description:
      'AI Delivery Manager and Forward Deployed AI Product Manager in Dubai who runs technology programmes. A B2B2C telco programme worth $12M+ ARR, SAFe across 5 teams (cycle time -82%), and a 7-product portfolio run on an AI tool built with Claude Code.',
    keywords: ['Forward Deployed AI Product Manager', 'AI Delivery Manager', 'AI Delivery Manager Dubai', 'Forward Deployed AI Product Manager Dubai', 'AI product manager UAE', 'Mohit Singh', 'Mohit Singh Dubai', 'Mohit Singh technical program manager', 'subscription lifecycle programme', 'Android STB programme', 'B2B2C telco programme', 'MyOSN programme', 'AI programme delivery', 'multi-country vendor management', 'SOW management', 'microservices'],
    faq: [
      { q: 'Who is Mohit Singh?', a: 'Mohit Singh is an AI Delivery Manager and Forward Deployed AI Product Manager in Dubai with 13+ years running technology programmes across teams, vendors, countries and companies. He is PMP and SAFe 6 POPM certified and built an AI Program Manager tool with Claude Code.' },
      { q: "What programmes has Mohit Singh run?", a: "A B2B2C programme joining Vodafone Qatar, Omantel and du that reached $12M+ ARR and Project of the Year 2025, SAFe PI planning across 5 engineering teams that cut cycle time 82%, and a portfolio of 7 products and 5 to 7 parallel projects run on an AI Program Manager tool he built." },
      { q: "How does Mohit Singh manage cross-team dependencies?", a: "He maps dependencies across engineering, product, operations, legal, finance and partners, then escalates early with an impact analysis. He caught one cross-organisation dependency 6 weeks early, avoiding a 3-week launch delay." },
      { q: "Which certifications does Mohit Singh hold?", a: "PMP, SAFe 6 Product Owner / Product Manager, IBM AI Product Manager and AWS AI Bedrock Specialization." },
      { q: "Is Mohit Singh open to new roles?", a: "Yes. He is open to senior technical program manager roles in the UAE and beyond, and is willing to relocate." },
      { q: 'What programmes has Mohit Singh run for telcos?', a: 'A B2B2C programme joining Vodafone Qatar, Omantel and du with one plan and one API standard, and Android STB delivery for those telcos and OSN’s own customers across 7 GCC markets.' },
      { q: 'Does Mohit Singh have subscription lifecycle programme experience?', a: 'Yes. He delivered BSS, OSS, billing, CRM and partner systems as one chain, cutting order processing time 60%, with carrier billing across 4 markets at 99.8% payment success.' },
      { q: 'How does Mohit Singh manage vendors across countries?', a: 'He directed seven vendor workstreams and three telco partners in different countries under one programme, with weekly steering, shared standards and enforced SLAs.' },
      { q: 'How does Mohit Singh use AI as a programme manager?', a: 'He built an AI Program Manager tool with Claude Code that tracks 5 to 7 parallel projects, and delivered the in-house AI CMS and a Vertex AI recommendation engine.' },
    ],
  },

  person: {
    name: 'Mohit Singh',
    initials: 'MS',
    role: 'AI Delivery & Program Manager',
    titles: ['AI Delivery Manager', 'Forward Deployed AI Product Manager', 'Senior Technical Program Manager'],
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
    headline: 'AI-run programmes <em>where the dependencies are the hard part.</em>',
    sub:
      'AI Delivery Manager and Forward Deployed AI Product Manager who runs technology programmes. I join engineering, product, operations, legal, finance and telcos into one plan, surface cross-team risks weeks early, and drive the portfolio from an AI tool I built. 13+ years across teams, vendors and countries.',
    stats: [
      { value: '5–7', label: 'parallel projects tracked on an AI Program Manager tool I built with Claude Code', link: 'portfolio-pmo' },
      { value: '$12M+', label: 'ARR from one B2B2C programme joining Vodafone Qatar, Omantel and du, Project of the Year 2025', link: 'b2b2c-programme' },
      { value: '82%', label: 'faster cycle time with SAFe PI planning across 5 engineering teams', link: 'safe-at-scale' },
    ],
  },

  snapshot: [
    { h: 'Hiring me for', p: 'AI Delivery Manager · Forward Deployed AI Product Manager · Senior Technical Program Manager' },
    { h: 'Known for', p: 'Cross-organisation programmes, dependency management, SAFe at scale' },
    { h: 'Scale', p: '7 products · 5 to 7 parallel projects · 7 vendor workstreams · 3 countries' },
    { h: 'Credentials', p: 'PMP · SAFe 6 POPM · IBM AI Product Manager · AWS AI Bedrock' },
  ],

  roadmap: {
    title: 'How I run programmes.',
    kicker: 'From strategy to funded delivery',
    intro:
      'A project manager makes one team succeed. A programme manager makes many teams succeed together. These are the five things I install on every programme.',
    items: [
      {
        title: 'One programme, not many projects',
        gap: 'Related projects ran on separate plans, so each one optimised for itself.',
        why: 'Separate plans produce locally optimal results and globally late ones. One plan is the only way to see the whole critical path.',
        did: [
          'Linked Vodafone Qatar, Omantel and du integrations into one B2B2C programme',
          'Shared plans, shared standards and one governance model across partners',
          'Integrated release and deployment schedules across 7 vendor workstreams',
        ],
        metrics: [
          { v: '$12M+', l: 'ARR, Project of the Year 2025' },
          { v: '100%', l: 'partner launches on time' },
        ],
        link: 'b2b2c-programme',
      },
      {
        title: 'Dependencies seen early',
        gap: 'Cross-team risks surfaced only when they had already caused a slip.',
        why: 'Dependencies between teams are the risks nobody else owns, and they cost the most when they surface late.',
        did: [
          'Dependency mapping across product, engineering, QA, operations, security, legal, finance and vendors',
          'Escalation to C-level with an impact analysis, not just a warning',
          'RAID logs reviewed weekly in COO/VP steering',
        ],
        metrics: [
          { v: '6 weeks', l: 'early warning on a cross-org risk' },
          { v: '3 weeks', l: 'launch delay avoided' },
        ],
        link: 'government-programme',
      },
      {
        title: 'Scaled agile that actually scales',
        gap: 'Five teams planned separately and waited on each other.',
        why: 'Teams that plan separately end up waiting on each other. Planning together removes the waiting.',
        did: [
          'SAFe PI planning, Scrum of Scrums and WSJF across 5 teams',
          'Coached 3 Scrum Masters on velocity and predictability',
          'CI/CD release gates so teams ship independently and safely',
        ],
        metrics: [
          { v: '82%', l: 'faster cycle time' },
          { v: '88%', l: 'sprint predictability' },
        ],
        link: 'safe-at-scale',
      },
      {
        title: 'Portfolio governance that earns its keep',
        gap: 'Governance felt like paperwork, so teams worked around it.',
        why: 'Governance that people work around is worse than none. It has to save them time, or it won’t survive.',
        did: [
          'PMO set-up: stage gates, RACI, charters and templates for 5 to 7 parallel projects',
          'Built an AI Program Manager tool with Claude Code and drove the OSN portfolio from it',
          'Mentored 3 associate PMs and onboarded vendor teams to the framework',
        ],
        metrics: [
          { v: '24%', l: 'less manual coordination' },
          { v: '200+', l: 'changes governed, 96% approved' },
        ],
        link: 'portfolio-pmo',
      },
      {
        title: 'Strategy tied to money',
        gap: 'Technology budgets were set without a clear business case.',
        why: 'A budget without a business case can’t be defended when scope changes. Linking spend to outcomes keeps funding stable.',
        did: [
          'Business cases and technology strategy presented to the C-suite',
          'Budget controlled through vendor SOWs, POs and invoices',
          'Platform roadmaps aligned with business objectives in weekly SteerCo',
        ],
        metrics: [
          { v: '$6M', l: 'annual budget secured, zero overrun' },
          { v: '$4.2M', l: 'freed for reinvestment' },
        ],
        link: 'portfolio-pmo',
      },
    ],
  },

  workTitle: 'The programmes.',
  workKicker: 'Cross-team, cross-company, measured',
  workIntro:
    'Eight programmes where the hard part was getting many teams, vendors and organisations to move as one. For each: what was connected, how I led it, and what it delivered.',

  work: [
    {
      slug: 'b2b2c-programme',
      code: 'P/01',
      tags: ['OSN', 'B2B2C', '3 telco partners'],
      title: 'Three telco partnerships, run as one programme.',
      card:
        'Vodafone Qatar, Omantel and du were each integrating with OSN separately. I linked them into one B2B2C programme with shared plans, standards and governance. Onboarding fell from 6 months to 3 weeks.',
      lede:
        'OSN was integrating with three telecom operators in three countries: Vodafone Qatar, Omantel and du. Each integration was being run as its own project with its own plan. I brought them together as one B2B2C programme.',
      short: {
        before: 'Three partner integrations, three plans, three ways of working, and every new partner treated as a fresh six-month project.',
        did: 'One programme with shared plans, standards and governance, a reusable API framework, and lessons from each partner fed into the next.',
        why: '100% of partner launches on time, onboarding cut from 6 months to 3 weeks, $12M+ ARR and Project of the Year 2025.',
      },
      kpis: [
        { v: '$12M+', l: 'ARR' },
        { v: '6 mo → 3 wk', l: 'partner onboarding' },
        { v: '30+', l: 'live integrations' },
        { v: '100%', l: 'on-time launches and renewals' },
      ],
      flow: [
        { label: 'Map three projects', sub: 'Common needs, shared dependencies' },
        { label: 'One programme plan', sub: 'Shared milestones and governance' },
        { label: 'Shared standards', sub: 'Reusable REST API framework' },
        { label: 'Partner migrations', sub: 'Hybrid and IP-only set-top boxes' },
        { label: 'Lessons into the playbook', sub: 'Blameless post-mortems' },
        { label: 'Project of the Year 2025', sub: '$12M+ ARR' },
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
      ],
      sequence: seq(
        [
          { id: 'vq', label: 'Vodafone Qatar' },
          { id: 'om', label: 'Omantel' },
          { id: 'du', label: 'du' },
          { id: 'me', label: 'Mohit', sub: 'programme lead' },
          { id: 'os', label: 'OSN teams', sub: 'eng · ops · legal' },
        ],
        [
          { when: 'Before', from: 'vq', to: 'os', label: 'Separate project' },
          { when: 'Before', from: 'om', to: 'os', label: 'Separate project' },
          { when: 'Unify', from: 'me', to: 'os', label: 'One plan, shared standards' },
          { when: 'Unify', from: 'me', to: 'vq', label: 'Shared governance', kind: 'note' },
          { when: 'Run', from: 'os', to: 'me', label: 'Reusable API framework', kind: 'reply' },
          { when: 'Onboard', from: 'me', to: 'du', label: 'Onboarded in 3 weeks' },
          { when: 'Learn', from: 'os', to: 'me', label: 'Post-mortems into the playbook', kind: 'reply' },
        ],
        { v: '$12M+', l: 'ARR · 100% on-time launches · Project of the Year 2025' },
      ),
      problem: [
        'Running each partner as a separate project meant the same problems were solved three times, the same people were pulled into three sets of meetings, and nothing learned from one partner reached the next.',
        'Each partner also had to migrate its existing set-top box base to OSN’s platform in two flavours (hybrid and IP-only), including billing and subscription management.',
      ],
      pull: 'Three partners didn’t need three projects. They needed one programme and a repeatable path.',
      approach: [
        { title: 'Connected the projects', body: 'Linked the three integrations into one B2B2C programme with a single plan, shared milestones and one governance model.' },
        { title: 'Standardised the interface', body: 'A reusable REST API framework, so each partner integrated the same way instead of negotiating a custom approach.' },
        { title: 'Led the partner relationships', body: 'Single point of contact for client meetings, requirements, launches and production issues, including partner user roles and access.' },
        { title: 'Turned lessons into a playbook', body: 'Blameless post-mortems after each launch fed a reusable integration playbook, so the next partner started from solved problems.' },
        { title: 'Led the migrations', body: 'Drove pre-requirements, API integration, deployment and release cadence for moving each partner’s set-top box base to OSN.' },
      ],
      methods: ['Programme planning', 'Shared governance', 'Partner management', 'Reusable API framework', 'Blameless post-mortems', 'Integration playbook', 'SLA governance'],
      decision:
        'I insisted on one shared standard for all three partners, even when one partner wanted a custom approach for its own launch. It took a harder conversation up front and made every later launch faster.',
      decisionTable: {
        stake: 'Three telcos each had to migrate a set-top box base to OSN in two flavours (hybrid and IP-only), including billing and subscription management. Run separately, the same problems were solved three times and nothing learned reached the next partner.',
        options: [
          { t: 'Run three separate partner projects', why: 'The same people in three sets of meetings, solving the same problems three times.' },
          { t: 'One programme with a shared standard', why: 'A harder conversation up front, and every later launch was faster.', chosen: true },
        ],
        call: 'I insisted on one shared standard for all three partners, even when one partner wanted a custom approach for its own launch.',
        scope: 'A single plan, shared milestones and one governance model first. Then a reusable REST API framework, then blameless post-mortems feeding an integration playbook.',
        brought: 'Vodafone Qatar, Omantel and du, with me as the single point of contact for meetings, requirements, launches, production issues and partner user roles.',
      },
      results: [
        'Partner onboarding cut from 6 months to 3 weeks across 30+ live integrations',
        '100% on-time partner launches, 100% contract renewals and 98.9% satisfaction',
        '$12M+ ARR and Project of the Year 2025',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'integration-playbook',
    },
    {
      slug: 'portfolio-pmo',
      code: 'P/02',
      tags: ['OSN', 'Portfolio', 'PMO'],
      title: 'A 7-product portfolio, run on a tool I built.',
      card:
        'Seven products and 5 to 7 projects in parallel, sharing people, vendors and a $6M budget. I established the PMO, built an AI Program Manager tool with Claude Code, and freed $4.2M for reinvestment.',
      lede:
        'At OSN I was accountable for a portfolio of seven major products and programmes, with five to seven projects running at the same time and competing for the same engineers, vendors and budget.',
      short: {
        before: 'Several projects running at once, each with its own way of planning and reporting, and no single view of the whole portfolio.',
        did: 'One governance model (stage gates, RACI, templates), automated release governance, and an AI tool I built to track every project in one place.',
        why: '$6M budget with zero overrun, run costs down 18%, $4.2M freed for reinvestment, and 24% less manual coordination.',
      },
      kpis: [
        { v: '7', l: 'products and programmes' },
        { v: '5–7', l: 'projects in parallel' },
        { v: '$4.2M', l: 'freed for reinvestment' },
        { v: '−18%', l: 'run costs' },
      ],
      flow: [
        { label: 'Business cases', sub: '$6M annual budget secured' },
        { label: 'PMO set-up', sub: 'Stage gates, RACI, charters, WBS' },
        { label: 'AI Program Manager tool', sub: 'Built with Claude Code' },
        { label: 'Release governance', sub: 'CI/CD gates and dashboards' },
        { label: 'Portfolio reporting', sub: 'SteerCo, QBRs, health metrics' },
      ],
      compare: [
        {
          title: 'Run costs',
          rows: [
            { label: 'Before', value: 100, display: '100' },
            { label: 'After', value: 82, display: '82' },
          ],
          note: 'Indexed, before = 100. Down 18%',
        },
        {
          title: 'Manual release coordination',
          rows: [
            { label: 'Before', value: 100, display: '100' },
            { label: 'After', value: 76, display: '76' },
          ],
          note: 'Indexed, before = 100. Down 24%',
        },
      ],
      sequence: seq(
        [
          { id: 'cx', label: 'C-suite' },
          { id: 'me', label: 'Mohit', sub: 'portfolio owner' },
          { id: 'pt', label: 'PM tool', sub: 'built with Claude Code' },
          { id: 'pj', label: 'Projects', sub: '5 to 7 in parallel' },
          { id: 'vd', label: 'Vendors', sub: '7 workstreams' },
        ],
        [
          { when: 'Fund', from: 'me', to: 'cx', label: 'Business case' },
          { when: 'Fund', from: 'cx', to: 'me', label: '$6M annual budget', kind: 'reply' },
          { when: 'Govern', from: 'me', to: 'pj', label: 'Stage gates, RACI, templates' },
          { when: 'Track', from: 'pj', to: 'pt', label: 'Status, risks, milestones' },
          { when: 'Track', from: 'pt', to: 'me', label: 'One portfolio view', kind: 'reply' },
          { when: 'Control', from: 'me', to: 'vd', label: 'SOWs, POs, invoices, SLAs' },
          { when: 'Report', from: 'me', to: 'cx', label: 'Run costs −18%', kind: 'note' },
        ],
        { v: '$4.2M', l: 'freed for reinvestment · $6M budget, zero overrun' },
      ),
      problem: [
        'Parallel projects compete for the same people and money. Without a shared view, every project looks fine on its own while the portfolio quietly overcommits.',
        'Governance that adds paperwork without adding visibility gets ignored. It had to save the teams time, not cost them time.',
      ],
      pull: 'The best governance is the kind teams would choose to keep.',
      approach: [
        { title: 'Funded it properly', body: 'Presented business cases and technology strategy to the C-suite and secured a $6M annual budget.' },
        { title: 'Set up a light PMO', body: 'Stage gates, RACI, charters, WBS and templates applied the same way across 5 to 7 parallel projects.' },
        { title: 'Built the tool I needed', body: 'Built an AI Program Manager tool with Claude Code to automate project tracking, and drove the whole OSN portfolio from it.' },
        { title: 'Automated release governance', body: 'CI/CD gates and dashboards replaced manual release coordination, cutting it 24%.' },
        { title: 'Controlled cost', body: 'Controlled the budget through vendor SOWs, POs and invoices, cutting run costs 18% and freeing $4.2M.' },
        { title: 'Grew the next PMs', body: 'Mentored 3 associate PMs and onboarded vendor teams to the framework.' },
      ],
      methods: ['Portfolio management', 'PMO set-up', 'Stage gates', 'RACI', 'Business cases', 'Budget control', 'Vendor SOWs', 'Claude Code', 'Power BI', 'Smartsheet'],
      decisionTable: {
        stake: 'Parallel projects compete for the same people and money. Without a shared view, every project looks fine on its own while the portfolio quietly overcommits.',
        options: [
          { t: 'Governance that adds paperwork', why: 'Gets ignored when it adds paperwork without adding visibility.' },
          { t: 'A light PMO, plus a tracking tool I built', why: 'Stage gates, RACI and templates applied the same way across 5 to 7 projects, tracked on one tool.', chosen: true },
        ],
        call: 'I built my own AI Program Manager tool with Claude Code instead of adding reporting work for the teams, and drove the whole OSN portfolio from it.',
        scope: 'Funding first: business cases to the C-suite for a $6M annual budget. Then a light PMO, then automated release governance and cost control.',
        brought: 'The C-suite, for funding. 3 associate PMs, mentored. Vendor teams, onboarded to the framework.',
      },
      results: [
        '7 products and 5 to 7 parallel projects governed under one model',
        '$6M annual budget with zero overrun, 14 scope changes absorbed',
        'Run costs cut 18%, $4.2M freed for reinvestment',
        'Manual release coordination cut 24%',
        '3 associate PMs mentored',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'dependency-escalation',
    },
    {
      slug: 'safe-at-scale',
      code: 'P/03',
      tags: ['Etisalat (e&) · OSN', 'SAFe', '5 teams'],
      title: 'Cycle time from 6 weeks to 11 days.',
      card:
        'Twice, five engineering teams needed to plan and ship together. With SAFe PI planning I cut cycle time 82% at Etisalat, and at OSN raised velocity 50% with 88% sprint predictability.',
      lede:
        'At Etisalat and again at OSN, I led delivery across five engineering teams that depended on each other. Both times the fix was the same: plan together, prioritise together, and make dependencies visible.',
      short: {
        before: 'Five teams planning separately, waiting on each other, and work taking six weeks to move from start to done.',
        did: 'Joint PI planning, Scrum of Scrums, WSJF prioritisation, and coaching for Scrum Masters on predictability.',
        why: 'Cycle time cut 82%, velocity up 50%, 88% sprint predictability, and 40+ releases a year with zero failed deployments.',
      },
      kpis: [
        { v: '82%', l: 'shorter cycle time (6 wks → 11 days)' },
        { v: '+50%', l: 'velocity (42 → 63 points)' },
        { v: '88%', l: 'sprint predictability' },
        { v: '99.9%', l: 'uptime' },
      ],
      flow: [
        { label: 'PI planning', sub: '5 teams, one plan' },
        { label: 'Dependency board', sub: 'Cross-team risks visible' },
        { label: 'WSJF', sub: '200+ stories a quarter' },
        { label: 'Scrum of Scrums', sub: 'Daily coordination' },
        { label: 'Coaching', sub: '3 Scrum Masters' },
        { label: '82% faster', sub: '6 weeks to 11 days' },
      ],
      compare: [
        {
          title: 'Cycle time',
          rows: [
            { label: 'Before', value: 42, display: '6 wks' },
            { label: 'After', value: 11, display: '11 days' },
          ],
          note: 'Days, drawn to scale. Down 82%',
        },
        {
          title: 'Velocity per sprint',
          rows: [
            { label: 'Before', value: 42, display: '42 pts' },
            { label: 'After', value: 63, display: '63 pts' },
          ],
          note: 'Story points, drawn to scale. Up 50%',
        },
      ],
      sequence: seq(
        [
          { id: 'pm', label: 'Product', sub: 'priorities' },
          { id: 'me', label: 'Mohit', sub: 'RTE role' },
          { id: 'tm', label: '5 teams' },
          { id: 'sm', label: 'Scrum Masters', sub: '3 coached' },
        ],
        [
          { when: 'PI', from: 'pm', to: 'me', label: 'Features, ranked by WSJF' },
          { when: 'PI', from: 'me', to: 'tm', label: 'Joint PI planning' },
          { when: 'PI', from: 'tm', to: 'me', label: 'Dependencies and risks', kind: 'reply' },
          { when: 'Daily', from: 'sm', to: 'me', label: 'Scrum of Scrums' },
          { when: 'Sprint', from: 'me', to: 'sm', label: 'Predictability coaching' },
          { when: 'Review', from: 'tm', to: 'pm', label: 'Increment demo' },
          { when: 'Result', from: 'me', to: 'pm', label: '6 weeks → 11 days', kind: 'note' },
        ],
        { v: '82%', l: 'shorter cycle time across 5 teams' },
      ),
      problem: [
        'With five teams, most delay isn’t inside a team. It’s in the waiting between teams: an API not ready, a dependency nobody owned, priorities that didn’t match.',
        'Velocity and predictability were also inconsistent, which made every date a guess.',
      ],
      pull: 'Most of the delay wasn’t in the work. It was in the waiting between teams.',
      approach: [
        { title: 'Planned together', body: 'SAFe PI planning brought all five teams into one room (or call) to plan the increment and expose dependencies up front.' },
        { title: 'Prioritised once', body: 'WSJF across 200+ user stories a quarter, so all five teams executed from the same order of priorities.' },
        { title: 'Unblocked daily', body: 'Scrum of Scrums cleared cross-team blockers between planning cycles.' },
        { title: 'Coached for predictability', body: 'Coached 3 Scrum Masters, raising velocity from 42 to 63 points per sprint and sprint predictability to 88%.' },
        { title: 'Shipped safely', body: 'CI/CD gates and CAB governance secured 40+ releases a year with zero failed deployments and 99.9% uptime.' },
      ],
      methods: ['SAFe 6', 'PI planning', 'Scrum of Scrums', 'WSJF', 'Velocity tracking', 'Predictability', 'Retrospectives', 'Jira', 'Azure DevOps'],
      decisionTable: {
        stake: 'With five teams, most delay is in the waiting between them: an API not ready, a dependency nobody owned, priorities that didn’t match. Every date was a guess.',
        options: [
          { t: 'Let five teams plan and prioritise separately', why: 'Each team looks fine while the waiting between teams grows.' },
          { t: 'SAFe PI planning with one WSJF order', why: 'Cycle time cut 82%, from 6 weeks to 11 days.', chosen: true },
        ],
        call: 'I prioritised once, across all five teams, with WSJF over 200+ user stories a quarter, so every team executed from the same order.',
        scope: 'Joint planning first, then one priority order, daily Scrum of Scrums, coaching for predictability, and safe release gates.',
        brought: 'Five engineering teams and 3 Scrum Masters, coached from 42 to 63 points of velocity per sprint and 88% sprint predictability.',
      },
      results: [
        'Cycle time cut 82%, from 6 weeks to 11 days, across 5 teams at Etisalat',
        'Velocity up 50% (42 to 63 points per sprint) and 88% sprint predictability at OSN',
        '40+ releases a year with zero failed deployments and 99.9% uptime',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'pi-planning',
    },
    {
      slug: 'government-programme',
      code: 'P/04',
      tags: ['OSN', 'Government client', 'Cross-organisation'],
      title: 'A $25M government programme, 3 weeks early.',
      card:
        'A 120-page statement of work, 21 people in 3 countries, and eight functions to coordinate. I caught a cross-organisation risk 6 weeks early, recovered a 4-week slip, and delivered ahead of schedule.',
      lede:
        'A $25M government contract had to be delivered by a team across three countries and aligned with product, engineering, QA, operations, security, legal, finance and vendors, with six regulatory approvals along the way.',
      short: {
        before: 'A large contract touching eight internal functions, regulators, and a team in three countries.',
        did: 'One plan across every function, early escalation of cross-organisation risks, and a fast re-plan when a lead engineer resigned.',
        why: 'Delivered 3 weeks early, 9.6 out of 10 across 8 quarterly milestones, and 6 regulatory approvals 3 weeks ahead of deadline.',
      },
      kpis: [
        { v: '$25M', l: 'contract' },
        { v: '3 weeks', l: 'early' },
        { v: '6 / 6', l: 'regulatory approvals, 3 weeks ahead' },
        { v: '9.6 / 10', l: 'client score, 8 milestones' },
      ],
      flow: [
        { label: 'SOW to plan', sub: '120 pages into milestones' },
        { label: 'Map every function', sub: '8 teams, 3 countries' },
        { label: 'Dependency risk found', sub: '6 weeks early, escalated' },
        { label: 'Slip recovered', sub: '4 weeks, after a resignation' },
        { label: 'Regulatory approvals', sub: '6 / 6, 3 weeks early' },
        { label: 'Delivered early', sub: '3 weeks ahead' },
      ],
      compare: [
        {
          title: 'Launch delay avoided by early escalation',
          rows: [
            { label: 'Warning', value: 6, display: '6 wks early' },
            { label: 'Avoided', value: 3, display: '3 wk delay' },
          ],
          note: 'Weeks, drawn to scale',
        },
      ],
      sequence: seq(
        [
          { id: 'me', label: 'Mohit', sub: 'programme lead' },
          { id: 'fn', label: 'Functions', sub: 'eng · QA · ops · security' },
          { id: 'lg', label: 'Legal and finance' },
          { id: 'cx', label: 'C-level' },
          { id: 'rg', label: 'Regulators' },
        ],
        [
          { when: 'Plan', from: 'me', to: 'fn', label: 'One plan across functions' },
          { when: 'Plan', from: 'me', to: 'lg', label: 'Contract and compliance tasks' },
          { when: 'Week −6', from: 'fn', to: 'me', label: 'Cross-org dependency risk', kind: 'reply' },
          { when: 'Week −6', from: 'me', to: 'cx', label: 'Escalation + impact analysis' },
          { when: 'Week −6', from: 'cx', to: 'me', label: 'Resources secured', kind: 'reply' },
          { when: 'Slip', from: 'me', to: 'fn', label: 'Re-plan after resignation', kind: 'note' },
          { when: 'Approve', from: 'lg', to: 'rg', label: 'Regulatory submissions' },
          { when: 'Approve', from: 'rg', to: 'me', label: '6 / 6, 3 weeks early', kind: 'reply' },
        ],
        { v: '$25M', l: 'delivered 3 weeks early · 9.6 / 10 client score' },
      ),
      problem: [
        'The work crossed eight functions and three countries. The biggest risks sat between those groups, where no single team owned them.',
        'Mid-programme, a lead engineer resigned. That alone put four weeks at risk.',
      ],
      pull: 'A risk raised six weeks early is a decision. Raised six days early, it’s a delay.',
      approach: [
        { title: 'Planned across functions', body: 'Turned the 120-page SOW into one plan covering product, engineering, QA, operations, security, legal, finance and vendors.' },
        { title: 'Escalated early, with evidence', body: 'Identified a cross-organisation dependency risk 6 weeks ahead and escalated it to C-level with an impact analysis. The resources secured avoided a 3-week delay.' },
        { title: 'Recovered the slip', body: 'After the lead engineer resigned, re-planned milestones, rebalanced capacity and accelerated UAT, and still delivered on time with no partner impact.' },
        { title: 'Drove the approvals inside the plan', body: 'Aligned every function involved to secure 6 regulatory approvals 3 weeks ahead of deadline.' },
        { title: 'Briefed leadership', body: 'Weekly COO/VP steering, monthly steering committees and quarterly business reviews with the client.' },
      ],
      methods: ['Cross-functional planning', 'Dependency mapping', 'Impact analysis', 'Escalation', 'Schedule recovery', 'Regulatory coordination', 'RAID', 'SteerCo'],
      decision:
        'I escalated a dependency risk to C-level six weeks before it would hit, with an impact analysis attached. It secured the resources in time and avoided a 3-week launch delay.',
      decisionTable: {
        stake: 'The work crossed eight functions and three countries. The biggest risks sat between those groups, where no team owned them. Mid-programme, a lead engineer resigned, which alone put four weeks at risk.',
        options: [
          { t: 'Wait and see whether the dependency bites', why: 'A slip would have shown up in a formal client review.' },
          { t: 'Escalate to C-level six weeks early, with an impact analysis', why: 'Resources secured in time. A 3-week launch delay avoided.', chosen: true },
        ],
        call: 'I escalated a dependency risk to C-level six weeks before it would hit, with an impact analysis attached. It secured the resources in time and avoided a 3-week launch delay.',
        scope: 'One plan across product, engineering, QA, operations, security, legal, finance and vendors, with the regulatory approvals planned in, not bolted on.',
        brought: 'Every function across the 6 regulatory approvals, secured 3 weeks early. COO/VP steering weekly, and the client quarterly.',
      },
      results: [
        '$25M contract delivered 3 weeks early, scored 9.6 / 10 across 8 quarterly milestones',
        'Cross-organisation risk caught 6 weeks early, 3-week delay avoided',
        '4-week slip recovered with no partner impact',
        '6 regulatory approvals secured 3 weeks ahead of deadline',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'dependency-escalation',
    },
    {
      slug: 'switch-tv-modernisation',
      code: 'P/05',
      tags: ['Etisalat (e&)', 'Modernisation', 'Multi-vendor'],
      title: 'Switch TV: a monolith to microservices, across 11 markets.',
      card:
        'Re-platforming Etisalat’s streaming service while launching it commercially. I governed a 35-person team and 3 vendor teams through a 3-phase rollout to 650K paid subscribers and $38M in year one.',
      lede:
        'Switch TV had to move from a monolith to microservices on AWS and Kubernetes, covering BSS, OSS and the control plane, while launching commercially and passing audits in 11 markets.',
      short: {
        before: 'A tightly coupled platform, several vendors, regulators in 11 markets, and a commercial launch to hit.',
        did: 'A phased programme across architecture, vendors and compliance, with cloud cost control and a zero-downtime migration.',
        why: '650K paid subscribers, $38M year-one revenue, 8 milestones on time, 8% under budget and zero compliance violations.',
      },
      kpis: [
        { v: '650K', l: 'paid subscribers' },
        { v: '$38M', l: 'year-one revenue' },
        { v: '11', l: 'markets audited, no missed dates' },
        { v: '25%', l: 'lower infrastructure cost' },
      ],
      flow: [
        { label: 'Architecture', sub: 'Microservices on AWS and Kubernetes' },
        { label: 'BSS / OSS / control plane', sub: '20K transactions an hour' },
        { label: 'Vendor programme', sub: '35-person team, 3 vendor teams' },
        { label: 'Compliance', sub: 'Audits across 11 markets' },
        { label: 'Blue-green CMS migration', sub: 'Zero downtime' },
        { label: '650K paid subscribers', sub: '$38M year one' },
      ],
      compare: [
        {
          title: 'Infrastructure cost',
          rows: [
            { label: 'Before', value: 100, display: '100' },
            { label: 'After', value: 75, display: '75' },
          ],
          note: 'Indexed, before = 100. Down 25% with the Azure hybrid-cloud strategy',
        },
      ],
      sequence: seq(
        [
          { id: 'me', label: 'Mohit', sub: 'programme lead' },
          { id: 'ar', label: 'Architecture' },
          { id: 'vd', label: 'Vendors', sub: '3 teams' },
          { id: 'cp', label: 'Compliance', sub: '11 markets' },
          { id: 'us', label: 'Subscribers' },
        ],
        [
          { when: 'Design', from: 'me', to: 'ar', label: 'Approve microservices design' },
          { when: 'Build', from: 'me', to: 'vd', label: 'Phased delivery, SOWs' },
          { when: 'Audit', from: 'me', to: 'cp', label: 'Audit plan per market' },
          { when: 'Audit', from: 'cp', to: 'me', label: 'No missed dates', kind: 'reply' },
          { when: 'Migrate', from: 'vd', to: 'us', label: 'Blue-green CMS, zero downtime' },
          { when: 'Cost', from: 'me', to: 'ar', label: 'Hybrid cloud: −25% infra', kind: 'note' },
          { when: 'Launch', from: 'me', to: 'us', label: 'Phase 3: 650K paid' },
        ],
        { v: '$38M', l: 'year-one revenue · 680K monthly active users' },
      ),
      problem: [
        'Modernising a platform and launching it commercially at the same time doubles the risk: architectural change and market deadlines pull against each other.',
        'Eleven markets meant eleven sets of regulatory and audit requirements to meet without slowing the launch.',
      ],
      pull: 'Modernise in phases, so every phase earns its keep.',
      approach: [
        { title: 'Governed the architecture', body: 'Approved and governed AWS and Kubernetes infrastructure for microservices across BSS, OSS and the control plane, at 20K transactions an hour.' },
        { title: 'Phased the rollout', body: 'A 3-phase rollout with 8 quarterly milestones, all on time and 8% under budget.' },
        { title: 'Secured compliance', body: 'Legal, compliance and external audits across 11 markets without missing a committed date. Zero compliance violations for 2.1M users.' },
        { title: 'Migrated without downtime', body: 'A zero-downtime blue-green CMS migration for 680K active users.' },
        { title: 'Controlled cloud cost', body: 'Led the Azure hybrid-cloud strategy that cut infrastructure costs 25%.' },
      ],
      methods: ['Programme governance', 'Architecture review', 'Phased rollout', 'Vendor management', 'Audit coordination', 'Blue-green deployment', 'Cloud cost optimisation', 'AWS', 'Azure', 'Kubernetes'],
      decisionTable: {
        stake: 'Modernising a platform and launching it commercially at the same time doubles the risk. Eleven markets meant eleven sets of regulatory and audit requirements to meet without slowing the launch.',
        options: [
          { t: 'A single big-bang migration', why: 'Architectural change and market deadlines pull against each other.' },
          { t: 'A 3-phase rollout with 8 quarterly milestones', why: 'All on time and 8% under budget.', chosen: true },
        ],
        call: 'I executed the CMS migration blue-green, so 680K active users saw zero downtime.',
        scope: 'Architecture governance first (AWS and Kubernetes microservices across BSS, OSS and the control plane), then the phased rollout, compliance coordination and cloud cost control.',
        brought: 'Legal, compliance and external auditors across 11 markets, with zero compliance violations for 2.1M users.',
      },
      results: [
        '650K paid subscribers, 680K monthly active users, $38M year-one revenue',
        '8 quarterly milestones on time, 8% under budget',
        'Audits across 11 markets with no missed dates, zero compliance violations for 2.1M users',
        'Infrastructure costs cut 25% with a hybrid-cloud strategy',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'pi-planning',
    },
    {
      "slug": "myosn-app-programme",
      "code": "P/06",
      "tags": [
        "OSN",
        "Consumer apps",
        "Cross-channel programme"
      ],
      "title": "MyOSN, OSN.com and the apps: one programme across three channels.",
      "card": "Three customer channels, one payments, billing and CRM stack and a 700K+ device estate. I joined the dependencies between them into one programme and one release plan.",
      "lede": "OSN’s consumer business runs through its apps, OSN.com and MyOSN retail. Each channel depends on the same backend, the same vendors and the same release train. I led them as one programme, because the risks sit between the channels.",
      "short": {
        "before": "Three channels planning and releasing separately, with shared dependencies on billing, CRM and vendors that nobody owned.",
        "did": "One roadmap and one integrated release plan across the channels, a change board for every release, and staged rollout with tested rollback.",
        "why": "40+ releases a year with zero failed deployments, 99.8% uptime and incident detection cut from 90 minutes to 2."
      },
      "kpis": [
        {
          "v": "3",
          "l": "channels run as one programme"
        },
        {
          "v": "40+",
          "l": "releases a year, zero failed deployments"
        },
        {
          "v": "99.8%",
          "l": "platform uptime"
        },
        {
          "v": "24%",
          "l": "less manual release coordination"
        }
      ],
      "flow": [
        {
          "label": "Map the shared dependencies",
          "sub": "Payments, billing, CRM, vendors"
        },
        {
          "label": "One roadmap and plan",
          "sub": "Apps, OSN.com, MyOSN retail"
        },
        {
          "label": "Common governance",
          "sub": "Change board, stage gates, RACI"
        },
        {
          "label": "Release together",
          "sub": "Staged rollout, tested rollback"
        },
        {
          "label": "Report to leadership",
          "sub": "Weekly steering, Power BI dashboards"
        }
      ],
      "compare": [
        {
          "title": "Manual release coordination",
          "rows": [
            {
              "label": "Before",
              "value": 100,
              "display": "100"
            },
            {
              "label": "After",
              "value": 76,
              "display": "76"
            }
          ],
          "note": "Indexed, before = 100. Down 24%"
        }
      ],
      "problem": [
        "Each channel owned its own backlog, but all three leaned on the same billing, CRM and vendor teams. A change in one could break another, and no team had that on its risk list.",
        "Leadership wanted one view of consumer delivery, and received three separate status reports."
      ],
      "pull": "Each channel can be green while the customer’s journey across them is broken.",
      "approach": [
        {
          "title": "Mapped what the channels share",
          "body": "Listed every dependency on payments, billing, CRM and vendors across the apps, OSN.com and MyOSN retail."
        },
        {
          "title": "Planned them as one programme",
          "body": "One roadmap, shared milestones and one integrated release plan."
        },
        {
          "title": "Governed lightly",
          "body": "Stage gates, RACI and a Change Advisory Board for every change, applied the same way to every channel."
        },
        {
          "title": "Released in stages",
          "body": "Staged rollouts with a tested rollback, so a problem stopped before it reached everyone."
        },
        {
          "title": "Reported once",
          "body": "Weekly steering and Power BI dashboards on ARPU, NPS/CSAT, OKRs, risks and benefits."
        }
      ],
      "methods": [
        "Dependency map",
        "Integrated release plan",
        "Change Advisory Board",
        "Stage gates",
        "RACI",
        "Power BI",
        "Datadog",
        "Jira",
        "ServiceNow"
      ],
      "decisionTable": {
        "stake": "A shared dependency that nobody owns is the cheapest risk to ignore and the most expensive to meet late.",
        "options": [
          {
            "t": "Let each channel run its own programme",
            "why": "Three green reports and no view of the shared risk."
          },
          {
            "t": "One programme with one release plan across the channels",
            "why": "40+ releases a year, zero failed deployments.",
            "chosen": true
          }
        ],
        "call": "I claimed ownership of the dependencies between the channels, since no channel team had them on its list.",
        "scope": "Dependencies first, then the shared plan, then common governance, then rollout and reporting.",
        "brought": "Mobile, web and backend teams, the vendors behind them, the C-suite through weekly steering, and the service desk."
      },
      "results": [
        "40+ releases a year with zero failed deployments across mobile, web and firmware",
        "99.8% platform uptime, with incident detection cut from 90 minutes to 2",
        "Manual release coordination cut 24%",
        "One programme view of three customer channels for leadership"
      ],
      "source": 'Figures are from my résumé. Release and uptime figures cover the whole platform, including the consumer apps.',
      "playbook": "dependency-escalation",
      "sequence": seq(
        [
          {
            "id": "me",
            "label": "Mohit",
            "sub": "programme owner"
          },
          {
            "id": "ch",
            "label": "Channel teams",
            "sub": "apps · web · MyOSN"
          },
          {
            "id": "vd",
            "label": "Shared vendors",
            "sub": "billing · CRM"
          },
          {
            "id": "ld",
            "label": "Leadership",
            "sub": "COO / VP"
          }
        ],
        [
          {
            "when": "Map",
            "from": "me",
            "to": "ch",
            "label": "Shared dependencies and owners"
          },
          {
            "when": "Map",
            "from": "ch",
            "to": "me",
            "label": "Risks and constraints",
            "kind": "reply"
          },
          {
            "when": "Plan",
            "from": "me",
            "to": "vd",
            "label": "One integrated release plan"
          },
          {
            "when": "Plan",
            "from": "vd",
            "to": "me",
            "label": "Commitments and dates",
            "kind": "reply"
          },
          {
            "when": "Release",
            "from": "me",
            "to": "ch",
            "label": "Staged rollout, rollback tested"
          },
          {
            "when": "Report",
            "from": "me",
            "to": "ld",
            "label": "One view, risks and decisions"
          }
        ],
        {
          "v": "40+",
          "l": "releases a year, none failed"
        },
      )
    },
    {
      "slug": "subscription-lifecycle",
      "code": "P/07",
      "tags": [
        "OSN · Etisalat",
        "Subscription programme",
        "BSS / OSS"
      ],
      "title": "Subscription lifecycle: BSS, OSS, billing and partners as one programme.",
      "card": "Sign-up, provisioning, billing, CRM and renewal each belong to a different system and vendor. I sequenced the dependencies between them and delivered the lifecycle end to end.",
      "lede": "A subscriber’s journey crosses BSS, OSS, billing, CRM, partner systems and carrier billing. The risk lives in the hand-offs, and no vendor owns a hand-off. As programme manager I did.",
      "short": {
        "before": "Subscription, billing, customer management and provisioning were delivered by separate teams and vendors, with slow hand-offs between them.",
        "did": "One programme plan across BSS and OSS, partner billing through Evergent and ICC CRM, and carrier billing in 4 markets.",
        "why": "Order processing time down 60%, 99.8% payment success, and 650K paid subscribers at 21% conversion."
      },
      "kpis": [
        {
          "v": "60%",
          "l": "faster order processing"
        },
        {
          "v": "4",
          "l": "markets with carrier billing"
        },
        {
          "v": "99.8%",
          "l": "payment success"
        },
        {
          "v": "650K",
          "l": "paid subscribers"
        }
      ],
      "flow": [
        {
          "label": "Map the hand-offs",
          "sub": "App, BSS, billing, CRM, OSS"
        },
        {
          "label": "Sequence the dependencies",
          "sub": "Which integration unblocks which"
        },
        {
          "label": "Deliver BSS with OSS",
          "sub": "Subscription, billing, provisioning"
        },
        {
          "label": "Onboard partners",
          "sub": "Evergent and ICC CRM"
        },
        {
          "label": "Go live market by market",
          "sub": "Carrier billing in 4 markets"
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
        "Every system in a subscription chain was delivered correctly on its own and the chain was still slow, because the failures sat in the hand-offs between systems and vendors.",
        "Four carrier-billing markets and three telco partners multiplied the dependencies, each with its own go-live date."
      ],
      "pull": "In a subscription chain, the weakest hand-off sets the customer’s experience.",
      "approach": [
        {
          "title": "Mapped every hand-off",
          "body": "Walked sign-up to renewal across the app, BSS, billing, CRM and OSS to find each dependency and its owner."
        },
        {
          "title": "Sequenced the work",
          "body": "Ordered the integrations by what unblocked what, so no team waited on another."
        },
        {
          "title": "Delivered BSS and OSS together",
          "body": "Integrated subscription, billing and customer management with OSS provisioning, cutting order processing time 60%."
        },
        {
          "title": "Brought partners onto one path",
          "body": "Migrated telco partners’ subscribers onto OSN through Evergent and ICC CRM."
        },
        {
          "title": "Went live by market",
          "body": "Carrier billing across 4 markets, each tracked to payment success of 99.8%."
        }
      ],
      "methods": [
        "Dependency mapping",
        "Integrated plan",
        "BSS / OSS",
        "Evergent",
        "ICC CRM",
        "Carrier billing",
        "UAT sign-off",
        "SLAs",
        "RAID log",
        "SteerCo"
      ],
      "decisionTable": {
        "stake": "Delivering each system on time is not the same as delivering a subscription that works. The customer meets the chain, not the parts.",
        "options": [
          {
            "t": "Hold each vendor to its own milestones",
            "why": "Every milestone met while the hand-offs stayed slow."
          },
          {
            "t": "Own the hand-offs as part of the programme plan",
            "why": "Order processing time fell 60%.",
            "chosen": true
          }
        ],
        "call": "I made the hand-offs between systems an explicit deliverable with an owner and a date.",
        "scope": "Hand-off map first, sequencing second, BSS with OSS third, then partners and markets.",
        "brought": "BSS, OSS and platform vendors and SIs, telco partners, carrier-billing teams and Compliance."
      },
      "results": [
        "Order processing time cut 60% across BSS, billing, CRM and OSS",
        "Carrier billing delivered across 4 markets at 99.8% payment success",
        "650K paid subscribers at 21% conversion, and $38M year-one revenue on Switch TV",
        "Partner subscribers migrated onto OSN through Evergent and ICC CRM"
      ],
      "source": 'Figures are from my résumé.',
      "playbook": "dependency-escalation",
      "sequence": seq(
        [
          {
            "id": "me",
            "label": "Mohit",
            "sub": "programme owner"
          },
          {
            "id": "bss",
            "label": "BSS and billing",
            "sub": "vendors"
          },
          {
            "id": "oss",
            "label": "OSS",
            "sub": "provisioning"
          },
          {
            "id": "pa",
            "label": "Partners",
            "sub": "telcos"
          },
          {
            "id": "ld",
            "label": "Leadership"
          }
        ],
        [
          {
            "when": "Map",
            "from": "me",
            "to": "bss",
            "label": "Hand-offs and owners"
          },
          {
            "when": "Sequence",
            "from": "me",
            "to": "oss",
            "label": "What unblocks what"
          },
          {
            "when": "Deliver",
            "from": "bss",
            "to": "oss",
            "label": "Order to provisioning"
          },
          {
            "when": "Deliver",
            "from": "oss",
            "to": "bss",
            "label": "Active entitlement",
            "kind": "reply"
          },
          {
            "when": "Partner",
            "from": "me",
            "to": "pa",
            "label": "Migration through Evergent and ICC CRM"
          },
          {
            "when": "Go live",
            "from": "me",
            "to": "ld",
            "label": "Market by market, risks and decisions"
          }
        ],
        {
          "v": "-60%",
          "l": "order processing time"
        },
      )
    },
    {
      "slug": "telco-stb-b2b2c-b2c",
      "code": "P/08",
      "tags": [
        "OSN",
        "Android STB",
        "B2B2C · B2C programme"
      ],
      "title": "Android STB for three telcos and OSN’s own customers, run as one programme.",
      "card": "Vodafone Qatar, Omantel and du moved their set-top boxes onto OSN’s platform while OSN’s own customers stayed on it. Seven vendors, seven markets and one dependency map.",
      "lede": "One Android STB platform serves B2C and B2B2C customers across 7 GCC markets, in hybrid and IP-only versions. Every partner migration and every platform release depends on the same seven vendor workstreams and the same certifiers. I led it as one programme.",
      "short": {
        "before": "Each telco’s migration was planned as a separate project, so shared vendors and certifiers were over-committed and lessons never travelled.",
        "did": "One plan and dependency map across 7 vendor workstreams and 3 partners, one governance model, and a reusable integration playbook.",
        "why": "Partner onboarding cut from 6 months to 3 weeks, 700K+ devices at 99.8% uptime, and 100% on-time partner launches."
      },
      "kpis": [
        {
          "v": "3 + 1",
          "l": "telcos plus OSN direct, one platform"
        },
        {
          "v": "7",
          "l": "vendor workstreams in one plan"
        },
        {
          "v": "6 mo → 3 wk",
          "l": "partner onboarding"
        },
        {
          "v": "100%",
          "l": "on-time partner launches"
        }
      ],
      "flow": [
        {
          "label": "Map vendors and certifiers",
          "sub": "7 workstreams, Google, Amazon, TDRA, TRA"
        },
        {
          "label": "One plan for B2C and B2B2C",
          "sub": "Shared milestones and governance"
        },
        {
          "label": "Run each partner migration",
          "sub": "Hybrid and IP-only boxes"
        },
        {
          "label": "Certify and roll out",
          "sub": "6+ cycles, phased OTA"
        },
        {
          "label": "Feed lessons forward",
          "sub": "Blameless post-mortems into a playbook"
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
        "Three telcos and OSN’s own customers all depended on the same vendors, device certification cycles and platform releases. Planned separately, they competed for the same people and dates.",
        "Each partner also wanted a different launch date and, in some cases, a custom approach."
      ],
      "pull": "Four customers, one set of vendors. The dependencies were the programme.",
      "approach": [
        {
          "title": "Mapped the shared dependencies",
          "body": "Put vendors, certifiers, releases and partner dates in one dependency map."
        },
        {
          "title": "Linked the projects",
          "body": "Joined the partner integrations into one B2B2C programme with one plan, shared milestones and one governance model."
        },
        {
          "title": "Standardised the interface",
          "body": "A reusable REST API framework, so every partner integrated the same way."
        },
        {
          "title": "Led the migrations",
          "body": "Drove pre-requirements, API integration, deployment and release cadence for each partner’s set-top box base."
        },
        {
          "title": "Turned lessons into a playbook",
          "body": "Blameless post-mortems after each launch fed a reusable integration playbook."
        }
      ],
      "methods": [
        "Dependency map",
        "Integrated release plan",
        "RAID log",
        "SteerCo",
        "REST API framework",
        "UAT sign-off",
        "Google GMS/CTS",
        "TDRA / TRA",
        "Integration playbook"
      ],
      "decisionTable": {
        "stake": "Shared vendors and certifiers are a fixed capacity. Three partners on separate plans would have asked for the same people at the same time.",
        "options": [
          {
            "t": "Run each telco as its own project",
            "why": "The same problems solved three times."
          },
          {
            "t": "One programme with one plan and one standard",
            "why": "A harder conversation up front. Every later launch was faster.",
            "chosen": true
          }
        ],
        "call": "I insisted on one shared standard for all three partners, even when one wanted a custom approach for its own launch.",
        "scope": "Dependency map first, shared plan second, partner migrations third, lessons last.",
        "brought": "Vodafone Qatar, Omantel and du, seven vendor workstreams, and Google, Amazon and the regulators for certification."
      },
      "results": [
        "Partner onboarding cut from 6 months to 3 weeks across 30+ live integrations",
        "100% on-time partner launches, 100% contract renewals and 98.9% satisfaction",
        "700K+ devices across 7 GCC markets at 99.8% uptime",
        "$12M+ ARR and Project of the Year 2025"
      ],
      "source": 'Figures are from my résumé.',
      "playbook": "integration-playbook",
      "sequence": seq(
        [
          {
            "id": "me",
            "label": "Mohit",
            "sub": "programme owner"
          },
          {
            "id": "vd",
            "label": "Vendors",
            "sub": "7 workstreams"
          },
          {
            "id": "tp",
            "label": "Telco partners",
            "sub": "3"
          },
          {
            "id": "ct",
            "label": "Certifiers",
            "sub": "Google · TDRA · TRA"
          },
          {
            "id": "cs",
            "label": "OSN customers",
            "sub": "B2C"
          }
        ],
        [
          {
            "when": "Map",
            "from": "me",
            "to": "vd",
            "label": "Dependencies and dates"
          },
          {
            "when": "Plan",
            "from": "me",
            "to": "tp",
            "label": "One programme plan, one API standard"
          },
          {
            "when": "Plan",
            "from": "tp",
            "to": "me",
            "label": "Launch dates, constraints",
            "kind": "reply"
          },
          {
            "when": "Certify",
            "from": "me",
            "to": "ct",
            "label": "Firmware submission"
          },
          {
            "when": "Certify",
            "from": "ct",
            "to": "me",
            "label": "Approved, zero failures",
            "kind": "reply"
          },
          {
            "when": "Launch",
            "from": "me",
            "to": "cs",
            "label": "Same platform, B2C customers"
          },
          {
            "when": "Learn",
            "from": "tp",
            "to": "me",
            "label": "Post-mortem into the playbook",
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
    intro: 'Most programme failures start between teams, not inside them. These are the habits I refuse.',
    items: [
      { n: '01', title: 'Run related projects on separate plans.', body: 'One programme, not many projects. I join them into a single plan so no team optimises for itself.' },
      { n: '02', title: 'Find dependencies after the slip.', body: 'Escalate early, with numbers. I caught one cross-organisation dependency 6 weeks early and avoided a 3-week launch delay.' },
      { n: '03', title: 'Let five teams plan alone.', body: 'PI planning and Scrum of Scrums beat any amount of status chasing. PI planning across 5 teams cut cycle time 82%.' },
      { n: '04', title: 'Add governance that costs more than it saves.', body: 'Stage gates and RACI should save teams time, not cost them time. I keep them light enough to keep.' },
      { n: '05', title: 'Set budgets without a business case.', body: 'Strategy tied to money. A business case to the C-suite secured a $6M annual budget, held with zero overrun.' },
    ],
  },

  first90: {
    id: 'first-90',
    title: 'My first 90 days.',
    kicker: 'How I’d start on your team',
    intro: 'The same sequence I used when I took over a seven-product portfolio at OSN.',
    phases: [
      { days: 'Days 1–30', name: 'Map', points: ['Put projects, owners, dependencies, RAID, vendors and budgets in one view', 'Meet sponsors and every team lead', 'Review the plans, contracts and release history', 'Spot the dependencies nobody owns'], out: 'One dependency map and a ranked risk list.' },
      { days: 'Days 31–60', name: 'Align', points: ['Run a joint planning session across every team', 'Set stage gates, RACI and a steering cadence', 'Agree escalation paths with owners and response times', 'Re-baseline into one integrated plan'], out: 'One plan every team has signed up to.' },
      { days: 'Days 61–90', name: 'Run', points: ['Run the first full cycle with a weekly dependency review', 'Report status, risk and spend on one dashboard', 'Hold a retrospective and tune the governance', 'Hand the cadence to the team so it outlasts me'], out: 'A programme that reports itself honestly, run by the team.' },
    ],
  },

  recruiter: {
    id: 'recruiter',
    title: 'Skim in 30 seconds.',
    kicker: 'For recruiters and hiring managers',
    bullets: [
      'Led a B2B2C programme across 3 telcos to $12M+ ARR',
      'Cut cycle time 82% with SAFe PI planning across 5 teams',
      'Drove a 7-product, 5 to 7 project portfolio from an AI tool I built',
      'Delivered a $25M government programme 3 weeks early',
      'Escalated a dependency 6 weeks early and avoided a 3-week launch delay',
      'Cut order processing time 60% across BSS, OSS and billing',
    ],
    facts: [
      { k: 'Target roles', v: 'AI Delivery Manager · Forward Deployed AI Product Manager · Senior Technical Program Manager' },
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
      { name: 'Programme and portfolio', items: ['Programme management', 'Portfolio management', 'Dependency management', 'Stakeholder management', 'Executive reporting', 'RAID', 'Change control', 'Escalation management', 'PMO', 'Governance', 'Budget management', 'Vendor management', 'Benefits tracking', 'Project recovery'] },
      { name: 'Methods', items: ['SAFe', 'PI planning', 'Scrum of Scrums', 'WSJF', 'Agile', 'Scrum', 'Kanban', 'Waterfall', 'Hybrid delivery', 'PMP'] },
      { name: 'Tools', items: ['Jira', 'Confluence', 'MS Project', 'Smartsheet', 'Azure DevOps', 'Rally', 'Power BI', 'ServiceNow'] },
      { name: 'Platforms', items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Microservices', 'REST APIs', 'BSS / OSS', 'Android TV'] },
      { name: 'AI', items: ['Claude Code', 'AI Program Manager tool', 'Google Vertex AI', 'Agentic AI', 'RAG', 'AWS Bedrock'] },
      { name: 'Compliance', items: ['GDPR', 'UAE PDPL', 'TDRA / TRA', 'PCI-DSS', 'HIPAA', 'SOC 2 readiness'] },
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
    intro: 'AI runs through how I manage programmes, from tracking to delivery. Here is where I use it in each phase, and what it let me do.',
    phases: [
      { n: '01', phase: 'Map', title: 'Dependencies on one page', body: 'AI-assisted documentation turns plans, contracts and RAID logs into one dependency map, which the teams then check and own.', tools: ['Claude Code', 'AI-assisted documentation'] },
      { n: '02', phase: 'Plan', title: 'A tracker I built', body: 'My AI Program Manager tool, built with Claude Code, tracks 5 to 7 parallel projects, so my time goes into decisions instead of spreadsheets.', tools: ['AI Program Manager tool', 'Claude Code'] },
      { n: '03', phase: 'Align', title: 'Reports that write themselves, reviewed by me', body: 'Steering decks and status reports are drafted from tracked data, then checked before they reach the COO and VPs.', tools: ['Claude Code', 'Power BI'] },
      { n: '04', phase: 'Deliver', title: 'AI programmes to production', body: 'I led the in-house AI CMS (workflow, scheduler, Whisper subtitles) and the Vertex AI recommendation engine across data science, vendors and telco customers.', tools: ['Google Vertex AI', 'OpenAI Whisper', 'Agentic curation'] },
      { n: '05', phase: 'Test', title: 'Agents in the test cycle', body: 'ADB-based set-top box automation agents check subtitle and audio tracks across the device matrix before each partner launch.', tools: ['ADB automation agents', 'UAT device matrix'] },
      { n: '06', phase: 'Operate', title: 'Watch the whole portfolio', body: 'Observability on Datadog, Conviva, CleverTap and Firebase, and KB Studio, an agentic RAG assistant, for customer care.', tools: ['Datadog', 'Conviva', 'KB Studio (agentic RAG)'] },
    ],
  },

  aiLab: {
    id: 'ai-lab',
    title: 'AI Lab.',
    kicker: '8 things I built with AI',
    lens: "As a programme manager",
    intro: "Each project below is a programme in miniature: several moving parts, dependencies between them and a cadence that keeps them in step. I describe how I would run it.",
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
        "story": "Devta is programme management for software: nine phases, owners per phase, two approval gates and a live view of the whole pipeline. The same dependency discipline I use across vendors, now run by agents.",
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
        "story": "Mobile app, backend, AI engine and four data stores have to land together. I run it as one programme with the AI engine’s plugin contract as the interface that lets each part move at its own speed.",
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
        "story": "I built the board I wanted for 15 to 30 parallel programmes: dependencies, RAID, RACI, release trains and a weekly executive deck. AI writes the meeting minutes so the decisions get tracked.",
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
        "story": "Ingestion and answering are separate services with a shared store. I treat the store as the contract between them, so each side can change without breaking the other.",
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
        "story": "Web, Android, iOS, an AI assistant and an onboarding agent, delivered as one programme with a single approval point before anything is published.",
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
        "story": "Catalogue, RFQ workflow, admin and infrastructure on a VPS, planned as one backlog with a clear status flow from request to win or loss.",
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
        "story": "Discovery, enrichment, capture, OCR and export are a pipeline of dependencies. I sequenced them so each stage had a verified output before the next one was built.",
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
        "story": "Many boxes, many agents, one schedule. The supervisor, scheduler and reconnect agents exist to keep a nightly programme of tests running without anyone watching.",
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
    id: 'alignment',
    title: 'Getting organisations to move together.',
    kicker: 'Cross-organisation results',
    intro: 'The parts of a programme that don’t show up in any one team’s backlog.',
    items: [
      { v: '6 weeks', title: 'Early warning to C-level', body: 'A cross-organisation dependency escalated with an impact analysis, avoiding a 3-week launch delay.', where: 'OSN', link: 'government-programme' },
      { v: '8', title: 'Functions in one plan', body: 'Product, engineering, QA, operations, security, legal, finance and vendors aligned for 6 regulatory approvals.', where: 'OSN', link: 'government-programme' },
      { v: '100%', title: 'Contract renewals', body: 'Primary contact for government clients and telco partners, with 98.9% satisfaction.', where: 'OSN', link: 'b2b2c-programme' },
      { v: '14', title: 'Scope changes, no overrun', body: 'Held internal teams, vendors and stakeholders to their commitments, and enforced vendor SLAs and credits.', where: 'OSN', link: 'portfolio-pmo' },
      { v: '90 → 2', title: 'Minutes to detect incidents', body: 'An observability stack across 7 vendor workstreams cut detection time and incidents by 42%.', where: 'OSN' },
      { v: '3', title: 'Countries, one team', body: 'Led a 21-person distributed team, and trained 150+ customer staff on new platforms.', where: 'OSN' },
    ],
  },

  principles: {
    title: 'How I lead programmes.',
    kicker: 'Operating principles',
    intro: 'What I do differently from running a single project.',
    items: [
      { tag: 'Scope', title: 'Own the gaps between teams.', body: 'Each team owns its backlog. I own the dependencies, handoffs and risks nobody else has on their list.' },
      { tag: 'Risk', title: 'Escalate early, with numbers.', body: 'An impact analysis turns a worry into a decision. Six weeks early is when it is cheapest.' },
      { tag: 'Standards', title: 'Solve it once, reuse it everywhere.', body: 'A reusable API framework and integration playbook made the third partner faster than the first.' },
      { tag: 'Cadence', title: 'Plan together, often.', body: 'PI planning and Scrum of Scrums beat any amount of status chasing.' },
      { tag: 'Governance', title: 'Light enough to keep.', body: 'Stage gates and RACI that save teams time, not cost them time.' },
      { tag: 'AI', title: 'Automate the tracking.', body: 'My AI Program Manager tool tracks 5 to 7 projects, so my time goes into decisions, not spreadsheets.' },
    ],
  },

  builds: {
    title: 'Tools I built for programme work.',
    kicker: 'Built with Claude Code',
    intro: 'I build my own tooling when the off-the-shelf version slows the team down.',
    github: 'https://github.com/mohit-singh4180',
    items: [
      { tag: 'Portfolio', name: 'AI Program Manager tool', body: 'Automated project tracking for 5 to 7 parallel projects. I drove the entire OSN portfolio from it.', stack: ['Claude Code', 'Automation', 'Dashboards'] },
      { tag: 'Agentic RAG', name: 'KB Studio', body: 'An agentic RAG assistant for customer care teams, with knowledge base ingestion, vector search and embeddings.', stack: ['Supabase', 'pgvector', 'RAG'] },
      { tag: 'Data', name: 'Agentic OCR crawler', body: 'A Python OCR pipeline that turns map listings into structured datasets.', stack: ['Python', 'OCR', 'Agents'] },
      { tag: 'Marketplace', name: 'Bookaroundyou.com', body: 'A venue booking platform on web, Android and iOS with an AI onboarding agent, deployed with Docker, nginx and Cloudflare.', stack: ['Docker', 'nginx', 'Cloudflare'], url: 'https://bookaroundyou.com', urlLabel: 'Visit Bookaroundyou' },
    ],
  },

  playbookTitle: 'Playbooks.',
  playbookIntro: 'The programme mechanisms behind these results, written up so a team can reuse them.',

  playbooks: [
    {
      slug: 'pi-planning',
      tag: 'Scaled agile',
      title: 'PI planning across five teams.',
      hook: 'How five teams went from waiting on each other to an 82% shorter cycle time.',
      lede: 'Most cross-team delay is waiting. PI planning makes the waiting visible before it happens.',
      caseStudy: 'safe-at-scale',
      sections: [
        {
          title: 'The cadence',
          blocks: [
            {
              type: 'table',
              head: ['Ceremony', 'Who', 'What it produces'],
              rows: [
                ['PI planning', 'All 5 teams, product, architects', 'Increment plan, dependency board, risks'],
                ['Backlog refinement', 'Each team with product', 'Stories ready by the Definition of Ready'],
                ['Scrum of Scrums', 'Scrum Masters and leads', 'Cross-team blockers cleared'],
                ['Sprint review', 'Teams and stakeholders', 'Working increment, feedback'],
                ['Retrospective', 'Each team', 'One improvement per sprint'],
              ],
            },
          ],
        },
        {
          title: 'Prioritising across teams',
          blocks: [
            { type: 'text', body: ['All five teams pull from one backlog ranked by WSJF: cost of delay divided by job size. That covered 200+ user stories a quarter, including work with regulatory deadlines.'] },
          ],
        },
        {
          title: 'What changed',
          blocks: [
            { type: 'list', items: ['Cycle time cut 82%, from 6 weeks to 11 days (Etisalat)', 'Velocity up 50%, from 42 to 63 points per sprint (OSN)', '88% sprint predictability', '40+ releases a year with zero failed deployments'] },
          ],
        },
      ],
    },
    {
      slug: 'dependency-escalation',
      tag: 'Risk and dependencies',
      title: 'Escalating a risk six weeks early.',
      hook: 'How I find cross-organisation risks and take them to leadership while they are still cheap.',
      lede: 'The risks that sink programmes rarely live inside one team. They live between teams, where nobody is watching.',
      caseStudy: 'government-programme',
      sections: [
        {
          title: 'Finding the risk',
          blocks: [
            {
              type: 'steps',
              items: [
                { title: 'Map every function involved', body: 'Product, engineering, QA, operations, security, legal, finance and vendors, not just the delivery team.' },
                { title: 'Map what each one needs from the others', body: 'Every handoff is a dependency. Every dependency gets an owner and a date.' },
                { title: 'Review weekly in RAID', body: 'Dependencies are reviewed with risks, not filed away.' },
              ],
            },
          ],
        },
        {
          title: 'Escalating it',
          blocks: [
            {
              type: 'steps',
              items: [
                { title: 'Quantify the impact', body: 'What slips, by how much, and what it costs.' },
                { title: 'Propose the fix', body: 'Bring the ask, such as specific resources, not only the problem.' },
                { title: 'Go to the right level', body: 'Cross-organisation risks need C-level decisions. Team leads can’t trade resources between departments.' },
                { title: 'Follow through', body: 'Track the mitigation in the RAID log until the risk is closed.' },
              ],
            },
          ],
        },
        {
          title: 'The result',
          blocks: [
            { type: 'text', body: ['On the $25M government programme, a dependency escalated 6 weeks early secured the resources needed and avoided a 3-week launch delay.'] },
          ],
        },
      ],
    },
    {
      slug: 'integration-playbook',
      tag: 'Programme standards',
      title: 'Turning three partner projects into a repeatable path.',
      hook: 'The integration playbook that cut partner onboarding from 6 months to 3 weeks.',
      lede: 'The first partner integration teaches you how to do the second. Only if you write it down.',
      caseStudy: 'b2b2c-programme',
      sections: [
        {
          title: 'What the playbook contains',
          blocks: [
            { type: 'list', items: ['A reusable REST API framework every partner integrates against', 'Shared plans and milestones for the partner lifecycle', 'Standards for SLAs, roles and access', 'A post-mortem library from every previous launch', 'Migration steps for hybrid and IP-only set-top box bases'] },
          ],
        },
        {
          title: 'How it grows',
          blocks: [
            { type: 'text', body: ['After each launch, a blameless post-mortem. Anything that broke becomes either a platform capability or a playbook step. The next partner starts from solved problems.'] },
          ],
        },
        {
          title: 'Results',
          blocks: [
            { type: 'list', items: ['Onboarding from 6 months to 3 weeks across 30+ integrations', '100% on-time partner launches', '$12M+ ARR and Project of the Year 2025'] },
          ],
        },
      ],
    },
  ],

  skills: {
    title: 'Skills, rated.',
    years: '13+',
    intro: 'Rated against what a senior technical program manager needs, and backed by evidence from real programmes. Open any skill to see where I used it.',
    note: 'Ratings are my own assessment of the evidence on each row. Years are counted from the roles where I used the skill.',
    scale: [
      { label: 'Expert', desc: 'led it at scale, others learn it from me' },
      { label: 'Advanced', desc: 'owned it on major programmes' },
      { label: 'Proficient', desc: 'used it hands-on, regularly' },
      { label: 'Working', desc: 'used it on real work' },
      { label: 'Familiar', desc: 'know it, used it lightly' },
    ],
    groups: [
      {
        name: 'Programme and portfolio',
        short: 'Programme',
        summary: 'Running many teams and projects as one.',
        items: [
          { name: 'Programme planning across teams', level: 5, years: '10+ yrs', evidence: 'Three telco integrations run as one B2B2C programme, $12M+ ARR.', link: 'b2b2c-programme' },
          { name: 'Portfolio management', level: 5, years: '4+ yrs', evidence: '7 products and 5 to 7 parallel projects at OSN.', link: 'portfolio-pmo' },
          { name: 'Dependency management', level: 5, years: '10+ yrs', evidence: 'Cross-organisation risk escalated 6 weeks early, 3-week delay avoided.', link: 'government-programme' },
          { name: 'PMO set-up', level: 4, years: '4+ yrs', evidence: 'Stage gates, RACI, charters and templates. 3 associate PMs mentored.', link: 'portfolio-pmo' },
          { name: 'Budget and financial control', level: 4, years: '6+ yrs', evidence: '$6M budget secured, zero overrun, run costs down 18%, $4.2M freed.', link: 'portfolio-pmo' },
          { name: 'Schedule recovery', level: 5, years: '10+ yrs', evidence: '4-week slip recovered after a resignation. 3 of 5 COVID weeks regained.', link: 'government-programme' },
          { name: 'Programme governance and assurance', level: 5, years: '6+ yrs', evidence: 'Stage gates, charters and a Change Advisory Board adopted organisation-wide: 200+ change requests, 96% approved.', link: 'portfolio-pmo' },
          { name: 'RAID, change control and escalation', level: 5, years: '10+ yrs', evidence: 'Escalated a cross-organisation dependency 6 weeks early with an impact analysis, avoiding a 3-week delay. 14 scope changes absorbed, no overrun.', link: 'government-programme' },
          { name: 'Value and benefits tracking', level: 4, years: '6+ yrs', evidence: '$12M+ ARR from one programme, 18% lower run costs and $4.2M freed for reinvestment.', link: 'b2b2c-programme' },
        ],
      },
      {
        name: 'Scaled agile',
        short: 'Agile',
        summary: 'Making five teams faster together than apart.',
        items: [
          { name: 'SAFe and PI planning', level: 5, years: '6+ yrs', evidence: 'Cycle time cut 82% across 5 teams.', link: 'safe-at-scale' },
          { name: 'WSJF prioritisation', level: 5, years: '6+ yrs', evidence: '200+ user stories a quarter ranked across teams.', link: 'safe-at-scale' },
          { name: 'Coaching Scrum Masters', level: 4, years: '4+ yrs', evidence: 'Velocity up 50%, 88% sprint predictability.', link: 'safe-at-scale' },
          { name: 'Scrum, Kanban and hybrid delivery', level: 5, years: '10+ yrs', evidence: 'Agile engineering teams alongside a fixed-scope government contract.', link: 'government-programme' },
        ],
      },
      {
        name: 'Leadership and stakeholders',
        short: 'Stakeholders',
        summary: 'Executives, partners, regulators and vendors moving in one direction.',
        items: [
          { name: 'Executive communication', level: 5, years: '6+ yrs', evidence: 'Weekly COO/VP steering, monthly steering and quarterly business reviews.', link: 'government-programme' },
          { name: 'Partner and client management', level: 5, years: '6+ yrs', evidence: 'Primary contact for government clients and three telcos. 100% renewals, 98.9% satisfaction.', link: 'b2b2c-programme' },
          { name: 'Vendor governance', level: 5, years: '6+ yrs', evidence: '7 vendor workstreams with final solution authority, SLAs and credits enforced.', link: 'portfolio-pmo' },
          { name: 'SOW management', level: 5, years: '8+ yrs', evidence: 'Enforced SOWs, POs, invoices and SLAs across 7 vendor workstreams, secured vendor credits and held a $6M budget with zero overrun.', link: 'portfolio-pmo' },
          { name: 'Influencing without authority', level: 4, years: '10+ yrs', evidence: '8 functions aligned for 6 regulatory approvals 3 weeks early.', link: 'government-programme' },
          { name: 'Distributed teams', level: 5, years: '10+ yrs', evidence: '21 people across 3 countries at OSN, offshore teams at Etisalat.', link: 'government-programme' },
          { name: 'Multi-country vendor management', level: 5, years: '10+ yrs', evidence: 'Seven vendor workstreams, three telco partners in different countries, and 7 GCC markets under one programme.', link: 'telco-stb-b2b2c-b2c' },
          { name: 'Coaching and mentoring', level: 4, years: '4+ yrs', evidence: 'Coached 3 Scrum Masters (velocity up 50%) and mentored 3 associate PMs.', link: 'safe-at-scale' },
        ],
      },
      {
        name: 'AI, ML and agentic AI',
        short: 'AI and ML',
        highlight: 'AI experience',
        summary: 'Using AI to run programmes, and running programmes that ship AI.',
        items: [
          { name: 'AI-assisted programme management', level: 5, years: '2+ yrs', evidence: 'Built an AI Program Manager tool with Claude Code and drove the OSN portfolio from it.', link: 'portfolio-pmo' },
          { name: 'AI in discovery and documentation', level: 5, years: '2+ yrs', evidence: 'Claude Code drafts plans, steering reports and RAID entries from tracked data. The teams check and own them.', link: 'portfolio-pmo' },
          { name: 'AI-assisted testing and QA agents', level: 4, years: '2+ yrs', evidence: 'ADB-based set-top box automation agents that check subtitle and audio tracks across the device matrix.', link: 'telco-stb-b2b2c-b2c' },
          { name: 'AI in release and operations', level: 4, years: '2+ yrs', evidence: 'Observability on Datadog, Conviva, CleverTap and Firebase, with Claude Code reading logs during incidents.', link: 'myosn-app-programme' },
          { name: 'Delivering AI programmes', level: 4, years: '4+ yrs', evidence: 'Google Recommendation AI (32% retention uplift) and the AI-enabled CMS at OSN.' },
          { name: 'Agentic AI tools', level: 4, years: '2+ yrs', evidence: 'Agentic OCR crawler and ADB-based set-top box automation with QA agents.' },
          { name: 'ML in production', level: 3, years: '5+ yrs', evidence: 'ML personalisation from pilot to production in 8 months across 3 vendor teams at Etisalat.', link: 'switch-tv-modernisation' },
          { name: 'LLMs and RAG', level: 3, years: '2+ yrs', evidence: 'KB Studio, an agentic RAG assistant on Supabase and pgvector.' },
        ],
      },
      {
        name: 'Technical depth',
        short: 'Technical',
        summary: 'Enough engineering background to review architecture and challenge estimates.',
        items: [
          { name: 'Cloud and microservices architecture', level: 4, years: '6+ yrs', evidence: 'Governed microservices on AWS and Kubernetes for Switch TV.', link: 'switch-tv-modernisation' },
          { name: 'Microservices architecture', level: 5, years: '6+ yrs', evidence: 'Approved and governed the microservices architecture on AWS and Kubernetes for Switch TV.', link: 'switch-tv-modernisation' },
          { name: 'AWS to Azure migration', level: 4, years: '4+ yrs', evidence: 'Planned and governed moving project workloads from AWS to Azure. The Azure hybrid-cloud strategy cut infrastructure costs 25%.', link: 'switch-tv-modernisation' },
          { name: 'Release governance and CI/CD', level: 5, years: '6+ yrs', evidence: '40+ releases a year with zero failed deployments, coordination cut 24%.', link: 'portfolio-pmo' },
          { name: 'APIs and integration', level: 4, years: '10+ yrs', evidence: 'Reusable REST API framework for telco partners. API gateway at Emirates (5K requests a second).', link: 'b2b2c-programme' },
          { name: 'Observability', level: 4, years: '4+ yrs', evidence: 'Datadog, Conviva, CleverTap and Firebase. Detection from 90 minutes to 2.' },
          { name: 'Subscription lifecycle programmes', level: 5, years: '6+ yrs', evidence: 'BSS, OSS, billing, CRM and partner systems delivered as one chain. Order processing time down 60%.', link: 'subscription-lifecycle' },
          { name: 'Android STB programmes (B2B2C and B2C)', level: 5, years: '4+ yrs', evidence: 'Three telcos and OSN’s own customers on one Android STB platform, across 7 vendor workstreams.', link: 'telco-stb-b2b2c-b2c' },
          { name: 'Java and SQL', level: 5, years: '5+ yrs', evidence: 'Started as a Java developer.' },
          { name: 'Mobile apps (Android and iOS)', level: 5, years: '8+ yrs', evidence: 'Led mobile app delivery on Android and iOS inside a portfolio with 40+ releases a year and zero failed deployments.', link: 'portfolio-pmo' },
          { name: 'Multi-tenant SaaS and BSS / OSS', level: 4, years: '4+ yrs', evidence: 'White-label telco platform joining Vodafone Qatar, Omantel and du, with partner onboarding cut from 6 months to 3 weeks.', link: 'b2b2c-programme' },
        ],
      },
      {
        name: 'Compliance',
        short: 'Compliance',
        summary: 'Regulated programmes without missed dates.',
        items: [
          { name: 'Multi-market audits', level: 4, years: '6+ yrs', evidence: 'Audits across 11 markets with no missed dates.', link: 'switch-tv-modernisation' },
          { name: 'Regulatory approvals', level: 5, years: '6+ yrs', evidence: '6 approvals 3 weeks ahead of deadline. Google, Amazon, TDRA and TRA certifications with zero failures.', link: 'government-programme' },
          { name: 'Data privacy (GDPR, UAE PDPL)', level: 4, years: '6+ yrs', evidence: 'Zero compliance violations for 2.1M users.' },
          { name: 'SOC 2 readiness and ISO 27001', level: 3, years: '4+ yrs', evidence: 'Drove SOC 2 readiness through annual penetration testing and security audits.' },
        ],
      },
    ],
  },

  quotes: [
    // Add 2–3 short quotes from an executive sponsor, a partner and a team lead: { text, who, title }
  ],

  stack: [
    { group: 'Programme management', items: ['Programme planning', 'Portfolio management', 'Dependency mapping', 'RAID', 'Stage gates', 'RACI', 'Business cases'] },
    { group: 'Scaled agile', items: ['SAFe 6', 'PI planning', 'Scrum of Scrums', 'WSJF', 'Scrum', 'Kanban', 'Hybrid'] },
    { group: 'Governance and reporting', items: ['COO/VP SteerCo', 'Quarterly business reviews', 'KPI dashboards', 'Change Advisory Board', 'PMO'] },
    { group: 'Tools', items: ['Jira', 'Confluence', 'MS Project', 'Smartsheet', 'Azure DevOps', 'Rally', 'Power BI', 'ERP'] },
    { group: 'Leadership', items: ['Executive reporting', 'Escalation management', 'Change control', 'Vendor governance', 'Mentoring', 'Influencing without authority'] },
    { group: 'Platforms', items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Microservices', 'REST APIs', 'BSS / OSS'] },
    { group: 'AI', items: ['Claude Code', 'Agentic AI', 'RAG', 'Google Vertex AI', 'AWS Bedrock'] },
    { group: 'Compliance', items: ['GDPR', 'UAE PDPL', 'TDRA / TRA', 'PCI-DSS', 'HIPAA', 'VAPT'] },
  ],

  backgroundKicker: '13+ years · 5 companies',
  backgroundIntro: 'From Java developer to running programmes across teams, vendors and companies.',
  timeline: [
    {
      when: 'Jul 2022 – present',
      org: 'OSN (Orbit Showtime Network)',
      role: 'Senior Technical Program Manager',
      body: 'Led a 7-product portfolio and 5 to 7 parallel projects across multiple countries: the B2B2C telco programme (Project of the Year 2025), Android STB delivery, MyOSN and the apps, subscription lifecycle and the AI programmes, plus a $25M government contract delivered 3 weeks early.',
    },
    {
      when: 'Feb 2020 – Jul 2022',
      org: 'Etisalat (e&)',
      role: 'Technical Project Manager, Switch TV',
      body: 'A 35-person team and 3 vendor teams through modernisation and launch. SAFe across 5 teams cut cycle time 82%. 650K paid subscribers, $38M year one.',
    },
    {
      when: 'Jun 2018 – Jan 2020',
      org: 'Emirates Airlines',
      role: 'Senior Technical Consultant',
      body: 'AS Connect for 85,000+ daily passengers at 99.7% availability, and the Skywards migration for 5.8M members with zero downtime.',
    },
    {
      when: 'Feb 2013 – Jun 2018',
      org: 'Sun Life Financial · EY · 3Pillar Global',
      role: 'Associate Technical Lead',
      body: 'Healthcare claims for 5M+ members ($2.5B a year), recovering a 3-month regulatory delay. Banking and payment platforms for international clients.',
    },
  ],
  certs: ['PMP', 'SAFe 6 POPM', 'IBM AI Product Manager', 'AWS AI Bedrock Specialization', 'Oracle Certified Java Programmer', 'MCA, GGSIP University'],

  education: ['Master of Computer Applications (MCA), GGSIP University', 'Bachelor of Computer Applications (BCA), GGSIP University'],

  cta: {
    title: 'Running a programme that crosses teams?',
    body: 'I’m open to AI Delivery Manager, Forward Deployed AI Product Manager and senior technical program manager roles in the UAE and beyond.',
  },
};

// Case studies are shown in this order (AI and flagship work first). Codes follow the order.
const workOrder = ['b2b2c-programme', 'portfolio-pmo', 'telco-stb-b2b2c-b2c', 'subscription-lifecycle', 'government-programme', 'safe-at-scale', 'myosn-app-programme', 'switch-tv-modernisation'];
content.work.sort((a, b) => workOrder.indexOf(a.slug) - workOrder.indexOf(b.slug));
content.work.forEach((w, i) => { w.code = `P/${String(i + 1).padStart(2, '0')}`; });

export default content;
