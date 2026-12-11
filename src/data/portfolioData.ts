export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: "Healthcare & Web Platforms" | "Commercial & Event Platforms" | "Civic & Community Platforms" | "Fintech & Web Systems" | "Full-Stack & Geolocation" | "Campus & Enterprise Systems" | "Systems & Utilities";
  featured: boolean;
  status: "Live on Vercel" | "Hackathon Solution" | "University Platform" | "Active";
  metrics: { label: string; value: string }[];
  overview: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  badge?: string;
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  type: "Work Experience & Attachment" | "Academic & Research";
  highlights: string[];
  technologies: string[];
  metrics: string[];
}

export interface EducationEntry {
  period: string;
  qualification: string;
  institution: string;
  details: string;
  highlights?: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface Reference {
  name: string;
  role: string;
  department: string;
  institution: string;
  phone: string;
  email: string;
}

export interface AwardEntry {
  title: string;
  event: string;
  location: string;
  date: string;
  project: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Eugene Maposa",
    title: "Computer Science Graduate & Software Developer",
    subheading: "B.Sc. (Hons) in Computer Science (Upper Second Class, 2.1) from NUST • Software Developer & Lab Technician at NUST IBD Software Development Centre • 2x 2026 1st-Place Innovation Award Winner.",
    summary: "Computer Science graduate from the National University of Science and Technology (Upper Second Class, 2.1) with practical experience as a Software Developer and Lab Technician at the NUST IBD Software Development Centre. Skilled in building full-stack web applications, supporting laboratory and ICT users, and resolving hardware and software faults. Winner of two first-place innovation awards in 2026 for the ZIMSCORE platform. Reliable, disciplined and committed to continuous learning.",
    dob: "25 June 2000 (26 years)",
    nationality: "Zimbabwean",
    address: "9148 Nkulumane 12, Bulawayo, Zimbabwe",
    location: "9148 Nkulumane 12, Bulawayo, Zimbabwe",
    status: "Available Immediately • Software Engineering & Developer Roles",
    languages: ["English", "Shona", "Ndebele"],
    interests: "Software innovation, technology entrepreneurship, reading about emerging technologies, and mentoring fellow students",
    education: {
      degree: "B.Sc. Honours Degree in Computer Science",
      institution: "National University of Science and Technology (NUST)",
      grade: "Upper Second Division (2.1)",
      credits: "496 Academic Credits",
      period: "2022 — 2026",
      awardDate: "17 September 2026 (Graduation ceremony 17 November 2026)",
      studentNo: "N02216673W",
      certificateNo: "H0087726",
      focus: "Software Engineering, Web Development, Database Systems, Design and Analysis of Algorithms, Artificial Intelligence"
    },
    metrics: [
      { label: "Degree Division", value: "2.1 Honours" },
      { label: "NUST Credits", value: "496 Earned" },
      { label: "2026 Awards", value: "2x 1st Place" },
      { label: "A-Level CompSci", value: "Grade A" }
    ],
    socials: {
      github: "https://github.com/maposaeugene16",
      githubSecondary: "https://github.com/Eugene-maposa",
      githubAccounts: ["maposaeugene16", "Eugene-maposa"],
      linkedin: "https://linkedin.com/in/eugene-maposa",
      email: "maposa.eugene16@gmail.com",
      secondaryEmail: "mapseujers@gmail.com",
      phones: ["+263 775 126 513", "+263 713 641 507"],
      address: "9148 Nkulumane 12, Bulawayo, Zimbabwe",
      pgpKeyId: "0x7E9A3F1C8B4D2E05",
      cvPdfUrl: "/Eugene%20Maposa%20Application%20Pack.pdf",
      whatsappUrl: "https://wa.me/263775126513?text=Hello%20Eugene%2C%20I%20reviewed%20your%20portfolio%20and%20CV%20and%20would%20like%20to%20connect.",
      smsUrl: "sms:+263775126513"
    }
  },

