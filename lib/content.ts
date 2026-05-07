import { ROUTES, WHATSAPP_URL, MAILTO } from './routes'

export const NAV = {
  wordmark: 'FRST',
  links: [
    { label: 'Home', href: ROUTES.home },
    { label: 'Services', href: ROUTES.services },
    { label: 'Lab', href: ROUTES.lab, accent: true },
    { label: 'Case Studies', href: ROUTES.caseStudies },
    { label: 'About', href: ROUTES.about },
    { label: 'Contact', href: ROUTES.contact },
  ],
}

export const FOOTER = {
  wordmark: 'FRST',
  tagline: 'Strategy before AI.',
  nav: NAV.links,
  whatsapp: WHATSAPP_URL,
  email: MAILTO,
  locations: 'Available globally.',
  copyright: '© 2026 FRST. All rights reserved.',
}

export const HOME = {
  hero: {
    headline: 'What does your\norganisation become?',
    subhead: 'The decision your competitors are already making.',
    body: 'The strategic question every senior leader is awake at night with. We help you answer it before the next board cycle.',
    ctaPrimary: { label: 'See the work', href: ROUTES.caseStudies },
    ctaSecondary: { label: 'Start the conversation', href: WHATSAPP_URL },
  },
  shift: {
    eyebrow: 'THE 36-MONTH WINDOW',
    headline: 'The 36-month window\nis open.',
    paragraphs: [
      'Most sectors will be unrecognisable in three years. Not because of technology. Because the leaders who decided early will have set the terms everyone else works inside.',
      'The organisations we work with do not wait for the case study. They commission the strategy, train the people, and ship the system. In that order.',
      'We are not here to introduce you to AI. We are here to help you decide what your organisation becomes because of it.',
    ],
    tiles: [
      { number: '01', label: 'What we believe', href: `${ROUTES.about}#principles` },
      { number: '02', label: 'How we work', href: ROUTES.services },
      { number: '03', label: 'Who we work with', href: ROUTES.caseStudies },
    ],
  },
  services: {
    eyebrow: 'WHAT WE DO',
    headline: 'Three ways in.',
    items: [
      {
        number: '01',
        title: 'Foresight & AI Strategy.',
        description: 'Map where your industry is going. Decide what AI you need before you spend.',
        href: `${ROUTES.services}#foresight`,
      },
      {
        number: '02',
        title: 'Capability Training.',
        description: 'Equip your leadership, managers, and specialists to lead AI adoption from within.',
        href: `${ROUTES.services}#training`,
      },
      {
        number: '03',
        title: 'AI Solutions.',
        description: 'Custom agents and automations built to your exact workflow, after the strategy is set.',
        href: `${ROUTES.services}#solutions`,
      },
    ],
  },
  lab: {
    eyebrow: 'THE INTERNAL LAB',
    headline: 'We build what we deliver.',
    subhead: 'Most consultancies stop at the deck. We ship the system.',
    items: [
      {
        name: 'SARAH',
        description: 'Strategic AI Research & Advisory Hub. Our internal intelligence layer for sector foresight and client briefing.',
      },
      {
        name: 'JANE',
        description: 'Junior AI Navigator for Education. A learning-companion agent piloted inside Riphah International University.',
      },
      {
        name: 'ZOYA',
        description: 'AI-assisted facilitation guide. Runs pre-session diagnostics and real-time support for our training programmes.',
      },
      {
        name: 'THE STACK',
        description: 'The internal toolchain: prompt libraries, evaluation frameworks, deployment templates. What we use ourselves.',
      },
    ],
    cta: { label: 'See the Lab', href: ROUTES.lab },
  },
  engagements: {
    eyebrow: 'SELECTED ENGAGEMENTS',
    headline: 'Decisions made.\nSystems shipped.',
    items: [
      {
        category: 'UNIVERSITY 2025',
        client: 'Riphah International University',
        result: 'PKR 100M committed.',
        subtitle: 'After two days in a room.',
        description:
          'Senior leadership aligned on AI direction. Chancellor signed PKR 100M budget allocation. Centre of Excellence and 7-campus cascade now in motion.',
        href: ROUTES.riphah,
        statNumber: 'PKR 100M',
        image: '/riphah_Uni01.jpg',
      },
      {
        category: 'INGO 2025',
        client: 'IOM Pakistan',
        result: '100% recommendation.',
        subtitle: 'From 40+ civil society leaders.',
        description:
          '4.5/5 rating across cohorts. Three internal trainers cascaded onward. AI tools used live with participants own real work.',
        href: ROUTES.iom,
        statNumber: '100%',
        image: '/IOM-training.jpg',
      },
      {
        category: 'BANKING 2026',
        client: 'Mobilink Microfinance Bank',
        result: 'Phase 2 signed.',
        subtitle: 'From senior offsite to organisation-wide programme.',
        description:
          '30 participants across 6 departments. Inter-departmental tension resolved. 45-day digital programme signed. Adoption dashboard live.',
        href: ROUTES.mobilink,
        statNumber: 'Phase 2',
        image: '/mobilinkBank01.jpeg',
      },
      {
        category: 'BANKING 2026',
        client: 'Mobilink Microfinance Bank',
        result: 'Design thinking sprint.',
        subtitle: 'Building the capability, not just the output.',
        description:
          'Cross-functional teams ran structured problem-framing sprints. Customer journey mapped. Internal facilitators trained to run future cycles independently.',
        href: '/case-studies/mobilink-design-thinking-workshop',
        statNumber: 'Sprint',
        image: '/designThinkingGloba.jpeg',
        placeholder: true,
      },
    ],
    trustedBy: 'ALSO TRUSTED BY · UNICEF · WHO · WORLD BANK · IOM · OGDCL · JAZZ',
  },
  insightBand: {
    quote: 'AI doesn\'t fail.\nBehaviour does.',
    body: '19 years of behavioural change. 700+ delivered projects. UNICEF, WHO, World Bank, IOM. We bring that practice to the AI decade.',
    cta: { label: 'Read the manifesto', href: ROUTES.about },
  },
  notForUs: {
    eyebrow: 'A NOTE ON FIT',
    headline: 'Three reasons we will\nturn you away.',
    reasons: [
      'You want a vendor to handle AI so you do not have to think about it. We are not that.',
      'You need a deck for the board before the strategy exists. We will not write one.',
      'You are looking for the cheapest way to say you have an AI strategy. That is not what we sell.',
    ],
  },
  closingBand: {
    quote: 'Ready to decide?',
    body: 'We take on a small number of engagements each quarter. If the window is open for your organisation, now is the time.',
    ctaPrimary: { label: 'Start the conversation', href: WHATSAPP_URL },
    ctaSecondary: { label: 'raheel@thinkfrst.com', href: MAILTO },
  },
}

