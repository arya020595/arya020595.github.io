/* =====================================================================
   SITE CONTENT — edit here. Rendering code lives in js/main.js.
   showPlaceholders: true shows unset links and unpublished articles as "pending".
   false (launch setting) hides them. The Writing section appears once an article has a url.
   ===================================================================== */
const SITE = {
  showPlaceholders: false,
  links: {
    email: "aryarifqipratama@gmail.com",
    github: "https://github.com/arya020595", // confirm this is the profile you want public
    linkedin: "https://www.linkedin.com/in/arya-rifqi-pratama/",
    resume: "Arya_Rifqi_Pratama_CV.pdf", // file in the repo root, next to index.html
  },

  metrics: [
    {
      count: 700,
      suffix: "+",
      label: "Daily pharmacy orders supported",
      context: "Alodokter e-pharmacy, across multiple cities",
    },
    {
      count: 90,
      suffix: "%",
      unit: "fewer",
      label: "Order failures after reliability work",
      context: "Three failure modes fixed, Alodokter",
    },
    {
      text: "30 → 3",
      unit: "min",
      label: "Release time, manual to automated",
      context: "CI/CD with quality gates and rollback, ST Advisory",
    },
    {
      count: 13,
      suffix: "+",
      label: "Projects and initiatives led or supported",
      context: "ST Advisory, for government and private-sector clients",
    },
    {
      text: "11 of 11",
      label: "Completed projects on the agreed timeline",
      context: "ST Advisory, Oct 2025 – Sep 2026",
    },
    {
      text: "4 of 5",
      label: "Mentored developers who reached project ownership",
      context: "Across Malaysia, Brunei and Indonesia",
    },
  ],

  // Three highlighted systems, right after the metrics. link is an anchor on this page.
  featured: [
    {
      img: "fins_admin_approval",
      title: "BruFINS",
      role: "Backend lead",
      text: "National fisheries system for the Department of Fisheries, Brunei. Officers approve on desktop, fishing companies file trips from a mobile app that works offline.",
      result: "In production on target, September 2026",
      stack: "Rails 8 API, PostgreSQL, Vue 3 PWA",
      link: "#case-d",
      linkLabel: "Read the case study",
    },
    {
      img: "ih_approvals",
      title: "Intent Harvest",
      role: "Main developer",
      text: "Runs a palm oil plantation from field work order to payslip: approvals, workers, inventory, production and payroll.",
      result: "6,180 work orders completed in production",
      stack: "Rails 8, PostgreSQL, Hotwire",
      link: "#case-e",
      linkLabel: "Read the case study",
    },
    {
      img: "ca_checkin",
      title: "CariAcara",
      role: "Founder, solo build",
      text: "Event discovery and ticketing for Indonesia: online payment, e-tickets, QR check-in and an organizer dashboard.",
      result: "Live since April 2026, 3,500+ automated tests",
      stack: "Rails 8, PostgreSQL, Hotwire, Faspay",
      link: "#proj-cariacara",
      linkLabel: "See the project",
      url: "https://cariacara.id/",
      urlLabel: "Visit cariacara.id",
    },
  ],

  workflow: [
    {
      title: "Requirement",
      text: "Clarify the business need with the project manager or client before anything is designed: what problem, for whom, and what counts as done.",
    },
    {
      title: "Technical Analysis",
      ta: true,
      text: "A dedicated Markdown document per module, written before any code and kept in the repository. An AI coding agent helps draft and refine it, diagrams make it easy to follow, and the author presents it to the developers before anything is broken into tasks.",
    },
    {
      title: "Team discussion",
      text: "The team reviews the analysis together and its feedback goes back into the document before implementation, so the quality of a design no longer depends on one person's judgement, including mine.",
    },
    {
      title: "Task breakdown",
      text: "The approved design is split into tasks small enough to estimate, assign and review, and added to the development plan.",
    },
    {
      title: "Estimation",
      text: "Every task gets a man-day estimate. Estimates feed the capacity plan, so commitments to clients rest on data rather than optimism.",
    },
    {
      title: "Development",
      text: "Work follows the project's architecture conventions (service objects, interactors, query objects, policies) inside a Docker environment that matches production.",
    },
    {
      title: "Code review",
      text: "Five checkpoints before release: automated checks, AI-assisted review, peer review, technical lead review, and a developer demo. Review comments explain the why, so review doubles as teaching.",
    },
    {
      title: "Testing",
      text: "CI runs style, security and dependency audits alongside the test suite on every change: RuboCop, Brakeman, Bundler Audit and automated tests.",
    },
    {
      title: "Deployment",
      text: "GitHub Actions ships the release in about three minutes. A health check confirms the new version; if it fails, the previous version is restored automatically and the team is notified in Slack.",
    },
    {
      title: "Monitoring",
      text: "Sentry tracks production errors and request performance at p50 and p95, and a shared container dashboard lets the team check service health without server access. Monitoring has already surfaced a slow database query that was then fixed.",
    },
  ],
  taArtifacts: [
    ["ERD", "Data model and relationships"],
    ["System architecture", "Components, boundaries, integrations"],
    ["Business flow", "The process as users experience it"],
    ["Sequence diagram", "Who calls what, in which order"],
    ["Draft logic", "Core rules and state transitions"],
    ["Related files", "Where the change lands in the codebase"],
    ["Libraries and dependencies", "What we reuse and what we add"],
    ["Risks and edge cases", "What could break and how we handle it"],
  ],
  taWhy: [
    "Better estimates",
    "Fewer assumptions",
    "Less back-and-forth",
    "Less rework",
    "Cleaner architecture",
    "Less technical debt",
    "Shared understanding",
  ],

  capacity: {
    window: 8,
    scale: 12,
    devs: [
      { id: "A", name: "Developer A" },
      { id: "B", name: "Developer B" },
      { id: "C", name: "Developer C" },
    ],
    tasks: [
      { id: "t1", title: "Approval workflow API", md: 4, priority: "High", status: "In progress" },
      { id: "t2", title: "Report export", md: 3, priority: "Medium", status: "To do" },
      { id: "t3", title: "Roles and permissions screens", md: 3, priority: "High", status: "In progress" },
      { id: "t4", title: "Notification emails", md: 2, priority: "Low", status: "To do" },
      { id: "t5", title: "Audit trail", md: 3, priority: "Medium", status: "In progress" },
      { id: "t6", title: "Dashboard polish", md: 2, priority: "Low", status: "To do" },
      { id: "t7", title: "Search filters", md: 2, priority: "Medium", status: "To do" },
      {
        id: "new",
        title: "Bulk import from spreadsheet",
        md: 5,
        priority: "High",
        status: "New request",
        isNew: true,
      },
    ],
    base: { t1: "A", t2: "A", t3: "B", t4: "B", t5: "C", t6: "C", t7: "C" },
    scenarios: [
      {
        id: "base",
        label: "Current plan",
        assign: {},
        defer: [],
        verdict:
          "The plan fits. Every developer finishes before the client deadline, with a little room to spare.",
      },
      {
        id: "silent",
        label: "Give it to the usual person",
        assign: { new: "A" },
        defer: [],
        verdict:
          "The request goes to whoever knows the module. Developer A now has 12 man-days of work in an 8-day window: the deadline slips, or the gap gets closed with overtime nobody planned.",
      },
      {
        id: "rebalance",
        label: "Rebalance by capacity",
        assign: { new: "B" },
        defer: [],
        verdict:
          "The task goes to whoever has the most room. Better, but Developer B is still over. Capacity alone can't absorb this; the plan needs a scope conversation.",
      },
      {
        id: "negotiate",
        label: "Rebalance and renegotiate scope",
        assign: { new: "B" },
        defer: ["t4"],
        verdict:
          "One low-priority item moves to the next cycle, agreed with the project manager and client. All high-priority work ships and everyone finishes by the deadline.",
      },
    ],
  },

  // Optional per project: url + urlLabel adds a link under the title, and guideUrl + guideLabel adds a second one.
  projects: [
    {
      id: "proj-cariacara",
      title: "CariAcara",
      short: "Event discovery and ticketing platform. Founder.",
      meta: "Event discovery and ticketing platform. Founder and Director. Started July 2025, live since April 2026.",
      url: "https://cariacara.id/",
      urlLabel: "Visit cariacara.id",
      guideUrl: "https://cariacara.id/organizer-guide",
      guideLabel: "Open the organizer guide (Indonesian)",
      problem:
        "People in Indonesia need one place to find events, and small organizers need a simple way to sell tickets and manage attendees.",
      did: "Designed, built and launched the platform: event discovery with map and calendar views, online ticket sales, e-tickets, QR check-in and an organizer dashboard. Integrated the Faspay payment gateway and resolved a firewall conflict that was blocking its webhooks.",
      outcome:
        "Live since April 2026, with 3,500+ automated tests, a staging environment, one-step rollback and error monitoring. The build pipeline scans each container image for known vulnerabilities and signs it before deployment.",
      stack: "Ruby on Rails 8, PostgreSQL, Hotwire, Solid Queue, Docker, Cloudflare, GitHub Actions, Sentry",
      shots: [
        { img: "ca_home", caption: "Home page: event search with type, price and date filters." },
        { img: "ca_event", caption: "Event page: schedule, venue, countdown and sharing." },
        { img: "ca_ticket", caption: "E-ticket with a QR code to show at the door. Demo data." },
        { img: "ca_checkin", caption: "Check-in: scan or type a ticket number, with live attendance. Demo data." },
        { img: "ca_orders", caption: "Organizer orders: payment status, search and CSV export. Demo data." },
        { img: "ca_earnings", caption: "Organizer earnings: sales, platform fee and net revenue per event. Demo data." },
        { img: "ca_calendar", caption: "Calendar view: events per day across the month." },
        { img: "ca_map", caption: "Map view: events by location." },
        { img: "ca_mobile", caption: "Mobile view with bottom navigation." },
      ],
    },
    {
      title: "ST Insight Hub, client BI portal",
      short: "One secure portal for client BI dashboards. Solo build.",
      meta: "Advisory analytics. Owner, solo build. January – April 2026.",
      problem:
        "Clients needed access to business intelligence dashboards without exposing internal infrastructure.",
      did: "Designed, built and shipped the portal end to end.",
      outcome:
        "Delivered on its target date and in production, giving all of the firm's clients access through one secure portal.",
      stack: "Ruby on Rails, PostgreSQL, Docker, GitHub Actions",
      shots: [
        {
          img: "hub_dashboards",
          caption: "BI dashboards grouped by client project.",
        },
        {
          img: "hub_projects",
          caption: "Project management: each project belongs to a client company.",
        },
        {
          img: "hub_home",
          caption: "Overview with recent activity from the audit log.",
        },
      ],
    },
    {
      title: "Semporna Jetty Resorts",
      short: "Guest manifests and waste reporting for resorts in Sabah.",
      meta: "Resort registration and guest manifests, Semporna, Sabah. ST Advisory, team project. August 2026 – present.",
      problem:
        "Resorts around Semporna need one place to file guest and boat manifests and report their waste, and the authorities need to see it across every resort.",
      did: "Built the waste management module, the admin portal with its internal roles, and the master data screens. Moved manifest PDF generation into background jobs and set up staging and production deployment.",
      stack: "Ruby on Rails 7, PostgreSQL, Hotwire, Tailwind CSS, Docker, GitHub Actions",
      shots: [
        {
          img: "sjr_waste",
          caption: "Waste dashboard: monthly totals and composition by type, for all resorts or one.",
        },
        {
          img: "sjr_manifest",
          caption: "Manifest dashboard: forms filed, guests and status by month.",
        },
        {
          img: "sjr_bi",
          caption: "Embedded BI dashboard for activity, waste and manifest reporting.",
        },
      ],
    },
    {
      title: "AIMS",
      short: "Brunei's agriculture information system. Contributor.",
      meta: "Agriculture Information Management System, Department of Agriculture and Agrifood, Brunei. ST Advisory, contributor. April 2026 – present.",
      problem:
        "The department manages crops, livestock, agrifood and biosecurity data in one large system that many developers work on.",
      did: "Contributed BruneiID registration and resubmission flows, fixes from a security scan, biosecurity export improvements, and the staging deployment pipeline.",
      stack: "Next.js, GraphQL, Prisma, MySQL, Redis, Docker, GitHub Actions",
      shots: [
        {
          img: "aims_overall",
          caption: "Overall production dashboard: entry point to farmer, company and labour reports.",
        },
        {
          img: "aims_ruminant",
          caption: "Ruminant dashboard: production, stock and retail value reports.",
        },
        {
          img: "aims_production",
          caption: "Livestock production records with month filter and Excel export. Test record.",
        },
      ],
    },
    {
      title: "LKM-SEP",
      short: "Cocoa price and census data for the Malaysian Cocoa Board.",
      meta: "Economic data system for the Malaysian Cocoa Board. ST Advisory, team project. March – August 2026.",
      problem:
        "The board tracks cocoa prices, trade data, and estate and smallholder censuses, and its daily price records have to reach another database on schedule.",
      did: "Worked on the scheduled price sync to SQL Server, including the fix that stops duplicate rows, plus database seeding, a health check, and staging deployment with CI/CD.",
      stack: "Next.js, GraphQL, MongoDB, Redis, SQL Server, PM2, GitHub Actions",
      shots: [
        {
          img: "lkm_dashboard",
          caption: "Dashboard index: domestic prices, futures, ICCO prices and trade data.",
        },
        {
          img: "lkm_centres",
          caption: "Master data: cooperative centres. Local seed data.",
        },
      ],
    },
    {
      title: "RuTEC, rural tourism platform",
      short: "Quotations, bookings and receipts for rural tourism operators in Sabah.",
      meta: "Booking platform for rural tourism operators in Sabah. ST Advisory, main backend contributor. December 2025 – August 2026.",
      url: "https://rutec.my/user-guide",
      urlLabel: "Open the user guide",
      problem:
        "Rural tourism operators and associations need to manage quotations, bookings and receipts for activities and accommodation in one system.",
      did: "Worked on the backend: built role and permission management, hardened login checks, made PDF generation reliable in Docker, and added a health endpoint, a CI migration check and a separate staging deployment.",
      stack: "Node.js, Express, Sequelize, MySQL, Docker, GitHub Actions",
      shots: [
        {
          img: "rutec_dashboard",
          caption: "Operator dashboard: revenue, receipts and tourists for the day. Demo data.",
        },
        {
          img: "rutec_quotation_detail",
          caption: "Quotation that turns into a booking or a receipt. Demo data.",
        },
        {
          img: "rutec_booking_list",
          caption: "Bookings by type and payment status. Demo data.",
        },
        {
          img: "rutec_booking_calendar",
          caption: "Booking calendar: deposit and paid dates. Demo data.",
        },
        {
          img: "rutec_receipt",
          caption: "Payment receipt with a QR code for the customer. Demo data.",
        },
        {
          img: "rutec_users",
          caption: "User management: each staff account has a role. Demo data.",
        },
      ],
    },
    {
      title: "National digital identity integration",
      short: "National digital ID login for a public sector platform. Technical lead.",
      meta: "Public sector. Technical lead, with a developer I mentored as owner. June 2026.",
      problem:
        "An existing platform had to integrate with a national digital identity service as a prerequisite for continued use.",
      did: "Set the technical approach and reviewed delivery while the developer owned the project day to day.",
      outcome: "Delivered within the agreed timeline and running in production.",
    },
    {
      title: "Multi-tenant SaaS for field service and events",
      short: "Job tracking, events and memberships in one tenant dashboard.",
      meta: "Virtual Spirit (NinjaSuite). Ruby on Rails developer. 2024–2025.",
      problem: "Businesses needed to run maintenance jobs, events and memberships from one tenant dashboard.",
      did: "Built and maintained a maintenance job manager with job-progress tracking, staff assignment and a mobile view for field staff to clock in and resolve jobs, plus an event and membership platform with a tenant dashboard and a PWA for attendees.",
      outcome:
        "Event module rebuilt in two months and used by 4 organizations; job monitoring platform used by 2 client companies. Both ran in production at the same time, with backend, frontend, testing and deployment handled end to end.",
      stack: "Ruby on Rails, PostgreSQL, Stimulus",
      shots: [
        {
          img: "ns_jobs_admin",
          caption: "Service job manager: jobs by status, schedule and team. Client names redacted.",
        },
        {
          img: "ns_jobs_mobile",
          caption: "Field staff view: active jobs with today, new and overdue filters.",
        },
        { img: "ns_job_detail", caption: "Job details: clock in, time on job, and mark as resolved." },
        { img: "ns_events_admin", caption: "Event manager: events by status with ticket availability." },
        { img: "ns_events_pwa", caption: "Attendee PWA: event discovery with filters and pricing." },
      ],
    },
    {
      title: "AloRumahSakit",
      short: "Web application hospitals use to manage bookings made through Alodokter.",
      meta: "Alodokter. Full stack engineer. Around 2019.",
      problem: "Hospitals needed a faster way to handle bookings for their doctors and services.",
      did: "Worked on the booking management application, with a Polymer 3 frontend and a Ruby on Rails and MongoDB backend.",
      stack: "Ruby on Rails, MongoDB, Polymer 3",
      shots: [
        { img: "alorumahsakit_login", caption: "Sign-in page. The rest of the application is for hospital staff only." },
      ],
    },
    {
      title: "Jasamarga Gempol Pasuruan",
      short: "Company website for the operator of the Gempol–Pasuruan toll road.",
      meta: "PT Jasamarga Gempol Pasuruan. Freelance web developer. 2018.",
      url: "https://jmgempas.co.id/",
      urlLabel: "Visit the site",
      problem: "The toll road operator needed one public site for its company profile, toll road information and news.",
      did: "Built the site on WordPress: company profile, technical data, construction progress, news, gallery and document library.",
      stack: "WordPress, PHP, MySQL",
      shots: [
        { img: "jasamarga_home", caption: "Home page." },
        { img: "jasamarga_features", caption: "Reasons to use the toll road." },
        { img: "jasamarga_progress", caption: "Construction progress by section and contractor." },
      ],
    },
    {
      title: "Event Unair",
      short: "Campus event management and ticketing platform.",
      meta: "Universitas Airlangga. Full stack engineer. 2018–2019.",
      problem:
        "Events held across the university needed one platform for registration, ticket sales, participant management and reporting.",
      did: "Built the web-based event management and ticketing platform, including event discovery with search, sort and filters.",
      stack: "CodeIgniter, MySQL, Bootstrap, jQuery",
      shots: [
        {
          img: "unair_events",
          caption: "Event Unair: recent, trending and upcoming events with sort and filters.",
        },
        {
          img: "unair_search",
          caption: "Event Unair: search by category, location, organizer or event name.",
        },
      ],
    },
    {
      title: "SMAN 1 Gedangan Library",
      short: "Library system for a public high school: online catalogue, borrowing and returns.",
      meta: "SMA Negeri 1 Gedangan, Sidoarjo. Internship while studying at Universitas Airlangga. 2018.",
      url: "https://perpustakaan.sman1gedangan.sch.id/",
      urlLabel: "Visit the site",
      problem: "The school library needed to automate borrowing and returns, and let students search the collection online.",
      did: "Built the library system on SLiMS, an open-source library platform. The library still uses it: the catalogue shows which books are on loan and when they are due.",
      stack: "SLiMS, PHP, MySQL",
      shots: [
        { img: "library_home", caption: "Catalogue search and recent books." },
        { img: "library_detail", caption: "Book details with loan status and due date." },
        { img: "library_search", caption: "Search results." },
      ],
    },
  ],

  caseShots: {
    caseE: [
      {
        img: "ih_approvals",
        caption:
          "Approval queue: completed field work waits here before it counts toward pay.",
      },
      {
        img: "ih_pay",
        caption:
          "Monthly pay calculations, built from approved work orders. Amounts redacted.",
      },
      {
        img: "ih_production",
        caption:
          "Daily production by block and mill, with CSV and PDF export. Mill and tonnage details redacted.",
      },
      {
        img: "ih_inventory",
        caption:
          "Inventory: tools and spare parts by category and unit.",
      },
      {
        img: "ih_roles",
        caption:
          "Roles from field clerk to top management, each with its own permissions.",
      },
    ],
    caseDadmin: [
      {
        img: "fins_admin_approval",
        caption:
          "Officer console: company registrations waiting for approval. Company details redacted.",
      },
      {
        img: "fins_admin_species",
        caption:
          "Officer console: the species dictionary behind every catch report.",
      },
    ],
    caseD: [
      {
        img: "fins_mobile_portout",
        caption:
          "Company app: requesting port-out, with vessel, crew and expense sections. Seed data.",
      },
      {
        img: "fins_mobile_roles",
        caption:
          "Company app: owners manage their own staff's roles and access. Seed data.",
      },
      {
        img: "fins_mobile_manifest",
        caption:
          "Company app: an officer's amendment request arrives with its reason, and the company resubmits. Seed data.",
      },
      {
        img: "fins_mobile_dashboard",
        caption:
          "Company app: trip, gear and zone data prepared for offline use before going to sea. Seed data.",
      },
    ],
    caseA: [
      {
        img: "ep_backoffice",
        caption:
          "Back office: product dashboard with drug and OTC stock across warehouses, plus bulk upload and download.",
      },
      {
        img: "ep_shop_mobile",
        caption: "Alodokter Shop on mobile: product browsing and prescription upload.",
      },
    ],
  },

  toolbox: [
    { group: "Backend", items: ["Ruby", "Ruby on Rails"] },
    { group: "Frontend", items: ["Hotwire (Turbo, Stimulus)", "Vue.js", "Quasar", "Bootstrap"] },
    { group: "Data", items: ["PostgreSQL", "MongoDB", "Elasticsearch", "Redis", "IndexedDB"] },
    {
      group: "Architecture",
      items: [
        "SOLID",
        "Service objects",
        "Interactors",
        "Query objects",
        "Form objects",
        "RBAC with Pundit",
        "State machines (AASM)",
      ],
    },
    {
      group: "DevOps",
      items: [
        "Docker",
        "GitHub Actions",
        "CI/CD",
        "Nginx",
        "Linux",
        "SSL/TLS",
        "Cloudflare",
        "Portainer",
        "Google Cloud Platform",
      ],
    },
    {
      group: "Quality and reliability",
      items: ["Minitest", "RuboCop", "Brakeman", "Bundler Audit", "Sentry", "GitHub Copilot code review"],
    },
    {
      group: "Leadership",
      items: [
        "Technical Analysis",
        "System design",
        "Estimation",
        "Resource planning",
        "Code review",
        "Mentoring",
        "Documentation",
        "RCA and postmortems",
      ],
    },
  ],

  writing: [
    {
      n: 1,
      title: "Don't just give the solution, transfer the knowledge",
      summary:
        "Why every answer I give a developer comes with the reasoning, the trade-offs and the pattern to reuse.",
      url: null,
    },
    {
      n: 2,
      title: "Don't start coding before Technical Analysis",
      summary:
        "What a structured Technical Analysis catches before it turns into rework, and what goes into one.",
      url: null,
    },
    {
      n: 3,
      title: "A new task should change the plan, not overload the team",
      summary: "Using man-day estimates and capacity data to have the scope conversation early.",
      url: null,
    },
  ],

  experience: [
    {
      company: "ST Advisory (ST Datablu Sdn. Bhd.)",
      role: "External consultant: Full Stack Developer, acting as Technical Lead",
      when: "Oct 2025 – Present",
      loc: "Kuala Lumpur, working remotely from Surabaya with teams in Malaysia and Brunei",
      bullets: [
        "Led end-to-end delivery (requirement, design, development, monitoring) across 13+ projects and initiatives for government and private-sector clients; all 11 completed projects delivered within their agreed timelines.",
        "Replaced manual releases with GitHub Actions CI/CD, quality gates, health checks and automatic rollback: release time from ~30 to ~3 minutes, recovery under 5 minutes.",
        "Hands-on backend lead on BruFINS, the national fisheries system of the Department of Fisheries, Brunei Darussalam, while mentoring 5 developers across three countries; 4 reached project ownership.",
        "Run task planning, estimation and resource allocation, with timeline tracking and daily syncs to catch bottlenecks and redistribute workload early.",
        "Introduced Technical Analysis before coding, five-stage code review and 200+ shared engineering documents, and cut developer environment setup from days to about 5 minutes.",
        "Wrote the formal performance reviews that management used for bonus and employment decisions.",
      ],
      stack:
        "Ruby on Rails 8, PostgreSQL, Stimulus, Vue.js, Quasar, Bootstrap, IndexedDB, Docker, GitHub Actions, Sentry",
    },
    {
      company: "CariAcara",
      role: "Founder and Director",
      when: "Jul 2025 – Present",
      loc: "Surabaya",
      bullets: [
        "Planned, designed and built an event discovery and ticketing platform, live since April 2026, with map and calendar views, online ticket sales, e-tickets, QR check-in and an organizer dashboard.",
        "Integrated the Faspay payment gateway and resolved a firewall conflict that was blocking its webhooks.",
        "Run the full stack in production, with 3,500+ automated tests, security scans, signed container images, staging and rollback.",
      ],
      stack: "Ruby on Rails 8, PostgreSQL, Hotwire, Solid Queue, Docker, Cloudflare, Sentry",
    },
    {
      company: "Virtual Spirit",
      role: "Ruby on Rails Developer",
      when: "Aug 2024 – Oct 2025",
      loc: "Kuala Selangor",
      bullets: [
        "Rebuilt the event management module in two months: ticketing, attendance tracking and notifications, used by 4 organizations.",
        "Built and maintained a SaaS job monitoring platform used by 2 client companies, covering job tracking and staff assignment.",
        "Delivered 2 production platforms at the same time, end to end, while keeping response time to issues under 5 minutes.",
      ],
      stack: "Ruby on Rails, PostgreSQL, Stimulus",
    },
    {
      company: "Alodokter",
      role: "Full Stack Engineer, then Full Stack Team Lead from 2022 (team of 5)",
      when: "Apr 2019 – Aug 2024",
      loc: "Jakarta",
      bullets: [
        "Joined the e-pharmacy in its early stage and integrated pharmacy partners (stock, fulfilment) and courier partners, enabling sub-30-minute medication delivery and 700+ orders a day across multiple cities.",
        "Built the back office for orders, warehouses, partners, products, prices and categories, and worked on AloRumahSakit, the booking management app for hospitals.",
        "Cut order failures by 90% by fixing three failure modes: stock inconsistency with partners, heavy work in the checkout path, and duplicate order creation.",
        "From 2022, led a team of 5 as the bridge between Business, Product and Scrum: scope and timeline negotiation, sprint planning, task breakdown and mentoring, while staying hands-on.",
        "Wrote technical and business-flow documentation: onboarding 25% faster, recurring support tickets down 60%, across 60+ production releases.",
      ],
      stack: "Ruby on Rails, Elasticsearch, Redis, MongoDB, Polymer, Google Cloud Platform",
    },
    {
      company: "Universitas Airlangga",
      role: "Full Stack Engineer",
      when: "Apr 2018 – Feb 2019",
      loc: "Surabaya",
      bullets: [
        "Built Event Unair, a web-based event management and ticketing platform for student events across the university.",
      ],
      stack: "CodeIgniter, MySQL, Bootstrap, jQuery",
    },
  ],

  // What I'm looking for (Contact section). Rows with an empty value stay hidden.
  lookingFor: [
    { label: "Open to", value: "Senior Rails Engineer, Technical Lead. Also open to Engineering Manager" },
    {
      label: "Work setup",
      value: "Remote from Surabaya (UTC+7), experienced leading a team across Malaysia, Brunei and Indonesia",
    },
    { label: "Engagement", value: "" }, // e.g. "Full-time or long-term contract"
    { label: "Languages", value: "Indonesian (native), English (working proficiency, used daily with teams in Malaysia and Brunei)" },
  ],

  // Education. The section stays hidden if this list is empty.
  education: [
    {
      degree: "Bachelor's degree (S1) in Information and Library Science",
      school: "Universitas Airlangga, Surabaya",
      years: "2014 – 2018",
    },
    {
      degree: "Diploma (D1) in Information Systems",
      school: "Institut Teknologi Sepuluh Nopember (ITS), Surabaya",
      years: "Aug 2013 – Aug 2014",
    },
  ],
};