  technicalCompetencies: [
    {
      name: "Programming & Software Engineering",
      description: "Core programming languages, algorithmic foundations, and version control.",
      skills: [
        { name: "JavaScript, Python, Java & PHP", context: "Multi-language application development across web, backend, and enterprise systems" },
        { name: "VB, SQL, HTML & CSS", context: "Structured query design, desktop/academic systems, and responsive UI markup" },
        { name: "Data Structures & Algorithms", context: "Design and analysis of algorithms, graph theory, time/space bounds" },
        { name: "Systems Analysis, Design & Git", context: "Requirements engineering, architectural modeling, and Git version control" }
      ]
    },
    {
      name: "Web & Database Systems",
      description: "Full-stack web architecture, REST APIs, and enterprise data management.",
      skills: [
        { name: "Node.js, Express & REST APIs", context: "Certified backend development; API routing, middleware, and server logic" },
        { name: "Responsive Front-End Design", context: "Next.js 14, React, SvelteKit, TypeScript, and Tailwind CSS interfaces" },
        { name: "Database Design & SQL", context: "Relational modeling, SQL queries, normalization, and integrity constraints" },
        { name: "Enterprise Data Management", context: "Storage management, data integrity, and transactional workflows" }
      ]
    },
    {
      name: "Technical Support & AI Foundations",
      description: "Laboratory systems engineering, AI certification, and security principles.",
      skills: [
        { name: "Software & Hardware Fault Diagnosis", context: "Software installation/configuration, hardware troubleshooting, and lab user support" },
        { name: "Artificial Intelligence (Cisco Certified)", context: "Modern AI fundamentals, LLM prompting, chatbots, and tool-augmented workflows" },
        { name: "Cybersecurity & Auditing", context: "Information security principles, authentication, RBAC, and confidentiality" },
        { name: "Presentation, Pitching & Teamwork", context: "2x 1st-place hackathon/pitch awards, prototypes, and cross-functional collaboration" }
      ]
    }
  ],

  experience: [
    {
      company: "IBD Software Development Centre (Technovation Centre), NUST",
      role: "Software Developer & Lab Technician",
      location: "Bulawayo, Zimbabwe",
      period: "2025 — Present",
      type: "Work Experience & Attachment",
      highlights: [
        "Designed, developed and maintained web applications for Centre and university projects.",
        "Provided day-to-day technical support to students, staff and innovators using the laboratory.",
        "Installed, configured and updated software; diagnosed and resolved hardware and software faults.",
        "Worked with the IBD innovation team on prototypes and project demonstrations.",
        "Maintained laboratory equipment and kept accurate technical records."
      ],
      technologies: ["JavaScript", "Python", "PHP", "Node.js", "Express", "SQL", "Git", "Hardware/Software Diagnostics"],
      metrics: ["2025 — Present", "NUST IBD Software Dev Centre", "Prototypes & Lab Support"]
    }
  ] as Experience[],

  awards: [
    {
      title: "1st Place — SME Business Indaba 2026 Hackathon",
      event: "SME Business Indaba 2026 Hackathon",
      location: "NUST, Bulawayo",
      date: "March 2026",
      project: "ZIMSCORE"
    },
    {
      title: "1st Place — COYE National Pitch Deck Challenge 2026",
      event: "Confederation of Youth Entrepreneurs National Pitch Deck Challenge (Bulawayo Provincial Qualifiers)",
      location: "Lupane State University",
      date: "25 May 2026",
      project: "ZIMSCORE"
    }
  ] as AwardEntry[],