export const SERVICES = {
  hero: {
    eyebrow: 'OUR APPROACH',
    headline: 'Strategy first. Then AI.',
    subhead: 'Three services. One sequence. Each one earns the next.',
  },
  foresight: {
    number: '01',
    id: 'foresight',
    title: 'Foresight & AI Strategy.',
    phase1: {
      title: 'Phase 1: Future Foresight',
      subtitle: 'Day 1 + Day 2',
      day1: {
        label: 'Day 1: Expand the horizon',
        bullets: [
          'Megatrend mapping across technology, regulation, and capital flows',
          'Four Futures scenario planning for your specific sector',
          'Three Horizons framework applied to your portfolio',
          'Competitive landscape: AI-native entrants and incumbents',
          'Leadership alignment on the 36-month opportunity window',
        ],
      },
      day2: {
        label: 'Day 2: Lock the direction',
        bullets: [
          'Three layers of AI: automation, augmentation, and autonomous agents',
          'Effort-impact mapping across your current operations',
          '90-day pilot priorities ranked and assigned',
          'Internal sponsor identified and accountabilities set',
          'Strategic AI direction signed before the room clears',
        ],
      },
    },
    phase2: {
      title: 'Phase 2: System Audit',
      blocks: [
        {
          label: 'Audit',
          bullets: [
            'Current process inventory across all major functions',
            'Data infrastructure and quality assessment',
            'Existing tool stack: what is live, what is idle',
            'Workforce readiness by cohort and role',
            'Governance and risk exposure mapping',
          ],
        },
        {
          label: 'Readiness',
          bullets: [
            'AI readiness score across five dimensions',
            'Priority use-case shortlist with effort and value ratings',
            'Dependency and blocker analysis per use case',
            'Vendor and build-versus-buy recommendation',
            'Baseline metrics for adoption tracking',
          ],
        },
        {
          label: 'Roadmap',
          bullets: [
            '12-month implementation roadmap with quarterly milestones',
            'Resource and budget guidance per initiative',
            'Internal capability gaps and hiring or upskilling plan',
            'Governance structure for ongoing AI oversight',
            'Handoff package to internal sponsor and leadership',
          ],
        },
      ],
    },
    outcome:
      'Strategic AI direction signed by leadership. Phase 2 audit scope defined. Internal sponsor named.',
  },
  training: {
    number: '02',
    id: 'training',
    title: 'AI Trainings + Digital Programme.',
    workshop: {
      title: 'Workshop. Day 1.',
      sessions: [
        { time: '09:00', label: 'AI Landscape + Aha Moment' },
        { time: '10:30', label: 'AI for Fun (Icebreaker)' },
        { time: '11:30', label: 'Prompt Science + PACE Drills' },
        { time: '13:30', label: 'Applied AI Practice (Guided)' },
        { time: '15:00', label: 'Governance + Safety' },
        { time: '16:00', label: 'AI Memory Building + Tools' },
      ],
    },
    programme: {
      title: '35-Day Digital Programme.',
      weeks: [
        {
          week: 'Week 1',
          label: 'Foundations',
          bullets: [
            'Core AI concepts without jargon',
            'Personal AI audit: where you already use it',
            'Tool orientation: ChatGPT, Claude, Gemini',
            'Prompt fundamentals and first live outputs',
            'Peer sharing and benchmark setting',
          ],
        },
        {
          week: 'Week 2',
          label: 'Apply to Your Work',
          bullets: [
            'Map your top three repeating tasks to AI workflows',
            'Build first drafts, summaries, and briefs with AI',
            'Document creation and editing practice',
            'Email and communication workflows',
            'Weekly reflection and peer review',
          ],
        },
        {
          week: 'Week 3',
          label: 'Track-Based Practice',
          bullets: [
            'Leadership track: strategic synthesis and decision briefs',
            'Manager track: reporting, delegation, and project updates',
            'Specialist track: research, analysis, and production tasks',
            'Cross-track showcase session',
            'Blocker identification and live coaching',
          ],
        },
        {
          week: 'Week 4',
          label: 'Governance & Real Work',
          bullets: [
            'AI governance policy for your team',
            'Data privacy and acceptable use frameworks',
            'Real project sprint with AI integration',
            'Quality review of AI outputs in live work',
            'Supervisor feedback loop established',
          ],
        },
        {
          week: 'Week 5',
          label: 'Cascade & Independence',
          bullets: [
            'Each participant identifies two colleagues to train',
            'Cascade session design and facilitation practice',
            'Personal AI workflow documented and shared',
            'Team AI charter signed',
            'Programme close and next-90-day commitments',
          ],
        },
      ],
    },
    cohorts: {
      title: 'Three cohort outcomes.',
      tracks: [
        {
          label: 'Leadership Fluency',
          outcomes: [
            'Prompt independently for strategic synthesis',
            'Commission AI-assisted reports and decision briefs',
            'Set governance expectations for their team',
            'Model AI behaviour in leadership communications',
            'Review AI output critically before using or sharing',
          ],
        },
        {
          label: 'Manager Fluency',
          outcomes: [
            'Run daily workflows with AI assistance',
            'Delegate AI-enhanced tasks to their team',
            'Build standard operating prompts for recurring work',
            'Track and report on team AI adoption',
            'Identify and escalate governance issues',
          ],
        },
        {
          label: 'Workforce Cascade',
          outcomes: [
            'Each manager trains two or more colleagues',
            'AI becomes embedded in team meeting rhythms',
            'Shared prompt library built and maintained',
            'Adoption metrics tracked at department level',
            'Internal AI champion identified and supported',
          ],
        },
      ],
    },
    outcome:
      'Leadership and managers prompting independently. AI applied to real work. Cascade live across cohort.',
  },
  solutions: {
    number: '03',
    id: 'solutions',
    title: 'AI Solutions.',
    agentIntro:
      "Jane sits on top of the agent stack. She is the principal's AI Chief of Staff, built for the C-suite, with a direct line to one decision maker. Sarah sits underneath Jane as the operational layer, built for the team, tracking deliverables and feeding clean updates upward. Jane decides. Sarah executes.",
    categories: [
      {
        title: 'Process Automation',
        description:
          'End-to-end workflow automation for repeating operational tasks. Reporting pipelines, document generation, approval routing, and compliance checks running without manual intervention.',
      },
      {
        title: 'Client-Facing AI Agents',
        description:
          'Conversational agents trained on your products, policies, and processes. Deployed on your channels. Handling tier-one queries at scale so your teams handle what matters.',
      },
      {
        title: 'Data Portfolio Intelligence',
        description:
          'AI that reads across your data portfolio and surfaces what your leadership needs, when they need it. Dashboards, anomaly alerts, and synthesis reports built for decision-making, not data entry.',
      },
      {
        title: 'Internal Productivity Tools',
        description:
          'Custom tools for your most friction-heavy internal workflows. Knowledge bases, meeting summaries, project trackers, and HR processes rebuilt around AI assistance.',
      },
    ],
    outcome:
      'Each solution is scoped after the audit. We do not pre-commit to a stack before we know your operations. Strategy first.',
  },
}

