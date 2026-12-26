// ─────────────────────────────────────────────────────────────────────────────
// Mohit Singh · Technical Project & Delivery Manager portfolio.
// Every figure comes from Mohit's résumés (Project Manager, Systems Delivery, IT Service Delivery,
// OSN Sr Tech Product & Delivery Manager). See CONFIRM.md for the few that differ between résumés.
// ─────────────────────────────────────────────────────────────────────────────

const seq = (actors, steps, outcome) => ({ actors, steps, outcome });

const content = {
  draft: false,

  theme: { accent: '#0071e3', pale: '#e8f1fc', paleInk: '#0058b0' },

  seo: {
    title: 'Mohit Singh · AI Delivery Manager & Forward Deployed AI Product Manager, Dubai',
    description:
      'AI Delivery Manager and Forward Deployed AI Product Manager in Dubai. In-house AI CMS (publishing 48 hours to 18 minutes), Vertex AI recommendations (+32% retention), a $25M government contract 3 weeks early, and 40+ releases a year with zero failed deployments.',
    keywords: ['Forward Deployed AI Product Manager', 'AI Delivery Manager', 'AI Delivery Manager Dubai', 'Forward Deployed AI Product Manager Dubai', 'AI product manager UAE', 'Mohit Singh', 'Mohit Singh Dubai', 'Mohit Singh technical delivery manager', 'subscription lifecycle management', 'Android STB delivery', 'B2B2C telco delivery', 'MyOSN app delivery', 'AI CMS delivery', 'AI recommendation engine delivery', 'multi-country vendor management', 'SOW management', 'ERP', 'AWS to Azure migration', 'microservices'],
    faq: [
      { q: 'Who is Mohit Singh?', a: 'Mohit Singh is an AI Delivery Manager and Forward Deployed AI Product Manager based in Dubai, UAE, with 13+ years delivering enterprise platforms for telecom operators, government clients, airlines and banks. He is PMP and SAFe 6 POPM certified, and builds AI tools with Claude Code.' },
      { q: "What has Mohit Singh delivered as a technical delivery manager?", a: "He delivered a $25M government contract 3 weeks early with a 9.6 / 10 client score across 8 quarterly milestones, shipped 40+ production releases a year with zero failed deployments, and owned a $6M annual budget with zero overrun while cutting run costs 18%." },
      { q: "How does Mohit Singh manage vendors and release risk?", a: "He governs 7 vendor workstreams with final technical solution authority, enforces SOWs and SLAs including vendor credits, and runs a Change Advisory Board that approved 96% of 200+ change requests. Every release has production-readiness checks, staged rollout and a tested rollback." },
      { q: "Which certifications does Mohit Singh hold?", a: "PMP, SAFe 6 Product Owner / Product Manager, IBM AI Product Manager, AWS AI Bedrock Specialization and Oracle Certified Java Programmer, plus an MCA from GGSIP University." },
      { q: "Is Mohit Singh open to new roles?", a: "Yes. He is open to senior technical project and delivery manager roles in the UAE and beyond, and is willing to relocate." },
      { q: 'What has Mohit Singh delivered for telco partners?', a: 'He delivered one Android set-top box platform for three telco partners (Vodafone Qatar, Omantel and du) and OSN’s own customers, covering 700K+ devices across 7 GCC markets, with partner onboarding cut from 9 months to 3 months.' },
      { q: 'Does Mohit Singh have subscription lifecycle management experience?', a: 'Yes. He integrated BSS subscription, billing and customer management with OSS provisioning, cutting order processing time 60%, and delivered carrier billing across 4 markets at 99.8% payment success.' },
      { q: 'What AI projects has Mohit Singh delivered?', a: 'An in-house AI CMS with a curation workflow, publishing scheduler and Whisper subtitles that cut publishing from 48 hours to 18 minutes, and a Google Vertex AI recommendation engine with a 32% retention uplift.' },
      { q: 'How does Mohit Singh manage vendors across countries?', a: 'He governed seven vendor workstreams with final technical solution authority, led a 35-person team across 3 countries, and delivered across 7 GCC markets, enforcing SOWs, POs, invoices and SLAs.' },
    ],
  },

  person: {
    name: 'Mohit Singh',
    initials: 'MS',
    role: 'AI Delivery Manager',
    titles: ['AI Delivery Manager', 'Forward Deployed AI Product Manager', 'Technical Project & Delivery Manager'],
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
    headline: 'AI delivery, <em>landed on the date I commit to.</em>',
    sub:
      'AI Delivery Manager and Forward Deployed AI Product Manager. I take AI from prototype to production, embed with customers and partners until it is adopted, and hold seven vendors to their commitments. 13+ years across telecom, government, aviation and banking.',
    stats: [
      { value: '2,280', label: 'hours a month saved by an in-house AI CMS, publishing cut from 48 hours to 18 minutes', link: 'ai-products-delivery' },
      { value: '32%', label: 'retention uplift from an AI recommendation engine I delivered to production', link: 'ai-products-delivery' },
      { value: '$25M', label: 'government contract delivered 3 weeks early, scored 9.6 / 10 across 8 quarterly milestones', link: 'government-contract' },
    ],
  },

  snapshot: [
    { h: 'Hiring me for', p: 'AI Delivery Manager · Forward Deployed AI Product Manager · Senior Technical Delivery Manager' },
    { h: 'Known for', p: 'On-time delivery across vendors, and recovering projects that slip' },
    { h: 'Scale', p: '7 products · 5 to 7 parallel projects · 700K+ devices · 7 GCC markets' },
    { h: 'Credentials', p: 'PMP · SAFe 6 POPM · IBM AI Product Manager · AWS AI Bedrock' },
  ],

  roadmap: {
    title: 'How I run delivery.',
    kicker: 'Five disciplines, one operating model',
    intro:
      'Every programme I take on needs the same five things. I find the one that is hurting most, fix it first, and leave the rest in place as habits the team keeps.',
    items: [
      {
        title: 'A plan people can execute',
        gap: 'Contracts arrive as long statements of work. Teams need milestones, owners and dates.',
        why: 'Nothing else holds without dates and owners. A contract nobody can execute turns every other discipline into guesswork.',
        did: [
          'Turned a 120-page SOW into an executable plan for a 35-person team across 3 countries',
          'Project charters, WBS, critical path, RACI and integrated release schedules',
          'Definition of Ready and Definition of Done agreed with engineering, QA and vendors',
        ],
        metrics: [
          { v: '3 weeks', l: 'early on a $25M government contract' },
          { v: '9.6 / 10', l: 'client score across 8 quarterly milestones' },
        ],
        link: 'government-contract',
      },
      {
        title: 'Vendors held to their commitments',
        gap: 'Seven vendor workstreams, each reporting green on its own piece.',
        why: 'With seven vendors, one late vendor stops everyone. Commitments had to be written down and enforced before any date could be trusted.',
        did: [
          'Governed 7 vendor workstreams with final technical solution authority',
          'SOWs, POs, invoices and SLAs enforced, including vendor credits',
          'Weekly SteerCo and war rooms that cut cross-vendor blocker resolution from days to hours',
        ],
        metrics: [
          { v: '90+', l: 'features shipped, zero critical regressions' },
          { v: '6+', l: 'certification cycles, zero failures' },
        ],
        link: 'android-stb-platform',
      },
      {
        title: 'Releases that don’t fail',
        gap: 'Every change to a live platform risks hundreds of thousands of users.',
        why: 'Once the plan and vendors were under control, the biggest remaining risk was changing a live platform used by hundreds of thousands of people.',
        did: [
          'Change Advisory Board governance adopted organisation-wide',
          'Production-readiness checks, staged rollouts and tested rollback on every release',
          'CI/CD gates and dashboards that cut manual release coordination 24%',
        ],
        metrics: [
          { v: '200+', l: 'change requests through CAB, 96% approved' },
          { v: '0', l: 'failed deployments in 40+ releases a year' },
        ],
        link: 'release-governance',
      },
      {
        title: 'Operations you can see',
        gap: 'Incidents were found by customers before they were found by the team.',
        why: 'You can’t enforce an SLA or claim a vendor credit without evidence. Monitoring turns every incident into a fact instead of an argument.',
        did: [
          'Observability stack across Datadog, Conviva, CleverTap and Firebase',
          'Health KPIs, alerting and escalation paths for a 700K+ device fleet',
          'Major incident command, with SLA breaches documented for vendor credits',
        ],
        metrics: [
          { v: '90 → 2 min', l: 'incident detection' },
          { v: '99.8%', l: 'platform uptime' },
        ],
        link: 'release-governance',
      },
      {
        title: 'Budgets that hold',
        gap: 'Scope changes arrive every month. The budget doesn’t grow with them.',
        why: 'Every scope change has a cost. Without cost tracking through SOWs, POs and invoices, a date can only be protected by overspending.',
        did: [
          'Business cases to the C-suite that secured a $6M annual budget',
          'Cost tracking through SOWs, POs and invoices',
          '14 scope changes absorbed with no budget overrun',
        ],
        metrics: [
          { v: '18%', l: 'lower run costs' },
          { v: '$4.2M', l: 'freed for reinvestment' },
        ],
        link: 'switch-tv-platform',
      },
    ],
  },

  workTitle: 'The work.',
  workKicker: 'Real projects, real numbers',
  workIntro:
    'Nine deliveries across media, telecom and aviation, from set-top boxes and consumer apps to subscriptions and AI. For each one: the problem, how I led it, and what it measured at the end.',

  work: [
    {
      slug: 'government-contract',
      code: 'P/01',
      tags: ['OSN', 'Government client', 'Fixed-scope contract'],
      title: 'A $25M government contract, 3 weeks early.',
      card:
        'A 120-page statement of work, a 35-person team across 3 countries, 8 quarterly milestones and a client who scores every one. I turned the contract into a plan and delivered it ahead of schedule.',
      lede:
        'OSN signed a $25M contract with a government client. The commitment lived in a 120-page statement of work, and the team that had to deliver it was spread across three countries. As primary partner manager, I led the plan, the milestones and the relationship.',
      short: {
        before: 'A large contract written in legal language, a distributed team, and a client reviewing progress every quarter.',
        did: 'Broke the contract into milestones with owners and dates, tracked risk weekly, and reported to the client and leadership on a fixed rhythm.',
        why: 'Delivered 3 weeks early, scored 9.6 out of 10 by the client across 8 quarterly milestones, with 100% contract renewal.',
      },
      kpis: [
        { v: '$25M', l: 'contract value' },
        { v: '3 weeks', l: 'ahead of schedule' },
        { v: '9.6 / 10', l: 'client score, 8 quarterly milestones' },
        { v: '35', l: 'people across 3 countries' },
      ],
      flow: [
        { label: 'Decompose the SOW', sub: '120 pages into deliverables and acceptance criteria' },
        { label: 'Plan and baseline', sub: 'WBS, milestones, critical path, RACI' },
        { label: 'Weekly rhythm', sub: 'RAID log, status report, COO/VP steering' },
        { label: 'Quarterly milestones', sub: 'Client review and scoring' },
        { label: 'Early delivery', sub: '3 weeks ahead, 9.6 / 10' },
      ],
      compare: [
        {
          title: 'Client satisfaction', plain: true,
          rows: [
            { label: 'Score', value: 9.6, display: '9.6' },
            { label: 'Scale', value: 10, display: '10' },
          ],
          note: 'Average across 8 quarterly milestones',
        },
      ],
      sequence: seq(
        [
          { id: 'cl', label: 'Client', sub: 'government' },
          { id: 'me', label: 'Mohit', sub: 'partner manager' },
          { id: 'tm', label: 'Delivery team', sub: '35 people · 3 countries' },
          { id: 'ld', label: 'Leadership', sub: 'COO / VP' },
        ],
        [
          { when: 'Start', from: 'cl', to: 'me', label: '120-page statement of work' },
          { when: 'Plan', from: 'me', to: 'tm', label: 'WBS, milestones, RACI' },
          { when: 'Plan', from: 'tm', to: 'me', label: 'Estimates and dependencies', kind: 'reply' },
          { when: 'Weekly', from: 'me', to: 'ld', label: 'Status, RAID, decisions needed' },
          { when: 'Weekly', from: 'tm', to: 'me', label: 'Progress against plan', kind: 'reply' },
          { when: 'Quarterly', from: 'me', to: 'cl', label: 'Milestone review' },
          { when: 'Quarterly', from: 'cl', to: 'me', label: 'Scored 9.6 / 10', kind: 'reply' },
          { when: 'Close', from: 'me', to: 'cl', label: 'Delivered 3 weeks early' },
        ],
        { v: '$25M', l: 'delivered 3 weeks early · 100% contract renewal' },
      ),
      problem: [
        'Statements of work describe what the client is buying, not how a team builds it. A 120-page document hides dependencies, ambiguous acceptance criteria and work nobody has estimated.',
        'The team was split across three countries, and the client scored every quarterly milestone. A slip would show up in a formal review, not a quiet conversation.',
      ],
      pull: 'The contract was the promise. My job was to turn it into a plan the team could keep.',
      approach: [
        { title: 'Decomposed the contract', body: 'Broke the SOW into deliverables with acceptance criteria, then into a work breakdown structure with owners and estimates from the team that would build it.' },
        { title: 'Built the plan around the critical path', body: 'Sequenced milestones by dependency, agreed a RACI, and set a baseline the client, the team and leadership all signed up to.' },
        { title: 'Drove a fixed reporting rhythm', body: 'Weekly status reports and COO/VP steering, monthly steering committees and quarterly business reviews, each driven by the RAID log.' },
        { title: 'Caught risk early', body: 'Spotted a cross-organisation dependency risk 6 weeks out and escalated it to C-level with an impact analysis. The resources it secured avoided a 3-week launch delay.' },
        { title: 'Led the client relationship', body: 'Led the government client relationship as primary contact, so issues reached a decision-maker quickly and the client always heard the honest status.' },
      ],
      methods: ['Project charter', 'WBS', 'Critical path', 'RACI', 'RAID log', 'Stage gates', 'COO/VP SteerCo', 'Quarterly business reviews', 'MS Project', 'Jira'],
      decision:
        'I escalated a cross-organisation dependency to C-level six weeks before it would have hit, with an impact analysis attached. It secured the resources in time and avoided a 3-week launch delay.',
      decisionTable: {
        stake: 'A 120-page SOW, a 35-person team across 3 countries and a client who scored every quarterly milestone. A slip would show up in a formal review, not a quiet conversation.',
        options: [
          { t: 'Plan from the contract as written', why: 'Quickest to start, but it hides dependencies and unestimated work until they cause a slip.' },
          { t: 'Decompose it first, with the people who will build it', why: 'Owners and estimates come from the team, and the client, team and leadership sign the same baseline.', chosen: true },
        ],
        call: 'I escalated a cross-organisation dependency to C-level six weeks before it would have hit, with an impact analysis attached. It secured the resources in time and avoided a 3-week launch delay.',
        scope: 'Plan first, then a fixed reporting rhythm: weekly status and COO/VP steering, monthly steering committees and quarterly business reviews, all driven by the RAID log.',
        brought: 'The client, through me as primary contact, so the honest status always reached a decision-maker. C-level for the dependency. The team that would build it, for the estimates.',
      },
      results: [
        '$25M government contract delivered 3 weeks ahead of schedule',
        '9.6 / 10 client satisfaction across 8 quarterly milestones',
        '100% contract renewals and 98.9% satisfaction across government clients and partners',
        'A dependency risk caught 6 weeks early, avoiding a 3-week launch delay',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'governance-rhythm',
    },
    {
      slug: 'android-stb-platform',
      code: 'P/02',
      tags: ['OSN', 'Android TV', '7 vendor workstreams'],
      title: 'Seven platform versions, zero critical regressions.',
      card:
        'OSN’s Android set-top box platform, from chipset and firmware to launcher, player and CMS, built by seven vendor workstreams. I delivered seven versions to 700K+ devices in 7 GCC markets without a critical regression.',
      lede:
        'OSN TV runs on Android set-top boxes in homes across seven GCC markets. Every version touches a chipset vendor, an OEM, firmware, the launcher, the CMS and Google certification. I led delivery end to end, with final technical solution authority over every vendor.',
      short: {
        before: 'A TV platform built by seven different vendors, each shipping on its own schedule, with Google and national regulators certifying every release.',
        did: 'One plan across all vendors, a strict test and sign-off process, weekly steering and war rooms, and over-the-air updates rolled out in phases.',
        why: '7 versions and 90+ features reached 700K+ devices with zero critical regressions, 99.8% uptime and every certification passed first time.',
      },
      kpis: [
        { v: '7', l: 'platform versions shipped' },
        { v: '90+', l: 'features, zero critical regressions' },
        { v: '700K+', l: 'devices in 7 GCC markets' },
        { v: '6+', l: 'certification cycles, zero failures' },
      ],
      flow: [
        { label: 'Vendor SOWs and contracts', sub: 'SoC, OEM firmware, CMS, launcher' },
        { label: 'Integrated release plan', sub: 'One schedule across 7 workstreams' },
        { label: 'UAT and device matrix', sub: 'Hybrid, IP-only, companion app' },
        { label: 'Certification', sub: 'Google GMS/CTS, Amazon, TDRA, TRA' },
        { label: 'Phased OTA rollout', sub: 'Fleet health watched at each step' },
        { label: 'Live on 700K+ devices', sub: 'Zero critical regressions' },
      ],
      compare: [
        {
          title: 'Incident detection time',
          rows: [
            { label: 'Before', value: 90, display: '90 min' },
            { label: 'After', value: 2, display: '2 min' },
          ],
          note: 'Minutes, drawn to scale',
        },
      ],
      sequence: seq(
        [
          { id: 'me', label: 'Mohit', sub: 'delivery owner' },
          { id: 'vd', label: 'Vendors', sub: '7 workstreams' },
          { id: 'qa', label: 'QA and UAT', sub: 'device matrix' },
          { id: 'gc', label: 'Certifiers', sub: 'Google · TDRA · TRA' },
          { id: 'fl', label: 'Device fleet', sub: '700K+ STBs' },
        ],
        [
          { when: 'Plan', from: 'me', to: 'vd', label: 'Integrated release schedule' },
          { when: 'Build', from: 'vd', to: 'me', label: 'Weekly SteerCo, war rooms', kind: 'reply' },
          { when: 'Test', from: 'me', to: 'qa', label: 'Acceptance criteria, coverage matrix' },
          { when: 'Test', from: 'qa', to: 'me', label: 'UAT sign-off', kind: 'reply' },
          { when: 'Certify', from: 'me', to: 'gc', label: 'Firmware submission' },
          { when: 'Certify', from: 'gc', to: 'me', label: 'Approved, zero failures', kind: 'reply' },
          { when: 'Go', from: 'me', to: 'qa', label: 'Go / no-go: GO', kind: 'note' },
          { when: 'Rollout', from: 'me', to: 'fl', label: 'Phased OTA update' },
          { when: 'Monitor', from: 'fl', to: 'me', label: 'Fleet health dashboards', kind: 'reply' },
        ],
        { v: '0', l: 'critical regressions across 7 versions and 700K+ devices' },
      ),
      problem: [
        'A set-top box release is a hardware, firmware and software release at once. A bad over-the-air update can’t be fixed by refreshing a page: it reaches a device in someone’s living room.',
        'Seven vendor workstreams (Amlogic SoC, Skyworth firmware, the CMS vendor, launcher and OTA vendors, internal teams) each had their own plan. Google, Amazon and national regulators had to certify every version.',
      ],
      pull: 'With seven vendors, the risk isn’t in any one workstream. It’s in the gaps between them.',
      approach: [
        { title: 'One release plan across all vendors', body: 'Integrated release and deployment schedules, with each vendor’s milestones and the dependencies between them visible in one place.' },
        { title: 'Final technical authority', body: 'Held final solution authority over architecture and API contracts, so disagreements between vendors were decided quickly instead of negotiated for weeks.' },
        { title: 'Evidence over opinion', body: 'Debugged devices directly over ADB, pulled and analysed logs, and challenged vendors with that evidence before agreeing a fix with internal architects.' },
        { title: 'UAT governance', body: 'Defined the test strategy, device coverage matrix (hybrid STB, IP-only STB, companion app), acceptance criteria and go/no-go authority for every release.' },
        { title: 'Phased rollout and observability', body: 'OTA updates went out in phases with fleet health dashboards (Datadog, Conviva, CleverTap, Firebase), cutting incident detection from 90 minutes to 2.' },
      ],
      methods: ['Vendor governance', 'SOWs and SLAs', 'Integrated release schedule', 'UAT strategy', 'Go / no-go', 'OTA rollout', 'ADB log analysis', 'Datadog', 'Conviva', 'Weekly SteerCo', 'War rooms'],
      decision:
        'I stopped taking vendor root-cause reports at face value. Pulling device logs over ADB myself and bringing the evidence to the table turned vendor disputes from days of back-and-forth into hours.',
      decisionTable: {
        stake: 'A bad over-the-air update reaches a device in someone’s living room and can’t be fixed by refreshing a page. Google, Amazon and national regulators certify every version.',
        options: [
          { t: 'Let each of the seven vendors run its own plan', why: 'Each reported green on its own piece while the dependencies between them stayed invisible.' },
          { t: 'Take vendor root-cause reports at face value', why: 'Fast, but disputes dragged on for days.' },
          { t: 'One integrated plan, final technical authority and evidence from the device logs', why: 'Disagreements were decided in hours, not negotiated for weeks.', chosen: true },
        ],
        call: 'I stopped taking vendor root-cause reports at face value. Pulling device logs over ADB myself and bringing the evidence to the table turned vendor disputes from days of back-and-forth into hours.',
        scope: 'Release plan, test strategy and device coverage matrix (hybrid STB, IP-only STB, companion app) first, with go/no-go authority on every release. Phased OTA rollout with fleet health dashboards after.',
        brought: 'Seven vendor workstreams through weekly SteerCo and war rooms. Internal architects on every fix. Google, Amazon, TDRA, TRA Qatar and TRA Oman for certification.',
      },
      results: [
        '7 platform versions and 90+ features with zero critical production regressions',
        '700K+ devices across 7 GCC markets at 99.8% uptime',
        'Google GMS/CTS, Amazon, TDRA, TRA Qatar and TRA Oman: 6+ submission cycles, zero failures',
        'Incident detection cut from 90 minutes to 2, and production incidents down 42%',
        'Cross-vendor blocker resolution cut from days to hours',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'definition-of-done',
    },
    {
      slug: 'release-governance',
      code: 'P/03',
      tags: ['OSN', 'Release and change management', 'ITIL'],
      title: '40+ releases a year. None failed.',
      card:
        'Mobile, web and device firmware releasing to a live subscriber base. I established the Change Advisory Board, readiness checks and monitoring that held 40+ releases a year at zero failed deployments.',
      lede:
        'OSN ships to mobile, web and set-top boxes at the same time. A failed release reaches hundreds of thousands of paying subscribers within minutes. I built the release and change process that let the platform ship often without breaking.',
      short: {
        before: 'Frequent releases across three platforms, slow incident detection, and changes made without a consistent approval process.',
        did: 'A Change Advisory Board for every change, readiness checks before every release, staged rollouts with tested rollback, and real-time monitoring.',
        why: '40+ releases a year, zero failed deployments, 99.8% uptime, and incidents now caught in 2 minutes instead of 90.',
      },
      kpis: [
        { v: '40+', l: 'releases a year' },
        { v: '0', l: 'failed deployments' },
        { v: '200+', l: 'changes through CAB, 96% approved' },
        { v: '24%', l: 'less manual release coordination' },
      ],
      flow: [
        { label: 'Change request', sub: 'Impact assessment, risk, back-out plan' },
        { label: 'Change Advisory Board', sub: 'Multi-party sign-off' },
        { label: 'Readiness checks', sub: 'CI/CD gates, UAT, rollback tested' },
        { label: 'Go / no-go', sub: 'Maintenance window, stakeholder notice' },
        { label: 'Staged rollout', sub: 'Monitored in real time' },
        { label: 'Zero failed', sub: '40+ releases a year' },
      ],
      compare: [
        {
          title: 'Incident detection time',
          rows: [
            { label: 'Before', value: 90, display: '90 min' },
            { label: 'After', value: 2, display: '2 min' },
          ],
          note: 'Minutes, drawn to scale',
        },
        {
          title: 'Support tickets',
          rows: [
            { label: 'Before', value: 100, display: '100' },
            { label: 'After', value: 60, display: '60' },
          ],
          note: 'Indexed, before = 100. Down 40% through self-service fixes',
        },
      ],
      sequence: seq(
        [
          { id: 'en', label: 'Engineering' },
          { id: 'me', label: 'Mohit', sub: 'release owner' },
          { id: 'cab', label: 'CAB', sub: 'ServiceNow' },
          { id: 'st', label: 'Stakeholders' },
          { id: 'pr', label: 'Production', sub: 'mobile · web · STB' },
        ],
        [
          { when: 'Raise', from: 'en', to: 'me', label: 'Change request + impact' },
          { when: 'Review', from: 'me', to: 'cab', label: 'Risk-rated change record' },
          { when: 'Review', from: 'cab', to: 'me', label: 'Approved (96% of 200+)', kind: 'reply' },
          { when: 'Prepare', from: 'me', to: 'en', label: 'Readiness gates + rollback test' },
          { when: 'Notify', from: 'me', to: 'st', label: 'Maintenance window notice' },
          { when: 'Decide', from: 'me', to: 'st', label: 'Go / no-go', kind: 'note' },
          { when: 'Ship', from: 'en', to: 'pr', label: 'Staged rollout' },
          { when: 'Watch', from: 'pr', to: 'me', label: 'Alerts in 2 min, not 90', kind: 'reply' },
        ],
        { v: '0', l: 'failed deployments across 40+ releases a year' },
      ),
      problem: [
        'Release risk on a live media platform is concentrated: a bad change to the app, the web player or the set-top box firmware reaches the whole subscriber base at once.',
        'Before this work, incidents took around 90 minutes to detect. By then, customers had already noticed.',
      ],
      pull: 'Make every release small, checked and reversible, and nobody has to be a hero on release night.',
      approach: [
        { title: 'Change Advisory Board for every change', body: 'Each request came with an impact assessment, scheduled maintenance window, stakeholder notice and multi-party sign-off. The process was adopted organisation-wide.' },
        { title: 'Readiness before release', body: 'Production-readiness checks and CI/CD gates, with dashboards replacing manual coordination. That alone cut coordination effort 24%.' },
        { title: 'Rollback proven, not assumed', body: 'Staged rollouts and tested rollback on every release across mobile, web and device firmware.' },
        { title: 'See problems first', body: 'Defined health KPIs, alerting and escalation paths on Datadog, Conviva and CleverTap, cutting detection from 90 minutes to 2.' },
        { title: 'Close the loop with the service desk', body: 'Triaged incidents and service requests in ServiceNow and Jira against SLA queues, and turned recurring issues into fixes. Support tickets fell 40%.' },
      ],
      methods: ['ITIL change management', 'Change Advisory Board', 'ServiceNow', 'Jira', 'CI/CD gates', 'Staged rollout', 'Rollback testing', 'Datadog', 'Conviva', 'CleverTap', 'Blameless post-mortems'],
      decision:
        'During a CDN outage affecting 800K users, I took major incident command: directed engineering and vendors, briefed stakeholders, restored service in 20 minutes with zero data loss, then documented the SLA breach so OSN recovered vendor credits.',
      decisionTable: {
        stake: 'A bad change to the app, the web player or the set-top box firmware reaches the whole subscriber base at once. Incidents took around 90 minutes to detect, by which time customers had already noticed.',
        options: [
          { t: 'Approve changes the way each team always had', why: 'No shared impact assessment, and no consistent record of who signed off what.' },
          { t: 'One Change Advisory Board for every change', why: 'Impact assessment, maintenance window, stakeholder notice and multi-party sign-off. Adopted organisation-wide.', chosen: true },
        ],
        call: 'During a CDN outage affecting 800K users, I took major incident command: directed engineering and vendors, briefed stakeholders and restored service in 20 minutes with zero data loss. I then documented the SLA breach so OSN recovered vendor credits.',
        scope: 'Governance first (the CAB), then readiness checks and CI/CD gates, then tested rollback on every release, and monitoring and alerting last.',
        brought: 'Engineering, vendors and stakeholders in every CAB sign-off. The service desk, in ServiceNow and Jira, so recurring incidents became fixes.',
      },
      results: [
        '40+ releases a year with zero failed deployments, 92% on schedule',
        '200+ change requests cleared through CAB, 96% approved',
        'Incident detection cut from 90 minutes to 2, incidents down 42%, 99.8% uptime',
        'Support tickets down 40% through self-service fixes',
        'CDN outage affecting 800K users restored in 20 minutes with zero data loss',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'change-advisory-board',
    },
    {
      slug: 'switch-tv-platform',
      code: 'P/04',
      tags: ['Etisalat (e&)', 'OTT platform', 'Multi-vendor'],
      title: 'Switch TV: 8 milestones on time, 8% under budget.',
      card:
        'Etisalat’s OTT platform, rebuilt from a monolith to microservices and rolled out in three phases. I led a 35-person team and 3 vendor teams to 650K paid subscribers and $38M in year-one revenue.',
      lede:
        'Switch TV was Etisalat’s streaming platform. It had to move from a monolith to microservices on AWS and Kubernetes, integrate with BSS and OSS systems, and launch commercially during COVID lockdowns, with teams in multiple countries.',
      short: {
        before: 'An old, tightly coupled platform, three vendor teams, offshore engineers locked down by COVID, and a commercial launch date.',
        did: 'A phased plan with clear milestones, daily cross-time-zone coordination, release control through CAB, and fast recovery when things went wrong.',
        why: '8 quarterly milestones on time and 8% under budget, 650K paid subscribers and $38M in year-one revenue.',
      },
      kpis: [
        { v: '8 / 8', l: 'quarterly milestones on time' },
        { v: '8%', l: 'under budget' },
        { v: '650K', l: 'paid subscribers' },
        { v: '$38M', l: 'year-one revenue' },
      ],
      flow: [
        { label: 'Phased roadmap', sub: '3-phase rollout plan' },
        { label: 'Monolith to microservices', sub: 'AWS and Kubernetes' },
        { label: 'BSS / OSS integration', sub: 'Billing, subscription, provisioning' },
        { label: 'Vendor delivery', sub: '3 vendor teams, 25+ engineers' },
        { label: 'Commercial launch', sub: '650K paid subscribers' },
      ],
      compare: [
        {
          title: 'COVID offshore delay',
          rows: [
            { label: 'Slipped', value: 5, display: '5 wks' },
            { label: 'Regained', value: 3, display: '3 wks' },
          ],
          note: 'Weeks, drawn to scale',
        },
        {
          title: 'Cycle time with SAFe PI planning',
          rows: [
            { label: 'Before', value: 42, display: '6 wks' },
            { label: 'After', value: 11, display: '11 days' },
          ],
          note: 'Days, drawn to scale. Down 82%',
        },
      ],
      sequence: seq(
        [
          { id: 'et', label: 'Etisalat', sub: 'sponsor' },
          { id: 'me', label: 'Mohit', sub: 'delivery lead' },
          { id: 'vd', label: 'Vendors', sub: '3 teams · 25+ eng' },
          { id: 'cab', label: 'CAB' },
          { id: 'us', label: 'Subscribers' },
        ],
        [
          { when: 'Phase 1', from: 'et', to: 'me', label: 'Roadmap and launch target' },
          { when: 'Build', from: 'me', to: 'vd', label: 'Milestones, SOWs, acceptance' },
          { when: 'COVID', from: 'vd', to: 'me', label: '5-week offshore delay', kind: 'reply' },
          { when: 'Recover', from: 'me', to: 'vd', label: 'Re-plan, daily cross-TZ sync' },
          { when: 'Release', from: 'me', to: 'cab', label: 'Change requests' },
          { when: 'Incident', from: 'me', to: 'us', label: '2-hour rollback, 680K users', kind: 'note' },
          { when: 'Phase 3', from: 'me', to: 'us', label: 'Commercial rollout' },
          { when: 'Report', from: 'me', to: 'et', label: '8 / 8 on time, 8% under' },
        ],
        { v: '$38M', l: 'year-one revenue · 650K paid subscribers' },
      ),
      problem: [
        'Re-platforming while launching commercially means two kinds of risk at once: technical risk in the migration and schedule risk in the launch.',
        'Then COVID locked down the offshore team, and a database migration failed in front of 680K users.',
      ],
      pull: 'Projects don’t fail when something goes wrong. They fail when the recovery is slow.',
      approach: [
        { title: 'Phased delivery', body: 'Split the programme into a 3-phase rollout with quarterly milestones, so each phase delivered something real and the budget was checked at every step.' },
        { title: 'Vendor governance', body: 'Led a 35-person team and 3 vendor teams (25+ engineers) from requirements to UAT sign-off, with procurement and legal on SOWs.' },
        { title: 'Recovered the COVID slip', body: 'Re-planned around a 5-week offshore delay and drove daily cross-time-zone execution, regaining 3 weeks.' },
        { title: 'Fast, clean rollback', body: 'When a migration failed for 680K users, led a 2-hour rollback and root-cause analysis, then re-ran it with zero data loss.' },
        { title: 'Held compliance to schedule', body: 'Aligned legal, compliance and external auditors across 11 markets without missing a committed date, with zero compliance violations for 2.1M users.' },
      ],
      methods: ['Phased rollout', 'SAFe PI planning', 'Vendor SOWs', 'CAB', 'UAT sign-off', 'Root cause analysis', 'AWS', 'Kubernetes', 'BSS / OSS'],
      decision:
        'When the migration failed, I called the rollback within two hours instead of trying to fix forward in production. Re-running it after root-cause analysis protected 680K users’ data.',
      decisionTable: {
        stake: 'Re-platforming while launching commercially means technical risk in the migration and schedule risk in the launch at once. Then COVID locked down the offshore team and a database migration failed for 680K users.',
        options: [
          { t: 'Fix forward in production', why: 'Keeps things moving, but puts the data of 680K users at risk.' },
          { t: 'Roll back, find the root cause, re-run', why: 'Rolled back in 2 hours, re-run with zero data loss.', chosen: true },
        ],
        call: 'When the migration failed, I called the rollback within two hours instead of trying to fix forward in production. Re-running it after root-cause analysis protected 680K users’ data.',
        scope: 'A 3-phase rollout with quarterly milestones, so each phase delivered something real and the budget was checked at every step.',
        brought: 'A 35-person team and 3 vendor teams (25+ engineers). Procurement and legal on the SOWs. Legal, compliance and external auditors across 11 markets.',
      },
      results: [
        '8 quarterly milestones on time, 8% under budget',
        '650K paid subscribers and $38M year-one revenue',
        'Cycle time cut 82% through SAFe PI planning across 5 teams (6 weeks to 11 days)',
        '3 of 5 weeks regained after a COVID offshore delay',
        'Failed migration for 680K users rolled back in 2 hours and re-run with zero data loss',
        'Zero compliance violations for 2.1M users across 11 markets',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'governance-rhythm',
    },
    {
      slug: 'skywards-migration',
      code: 'P/05',
      tags: ['Emirates Airlines', 'Data migration', 'Zero downtime'],
      title: 'Moving 5.8M loyalty members with zero downtime.',
      card:
        'Emirates Skywards moved from Oracle to Couchbase while members kept earning and spending miles. I governed a migration carrying $16M of risk and prevented an estimated $17M of downtime.',
      lede:
        'Skywards is Emirates’ loyalty programme. Its core data had to move from Oracle to Couchbase NoSQL for performance, without a maintenance window, because members use it around the clock.',
      short: {
        before: 'A loyalty platform for 5.8M members on a database that was slowing down, with no acceptable time to switch it off.',
        did: 'Governed a staged migration with data classification and access rules, so members never noticed the move.',
        why: 'Zero downtime, 10× faster queries, and an estimated $17M of downtime avoided.',
      },
      kpis: [
        { v: '5.8M', l: 'members migrated' },
        { v: '0', l: 'minutes of downtime' },
        { v: '10×', l: 'faster queries' },
        { v: '$17M', l: 'downtime prevented' },
      ],
      flow: [
        { label: 'Risk assessment', sub: '$16M at stake' },
        { label: 'Data classification', sub: 'Access governance' },
        { label: 'Staged migration', sub: 'Oracle to Couchbase' },
        { label: 'Validation', sub: 'Data checked at each stage' },
        { label: 'Cutover', sub: 'Zero downtime' },
      ],
      compare: [
        {
          title: 'Query performance',
          rows: [
            { label: 'Before', value: 1, display: '1×' },
            { label: 'After', value: 10, display: '10×' },
          ],
          note: 'Relative speed, drawn to scale',
        },
      ],
      sequence: seq(
        [
          { id: 'me', label: 'Mohit', sub: 'migration governance' },
          { id: 'or', label: 'Oracle', sub: 'source' },
          { id: 'cb', label: 'Couchbase', sub: 'target' },
          { id: 'mb', label: 'Members', sub: '5.8M' },
        ],
        [
          { when: 'Assess', from: 'me', to: 'or', label: 'Classify data, map access' },
          { when: 'Copy', from: 'or', to: 'cb', label: 'Staged data migration' },
          { when: 'Check', from: 'me', to: 'cb', label: 'Validate each stage' },
          { when: 'Live', from: 'mb', to: 'or', label: 'Members keep transacting' },
          { when: 'Cutover', from: 'me', to: 'mb', label: 'Switch with zero downtime', kind: 'note' },
          { when: 'After', from: 'mb', to: 'cb', label: '10× faster queries' },
        ],
        { v: '$17M', l: 'of downtime prevented · 5.8M members, zero downtime' },
      ),
      problem: [
        'A loyalty platform is always on. Members earn and spend miles across time zones, so there is no quiet hour to take it offline.',
        'The migration carried $16M of business risk. A failed cutover would hit both revenue and the brand.',
      ],
      pull: 'The best migration is the one members never notice.',
      approach: [
        { title: 'Quantified the risk', body: 'Put a number on the exposure ($16M) so the business could weigh the plan properly.' },
        { title: 'Classified the data', body: 'Applied data classification and access governance before moving a single record.' },
        { title: 'Migrated in stages', body: 'Moved and validated data stage by stage while the live system kept serving members.' },
        { title: 'Cut over without a window', body: 'Switched traffic to Couchbase with zero downtime.' },
      ],
      methods: ['Risk quantification', 'Data classification', 'Access governance', 'Staged migration', 'Oracle', 'Couchbase', 'Java microservices'],
      decisionTable: {
        stake: 'A loyalty platform is always on. 5.8M members earn and spend miles across time zones, so there is no quiet hour. The migration carried $16M of business risk.',
        options: [
          { t: 'A big-bang cutover in a downtime window', why: 'No acceptable window exists for an always-on platform.' },
          { t: 'Migrate in stages while the live system keeps serving members', why: 'Each stage validated before the next. Traffic switched to Couchbase with zero downtime.', chosen: true },
        ],
        call: 'I quantified the exposure ($16M) so the business could weigh the plan properly, then classified the data and governed access before moving a single record.',
        scope: 'Risk quantified and data classified first, staged moves second, cutover last.',
        brought: 'The business, who could weigh the plan once the exposure was a number. Data owners, for classification and access governance.',
      },
      results: [
        '5.8M Skywards members migrated with zero downtime',
        '10× query performance',
        '$17M of downtime prevented on a migration carrying $16M of risk',
        'API gateway framework for 20+ airline integrations, cutting integration time from 6 months to 2 weeks',
      ],
      source: 'Figures are from my résumé.',
      playbook: 'definition-of-done',
    },
    {
      "slug": "myosn-app-delivery",
      "code": "P/06",
      "tags": [
        "OSN",
        "Consumer apps",
        "Android · iOS · web"
      ],
      "title": "MyOSN and the consumer apps: 40+ releases a year, none failed.",
      "card": "One consumer roadmap across the OSN apps, OSN.com and MyOSN retail. I led the release train for all of it: a change board, staged rollouts and a tested rollback, with payments, billing and CRM behind every screen.",
      "lede": "OSN’s consumer business reaches customers through its apps, OSN.com and MyOSN retail. All three sit on the same payments, billing and CRM stack and a 700K+ device estate. I shaped the technology roadmap across them and led the delivery of every release.",
      "short": {
        "before": "Consumer releases across mobile, web and set-top box firmware went out without one approval process, and incidents took around 90 minutes to detect.",
        "did": "One roadmap across the apps, OSN.com and MyOSN, a Change Advisory Board for every change, staged rollouts with a tested rollback, and live monitoring.",
        "why": "40+ releases a year with zero failed deployments, incident detection cut from 90 minutes to 2, and 99.8% uptime."
      },
      "kpis": [
        {
          "v": "40+",
          "l": "releases a year, zero failed deployments"
        },
        {
          "v": "3",
          "l": "channels on one roadmap: apps, OSN.com, MyOSN"
        },
        {
          "v": "90 → 2 min",
          "l": "incident detection"
        },
        {
          "v": "99.8%",
          "l": "platform uptime"
        }
      ],
      "flow": [
        {
          "label": "One consumer roadmap",
          "sub": "Apps, OSN.com, MyOSN retail"
        },
        {
          "label": "Integrated release plan",
          "sub": "Mobile, web, backend and vendors"
        },
        {
          "label": "Change board and readiness",
          "sub": "Impact assessment, go / no-go"
        },
        {
          "label": "Staged rollout, tested rollback",
          "sub": "Android, iOS and web"
        },
        {
          "label": "Monitor and learn",
          "sub": "Datadog, Conviva, CleverTap, Firebase"
        }
      ],
      "compare": [
        {
          "title": "Incident detection time",
          "rows": [
            {
              "label": "Before",
              "value": 90,
              "display": "90 min"
            },
            {
              "label": "After",
              "value": 2,
              "display": "2 min"
            }
          ],
          "note": "Minutes, drawn to scale"
        }
      ],
      "problem": [
        "A consumer release is a customer-facing event on Android, iOS and web at once, and each one depends on the payments, billing and CRM behind it. A bad change reaches everyone who opens the app.",
        "Without one plan across the channels, each team shipped on its own schedule, and nobody could say which change had caused which incident."
      ],
      "pull": "A consumer release is a promise to every customer who opens the app that day.",
      "approach": [
        {
          "title": "One roadmap across the channels",
          "body": "Shaped the technology roadmap across the apps, OSN.com and MyOSN retail with business leaders, prioritising initiatives on value, cost and risk."
        },
        {
          "title": "One release plan",
          "body": "Integrated release schedules across mobile, web, backend and vendor teams, so dependencies between channels were visible in one place."
        },
        {
          "title": "Gate every change",
          "body": "Every change cleared the Change Advisory Board with an impact assessment, a maintenance window and a stakeholder notice."
        },
        {
          "title": "Roll out in stages",
          "body": "Staged rollouts with a tested rollback on every release, so a bad build could be pulled back before it reached everyone."
        },
        {
          "title": "Watch it live",
          "body": "Health KPIs and alerting on Datadog, Conviva, CleverTap and Firebase, with escalation paths into the service desk."
        }
      ],
      "methods": [
        "Roadmapping",
        "Integrated release plan",
        "Change Advisory Board",
        "Staged rollout",
        "Tested rollback",
        "CI/CD gates",
        "Datadog",
        "Conviva",
        "CleverTap",
        "Firebase",
        "ServiceNow",
        "Jira"
      ],
      "decisionTable": {
        "stake": "Customers reach OSN through three channels that share one payments, billing and CRM stack. A bad release in one channel can hit all of them.",
        "options": [
          {
            "t": "Let each channel ship on its own schedule",
            "why": "Each team looks fine while the dependencies between channels stay invisible."
          },
          {
            "t": "One release plan and one change board for every channel",
            "why": "40+ releases a year with zero failed deployments.",
            "chosen": true
          }
        ],
        "call": "No release without a proven rollback. If we hadn’t shown we could undo it, it didn’t ship.",
        "scope": "Roadmap first, then the release plan and change board, then rollout stages and monitoring.",
        "brought": "Mobile, web and backend teams, the vendors behind them, and the service desk through ServiceNow and Jira."
      },
      "results": [
        "40+ releases a year with zero failed deployments across mobile, web and firmware",
        "Incident detection cut from 90 minutes to 2, and production incidents down 42%",
        "99.8% platform uptime",
        "Manual release coordination cut 24% through CI/CD gates and dashboards"
      ],
      "source": 'Figures are from my résumé. Release and uptime figures cover the whole platform, including the consumer apps.',
      "playbook": "change-advisory-board",
      "sequence": seq(
        [
          {
            "id": "me",
            "label": "Mohit",
            "sub": "delivery owner"
          },
          {
            "id": "en",
            "label": "App and web teams"
          },
          {
            "id": "cab",
            "label": "CAB",
            "sub": "ServiceNow"
          },
          {
            "id": "ro",
            "label": "Staged rollout",
            "sub": "Android · iOS · web"
          },
          {
            "id": "mo",
            "label": "Monitoring",
            "sub": "Datadog · Conviva"
          }
        ],
        [
          {
            "when": "Plan",
            "from": "me",
            "to": "en",
            "label": "Integrated release plan"
          },
          {
            "when": "Plan",
            "from": "en",
            "to": "me",
            "label": "Build ready, test evidence",
            "kind": "reply"
          },
          {
            "when": "Gate",
            "from": "me",
            "to": "cab",
            "label": "Impact assessment, window"
          },
          {
            "when": "Gate",
            "from": "cab",
            "to": "me",
            "label": "Approved",
            "kind": "reply"
          },
          {
            "when": "Release",
            "from": "me",
            "to": "ro",
            "label": "Staged rollout, rollback tested"
          },
          {
            "when": "Watch",
            "from": "ro",
            "to": "mo",
            "label": "Health KPIs"
          },
          {
            "when": "Watch",
            "from": "mo",
            "to": "me",
            "label": "All clear, or roll back",
            "kind": "reply"
          }
        ],
        {
          "v": "0",
          "l": "failed deployments in 40+ releases a year"
        },
      )
    },
    {
      "slug": "subscription-lifecycle",
      "code": "P/07",
      "tags": [
        "OSN · Etisalat",
        "Subscription management",
        "BSS / OSS"
      ],
      "title": "Subscription lifecycle: from sign-up to billing to renewal.",
      "card": "A subscriber’s journey crosses the app, the CRM, billing and provisioning. I delivered the BSS and OSS integrations behind it, with Evergent and ICC CRM at OSN and carrier billing across four markets.",
      "lede": "A subscription is a chain: sign-up, provisioning, billing, support, renewal and cancellation. Each link is owned by a different system and often a different vendor. I delivered the integrations that join them, so the customer sees one product.",
      "short": {
        "before": "Orders took too long to move between subscription, billing, customer management and provisioning systems.",
        "did": "Integrated BSS subscription, billing and customer management with OSS provisioning, and joined partner billing through Evergent and ICC CRM.",
        "why": "Order processing time down 60%, and carrier billing live in 4 markets at 99.8% payment success."
      },
      "kpis": [
        {
          "v": "60%",
          "l": "faster order processing"
        },
        {
          "v": "99.8%",
          "l": "payment success, carrier billing in 4 markets"
        },
        {
          "v": "650K",
          "l": "paid subscribers on Switch TV"
        },
        {
          "v": "21%",
          "l": "conversion to paid"
        }
      ],
      "flow": [
        {
          "label": "Map the lifecycle",
          "sub": "Sign-up, activate, bill, support, renew, cancel"
        },
        {
          "label": "Integrate BSS with OSS",
          "sub": "Subscription, billing, CRM, provisioning"
        },
        {
          "label": "Connect partners",
          "sub": "Evergent and ICC CRM for telcos"
        },
        {
          "label": "Carrier billing",
          "sub": "4 markets, payment success tracked"
        },
        {
          "label": "Consent and communications",
          "sub": "Preferences, calendar, rules engines"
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
        "Each step of a subscription lives in a different system: the app, subscription management, billing, customer management and provisioning. A failure at any hand-off becomes a customer complaint or a lost payment.",
        "Telco partners added another layer. Their subscribers had to be billed and managed through OSN’s systems, on two flavours of set-top box."
      ],
      "pull": "Customers don’t see systems. They see whether signing up, paying and cancelling work.",
      "approach": [
        {
          "title": "Mapped the lifecycle end to end",
          "body": "Walked a subscriber from sign-up to renewal and cancellation to find every hand-off between systems."
        },
        {
          "title": "Integrated BSS and OSS",
          "body": "Integrated subscription, billing and customer management with OSS provisioning, which cut order processing time 60%."
        },
        {
          "title": "Joined partner billing",
          "body": "Migrated telco partners’ subscribers onto OSN, integrating billing and subscriptions through Evergent and ICC CRM."
        },
        {
          "title": "Delivered carrier billing",
          "body": "Delivered carrier billing across 4 markets and tracked payment success to 99.8%."
        },
        {
          "title": "Added consent and communications",
          "body": "With Marketing, Growth and Compliance, delivered consent and preference management, a communication calendar and rules engines."
        }
      ],
      "methods": [
        "BSS / OSS",
        "Evergent",
        "ICC CRM",
        "Carrier billing",
        "Consent and preferences",
        "Rules engines",
        "UAT",
        "SLAs",
        "Power BI",
        "Jira"
      ],
      "decisionTable": {
        "stake": "A broken hand-off between billing, CRM and provisioning is a customer who can’t watch what they paid for, or who pays twice.",
        "options": [
          {
            "t": "Fix each system on its own roadmap",
            "why": "Every team improves its own step while the hand-offs stay slow."
          },
          {
            "t": "Deliver the lifecycle as one chain with one owner",
            "why": "Order processing time fell 60%.",
            "chosen": true
          }
        ],
        "call": "I delivered the lifecycle as one chain with one owner, instead of letting each system’s roadmap set the order.",
        "scope": "Mapped the hand-offs first, integrated BSS with OSS second, then partner billing, carrier billing and consent.",
        "brought": "BSS, OSS and platform vendors and SIs, telco partners’ billing teams, and Marketing, Growth and Compliance."
      },
      "results": [
        "Order processing time cut 60% by integrating BSS subscription, billing and customer management with OSS provisioning",
        "Carrier billing delivered across 4 markets at 99.8% payment success",
        "650K paid subscribers at 21% conversion on Switch TV, and $38M year-one revenue",
        "Partner subscribers migrated onto OSN with billing and subscriptions integrated through Evergent and ICC CRM"
      ],
      "source": 'Figures are from my résumé.',
      "playbook": "governance-rhythm",
      "sequence": seq(
        [
          {
            "id": "cu",
            "label": "Subscriber"
          },
          {
            "id": "ap",
            "label": "App / STB"
          },
          {
            "id": "bss",
            "label": "BSS",
            "sub": "subscription · billing · CRM"
          },
          {
            "id": "oss",
            "label": "OSS",
            "sub": "provisioning"
          },
          {
            "id": "pa",
            "label": "Payment",
            "sub": "carrier billing"
          }
        ],
        [
          {
            "when": "Sign up",
            "from": "cu",
            "to": "ap",
            "label": "Choose a plan"
          },
          {
            "when": "Order",
            "from": "ap",
            "to": "bss",
            "label": "Create the subscription"
          },
          {
            "when": "Provision",
            "from": "bss",
            "to": "oss",
            "label": "Provision the entitlement"
          },
          {
            "when": "Provision",
            "from": "oss",
            "to": "bss",
            "label": "Active",
            "kind": "reply"
          },
          {
            "when": "Bill",
            "from": "bss",
            "to": "pa",
            "label": "Charge through carrier billing"
          },
          {
            "when": "Bill",
            "from": "pa",
            "to": "bss",
            "label": "99.8% success",
            "kind": "reply"
          },
          {
            "when": "Renew",
            "from": "bss",
            "to": "cu",
            "label": "Renewal and preferences"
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
        "B2B2C · B2C"
      ],
      "title": "One Android STB platform for telco partners and OSN’s own customers.",
      "card": "Vodafone Qatar, Omantel and du each moved their set-top boxes onto OSN’s platform, while OSN served its own subscribers on the same one. I delivered both from one release plan.",
      "lede": "OSN sells to consumers directly (B2C) and through telcos that resell it to their subscribers (B2B2C). Both run on the same Android set-top box platform, in hybrid and IP-only versions, certified in 7 GCC markets. I delivered the platform and each partner’s migration onto it.",
      "short": {
        "before": "Each telco’s migration looked like a separate project on a separate plan, while OSN’s own customers waited on the same platform releases.",
        "did": "One release plan across seven vendor workstreams, one reusable integration approach for every partner, and phased OTA rollout to every device.",
        "why": "700K+ devices across 7 GCC markets at 99.8% uptime, and partner onboarding cut from 9 months to 3 months."
      },
      "kpis": [
        {
          "v": "700K+",
          "l": "devices across 7 GCC markets"
        },
        {
          "v": "3",
          "l": "telco partners live on the platform"
        },
        {
          "v": "9 mo → 3 mo",
          "l": "partner onboarding"
        },
        {
          "v": "0",
          "l": "critical regressions across 7 versions"
        }
      ],
      "flow": [
        {
          "label": "One platform, two customer types",
          "sub": "B2C direct and B2B2C through telcos"
        },
        {
          "label": "Integrated release plan",
          "sub": "7 vendor workstreams"
        },
        {
          "label": "Partner migrations",
          "sub": "Hybrid and IP-only boxes"
        },
        {
          "label": "Certify every version",
          "sub": "Google, Amazon, TDRA, TRA"
        },
        {
          "label": "Phased OTA and monitoring",
          "sub": "Fleet health at each step"
        }
      ],
      "compare": [
        {
          "title": "Partner onboarding time",
          "rows": [
            {
              "label": "Before",
              "value": 9,
              "display": "9 months"
            },
            {
              "label": "After",
              "value": 3,
              "display": "3 months"
            }
          ],
          "note": "Months, drawn to scale. Down 67%"
        }
      ],
      "problem": [
        "A B2C customer and a telco’s subscriber use the same set-top box software but are served by different contracts, billing paths and launch dates. Every platform release has to work for both.",
        "Partners also had to move their existing boxes onto OSN’s platform, in hybrid and IP-only versions, while certification by Google, Amazon and national regulators gated every version."
      ],
      "pull": "Two kinds of customer, one platform, and no room for a release that works for only one of them.",
      "approach": [
        {
          "title": "Planned one platform for both customer types",
          "body": "Unified B2C and B2B2C on one platform and one release plan, so a fix for one reached the other."
        },
        {
          "title": "Held final technical authority",
          "body": "Held final solution authority over architecture and API contracts across seven vendor workstreams."
        },
        {
          "title": "Led each partner migration",
          "body": "Drove pre-requirements, API integration, deployment and release cadence for moving each telco’s set-top box base to OSN."
        },
        {
          "title": "Certified every version",
          "body": "Google GMS/CTS, Amazon, TDRA, TRA Qatar and TRA Oman: 6+ submission cycles, zero failures."
        },
        {
          "title": "Rolled out in phases",
          "body": "Phased OTA updates with fleet health dashboards, so a problem stopped at a fraction of the fleet."
        }
      ],
      "methods": [
        "Integrated release plan",
        "UAT device matrix",
        "ADB debugging",
        "OTA phased rollout",
        "Google GMS/CTS",
        "TDRA / TRA",
        "Datadog",
        "Conviva",
        "Evergent",
        "ICC CRM",
        "SteerCo"
      ],
      "decisionTable": {
        "stake": "A release that works for OSN’s own customers but breaks a telco’s subscribers, or the reverse, damages a partner relationship and a certification cycle at once.",
        "options": [
          {
            "t": "Maintain a separate build for each partner",
            "why": "A custom approach per partner, every one slower than the last."
          },
          {
            "t": "One platform and one integration approach for B2C and every B2B2C partner",
            "why": "Every later launch was faster. Onboarding fell from 9 months to 3 months.",
            "chosen": true
          }
        ],
        "call": "I insisted on one shared standard for all three partners, even when one partner wanted a custom approach for its own launch.",
        "scope": "Platform and release plan first, partner migrations second, then certification and phased OTA on every version.",
        "brought": "Seven vendor workstreams, Vodafone Qatar, Omantel and du, and Google, Amazon and the regulators for certification."
      },
      "results": [
        "700K+ devices across 7 GCC markets at 99.8% uptime",
        "Seven platform versions and 90+ features with zero critical regressions",
        "Google, Amazon, TDRA, TRA Qatar and TRA Oman: 6+ submission cycles, zero failures",
        "Partner onboarding cut from 9 months to 3 months across 30+ live integrations"
      ],
      "source": 'Figures are from my résumé.',
      "playbook": "definition-of-done",
      "sequence": seq(
        [
          {
            "id": "me",
            "label": "Mohit",
            "sub": "delivery owner"
          },
          {
            "id": "vd",
            "label": "Vendors",
            "sub": "7 workstreams"
          },
          {
            "id": "tp",
            "label": "Telco partners",
            "sub": "B2B2C"
          },
          {
            "id": "cs",
            "label": "OSN customers",
            "sub": "B2C"
          },
          {
            "id": "fl",
            "label": "Device fleet",
            "sub": "700K+ STBs"
          }
        ],
        [
          {
            "when": "Plan",
            "from": "me",
            "to": "vd",
            "label": "One integrated release plan"
          },
          {
            "when": "Build",
            "from": "vd",
            "to": "me",
            "label": "Weekly SteerCo, war rooms",
            "kind": "reply"
          },
          {
            "when": "Partner",
            "from": "me",
            "to": "tp",
            "label": "Migration plan, same API framework"
          },
          {
            "when": "Partner",
            "from": "tp",
            "to": "me",
            "label": "Subscribers and boxes ready",
            "kind": "reply"
          },
          {
            "when": "Release",
            "from": "me",
            "to": "fl",
            "label": "Phased OTA rollout"
          },
          {
            "when": "Serve",
            "from": "fl",
            "to": "cs",
            "label": "Same platform for B2C customers"
          },
          {
            "when": "Serve",
            "from": "fl",
            "to": "tp",
            "label": "Same platform for telco subscribers"
          }
        ],
        {
          "v": "700K+",
          "l": "devices on one platform, B2C and B2B2C"
        },
      )
    },
    {
      "slug": "ai-products-delivery",
      "code": "P/09",
      "tags": [
        "OSN",
        "AI delivery",
        "CMS · Recommendations"
      ],
      "title": "Taking an in-house AI CMS and a recommendation engine to production.",
      "card": "An AI-enabled CMS with a curation workflow and a publishing scheduler, moved in-house from a vendor, and a Google Vertex AI recommendation engine. I delivered both through vendors, UAT and release.",
      "lede": "Two AI products had to reach production safely: a CMS that curates, subtitles and schedules content across apps, set-top boxes and web, and a recommendation engine for 380K monthly users. Data scientists and architects built the models. I led delivery.",
      "short": {
        "before": "Content was curated and published by hand, every viewer saw the same rails, and the CMS sat on a vendor platform.",
        "did": "Delivered the in-house AI CMS (workflow, scheduling, AI subtitles and ad markers) and the Vertex AI recommendation engine, holding the release two weeks when scale testing found a flaw.",
        "why": "Publishing fell from 48 hours to 18 minutes, 2,280 hours a month were saved, and recommendations drove a 32% retention uplift."
      },
      "kpis": [
        {
          "v": "48 h → 18 min",
          "l": "publishing time"
        },
        {
          "v": "2,280",
          "l": "hours saved a month"
        },
        {
          "v": "32%",
          "l": "retention uplift"
        },
        {
          "v": "23",
          "l": "experiments before production"
        }
      ],
      "flow": [
        {
          "label": "Define the AI use case",
          "sub": "Inputs, relevance bar, success metrics"
        },
        {
          "label": "Build with data scientists",
          "sub": "Vertex AI, Whisper pipeline"
        },
        {
          "label": "Test at scale",
          "sub": "UAT, relevance and load"
        },
        {
          "label": "Cut over safely",
          "sub": "Blue-green CMS migration"
        },
        {
          "label": "Run and improve",
          "sub": "Adoption, A/B tests, SLAs"
        }
      ],
      "compare": [
        {
          "title": "Time to publish",
          "rows": [
            {
              "label": "Before",
              "value": 2880,
              "display": "48 hours"
            },
            {
              "label": "After",
              "value": 18,
              "display": "18 min"
            }
          ],
          "note": "Minutes, drawn to scale"
        }
      ],
      "problem": [
        "AI features can look impressive in a demo and fail at scale. A recommendation model that looks fine on a sample can behave very differently across a whole subscriber base, and a CMS cutover touches every title and every viewer.",
        "Both products also depended on vendors, partner telcos (the CMS was sold to telcos as B2B SaaS) and a live platform that could not go down."
      ],
      "pull": "An AI product is delivered when it works for everyone who uses it, not just in the demo.",
      "approach": [
        {
          "title": "Agreed what good means first",
          "body": "Relevance criteria and success metrics were written before model work, so every launch decision had a number behind it."
        },
        {
          "title": "Delivered the CMS workflow and scheduler",
          "body": "Ingestion, AI enrichment (English subtitles, transcripts, ad-break detection, metadata), curator approval and scheduled publishing across apps, set-top boxes and web."
        },
        {
          "title": "Held the release",
          "body": "Scale testing found recommendations filtered only by age rating. I held the release two weeks and we re-tested to about 9 in 10 relevant."
        },
        {
          "title": "Cut over without downtime",
          "body": "Led the move from a vendor CMS to the in-house one, with a blue-green migration for 680K active users and zero downtime."
        },
        {
          "title": "Sold it as B2B SaaS",
          "body": "Onboarded 3 telco customers onto the CMS, with 12 curators managing 25,000+ titles."
        }
      ],
      "methods": [
        "Google Vertex AI",
        "OpenAI Whisper",
        "Agentic curation",
        "A/B testing",
        "Blue-green migration",
        "UAT",
        "SteerCo",
        "SLAs"
      ],
      "decisionTable": {
        "stake": "AI that is wrong one time in three teaches users to ignore it, and a failed CMS cutover touches every title and every viewer.",
        "options": [
          {
            "t": "Ship the recommendation engine on schedule",
            "why": "Everyone wanted to ship."
          },
          {
            "t": "Hold the release and re-test until about 9 in 10 were relevant",
            "why": "Two weeks later it drove a 32% retention uplift.",
            "chosen": true
          }
        ],
        "call": "Two weeks before launch, scale testing showed recommendations were only being filtered by age rating. I held the release.",
        "scope": "Defined relevance first, then the CMS workflow and scheduler, then scale testing, then cutover.",
        "brought": "Data scientists and architects, the CMS and AI vendors, 12 content curators, and 3 telco customers on the B2B SaaS version."
      },
      "results": [
        "Publishing cut from 48 hours to 18 minutes, saving 2,280 hours a month",
        "32% retention uplift from the recommendation engine across 380K monthly active users",
        "Recommendation release held 2 weeks and re-tested to about 9 in 10 relevant",
        "CMS moved in-house with zero downtime for 680K active users",
        "B2B SaaS to 3 telco customers, with 12 curators managing 25,000+ titles"
      ],
      "source": 'Figures are from my résumé.',
      "playbook": "governance-rhythm",
      "sequence": seq(
        [
          {
            "id": "ds",
            "label": "Data science"
          },
          {
            "id": "me",
            "label": "Mohit",
            "sub": "delivery owner"
          },
          {
            "id": "vd",
            "label": "Vendors"
          },
          {
            "id": "qa",
            "label": "Scale test"
          },
          {
            "id": "us",
            "label": "Viewers and curators"
          }
        ],
        [
          {
            "when": "Define",
            "from": "me",
            "to": "ds",
            "label": "Use case, relevance bar"
          },
          {
            "when": "Build",
            "from": "ds",
            "to": "me",
            "label": "Models and AI pipeline",
            "kind": "reply"
          },
          {
            "when": "Test",
            "from": "me",
            "to": "qa",
            "label": "Scale and relevance test"
          },
          {
            "when": "Test",
            "from": "qa",
            "to": "me",
            "label": "Flaw found: age filter only",
            "kind": "reply"
          },
          {
            "when": "Hold",
            "from": "me",
            "to": "me",
            "label": "Release held 2 weeks",
            "kind": "note"
          },
          {
            "when": "Retest",
            "from": "ds",
            "to": "qa",
            "label": "Re-test until relevant"
          },
          {
            "when": "Launch",
            "from": "me",
            "to": "us",
            "label": "Cutover, zero downtime"
          }
        ],
        {
          "v": "32%",
          "l": "retention uplift, 380K monthly users"
        },
      )
    },
  ],

  wont: {
    id: 'wont',
    title: 'What I won’t do.',
    kicker: 'Five rules, on purpose',
    intro: 'The fastest way to lose a programme is to protect the report instead of the plan. These are the habits I refuse.',
    items: [
      { n: '01', title: 'Report green when it’s amber.', body: 'Red early beats green late. A red flag in week two is a decision. In week twenty it’s a crisis.' },
      { n: '02', title: 'Release without a rollback.', body: 'If we haven’t proven we can undo it, we’re not ready to do it. That is how 40+ releases a year stayed at zero failed deployments.' },
      { n: '03', title: 'Settle vendor disputes on opinion.', body: 'I pull the logs and bring the data. Disputes take hours, not weeks, and SLA credits get enforced.' },
      { n: '04', title: 'Absorb scope silently.', body: 'Trade-offs happen in the open with the sponsor. 14 scope changes absorbed, no budget overrun.' },
      { n: '05', title: 'Escalate without a number.', body: 'Bad news goes up with an impact analysis and an ask attached, so leaders can decide, not just worry.' },
    ],
  },

  first90: {
    id: 'first-90',
    title: 'My first 90 days.',
    kicker: 'How I’d start on your programme',
    intro: 'The same sequence I used when I took over a seven-product portfolio at OSN.',
    phases: [
      { days: 'Days 1–30', name: 'Baseline', points: ['Read the contract, plan, RAID log and vendor SOWs', 'Review release history, incidents and SLA performance', 'Meet sponsors, engineering leads and every vendor', 'Agree what “done” means'], out: 'One honest status and a ranked risk register.' },
      { days: 'Days 31–60', name: 'Install the rhythm', points: ['Weekly status and RAID review, with a steering cadence for leadership', 'Change Advisory Board and a shared Definition of Done', 'Escalation paths with owners and response times', 'Re-baselined plan with named owners and dates'], out: 'A delivery cadence every team and vendor follows.' },
      { days: 'Days 61–90', name: 'Prove it', points: ['Push a release through readiness checks and a tested rollback', 'Dashboards for delivery, release and incident health', 'Vendor scorecards tied to SLAs and credits', 'Hand the habits to the team so they outlast me'], out: 'A measured release and a team that runs the cadence itself.' },
    ],
  },

  recruiter: {
    id: 'recruiter',
    title: 'Skim in 30 seconds.',
    kicker: 'For recruiters and hiring managers',
    bullets: [
      'Delivered a $25M government contract 3 weeks early, scored 9.6 / 10 by the client',
      'Shipped 40+ releases a year with zero failed deployments',
      'Led an in-house AI CMS to production: publishing cut from 48 hours to 18 minutes',
      'Launched a Vertex AI recommendation engine: 32% retention uplift',
      'Governed 7 vendor workstreams across multiple countries',
      'Held a $6M budget at zero overrun and cut run costs 18%',
    ],
    facts: [
      { k: 'Target roles', v: 'AI Delivery Manager · Forward Deployed AI Product Manager · Senior Technical Delivery Manager' },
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
      { name: 'Delivery and governance', items: ['Project planning', 'Programme delivery', 'Release management', 'Change management', 'Risk management', 'RAID logs', 'Stakeholder management', 'Vendor management', 'SOW management', 'Budget management', 'PMO', 'Incident management', 'SLA management', 'Project recovery', 'UAT'] },
      { name: 'Methods', items: ['Agile', 'Scrum', 'Kanban', 'SAFe', 'Waterfall', 'Hybrid delivery', 'ITIL', 'PMP', 'WSJF', 'Definition of Done'] },
      { name: 'Tools', items: ['Jira', 'Confluence', 'ServiceNow', 'MS Project', 'Smartsheet', 'Azure DevOps', 'Power BI', 'Datadog', 'Conviva', 'CleverTap', 'Firebase'] },
      { name: 'Platforms', items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Microservices', 'REST APIs', 'BSS / OSS', 'Android TV', 'Set-top boxes', 'ERP', 'SQL'] },
      { name: 'AI', items: ['Claude Code', 'Google Vertex AI', 'OpenAI Whisper', 'RAG', 'Agentic AI', 'AI-assisted delivery'] },
      { name: 'Compliance', items: ['GDPR', 'UAE PDPL', 'PCI-DSS', 'HIPAA', 'FINRA', 'SOC 2 readiness', 'ISO 27001'] },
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
        'Partner onboarding cut from 9 months to 3 months'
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
    intro: 'AI is part of how I deliver, not a side project. Here is where I use it at each phase of a project, and what I shipped with it.',
    phases: [
      { n: '01', phase: 'Discover', title: 'Draft, then verify', body: 'AI-assisted documentation drafts charters, risk registers and acceptance criteria. The team reviews every line before it becomes a baseline.', tools: ['Claude Code', 'AI-assisted documentation'] },
      { n: '02', phase: 'Plan', title: 'One tracker for the portfolio', body: 'My AI Program Manager tool, built with Claude Code, tracks 5 to 7 parallel projects: milestones, risks, dependencies and status in one place.', tools: ['AI Program Manager tool', 'Claude Code'] },
      { n: '03', phase: 'Build', title: 'AI products, delivered to production', body: 'I delivered an in-house AI CMS (curation workflow, publishing scheduler, Whisper subtitles, ad-break detection) and a Google Vertex AI recommendation engine.', tools: ['Google Vertex AI', 'OpenAI Whisper', 'Agentic curation'] },
      { n: '04', phase: 'Test', title: 'Agents that check the device', body: 'An ADB-based set-top box automation tool whose agents check subtitle and audio tracks. Relevance testing held one release two weeks.', tools: ['ADB automation agents', 'Relevance testing', 'A/B testing'] },
      { n: '05', phase: 'Release', title: 'Read the logs faster', body: 'Claude Code reads logs and queries data during incidents, next to Datadog, Conviva, CleverTap and Firebase. Incident detection fell from 90 minutes to 2.', tools: ['Claude Code', 'Datadog', 'Conviva'] },
      { n: '06', phase: 'Operate', title: 'Support that scales', body: 'KB Studio, an agentic RAG assistant for customer care, and ML personalisation measured through A/B tests.', tools: ['KB Studio (agentic RAG)', 'pgvector', 'ML personalisation'] },
    ],
  },

  aiLab: {
    id: 'ai-lab',
    title: 'AI Lab.',
    kicker: '8 things I built with AI',
    lens: "As a delivery manager",
    intro: "Each project below is a delivery problem I solved with AI. I describe how I would run it as a delivery owner: gates, risk, release and who signs off.",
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
        "story": "I built Devta because delivery breaks at the hand-offs. It puts a gate between spec and build, and another before release, so a human always signs off with the full context. The delivery owner’s job, made visible.",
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
        "story": "A project with children’s photos needs the strictest delivery rules. I built the AI engine so a bad photo is rejected before inference, one model failing never blocks the others, and data is kept to a minimum. Risk first, features second.",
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
        "story": "This is the tool I run delivery on: tasks, dependencies, RAID, QA effort and release trains in one place, with meeting minutes written by a local AI. Fewer status meetings, an executive deck in minutes.",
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
        "story": "A knowledge base fails silently when a file does not index. I built live per-file status, duplicate handling and a dashboard of failures, so ingestion is something you can operate and not just hope for.",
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
        "story": "I treated onboarding as a release process: an AI agent verifies and drafts, and a person approves before anything goes live. Speed with a control point.",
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
        "story": "I delivered a quote platform with a status machine and an audit trail on every change, running in Docker behind nginx and Cloudflare. Boring and reliable on purpose.",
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
        "story": "I built it as a job-queue system with one job at a time, clear failure states and an audit trail of screenshots, so a data run can be repeated and checked.",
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
        "story": "This is how I cut manual testing on 700K+ boxes: agents that test channels, audio and subtitles overnight, recover from their own failures and leave evidence only when something fails.",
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
    id: 'recoveries',
    title: 'When things went wrong.',
    kicker: 'Six recoveries',
    intro: 'Every delivery manager has a plan. What matters is what happens when it breaks.',
    items: [
      { v: '4 weeks', title: 'Slip recovered, delivered on time', body: 'A lead engineer resigned mid-project. I re-planned milestones, rebalanced capacity and accelerated UAT. No partner impact.', where: 'OSN', link: 'government-contract' },
      { v: '20 min', title: 'CDN outage, 800K users', body: 'Commanded the major incident, directed engineering and vendors, restored service with zero data loss and secured vendor credits.', where: 'OSN', link: 'release-governance' },
      { v: '2 hours', title: 'Failed migration rolled back', body: 'A migration failed for 680K users. Led the rollback and root-cause analysis, then re-ran it with zero data loss.', where: 'Etisalat (e&)', link: 'switch-tv-platform' },
      { v: '3 of 5', title: 'Weeks regained during COVID', body: 'Offshore teams locked down. Re-planned and drove daily cross-time-zone execution to win back 3 of 5 lost weeks.', where: 'Etisalat (e&)', link: 'switch-tv-platform' },
      { v: '30 min', title: 'Partner API outage contained', body: 'An 8-hour partner outage. Switched to a backup provider within 30 minutes and enforced the SLA penalties.', where: 'Emirates Airlines' },
      { v: '3 months', title: 'Regulatory delay recovered', body: 'Brought a healthcare claims platform for 5M+ members back on track and held it at a 99.5% SLA.', where: 'Sun Life Financial' },
    ],
  },

  principles: {
    title: 'How I work.',
    kicker: 'Operating principles',
    intro: 'The habits behind the numbers.',
    items: [
      { tag: 'Status', title: 'Red early beats green late.', body: 'I report the honest status from day one. A red flag in week two is a decision. In week twenty it’s a crisis.' },
      { tag: 'Risk', title: 'Escalate with an impact analysis.', body: 'Bad news goes up with a number and an ask attached, so leaders can decide, not just worry.' },
      { tag: 'Scope', title: 'Protect the date with scope.', body: '14 scope changes absorbed without a budget overrun. Trade-offs happen in the open with the sponsor, not on the team’s weekends.' },
      { tag: 'Vendors', title: 'Evidence, not opinions.', body: 'I pull the logs and bring the data. Vendor disputes then take hours, not weeks.' },
      { tag: 'Release', title: 'No rollback, no release.', body: 'If we haven’t proven we can undo it, we’re not ready to do it.' },
      { tag: 'AI', title: 'Automate the coordination.', body: 'I built my own AI Program Manager tool with Claude Code and drove the whole OSN portfolio from it.' },
    ],
  },

  playbookTitle: 'Playbooks.',
  playbookIntro: 'The working methods behind these results, written up so a team can reuse them.',

  playbooks: [
    {
      slug: 'definition-of-done',
      tag: 'Quality and readiness',
      title: 'The Definition of Done that aligned 7 vendors.',
      hook: 'One shared standard for “finished”, enforced at every sprint review and every go/no-go.',
      lede: 'With seven vendor workstreams, “done” meant seven different things. I replaced them with one definition, agreed with engineering leads, QA and every vendor.',
      caseStudy: 'android-stb-platform',
      sections: [
        {
          title: 'What “done” covers',
          blocks: [
            { type: 'list', items: ['Acceptance criteria met and demonstrated', 'UAT signed off on the device coverage matrix', 'Security checks passed', 'Documentation updated', 'Operational readiness confirmed: monitoring, runbook, support briefed'] },
            { type: 'text', body: ['A feature that misses any of these isn’t done, whoever built it and however close the deadline is.'] },
          ],
        },
        {
          title: 'The other end: Definition of Ready',
          blocks: [
            { type: 'text', body: ['Work only enters a sprint when it is ready: clear acceptance criteria, dependencies identified, and designs and API contracts agreed. Most late surprises start as work that was never ready.'] },
          ],
        },
        {
          title: 'Where it is enforced',
          blocks: [
            {
              type: 'steps',
              items: [
                { title: 'Sprint review', body: 'Each vendor demonstrates against the shared definition, not against their own checklist.' },
                { title: 'UAT', body: 'Tested on hybrid STB, IP-only STB and the companion app.' },
                { title: 'Certification', body: 'Google GMS/CTS, Amazon, TDRA and TRA submissions only go out once the definition is met.' },
                { title: 'Go / no-go', body: 'The final check before release. Any gap means no-go.' },
              ],
            },
          ],
        },
        {
          title: 'What it produced',
          blocks: [
            { type: 'list', items: ['90+ features with zero critical production regressions', '6+ certification cycles with zero failures', 'Cross-vendor blocker resolution cut from days to hours'] },
          ],
        },
      ],
    },
    {
      slug: 'change-advisory-board',
      tag: 'Release and change',
      title: 'How 200+ changes cleared CAB without a failed release.',
      hook: 'Impact assessment, maintenance window, stakeholder notice, multi-party sign-off. Every time.',
      lede: 'The Change Advisory Board I established at OSN was adopted organisation-wide. This is how it works.',
      caseStudy: 'release-governance',
      sections: [
        {
          title: 'Every change request carries',
          blocks: [
            {
              type: 'table',
              head: ['Item', 'Why it matters'],
              rows: [
                ['Impact assessment', 'Which users, systems and partners are affected'],
                ['Risk rating and back-out plan', 'How bad it could be, and how we undo it'],
                ['Scheduled maintenance window', 'Changes land when impact is lowest'],
                ['Stakeholder notice', 'Support, partners and leadership hear about it first'],
                ['Multi-party sign-off', 'Engineering, QA, operations and the business agree'],
              ],
            },
          ],
        },
        {
          title: 'The release path',
          blocks: [
            {
              type: 'steps',
              items: [
                { title: 'Raise the request', body: 'In ServiceNow, with the impact assessment attached.' },
                { title: 'CAB review', body: 'Approved, rejected or sent back for more information.' },
                { title: 'Readiness gates', body: 'CI/CD checks, UAT and a tested rollback.' },
                { title: 'Go / no-go', body: 'Final decision before the window opens.' },
                { title: 'Staged rollout and monitoring', body: 'Release in waves and watch the health KPIs.' },
                { title: 'Post-release review', body: 'Blameless post-mortems that feed the reusable integration playbook.' },
              ],
            },
          ],
        },
        {
          title: 'Results',
          blocks: [
            { type: 'list', items: ['200+ change requests, 96% approved', '40+ releases a year, zero failed deployments, 92% on schedule', 'Manual release coordination cut 24% with CI/CD gates and dashboards'] },
          ],
        },
      ],
    },
    {
      slug: 'governance-rhythm',
      tag: 'Governance',
      title: 'The reporting rhythm that keeps leadership ahead of problems.',
      hook: 'Weekly, monthly and quarterly, each with a different audience and a different question.',
      lede: 'Executives don’t need more updates. They need the right decision in front of them at the right time.',
      caseStudy: 'government-contract',
      sections: [
        {
          title: 'The cadence',
          blocks: [
            {
              type: 'table',
              head: ['Forum', 'Audience', 'Question it answers'],
              rows: [
                ['Weekly status report', 'Sponsors and stakeholders', 'Are we on track, and what changed?'],
                ['Weekly COO / VP steering', 'Senior leadership', 'What do you need to decide this week?'],
                ['Monthly steering committee', 'Programme board', 'Are risks, budget and scope under control?'],
                ['Quarterly business review', 'Clients and partners', 'Did we deliver the value we promised?'],
                ['War room', 'Engineering and vendors', 'How do we unblock this today?'],
              ],
            },
          ],
        },
        {
          title: 'What goes in front of leadership',
          blocks: [
            { type: 'list', items: ['Decisions needed, first', 'Milestones and the critical path', 'Top risks from the RAID log, with impact and a proposed mitigation', 'Budget against plan', 'Programme health metrics such as adoption and ROI'] },
            { type: 'text', body: ['Technical problems, like firmware delays or hardware incompatibilities, are translated into business impact on timeline, customers and revenue, so executives can decide quickly.'] },
          ],
        },
        {
          title: 'What it produced',
          blocks: [
            { type: 'list', items: ['A dependency risk escalated 6 weeks early, avoiding a 3-week launch delay', '$6M annual budget secured through business cases, with zero overrun', '100% contract renewals and 98.9% satisfaction'] },
          ],
        },
      ],
    },
  ],


  skills: {
    title: 'Skills, rated.',
    years: '13+',
    intro: 'Rated against what a senior technical project and delivery manager needs, and backed by evidence from real projects. Open any skill to see where I used it.',
    note: 'Ratings are my own assessment of the evidence on each row. Years are counted from the roles where I used the skill.',
    scale: [
      { label: 'Expert', desc: 'led it at scale, others learn it from me' },
      { label: 'Advanced', desc: 'owned it on major projects' },
      { label: 'Proficient', desc: 'used it hands-on, regularly' },
      { label: 'Working', desc: 'used it on real work' },
      { label: 'Familiar', desc: 'know it, used it lightly' },
    ],
    groups: [
      {
        name: 'Delivery and governance',
        short: 'Delivery',
        summary: 'Planning, risk, reporting, vendors and money: the core of the role.',
        items: [
          { name: 'Planning and scheduling (WBS, critical path)', level: 5, years: '13+ yrs', evidence: 'Turned a 120-page SOW into an executable plan for 35 people in 3 countries and delivered a $25M contract 3 weeks early.', link: 'government-contract' },
          { name: 'Risk and RAID management', level: 5, years: '10+ yrs', evidence: 'Caught a cross-organisation dependency 6 weeks early and escalated it with an impact analysis, avoiding a 3-week launch delay.', link: 'government-contract' },
          { name: 'Executive reporting and SteerCo', level: 5, years: '6+ yrs', evidence: 'Weekly COO/VP steering, monthly steering committees and quarterly business reviews at OSN.', link: 'government-contract' },
          { name: 'Vendor and contract management', level: 5, years: '6+ yrs', evidence: '7 vendor workstreams with final solution authority, SOWs, POs, invoices and SLA credits enforced.', link: 'android-stb-platform' },
          { name: 'Multi-country vendor and team management', level: 5, years: '10+ yrs', evidence: 'Seven vendor workstreams, a 35-person team across 3 countries, offshore teams at Etisalat, and delivery across 7 GCC markets.', link: 'government-contract' },
          { name: 'SOW management', level: 5, years: '8+ yrs', evidence: 'Enforced SOWs, POs, invoices and SLAs across 7 vendor workstreams, secured vendor credits and held a $6M budget with zero overrun.', link: 'android-stb-platform' },
          { name: 'Budget and cost control', level: 4, years: '6+ yrs', evidence: '$6M annual budget with zero overrun, run costs cut 18%, $4.2M freed. Switch TV 8% under budget.', link: 'switch-tv-platform' },
          { name: 'PMO set-up and standards', level: 4, years: '4+ yrs', evidence: 'Stage gates, RACI, charters and templates across 5 to 7 parallel projects. Mentored 3 associate PMs.', link: 'government-contract' },
          { name: 'Project recovery', level: 5, years: '10+ yrs', evidence: 'Recovered a 4-week slip, 3 of 5 weeks lost to COVID, and a 3-month regulatory delay.', link: 'switch-tv-platform' },
          { name: 'Stakeholder management and negotiation', level: 5, years: '10+ yrs', evidence: 'Won a $6M annual budget from the C-suite, led weekly COO/VP steering, and settled vendor disputes in hours by bringing the logs.', link: 'government-contract' },
          { name: 'Portfolio reporting and dashboards (Power BI)', level: 4, years: '6+ yrs', evidence: 'KPI dashboards and CI/CD gates cut manual release coordination 24% and gave leadership one view of 5 to 7 parallel projects.', link: 'release-governance' },
          { name: 'Handover to operations', level: 4, years: '8+ yrs', evidence: 'Production-readiness checks, staged rollouts and a tested rollback before every go-live, so support teams inherit a stable platform.', link: 'release-governance' },
        ],
      },
      {
        name: 'Agile and hybrid delivery',
        short: 'Agile',
        summary: 'Running teams, not just plans.',
        items: [
          { name: 'SAFe and PI planning', level: 5, years: '6+ yrs', evidence: 'PI planning across 5 teams at Etisalat cut cycle time 82% (6 weeks to 11 days). SAFe across 5 Scrum teams at OSN.', link: 'switch-tv-platform' },
          { name: 'Scrum and Kanban', level: 5, years: '10+ yrs', evidence: 'Sprint planning, refinement, reviews, retrospectives and Scrum of Scrums across engineering and vendor teams.', link: 'android-stb-platform' },
          { name: 'Waterfall and hybrid', level: 4, years: '10+ yrs', evidence: 'Fixed-scope government contract delivered with milestone plans alongside agile engineering teams.', link: 'government-contract' },
          { name: 'Coaching Scrum Masters', level: 4, years: '4+ yrs', evidence: 'Coached 3 Scrum Masters: velocity up 50% (42 to 63 points), 88% sprint predictability.', link: 'release-governance' },
          { name: 'Product ownership and backlog prioritisation', level: 4, years: '6+ yrs', evidence: 'Certified SAFe 6 POPM. WSJF ranking of 200+ user stories a quarter against value, dependencies and regulatory deadlines.', link: 'switch-tv-platform' },
        ],
      },
      {
        name: 'Release and service management',
        short: 'Release and service',
        summary: 'Keeping production stable while it changes.',
        items: [
          { name: 'Change Advisory Board', level: 5, years: '6+ yrs', evidence: '200+ change requests, 96% approved. Process adopted organisation-wide.', link: 'release-governance' },
          { name: 'Release management', level: 5, years: '6+ yrs', evidence: '40+ releases a year across mobile, web and firmware with zero failed deployments.', link: 'release-governance' },
          { name: 'Major incident management', level: 5, years: '8+ yrs', evidence: 'CDN outage for 800K users restored in 20 minutes. 680K-user migration rolled back in 2 hours.', link: 'release-governance' },
          { name: 'ITIL service desk (ServiceNow, Jira)', level: 4, years: '6+ yrs', evidence: 'Triaged incidents against SLA queues, support tickets cut 40%.', link: 'release-governance' },
          { name: 'Observability (Datadog, Conviva, CleverTap)', level: 4, years: '4+ yrs', evidence: 'Incident detection cut from 90 minutes to 2, incidents down 42%.', link: 'release-governance' },
        ],
      },
      {
        name: 'AI, ML and agentic AI',
        short: 'AI and ML',
        highlight: 'AI experience',
        summary: 'Using AI to run delivery, and delivering AI products to production.',
        items: [
          { name: 'AI-assisted delivery (Claude Code)', level: 5, years: '2+ yrs', evidence: 'Built my own AI Program Manager tool with Claude Code and drove the whole OSN portfolio of 5 to 7 parallel projects from it.', link: 'government-contract' },
          { name: 'AI in discovery and documentation', level: 5, years: '2+ yrs', evidence: 'Claude Code drafts charters, risk registers, acceptance criteria and test cases, and the team reviews every line before it becomes a baseline.', link: 'government-contract' },
          { name: 'AI-assisted testing and QA agents', level: 4, years: '2+ yrs', evidence: 'An ADB-based set-top box automation tool whose agents check subtitle and audio tracks, plus relevance testing that held a release two weeks.', link: 'ai-products-delivery' },
          { name: 'AI in release and operations', level: 4, years: '2+ yrs', evidence: 'Claude Code reads logs and queries data during incidents, alongside Datadog, Conviva, CleverTap and Firebase. Detection fell from 90 minutes to 2.', link: 'release-governance' },
          { name: 'Delivering AI products to production', level: 4, years: '4+ yrs', evidence: 'Google Recommendation AI on STB and companion app (32% retention uplift) and the AI-enabled CMS migration.', link: 'android-stb-platform' },
          { name: 'Agentic AI tools', level: 4, years: '2+ yrs', evidence: 'An ADB-based set-top box automation tool whose agents check subtitle and audio tracks, and an agentic OCR crawler.' },
          { name: 'ML in production', level: 3, years: '5+ yrs', evidence: 'ML personalisation from pilot to production in 8 months at Etisalat. ML fraud models in banking (89% accuracy).' },
          { name: 'LLM and RAG applications', level: 3, years: '2+ yrs', evidence: 'KB Studio, an agentic RAG assistant on Supabase and pgvector, built with Claude Code.' },
        ],
      },
      {
        name: 'Technical platforms',
        short: 'Platforms',
        summary: 'Enough depth to challenge vendors and architects with evidence.',
        items: [
          { name: 'Cloud (AWS, Azure, GCP) and Kubernetes', level: 4, years: '6+ yrs', evidence: 'Governed AWS and Kubernetes infrastructure for 50+ microservices. Led the Azure hybrid-cloud strategy that cut infrastructure costs 25%.', link: 'switch-tv-platform' },
          { name: 'Microservices architecture', level: 5, years: '6+ yrs', evidence: 'Approved and governed the microservices architecture on AWS and Kubernetes for Switch TV.', link: 'switch-tv-platform' },
          { name: 'AWS to Azure migration', level: 4, years: '4+ yrs', evidence: 'Planned and governed moving project workloads from AWS to Azure. The Azure hybrid-cloud strategy cut infrastructure costs 25%.', link: 'switch-tv-platform' },
          { name: 'Data migration', level: 5, years: '8+ yrs', evidence: 'Skywards (5.8M members) with zero downtime, and a zero-downtime blue-green CMS migration.', link: 'skywards-migration' },
          { name: 'APIs and integration', level: 4, years: '10+ yrs', evidence: 'API gateway for 20+ airline integrations (5K requests a second). B2B2C telco integrations for Vodafone Qatar, Omantel and du.', link: 'skywards-migration' },
          { name: 'Multi-tenant SaaS delivery', level: 4, years: '4+ yrs', evidence: 'Delivered a white-label telco platform to $12M+ ARR and cut partner onboarding from 9 months to 3 months.', link: 'government-contract' },
          { name: 'Android TV and STB platforms', level: 5, years: '4+ yrs', evidence: 'Debugged devices over ADB and shipped 7 platform versions to 700K+ devices.', link: 'android-stb-platform' },
          { name: 'Java and SQL', level: 5, years: '5+ yrs', evidence: 'Started as a Java developer. SQL optimisation cut latency 93% (30 seconds to 2).' },
          { name: 'Mobile apps (Android and iOS)', level: 5, years: '8+ yrs', evidence: 'Delivered mobile apps on Android and iOS: 40+ releases a year across mobile, web and firmware with zero failed deployments.', link: 'release-governance' },
          { name: 'Subscription lifecycle management', level: 5, years: '6+ yrs', evidence: 'Integrated BSS subscription, billing and customer management with OSS provisioning, cutting order processing time 60%, with carrier billing in 4 markets.', link: 'subscription-lifecycle' },
          { name: 'Android STB delivery for B2B2C and B2C', level: 5, years: '4+ yrs', evidence: 'One Android STB platform for three telco partners and OSN’s own customers: 700K+ devices, 7 GCC markets, partner onboarding down to 3 months.', link: 'telco-stb-b2b2c-b2c' },
        ],
      },
      {
        name: 'Compliance and certification',
        short: 'Compliance',
        summary: 'Regulated delivery without missed dates.',
        items: [
          { name: 'Device and platform certification', level: 5, years: '4+ yrs', evidence: 'Google GMS/CTS, Amazon, TDRA, TRA Qatar and TRA Oman: 6+ cycles, zero failures.', link: 'android-stb-platform' },
          { name: 'GDPR and UAE PDPL', level: 4, years: '6+ yrs', evidence: '6 regulatory approvals 3 weeks ahead of deadline at OSN, and zero compliance violations for 2.1M users at Etisalat.' },
          { name: 'Audits across markets', level: 4, years: '6+ yrs', evidence: 'Legal, compliance and external audits across 11 markets without missing a committed date.', link: 'switch-tv-platform' },
          { name: 'PCI-DSS, HIPAA and FINRA', level: 3, years: '5+ yrs', evidence: 'PCI-DSS payment gateway, HIPAA claims platform for 5M+ members, FINRA banking applications.' },
          { name: 'SOC 2 readiness and ISO 27001', level: 3, years: '4+ yrs', evidence: 'Drove SOC 2 readiness through annual penetration testing and security audits.' },
        ],
      },
    ],
  },

  quotes: [
    // Add 2–3 short quotes from a sponsor, a client and an engineering lead: { text, who, title }
  ],

  stack: [
    { group: 'Planning and governance', items: ['Project charters', 'WBS', 'Critical path', 'RACI', 'Stage gates', 'RAID', 'SOWs', 'PMO set-up'] },
    { group: 'Agile and hybrid', items: ['SAFe PI planning', 'Scrum', 'Kanban', 'Waterfall', 'WSJF', 'Definition of Done', 'Velocity and burn-down'] },
    { group: 'Release and service', items: ['ITIL', 'Change Advisory Board', 'UAT', 'Go / no-go', 'Major incident command', 'SLAs'] },
    { group: 'Tools', items: ['Jira', 'Confluence', 'ServiceNow', 'MS Project', 'Smartsheet', 'Azure DevOps', 'Power BI', 'ERP'] },
    { group: 'Leadership', items: ['Stakeholder management', 'SOW management', 'Executive reporting', 'Vendor negotiation', 'Business cases', 'Mentoring', 'Handover to operations'] },
    { group: 'Platforms', items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Microservices', 'BSS / OSS', 'Evergent', 'ICC CRM'] },
    { group: 'Observability', items: ['Datadog', 'Conviva', 'CleverTap', 'Firebase', 'Grafana', 'Prometheus'] },
    { group: 'Compliance', items: ['GDPR', 'UAE PDPL', 'PCI-DSS', 'HIPAA', 'FINRA', 'TDRA / TRA', 'VAPT'] },
    { group: 'AI in delivery', items: ['Claude Code', 'AI Program Manager tool', 'AI-assisted documentation'] },
  ],

  backgroundKicker: '13+ years · 5 companies',
  backgroundIntro: 'From Java developer to running delivery for platforms used by millions.',
  timeline: [
    {
      when: 'Jul 2022 – present',
      org: 'OSN (Orbit Showtime Network)',
      role: 'Senior Technical Software Delivery Manager',
      body: 'Delivery owner for 7 products: the Android STB platform for telco B2B2C and B2C customers, MyOSN and the consumer apps, subscription lifecycle integrations, and an in-house AI CMS and recommendation engine. 7 vendor workstreams across multiple countries, a $6M budget, 40+ releases a year with zero failed deployments, Project of the Year 2025.',
    },
    {
      when: 'Feb 2020 – Jul 2022',
      org: 'Etisalat (e&)',
      role: 'Technical Project Manager, Switch TV',
      body: '35-person team and 3 vendor teams. 8 quarterly milestones on time and 8% under budget, 650K paid subscribers, $38M year-one revenue.',
    },
    {
      when: 'Jun 2018 – Jan 2020',
      org: 'Emirates Airlines',
      role: 'Senior Technical Consultant',
      body: 'Skywards migration for 5.8M members with zero downtime, and AS Connect for 85,000+ daily passengers at 99.7% availability.',
    },
    {
      when: 'Feb 2013 – Jun 2018',
      org: 'Sun Life Financial · EY · 3Pillar Global',
      role: 'Associate Technical Lead',
      body: 'Healthcare claims for 5M+ members ($2.5B a year) at a 99.5% SLA, plus FINRA banking and PCI-DSS payment platforms.',
    },
  ],
  certs: ['PMP', 'SAFe 6 POPM', 'IBM AI Product Manager', 'AWS AI Bedrock Specialization', 'Oracle Certified Java Programmer', 'MCA, GGSIP University'],

  education: ['Master of Computer Applications (MCA), GGSIP University', 'Bachelor of Computer Applications (BCA), GGSIP University'],

  cta: {
    title: 'Have a programme that has to land?',
    body: 'I’m open to AI Delivery Manager and Forward Deployed AI Product Manager roles in the UAE and beyond.',
  },
};

// Case studies are shown in this order (AI and flagship work first). Codes follow the order.
const workOrder = ['ai-products-delivery', 'government-contract', 'telco-stb-b2b2c-b2c', 'android-stb-platform', 'subscription-lifecycle', 'myosn-app-delivery', 'release-governance', 'switch-tv-platform', 'skywards-migration'];
content.work.sort((a, b) => workOrder.indexOf(a.slug) - workOrder.indexOf(b.slug));
content.work.forEach((w, i) => { w.code = `P/${String(i + 1).padStart(2, '0')}`; });

export default content;