  projects: [
    {
      id: "femora-women-clinic",
      slug: "femora-women-clinic",
      title: "Femora Women’s Clinic Platform",
      tagline: "Specialized clinical care & doctor-led appointment booking platform deployed live on Vercel serving Zimbabwe nationwide.",
      category: "Healthcare & Web Platforms",
      featured: true,
      status: "Live on Vercel",
      badge: "Live Healthcare Platform",
      liveUrl: "https://femora-women-clinic.vercel.app",
      metrics: [
        { label: "Deployment", value: "Vercel Live" },
        { label: "Framework", value: "Next.js 14" },
        { label: "Clinical Scope", value: "Nationwide Zimbabwe" }
      ],
      overview: "Production women's healthcare web platform developed for Femora Women’s Clinic, led by Dr. Selena. Provides comprehensive clinical service discovery, doctor consultation booking, ultrasound scheduling, and discreet medication logistics across Harare, Bulawayo, Mutare, Gweru, Masvingo, and nationwide Zimbabwe.",
      highlights: [
        "Deployed live on Vercel with high-availability edge delivery and mobile optimization",
        "Interactive service discovery covering maternal wellness, ultrasound, and fertility care",
        "Confidential medical consultation dispatch with direct WhatsApp routing",
        "Multi-city coverage routing for Harare, Bulawayo, Midlands, and Manicaland regions"
      ],
      techStack: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Vercel", "WhatsApp API"],
      githubUrl: "https://github.com/maposaeugene16/femora-women-clinic"
    },
    {
      id: "medication-website-alpha",
      slug: "medication-website-alpha",
      title: "Aura Men & Women’s Clinic",
      tagline: "Confidential healthcare, clinical treatments, and direct WhatsApp telehealth consultation platform in Bulawayo.",
      category: "Healthcare & Web Platforms",
      featured: true,
      status: "Live on Vercel",
      badge: "Live Telehealth Platform",
      liveUrl: "https://medication-website-alpha.vercel.app",
      metrics: [
        { label: "Deployment", value: "Vercel Live" },
        { label: "Triage Engine", value: "WhatsApp Telehealth" },
        { label: "Local Routing", value: "All Bulawayo Suburbs" }
      ],
      overview: "Full-stack medical consultation and pharmaceutical inquiry platform engineered for Aura Men & Women's Clinic in Bulawayo, Zimbabwe. Provides discreet access to reproductive wellness, family planning, confidential STI screening, men's vitality therapy, and same-day delivery routing across all Bulawayo suburbs.",
      highlights: [
        "Live on Vercel with responsive mobile-first architecture optimized for local connectivity",
        "Discreet medical consultation dispatch with end-to-end confidential WhatsApp triage",
        "Comprehensive clinical treatments directory with doctor-led guidance and FAQ",
        "Suburb-level localized delivery and appointment inquiry routing across Bulawayo"
      ],
      techStack: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Vercel", "WhatsApp API"],
      githubUrl: "https://github.com/maposaeugene16/medication-website-alpha"
    },
    {
      id: "nust-technovation",
      slug: "nust-technovation-booking-system",
      title: "NUST Technovation Centre Booking System",
      tagline: "Live resource booking, Innovation Hub, interactive campus floor-plan mapping, and QR credential verification platform for NUST.",
      category: "Campus & Enterprise Systems",
      featured: true,
      status: "Live on Vercel",
      badge: "Live Campus Platform",
      liveUrl: "https://nust-technovation.vercel.app",
      metrics: [
        { label: "Deployment", value: "Vercel Live" },
        { label: "Access Control", value: "RBAC + Supabase" },
        { label: "QR & PDF", value: "ZXing + jsPDF" }
      ],
      overview: "Production resource booking and innovation management web platform for the NUST Technovation Centre (Prof. Makhurane Building, Bulawayo). Enables students, lecturers, and administrators to reserve computer labs, study rooms, and specialized equipment with real-time availability checks, role-based access control, interactive OpenStreetMap and floor-plan navigation, blog updates, and in-browser QR/PDF verification.",
      highlights: [
        "Deployed live on Vercel with SPA routing and Supabase cloud authentication & database",
        "Role-based access control (Admin, Lecturer, Student) with protected booking and IBD portal routes",
        "Interactive live OpenStreetMap location view and Technovation Centre floor-plan room layout",
        "In-browser camera QR code scanning (react-zxing) and client-side PDF exports (jsPDF)"
      ],
      techStack: ["TypeScript", "React", "Vite", "Supabase", "Leaflet Maps", "jsPDF", "QR Scanner (ZXing)", "Tailwind CSS", "Vercel"],
      githubUrl: "https://github.com/maposaeugene16/NUST-Technovation-"
    },
    {
      id: "js-events",
      slug: "js-events-bulawayo",
      title: "JS Events — Decor, Catering & Equipment Hire",
      tagline: "Full-featured event styling, equipment hire cart, and interactive WhatsApp quotation platform in Bulawayo.",
      category: "Commercial & Event Platforms",
      featured: true,
      status: "Live on Vercel",
      badge: "Live Commercial Platform",
      liveUrl: "https://js-events-lime.vercel.app",
      metrics: [
        { label: "Deployment", value: "Vercel Live" },
        { label: "Framework", value: "Next.js 14" },
        { label: "Quote Engine", value: "Cart + WhatsApp" }
      ],
      overview: "Production commercial web platform engineered for JS Events in Nkulumane 12, Bulawayo. Showcases wedding, lobola, corporate, graduation, and memorial decor alongside gourmet catering menus, an interactive equipment hire catalog with quantity cart and bulk presets, a curated event gallery, and a dynamic quotation calculator that dispatches structured booking inquiries directly via WhatsApp.",
      highlights: [
        "Deployed live on Vercel with Next.js 14 App Router, SEO OpenGraph metadata, and optimized gallery media",
        "Interactive equipment hire catalog with category filters, direct numeric input, bulk preset buttons, and itemized hire cart",
        "Custom quotation calculator capturing event type, guest count, date, location, and selected packages with one-click WhatsApp dispatch",
        "Responsive gallery slideshow and localized service coverage across Bulawayo and Greater Matabeleland"
      ],
      techStack: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Lucide Icons", "Vercel", "WhatsApp API"],
      githubUrl: "https://github.com/maposaeugene16/js-events"
    },
    {
      id: "jci-khumalo",
      slug: "jci-khumalo-platform",
      title: "JCI Khumalo — Local Chapter Software Platform",
      tagline: "Civic leadership portal, member hub, and back-office operations platform for JCI Khumalo in Bulawayo, Zimbabwe.",
      category: "Civic & Community Platforms",
      featured: true,
      status: "Live on Vercel",
      badge: "Live Civic Platform",
      liveUrl: "https://jci-khumalo-2.vercel.app",
      metrics: [
        { label: "Deployment", value: "Vercel Live" },
        { label: "Framework", value: "SvelteKit 2 / Svelte 5" },
        { label: "Data & Auth", value: "SQLite + RBAC" }
      ],
      overview: "Full-stack local chapter web portal, member hub, and administrative back-office platform built for JCI Khumalo (Bulawayo, Zimbabwe). Combines public storytelling (programs, projects, events, news, gallery, and contact) with authenticated Member Hub and Board President Admin workflows backed by REST API routes, SQLite persistence, role-based access control, and JCI Brand Guidelines v1.4 design compliance.",
      highlights: [
        "Deployed live on Vercel via @sveltejs/adapter-vercel with Svelte 5, SvelteKit, and Tailwind CSS v4",
        "Role-based Member Hub (/dashboard) and Board Admin Back Office (/admin) with protected server routes",
        "SQLite (node:sqlite) persistence powering chapter projects, events, news, gallery, and membership APIs",
        "Automated API, database, authentication, and RBAC test suite alongside svelte-check type verification"
      ],
      techStack: ["Svelte 5", "SvelteKit", "TypeScript", "Tailwind CSS v4", "SQLite", "Vercel"],
      githubUrl: "https://github.com/maposaeugene16/jci-khumalo"
    },
    {
      id: "iubn",
      slug: "iubn-universities-business-network",
      title: "IUBN — Universities Business Network",
      tagline: "Global student entrepreneurship platform uniting AI-powered mentorship, webinars, e-commerce marketplace, sourcing, and equity fundraising.",
      category: "Campus & Enterprise Systems",
      featured: true,
      status: "Live on Vercel",
      badge: "Global Student Network",
      liveUrl: "https://iubn-kb9x.vercel.app",
      metrics: [
        { label: "Deployment", value: "Vercel Live" },
        { label: "Membership Tiers", value: "Basic / $20 / $50" },
        { label: "Core Modules", value: "5 Platforms" }
      ],
      overview: "Full-stack global entrepreneurship platform built for the Universities Business Network (IUBN) to connect student entrepreneurs worldwide with mentorship, education, and venture tools. Integrates multi-tier membership plans (Basic, Premium, Enterprise), an interactive course player, webinar hub, AI-powered mentor matching & club chat, international supplier sourcing, e-commerce marketplace, equity fundraising tools, and an admin management panel.",
      highlights: [
        "Deployed live on Vercel with React, TypeScript, Vite, Tailwind CSS, and Supabase authentication & database",
        "Five integrated business modules: Webinars, Mentorship & Club Formation, International Sourcing, E-Commerce Marketplace, and Equity Fundraising",
        "Role-aware User Dashboard, Mentor Dashboard, and Admin Panel supporting Basic (Free), Premium ($20/mo), and Enterprise ($50/mo) tiers",
        "Interactive CoursePlayer, ClubMembershipCard, ClubChat, and page-visit analytics tracking"
      ],
      techStack: ["TypeScript", "React", "Vite", "Supabase", "Tailwind CSS", "Radix UI", "Recharts", "Vercel"],
      githubUrl: "https://github.com/maposaeugene16/iubn"
    },
    {
      id: "industry-hub",
      slug: "course-shop-industry-hub",
      title: "Course Shop & Industry Hub",
      tagline: "NUST Final Year Project enabling the Ministry of SMEs to discover city businesses daily while empowering SMEs to advertise products.",
      category: "Campus & Enterprise Systems",
      featured: true,
      status: "Live on Vercel",
      badge: "NUST Final Year Project",
      liveUrl: "https://course-shop-industry-hub-5tdz.vercel.app",
      metrics: [
        { label: "Project Scope", value: "Final Year Project" },
        { label: "Deployment", value: "Vercel Live" },
        { label: "UI System", value: "Radix UI + Tailwind" }
      ],
      overview: "Eugene's official NUST Computer Science Final Year Project (2026). Web-based system enabling the Ministry of SMEs to identify businesses in each city and what they provide daily, while allowing individual SMEs to advertise their products and connect academic competencies with industry demand.",
      highlights: [
        "Deployed live on Vercel domain with high-availability cloud hosting",
        "City-by-city SME directory enabling daily discovery of business offerings for the Ministry of SMEs",
        "Product advertising & showcase workflows for individual SMEs alongside skill taxonomies",
        "Type-safe form schemas with Zod and responsive Radix UI component primitives"
      ],
      techStack: ["TypeScript", "React", "Vite", "Tailwind CSS", "Radix UI", "Zod", "Vercel"],
      githubUrl: "https://github.com/maposaeugene16/industry-hub"
    },
    {
      id: "citycasuallink",
      slug: "citycasuallink-maps-joblink",
      title: "CityCasualLink & Maps JobLink",
      tagline: "Real-time casual employment routing and video interview web platform deployed on Vercel.",
      category: "Full-Stack & Geolocation",
      featured: true,
      status: "Live on Vercel",
      badge: "Hackathon Solution",
      liveUrl: "https://citycasuallink-au82.vercel.app",
      metrics: [
        { label: "Deployment", value: "Vercel Live" },
        { label: "Video Engine", value: "LiveKit WebRTC" },
        { label: "Mapping", value: "Leaflet Routing" }
      ],
      overview: "Developed for a competitive Hackathon to solve casual job placement and routing logistics. Features turn-by-turn routing via Leaflet Routing Machine, low-latency video calling using LiveKit WebRTC, and Supabase cloud persistence.",
      highlights: [
        "Live deployment on Vercel accessible to employers and job seekers",
        "Low-latency real-time video/audio interviews between employers and job candidates",
        "Interactive geospatial routing with Leaflet and Leaflet Routing Machine",
        "Supabase cloud backend integration with TanStack React Query caching"
      ],
      techStack: ["TypeScript", "React", "LiveKit", "Leaflet Maps", "Supabase", "Tailwind CSS", "Vercel"],
      githubUrl: "https://github.com/maposaeugene16/citycasuallink"
    },
    {
      id: "zimscore",
      slug: "zimscore-web-platform",
      title: "ZIMSCORE Web Platform",
      tagline: "Double 1st-place 2026 award-winning credit scoring and financial assessment web application deployed on Vercel.",
      category: "Fintech & Web Systems",
      featured: true,
      status: "Live on Vercel",
      badge: "2x 1st-Place Winner (2026)",
      liveUrl: "https://zimscore-fintech.vercel.app",
      metrics: [
        { label: "2026 Awards", value: "2x 1st Place" },
        { label: "Deployment", value: "Vercel Domain" },
        { label: "Testing", value: "Vitest Tested" }
      ],
      overview: "Eugene's flagship project featured on the official CV and winner of two first-place innovation awards in 2026: 1st Place at the SME Business Indaba 2026 Hackathon (NUST, March 2026) and 1st Place at the Confederation of Youth Entrepreneurs National Pitch Deck Challenge 2026 Bulawayo Provincial Qualifiers (Lupane State University, May 2026).",
      highlights: [
        "Winner of 1st Place — SME Business Indaba 2026 Hackathon (NUST, Bulawayo) & 1st Place — COYE National Pitch Deck Challenge 2026",
        "Deployed live on Vercel for public credit scoring and risk evaluation accessibility",
        "Modular architecture separating score calculation rules from visual presentation",
        "Type-safe data flow using TypeScript, reactive state handling, and Vitest verification"
      ],
      techStack: ["TypeScript", "React", "Vite", "Tailwind CSS", "Vitest", "Vercel"],
      githubUrl: "https://github.com/maposaeugene16/zimscore-fintech"
    },
    {
      id: "nust-tech-hub",
      slug: "nust-tech-hub-portal",
      title: "NUST Tech Hub & Innovation Portal",
      tagline: "University innovation management web app with in-browser QR code verification and PDF certificate exports.",
      category: "Campus & Enterprise Systems",
      featured: false,
      status: "University Platform",
      badge: "University Platform",
      metrics: [
        { label: "QR Scanner", value: "react-zxing" },
        { label: "PDF Export", value: "jsPDF Engine" },
        { label: "Authentication", value: "Supabase Auth" }
      ],
      overview: "Campus technology directory and innovation management portal engineered for NUST. Features camera-based QR code verification for physical events, client-side PDF credential generation, and project showcases.",
      highlights: [
        "In-browser camera QR code scanning for physical attendee validation",
        "Instant client-side PDF certificate creation with jsPDF",
        "Supabase cloud backend for authentication and database management",
        "Radix UI primitives for accessible component interaction"
      ],
      techStack: ["TypeScript", "React", "Supabase", "jsPDF", "QR Scanner (ZXing)", "Tailwind CSS"],
      githubUrl: "https://github.com/maposaeugene16/nust-tech-hub"
    },
    {
      id: "sentinel-node",
      slug: "sentinel-node-monitor",
      title: "Sentinel Node: Systems Health Monitor",
      tagline: "Lightweight background utility providing HTTP endpoint uptime inspection and response telemetry.",
      category: "Systems & Utilities",
      featured: false,
      status: "Active",
      badge: "Backend Utility",
      metrics: [
        { label: "Runtime", value: "Node.js" },
        { label: "Protocol", value: "HTTP Telemetry" },
        { label: "Footprint", value: "Minimal" }
      ],
      overview: "A lightweight backend monitoring utility providing automated uptime inspection, latency monitoring, and status alerts for web services.",
      highlights: [
        "Asynchronous HTTP polling for service availability",
        "Structured logging of request response times and error statuses",
        "Clean, minimal dependencies for rapid deployment"
      ],
      techStack: ["TypeScript", "Node.js", "Express", "REST APIs"],
      githubUrl: "https://github.com/maposaeugene16/sentinel-node"
    }
  ] as Project[],