export const CASE_STUDIES = {
  index: {
    eyebrow: 'CASE STUDIES',
    headline: 'Work that committed.',
    subhead: 'Three engagements. Real numbers. Nothing airbrushed.',
  },
  riphah: {
    slug: 'riphah-international-university',
    hero: {
      eyebrow: 'UNIVERSITY · 2025',
      headline: 'PKR 100M committed.',
      subhead: 'Two-day Future Foresight workshop with senior leadership.',
    },
    situation: [
      'Riphah International University operates across 7 campuses in Pakistan. Leadership understood that AI was changing education and research, but had no clear direction on where to invest, what to build, and how to prepare faculty and students for an AI-native curriculum.',
      "The Vice Chancellor and senior leadership team needed a structured decision-making process, not another technology presentation. They needed to leave the room with a commitment they could act on, not a report they would file.",
    ],
    whatWeDid: [
      {
        step: '01',
        label: 'Pre-session stakeholder interviews',
        detail:
          "We interviewed key faculty heads and administrative leaders before the workshop to map existing assumptions, surface blockers, and calibrate the content to Riphah's specific context.",
      },
      {
        step: '02',
        label: 'Day 1: Future Foresight',
        detail:
          'Full-day session with senior leadership. Megatrend mapping, Four Futures scenario planning, and Three Horizons framework applied to higher education in Pakistan. By the end of Day 1, leadership had a shared picture of where the sector was going.',
      },
      {
        step: '03',
        label: 'Day 2: Strategic Lock-in',
        detail:
          "Effort-impact mapping across the university's functions. 90-day pilot priorities ranked. Internal sponsors named. By the end of Day 2, the Chancellor had committed PKR 100M to the AI transformation programme.",
      },
      {
        step: '04',
        label: 'AI Playbook delivered',
        detail:
          'A custom AI Playbook for Riphah International University, covering governance, adoption phasing, and priority use cases, delivered and presented to leadership within two weeks of the workshop.',
      },
      {
        step: '05',
        label: 'Centre of Excellence scoped',
        detail:
          'Scope, mandate, and structure for a Riphah AI Centre of Excellence defined, with faculty champions identified across campuses.',
      },
    ],
    outcome: {
      eyebrow: 'THE OUTCOME',
      numbers: [
        { value: 'PKR 100M', label: 'committed by the Chancellor' },
        { value: '7', label: 'campuses in the cascade plan' },
        { value: '2 days', label: 'from first session to signed commitment' },
      ],
      detail:
        'AI Playbook delivered. Centre of Excellence scoped. Cascade workshops across all 7 campuses now in motion.',
    },
    whatItProves:
      "The Riphah engagement proves the Foresight model. When leadership enters a room with the right framework and the right facilitators, they leave with a signed commitment, not a to-do list. The PKR 100M decision was not a surprise at the end of Day 2. It was the natural conclusion of a structured process that took leadership from uncertainty to clarity in 48 hours.",
  },
  mobilink: {
    slug: 'mobilink-microfinance-bank',
    hero: {
      eyebrow: 'BANKING · 2026',
      headline: 'Phase 2 in motion.',
      subhead: 'From senior offsite to a live organisation-wide change programme.',
    },
    situation: [
      "Mobilink Microfinance Bank is one of the region's leading digital microfinance institutions. Senior leadership knew the organisation needed to move on AI, but had no structured plan for where to start, how to sequence the investment, or how to bring six cross-functional departments with them.",
      'Running beneath the AI question was a harder structural challenge. Product, Digital Channels, Customer Experience, Compliance, IT, and Project Management were operating with process overload, unclear ownership, and fragmented workflow execution. The capacity AI was meant to free up was being consumed by coordination overhead. The strategy work and the process work had to move together.',
    ],
    whatWeDid: [
      {
        step: '01',
        label: 'Phase 1: Strategic offsite with senior leadership',
        detail:
          "Full-day offsite with the senior leadership team. AI landscape framing, scenario planning for the business, and effort-impact mapping across current operations. Leadership left with a prioritised 12-month AI agenda.",
      },
      {
        step: '02',
        label: 'Design Thinking Workshop: 30 participants, 6 departments',
        detail:
          'Two-day immersive Design Thinking workshop with cross-functional teams from Product, Digital Channels, Customer Experience, Compliance, IT, and Project Management. Teams that arrived with visible inter-departmental tension produced shared ownership maps, decision trees, and accountability frameworks by Day 2. The first time these six departments had agreed on a workable process structure.',
      },
      {
        step: '03',
        label: '45-day digital programme signed',
        detail:
          'Following the strategic alignment, a 45-day digital AI programme was scoped for two cohorts: leadership and branch managers. Content built around real Mobilink workflows, not generic AI exercises.',
      },
      {
        step: '04',
        label: 'Department-track cascade and live adoption dashboard',
        detail:
          'Department-specific cascade tracks live across the organisation. A live adoption dashboard tracking weekly AI usage by department. Leadership reviews real adoption numbers, not survey estimates, at every leadership meeting.',
      },
    ],
    outcome: {
      eyebrow: 'THE OUTCOME',
      numbers: [
        { value: '30', label: 'participants across 6 departments' },
        { value: '45-day', label: 'digital programme signed' },
        { value: 'Phase 2', label: 'in motion' },
      ],
      detail:
        'Two-day Design Thinking workshop with 30 cross-functional participants from 6 departments. Inter-departmental alignment achieved. 45-day digital programme signed. Adoption dashboard live.',
    },
    whatItProves:
      'The Mobilink engagement proves that AI adoption requires two things to hold together: a strategic direction at the top and the organisational infrastructure to execute it. The Design Thinking workshop broke inter-departmental deadlock that no management meeting had resolved. 30 people from 6 departments left having co-authored the process structure they now follow. The digital programme built the capability. The adoption dashboard made it visible. Phase 2 is in motion because Phase 1 built the conditions for it to be.',
  },
  iom: {
    slug: 'iom-pakistan',
    hero: {
      eyebrow: 'INGO · 2025',
      headline: '100% recommendation.',
      subhead: 'Three-day AI capability training for 40+ civil society leaders.',
    },
    situation: [
      'IOM Pakistan needed to build practical AI capability across a cohort of 40+ civil society and programme leaders. The challenge was not awareness: participants already knew AI existed. The challenge was applied fluency: getting people from knowing AI is useful to actually using it in their work.',
      'The audience spanned a wide range of technical confidence levels. The training had to work for a senior programme director and a field coordinator in the same room.',
    ],
    whatWeDid: [
      {
        step: '01',
        label: 'Pre-training needs assessment',
        detail:
          'Individual baseline assessments for all participants before the training began. Content calibrated to the actual starting points of the cohort, not a generic curriculum.',
      },
      {
        step: '02',
        label: 'Three-day applied training',
        detail:
          "ChatGPT, Claude, and Gamma used live throughout the three days. Each session required participants to work on their own actual tasks, not practice exercises. Custom handouts built overnight to incorporate the previous day's learning.",
      },
      {
        step: '03',
        label: 'Internal trainer identification and preparation',
        detail:
          'Three participants identified as internal trainers during the programme. Separate coaching sessions delivered. Train-the-trainer materials prepared for cascade delivery.',
      },
      {
        step: '04',
        label: 'Post-training cascade design',
        detail:
          'Each of the three internal trainers received a complete session design package for delivering the training to their own teams. The cascade programme was running within 30 days of the main training.',
      },
    ],
    outcome: {
      eyebrow: 'THE OUTCOME',
      numbers: [
        { value: '4.5/5', label: 'rating across cohorts' },
        { value: '100%', label: 'recommendation rate' },
        { value: '3', label: 'internal trainers cascading onward' },
      ],
      detail:
        'Three-day training delivered across 40+ participants. Four-point-five out of five rating. 100% recommendation rate. Three internal trainers now cascading independently.',
    },
    whatItProves:
      "The IOM engagement proves the adoption model. Applied training, with real work, real tools, and real outputs, produces real adoption. The 100% recommendation rate did not come from a polished presentation. It came from participants leaving the room having actually done something new with AI, something they could do again the next day. The three internal trainers are evidence that adoption does not stop when we leave.",
  },
}