/* Screenshots in images/ (WebP, sanitized). Keys are referenced by SITE.projects[].shots and data-img attributes. */
const IMG = {
  plan_sheet: { w: 842, h: 390, src: "images/plan-sheet.webp" },
  ep_backoffice: { w: 534, h: 394, src: "images/ep-backoffice.webp" },
  ep_shop_desktop: { w: 1026, h: 868, src: "images/ep-shop-desktop.webp" },
  ep_shop_mobile: { w: 251, h: 407, src: "images/ep-shop-mobile.webp" },
  ns_events_admin: { w: 777, h: 346, src: "images/ns-events-admin.webp" },
  ns_events_pwa: { w: 413, h: 382, src: "images/ns-events-pwa.webp" },
  ns_job_detail: { w: 187, h: 360, src: "images/ns-job-detail.webp" },
  ns_jobs_admin: { w: 777, h: 339, src: "images/ns-jobs-admin.webp" },
  ns_jobs_mobile: { w: 233, h: 360, src: "images/ns-jobs-mobile.webp" },
  portrait: { w: 281, h: 347, src: "images/portrait.webp" },
  fins_admin_manifests: { w: 1366, h: 599, src: "images/fins-admin-manifests.webp" },
  fins_mobile_manifest: { w: 283, h: 605, src: "images/fins-mobile-manifest.webp" },
  fins_mobile_dashboard: { w: 283, h: 660, src: "images/fins-mobile-dashboard.webp" },
  ih_dashboard: { w: 1366, h: 768, src: "images/ih-dashboard.webp" },
  ih_approvals: { w: 1366, h: 768, src: "images/ih-approvals.webp" },
  ih_pay: { w: 1366, h: 768, src: "images/ih-pay.webp" },
  ih_production: { w: 1366, h: 768, src: "images/ih-production.webp" },
  ih_inventory: { w: 1366, h: 768, src: "images/ih-inventory.webp" },
  ih_roles: { w: 1366, h: 768, src: "images/ih-roles.webp" },
  fins_admin_approval: { w: 1366, h: 768, src: "images/fins-admin-approval.webp" },
  fins_admin_species: { w: 1366, h: 768, src: "images/fins-admin-species.webp" },
  fins_mobile_portout: { w: 560, h: 1212, src: "images/fins-mobile-portout.webp" },
  fins_mobile_roles: { w: 560, h: 1212, src: "images/fins-mobile-roles.webp" },
  hub_dashboards: { w: 1366, h: 768, src: "images/hub-dashboards.webp" },
  hub_projects: { w: 1366, h: 768, src: "images/hub-projects.webp" },
  hub_home: { w: 1366, h: 768, src: "images/hub-home.webp" },
  sjr_waste: { w: 1366, h: 768, src: "images/sjr-waste.webp" },
  sjr_manifest: { w: 1366, h: 768, src: "images/sjr-manifest.webp" },
  sjr_bi: { w: 1366, h: 768, src: "images/sjr-bi.webp" },
  aims_overall: { w: 1366, h: 768, src: "images/aims-overall.webp" },
  aims_ruminant: { w: 1366, h: 768, src: "images/aims-ruminant.webp" },
  aims_production: { w: 1366, h: 768, src: "images/aims-production.webp" },
  lkm_dashboard: { w: 1366, h: 860, src: "images/lkm-dashboard.webp" },
  lkm_centres: { w: 1366, h: 860, src: "images/lkm-centres.webp" },
  rutec_dashboard: { w: 1280, h: 800, src: "images/rutec-dashboard.webp" },
  rutec_quotation_detail: { w: 1280, h: 800, src: "images/rutec-quotation-detail.webp" },
  rutec_booking_list: { w: 1280, h: 800, src: "images/rutec-booking-list.webp" },
  rutec_booking_calendar: { w: 1280, h: 800, src: "images/rutec-booking-calendar.webp" },
  rutec_receipt: { w: 1280, h: 800, src: "images/rutec-receipt.webp" },
  rutec_users: { w: 1280, h: 800, src: "images/rutec-users.webp" },
  ca_home: { w: 1366, h: 768, src: "images/ca-home.webp" },
  ca_event: { w: 1366, h: 600, src: "images/ca-event.webp" },
  ca_ticket: { w: 720, h: 1440, src: "images/ca-ticket.webp" },
  ca_checkin: { w: 1590, h: 894, src: "images/ca-checkin.webp" },
  ca_orders: { w: 1366, h: 768, src: "images/ca-orders.webp" },
  ca_earnings: { w: 1366, h: 768, src: "images/ca-earnings.webp" },
  ca_calendar: { w: 1366, h: 768, src: "images/ca-calendar.webp" },
  ca_map: { w: 1366, h: 768, src: "images/ca-map.webp" },
  ca_mobile: { w: 560, h: 1212, src: "images/ca-mobile.webp" },
  unair_events: { w: 572, h: 394, src: "images/unair-events.webp" },
  unair_search: { w: 487, h: 360, src: "images/unair-search.webp" },
  jasamarga_home: { w: 1366, h: 854, src: "images/jasamarga-home.webp" },
  jasamarga_features: { w: 1366, h: 854, src: "images/jasamarga-features.webp" },
  jasamarga_progress: { w: 1366, h: 854, src: "images/jasamarga-progress.webp" },
  library_home: { w: 1366, h: 854, src: "images/library-home.webp" },
  library_search: { w: 1366, h: 854, src: "images/library-search.webp" },
  library_detail: { w: 1366, h: 854, src: "images/library-detail.webp" },
  alorumahsakit_login: { w: 1366, h: 854, src: "images/alorumahsakit-login.webp" },
};