  educationHistory: [
    {
      period: "2022 — 2026",
      qualification: "Bachelor of Science Honours Degree in Computer Science",
      institution: "National University of Science and Technology (NUST), Bulawayo",
      details: "Upper Second Division (2.1) • 496 Academic Credits • Award Date: 17 September 2026",
      highlights: [
        "Degree Certificate: H0087726 (Serial No. 032556) • Student No: N02216673W",
        "Part I: Calculus, Digital Electronics, Programming Principles, Computer Architecture, Data Structures & Algorithms, Database Systems",
        "Part II: Software Analysis & Design, Web Development, Advanced Mathematical Structures, Mobile App Development, Algorithms",
        "Part III: Industrial Attachment (Technovation Centre NUST)",
        "Part IV: Artificial Intelligence, Enterprise Architecture Programming, Digital Forensics, Enterprise Data Management, Final Year Project"
      ]
    },
    {
      period: "2020 — 2021",
      qualification: "ZIMSEC Advanced Level (GCE)",
      institution: "Mbuyanehanda High School & Chemimwe Secondary School",
      details: "Computer Science: Grade A • Pure Mathematics: Grade B • Business Studies: Grade D",
      highlights: [
        "Strong quantitative and algorithmic foundation from Pure Mathematics and Computer Science"
      ]
    },
    {
      period: "2018",
      qualification: "ZIMSEC Ordinary Level (GCE)",
      institution: "Chegato High School",
      details: "9 subjects with 8 passes at grade C or better (History A, Combined Science B, Mathematics B, Shona B, Geography B, FRS B, English C, Business C)",
      highlights: []
    }
  ] as EducationEntry[],