export const ABOUT = {
  hero: {
    headline: 'Two halves of\none studio.',
    subhead: 'A consulting practice. An engineering lab. One team.',
  },
  frame: [
    'FRST is built on a simple structural argument: the organisations that will win the next decade are those that decide what they are becoming and then build the systems that make it real. Strategy without engineering is a deck. Engineering without strategy is waste.',
    'We are two founders. One runs the consulting practice: foresight workshops, capability programmes, and senior-leader advisory. The other runs the internal lab: agent systems, automation pipelines, and production-grade tools we use ourselves before we deliver them to clients.',
    'That is not a typical structure for a consultancy. It is intentional. The practice informs the lab. The lab proves the practice. Our clients do not get a recommendation. They get a committed partner who has already shipped what they are proposing.',
  ],
  founders: [
    {
      initials: 'RW',
      name: 'Raheel Waqar',
      role: 'CEO · CONSULTING PRACTICE',
      bio: 'Raheel leads the consulting side of FRST. His work is in the room where the decision gets made: two-day AI strategy workshops with chancellors and country directors, foresight briefings for senior leadership, capability programmes that cascade from C-suite to cohort. He co-led the Riphah International University engagement that committed PKR 100M in a single session. Before FRST, two decades designing multi-stakeholder change programmes for UNICEF, WHO, and the World Bank. His view: most AI projects fail because the leader in the room never fully decided.',
      image: '/raheel-waqar.jpg',
    },
    {
      initials: 'UZ',
      name: 'Usman Zahid',
      role: 'COO · AI LAB & ENGINEERING',
      bio: 'Usman runs the lab. He builds what FRST delivers. SARAH, JANE, and ZOYA are not concept slides -- they are systems in production, running on real client data, already tested on real facilitation days. He brings 19 years of certified behavioural design practice across IOM, FAO, UNFPA, and World Bank programmes, now applied to how AI agents should actually behave inside institutions. His view: a consultant who cannot ship what they propose is just a copywriter with a day rate.',
      image: '/usman-zahid.jpg',
    },
  ],
  principles: [
    {
      number: '01',
      headline: 'Strategy before AI.',
      body: 'Most organisations buy tools and ask what they are for. We work the other way. Decision first. System second.',
    },
    {
      number: '02',
      headline: 'Behaviour change is the job.',
      body: 'Adoption fails because people protect their existing workflows. Technology without behaviour change is expensive theatre.',
    },
    {
      number: '03',
      headline: 'We build what we deliver.',
      body: 'The lab is not a side project. Every agent and system we propose to clients has already run inside our own practice.',
    },
    {
      number: '04',
      headline: 'We stay until it sticks.',
      body: 'The workshop is the beginning. We embed through the 90-day adoption window. Full IP transfer on exit.',
    },
  ],
  closingQuote: "AI doesn\'t fail. Behaviour does.",
}

export const CONTACT = {
  hero: {
    eyebrow: 'CONTACT',
    headline: 'Start the conversation.',
    subhead: 'We respond personally. Usually within a working day.',
  },
  panel: {
    whatsapp: {
      number: '+92 300 555 0835',
      href: 'https://wa.me/923005550835',
    },
    email: {
      address: 'raheel@thinkfrst.com',
      href: MAILTO,
    },
    locations: 'Available globally.',
  },
  note: 'The fastest way to reach us is WhatsApp. We read every message. Tell us your situation in two or three lines and we will come back with thinking, not a calendar link.',
}
