// ─────────────────────────────────────────────────────────────────────────────
// Mohit Singh · Technical Project & Delivery Manager portfolio.
// Every figure comes from Mohit's résumés (Project Manager, Systems Delivery, IT Service Delivery,
// OSN Sr Tech Product & Delivery Manager). See CONFIRM.md for the few that differ between résumés.
// ─────────────────────────────────────────────────────────────────────────────

const seq = (actors, steps, outcome) => ({ actors, steps, outcome });

export default {
  draft: false,

  theme: { accent: '#0071e3', pale: '#e8f1fc', paleInk: '#0058b0' },

  seo: {
    title: 'Mohit Singh · Technical Project & Delivery Manager',
    description:
      'Senior technical project and delivery manager in Dubai. $25M government contract delivered 3 weeks early, 40+ releases a year with zero failed deployments, $6M budget with zero overrun.',
    keywords: ["Senior Technical Delivery Manager Dubai", "Technical Project Manager Dubai", "Senior Technical Project Manager UAE", "IT delivery manager", "release management", "vendor management", "SAFe", "PMP", "PMO", "Change Advisory Board", "major incident management", "telecom delivery manager", "government programme delivery"],
    faq: [
      { q: "Who is Mohit Singh?", a: "Mohit Singh is a senior technical project and delivery manager based in Dubai, UAE, with 13+ years delivering enterprise platforms for telecom operators, government clients, airlines and banks. He is PMP and SAFe 6 POPM certified." },
      { q: "What has Mohit Singh delivered as a technical delivery manager?", a: "He delivered a $25M government contract 3 weeks early with a 9.6 / 10 client score across 8 quarterly milestones, ran 40+ production releases a year with zero failed deployments, and owned a $6M annual budget with zero overrun while cutting run costs 18%." },
      { q: "How does Mohit Singh manage vendors and release risk?", a: "He governs 7 vendor workstreams with final technical solution authority, enforces SOWs and SLAs including vendor credits, and runs a Change Advisory Board that approved 96% of 200+ change requests. Every release has production-readiness checks, staged rollout and a tested rollback." },
      { q: "Which certifications does Mohit Singh hold?", a: "PMP, SAFe 6 Product Owner / Product Manager, IBM AI Product Manager, AWS AI Bedrock Specialization and Oracle Certified Java Programmer, plus an MCA from GGSIP University." },
      { q: "Is Mohit Singh open to new roles?", a: "Yes. He is open to senior technical project and delivery manager roles in the UAE and beyond, and is willing to relocate." },
    ],
  },

  person: {
    name: 'Mohit Singh',
    initials: 'MS',
    role: 'Technical Project & Delivery Manager',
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
    headline: 'Complex platforms, <em>delivered on the date I commit to.</em>',
    sub:
      'Senior technical delivery manager with 13+ years across telecom, government, aviation and banking. I turn a 120-page statement of work into a plan a distributed team can hit, hold seven vendors to their commitments, keep production stable through 40+ releases a year, and recover the programme when something slips.',
    stats: [
      { value: '$25M', label: 'government contract delivered 3 weeks early, scored 9.6 / 10 across 8 quarterly milestones', link: 'government-contract' },
      { value: '40+', label: 'production releases a year with zero failed deployments', link: 'release-governance' },
      { value: '$6M', label: 'annual budget owned with zero overrun, run costs cut 18%', link: 'switch-tv-platform' },
    ],
  },

  snapshot: [
    { h: 'Hiring me for', p: 'Senior Technical Delivery Manager · Senior Technical Project Manager · Technical Program Manager' },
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
          'Turned a 120-page SOW into an executable plan for a 21-person team across 3 countries',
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
    'Five deliveries across media, telecom and aviation. For each one: the problem, how I ran it, and what it measured at the end.',

  work: [
    {
      slug: 'government-contract',
      code: 'P/01',
      tags: ['OSN', 'Government client', 'Fixed-scope contract'],
      title: 'A $25M government contract, 3 weeks early.',
      card:
        'A 120-page statement of work, a 21-person team across 3 countries, 8 quarterly milestones and a client who scores every one. I turned the contract into a plan and delivered it ahead of schedule.',
      lede:
        'OSN signed a $25M contract with a government client. The commitment lived in a 120-page statement of work, and the team that had to deliver it was spread across three countries. As primary partner manager, I owned the plan, the milestones and the relationship.',
      short: {
        before: 'A large contract written in legal language, a distributed team, and a client reviewing progress every quarter.',
        did: 'Broke the contract into milestones with owners and dates, tracked risk weekly, and reported to the client and leadership on a fixed rhythm.',
        why: 'Delivered 3 weeks early, scored 9.6 out of 10 by the client across 8 quarterly milestones, with 100% contract renewal.',
      },
      kpis: [
        { v: '$25M', l: 'contract value' },
        { v: '3 weeks', l: 'ahead of schedule' },
        { v: '9.6 / 10', l: 'client score, 8 quarterly milestones' },
        { v: '21', l: 'people across 3 countries' },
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
          { id: 'tm', label: 'Delivery team', sub: '21 people · 3 countries' },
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
        { title: 'Ran a fixed reporting rhythm', body: 'Weekly status reports and COO/VP steering, monthly steering committees and quarterly business reviews, each driven by the RAID log.' },
        { title: 'Caught risk early', body: 'Spotted a cross-organisation dependency risk 6 weeks out and escalated it to C-level with an impact analysis. The resources it secured avoided a 3-week launch delay.' },
        { title: 'Owned the client relationship', body: 'Acted as primary contact for the government client, so issues reached a decision-maker quickly and the client always heard the honest status.' },
      ],
      methods: ['Project charter', 'WBS', 'Critical path', 'RACI', 'RAID log', 'Stage gates', 'COO/VP SteerCo', 'Quarterly business reviews', 'MS Project', 'Jira'],
      decision:
        'I escalated a cross-organisation dependency to C-level six weeks before it would have hit, with an impact analysis attached. It secured the resources in time and avoided a 3-week launch delay.',
      decisionTable: {
        stake: 'A 120-page SOW, a 21-person team across 3 countries and a client who scored every quarterly milestone. A slip would show up in a formal review, not a quiet conversation.',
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
      source: 'Source: Mohit Singh résumés (Project Manager, Systems Delivery).',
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
        'OSN TV runs on Android set-top boxes in homes across seven GCC markets. Every version touches a chipset vendor, an OEM, firmware, the launcher, the CMS and Google certification. I owned delivery end to end, with final technical solution authority over every vendor.',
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
      source: 'Source: Mohit Singh résumés (OSN Sr Tech Product & Delivery Manager, Senior Technical Manager IT).',
      playbook: 'definition-of-done',
    },
    {
      slug: 'release-governance',
      code: 'P/03',
      tags: ['OSN', 'Release and change management', 'ITIL'],
      title: '40+ releases a year. None failed.',
      card:
        'Mobile, web and device firmware releasing to a live subscriber base. I set up the Change Advisory Board, readiness checks and monitoring that kept 40+ releases a year at zero failed deployments.',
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
        'During a CDN outage affecting 800K users, I took major incident command: coordinated engineering and vendors, kept stakeholders updated, restored service in 20 minutes with zero data loss, then documented the SLA breach so OSN recovered vendor credits.',
      decisionTable: {
        stake: 'A bad change to the app, the web player or the set-top box firmware reaches the whole subscriber base at once. Incidents took around 90 minutes to detect, by which time customers had already noticed.',
        options: [
          { t: 'Approve changes the way each team always had', why: 'No shared impact assessment, and no consistent record of who signed off what.' },
          { t: 'One Change Advisory Board for every change', why: 'Impact assessment, maintenance window, stakeholder notice and multi-party sign-off. Adopted organisation-wide.', chosen: true },
        ],
        call: 'During a CDN outage affecting 800K users, I took major incident command: coordinated engineering and vendors, kept stakeholders updated and restored service in 20 minutes with zero data loss. I then documented the SLA breach so OSN recovered vendor credits.',
        scope: 'Governance first (the CAB), then readiness checks and CI/CD gates, then tested rollback on every release, and monitoring and alerting last.',
        brought: 'Engineering, vendors and stakeholders in every CAB sign-off. The service desk, in ServiceNow and Jira, so recurring incidents became fixes.',
      },
      results: [
        '40+ releases a year with zero failed deployments, 92% on schedule',
        '200+ change requests through CAB, 96% approved',
        'Incident detection cut from 90 minutes to 2, incidents down 42%, 99.8% uptime',
        'Support tickets down 40% through self-service fixes',
        'CDN outage affecting 800K users restored in 20 minutes with zero data loss',
      ],
      source: 'Source: Mohit Singh résumés (IT Service Delivery, Project Manager, Senior Technical Manager IT).',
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
        'Switch TV was Etisalat’s streaming platform. It had to move from a monolith to microservices on AWS and Kubernetes, integrate with BSS and OSS systems, and launch commercially during COVID lockdowns, with teams in several countries.',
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
        { title: 'Recovered the COVID slip', body: 'Re-planned around a 5-week offshore delay and ran daily cross-time-zone coordination, regaining 3 weeks.' },
        { title: 'Fast, clean rollback', body: 'When a migration failed for 680K users, led a 2-hour rollback and root-cause analysis, then re-ran it with zero data loss.' },
        { title: 'Kept compliance on schedule', body: 'Coordinated legal, compliance and external audits across 11 markets without missing a committed date, with zero compliance violations for 2.1M users.' },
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
      source: 'Source: Mohit Singh résumés (Project Manager, Systems Delivery, IT Service Delivery).',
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
        call: 'I put a number on the exposure ($16M) so the business could weigh the plan properly, then classified the data and governed access before moving a single record.',
        scope: 'Risk quantified and data classified first, staged moves second, cutover last.',
        brought: 'The business, who could weigh the plan once the exposure was a number. Data owners, for classification and access governance.',
      },
      results: [
        '5.8M Skywards members migrated with zero downtime',
        '10× query performance',
        '$17M of downtime prevented on a migration carrying $16M of risk',
        'API gateway framework for 20+ airline integrations, cutting integration time from 6 months to 2 weeks',
      ],
      source: 'Source: Mohit Singh résumés (Systems Delivery, Senior Technical Manager IT, OSN STB).',
      playbook: 'definition-of-done',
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

  highlights: {
    id: 'recoveries',
    title: 'When things went wrong.',
    kicker: 'Six recoveries',
    intro: 'Every delivery manager has a plan. What matters is what happens when it breaks.',
    items: [
      { v: '4 weeks', title: 'Slip recovered, delivered on time', body: 'A lead engineer resigned mid-project. I re-planned milestones, rebalanced capacity and accelerated UAT. No partner impact.', where: 'OSN', link: 'government-contract' },
      { v: '20 min', title: 'CDN outage, 800K users', body: 'Took major incident command, coordinated engineering and vendors, restored service with zero data loss and secured vendor credits.', where: 'OSN', link: 'release-governance' },
      { v: '2 hours', title: 'Failed migration rolled back', body: 'A migration failed for 680K users. Led the rollback and root-cause analysis, then re-ran it with zero data loss.', where: 'Etisalat (e&)', link: 'switch-tv-platform' },
      { v: '3 of 5', title: 'Weeks regained during COVID', body: 'Offshore teams locked down. Re-planned and ran daily cross-time-zone coordination to win back 3 of 5 lost weeks.', where: 'Etisalat (e&)', link: 'switch-tv-platform' },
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
      { tag: 'AI', title: 'Automate the coordination.', body: 'I built my own AI Program Manager tool with Claude Code and ran the whole OSN portfolio on it.' },
    ],
  },

  playbookTitle: 'Playbooks.',
  playbookIntro: 'The working methods behind these results, written up so a team can reuse them.',

  playbooks: [
    {
      slug: 'definition-of-done',
      tag: 'Quality and readiness',
      title: 'The Definition of Done that kept 7 vendors aligned.',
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
      title: 'How 200+ changes went through CAB without a failed release.',
      hook: 'Impact assessment, maintenance window, stakeholder notice, multi-party sign-off. Every time.',
      lede: 'The Change Advisory Board I set up at OSN was adopted organisation-wide. This is how it works.',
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
          { name: 'Planning and scheduling (WBS, critical path)', level: 5, years: '13+ yrs', evidence: 'Turned a 120-page SOW into an executable plan for 21 people in 3 countries and delivered a $25M contract 3 weeks early.', link: 'government-contract' },
          { name: 'Risk and RAID management', level: 5, years: '10+ yrs', evidence: 'Caught a cross-organisation dependency 6 weeks early and escalated it with an impact analysis, avoiding a 3-week launch delay.', link: 'government-contract' },
          { name: 'Executive reporting and SteerCo', level: 5, years: '6+ yrs', evidence: 'Weekly COO/VP steering, monthly steering committees and quarterly business reviews at OSN.', link: 'government-contract' },
          { name: 'Vendor and contract management', level: 5, years: '6+ yrs', evidence: '7 vendor workstreams with final solution authority, SOWs, POs, invoices and SLA credits enforced.', link: 'android-stb-platform' },
          { name: 'SOW management', level: 5, years: '8+ yrs', evidence: 'Ran SOWs, POs, invoices and SLAs across 7 vendor workstreams, enforced vendor credits and held a $6M budget with zero overrun.', link: 'android-stb-platform' },
          { name: 'Budget and cost control', level: 4, years: '6+ yrs', evidence: '$6M annual budget with zero overrun, run costs cut 18%, $4.2M freed. Switch TV 8% under budget.', link: 'switch-tv-platform' },
          { name: 'PMO set-up and standards', level: 4, years: '4+ yrs', evidence: 'Stage gates, RACI, charters and templates across 5 to 7 parallel projects. Mentored 3 associate PMs.', link: 'government-contract' },
          { name: 'Project recovery', level: 5, years: '10+ yrs', evidence: 'Recovered a 4-week slip, 3 of 5 weeks lost to COVID, and a 3-month regulatory delay.', link: 'switch-tv-platform' },
          { name: 'Stakeholder management and negotiation', level: 5, years: '10+ yrs', evidence: 'Won a $6M annual budget from the C-suite, ran weekly COO/VP steering, and settled vendor disputes in hours by bringing the logs.', link: 'government-contract' },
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
          { name: 'AI-assisted delivery (Claude Code)', level: 5, years: '2+ yrs', evidence: 'Built my own AI Program Manager tool with Claude Code and ran the whole OSN portfolio of 5 to 7 parallel projects on it.', link: 'government-contract' },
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
          { name: 'Multi-tenant SaaS delivery', level: 4, years: '4+ yrs', evidence: 'Delivered a white-label telco platform to $12M+ ARR and cut partner onboarding from 6 months to 3 weeks.', link: 'government-contract' },
          { name: 'Android TV and STB platforms', level: 5, years: '4+ yrs', evidence: 'Debugged devices over ADB and shipped 7 platform versions to 700K+ devices.', link: 'android-stb-platform' },
          { name: 'Java and SQL', level: 5, years: '5+ yrs', evidence: 'Started as a Java developer. SQL optimisation cut latency 93% (30 seconds to 2).' },
          { name: 'Mobile apps (Android and iOS)', level: 5, years: '8+ yrs', evidence: 'Delivered mobile apps on Android and iOS: 40+ releases a year across mobile, web and firmware with zero failed deployments.', link: 'release-governance' },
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
          { name: 'SOC 2 readiness and ISO 27001', level: 3, years: '4+ yrs', evidence: 'Supported SOC 2 readiness through annual penetration testing and security audits.' },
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
      body: '7 products, 5 to 7 parallel projects, 7 vendor workstreams and a $6M budget. A $25M government contract 3 weeks early, 40+ releases a year with zero failed deployments, Project of the Year 2025.',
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

  cta: {
    title: 'Have a programme that has to land?',
    body: 'I’m open to senior technical project and delivery manager roles in the UAE and beyond.',
  },
};