  certifications: [
    {
      title: "Introduction to Modern AI",
      issuer: "Cisco Networking Academy",
      date: "8 December 2026",
      description: "Certified student-level credential in AI & machine learning fundamentals, LLM prompting, multimodal image/text prompting, chatbots, and tool-augmented LLM workflows (web search & scraping)."
    },
    {
      title: "Backend Web Development using JavaScript, Node.js & Express",
      issuer: "Google Developer Student Clubs & Microsoft Learn Student Ambassadors (DevTown KIIT Chapter)",
      date: "April 2023",
      description: "7-day intensive bootcamp covering backend web architecture, asynchronous JavaScript, Node.js runtime, Express routing, middleware, and REST API design."
    },
    {
      title: "National Foundation Certificate — Computer Operations and Packages",
      issuer: "Ministry of Higher and Tertiary Education, Science and Technology Development",
      date: "31 December 2018",
      description: "Government-certified foundational training in computer systems operations, system packages, and office productivity technologies."
    }
  ] as Certification[],

  academicStudy: {
    development: [
      "Software Engineering",
      "Web Development",
      "Mobile Application Development",
      "Enterprise Architecture Programming",
      "Final Year Project"
    ],
    systems: [
      "Design and Analysis of Algorithms",
      "Database Systems",
      "Computer Networks",
      "Artificial Intelligence",
      "Digital Forensics",
      "Enterprise Data Management"
    ]
  },

  references: [
    {
      name: "Mrs S. Hleza",
      role: "Secretary",
      department: "Innovation and Business Development (IBD)",
      institution: "National University of Science and Technology (NUST)",
      phone: "+263 77 277 0105",
      email: "siphumuzile.hleza@nust.ac.zw"
    },
    {
      name: "Mr C. Khumalo",
      role: "IBD Innovation Lead",
      department: "Innovation and Business Development (IBD)",
      institution: "National University of Science and Technology (NUST)",
      phone: "+263 77 271 8209",
      email: "clive.khumalo@nust.ac.zw"
    },
    {
      name: "Mr K. R. Chilumani",
      role: "Supervisor",
      department: "Software Development Centre",
      institution: "National University of Science and Technology (NUST)",
      phone: "+263 77 349 2419",
      email: "khesani.chilumani@nust.ac.zw"
    }
  ] as Reference[],

  terminalCommands: [
    { command: "help", description: "Display list of all executable commands" },
    { command: "cv", description: "Print official CV overview, degree classification, and summary" },
    { command: "skills", description: "Query Programming, Web & Database, and Technical Support competencies" },
    { command: "projects", description: "List live Vercel apps and verified GitHub repositories" },
    { command: "experience", description: "Display IBD Software Development Centre (NUST) track record" },
    { command: "awards", description: "Display 2026 1st-place hackathon and pitch deck awards" },
    { command: "education", description: "Display NUST 2.1 Honours degree and ZIMSEC A-Level results" },
    { command: "certs", description: "Display Cisco Modern AI, Google/Microsoft, and Ministry certifications" },
    { command: "references", description: "Display NUST academic and professional referee contacts" },
    { command: "contact", description: "Display phone numbers, emails, and 9148 Nkulumane 12 address" },
    { command: "algo", description: "Run interactive algorithm benchmark simulation" },
    { command: "neofetch", description: "Render candidate profile and system specifications" },
    { command: "sudo hire", description: "Execute privileged hiring celebration" },
    { command: "clear", description: "Flush terminal scrollback buffer" }
  ]
};
