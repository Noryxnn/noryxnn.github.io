// ---------------------------------------------------------------
// All portfolio content lives here. Edit this file to update the
// site — add new projects, change experience bullets, etc.
// ---------------------------------------------------------------

const SKILLS = [
  {
    group: "Languages",
    items: ["Java", "Python", "JavaScript", "TypeScript", "C#", "Kotlin", "SQL", "HTML5/CSS3", "Bash"]
  },
  {
    group: "Frameworks & Libraries",
    items: ["React.js", "Next.js", "Node.js", "Express.js", "ASP.NET Core", "Spring Boot", "FastAPI", "Flask", "Vite", "Tailwind CSS"]
  },
  {
    group: "AI & LLM",
    items: ["Ollama / LLM integration", "Explainable AI (XAI)", "Guided-conversation automation", "Prompt-driven workflow design"]
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MongoDB", "SQLite", "JSONB", "Query optimization", "Multi-database architecture"]
  },
  {
    group: "Cloud, DevOps & Infrastructure",
    items: ["AWS", "Docker", "CI/CD", "GitLab CI", "Jenkins", "Kaniko", "SSH deployment", "Server administration", "Linux", "Git/GitHub"]
  },
  {
    group: "Security & Networking",
    items: ["JWT / OAuth 2.0", "Passport.js", "BCrypt", "Nmap", "Wireshark", "Burp Suite", "Metasploit", "SQLmap", "Vulnerability scanning"]
  }
];

const EXPERIENCE = [
  {
    role: "Software Developer Trainee",
    org: "RITEC Co. LTD",
    location: "Riyadh, Saudi Arabia",
    date: "July 2026 — September 2026",
    link: "https://ritec.co",
    linkLabel: "View the website I built for RITEC",
    bullets: [
      "Managed and maintained RITEC Group's server infrastructure, ensuring system reliability, uptime, and security across business-critical applications.",
      "Redesigned and modernized the company's outdated website into a faster, responsive, professional platform — improving UX and the organization's online presence.",
      "Automated manual business operations and legacy workflows, boosting operational efficiency across teams.",
      "Designed relational database systems — a separate database per warehouse hangar — structuring product data for lines like RITEC Sleep and Opera Italiana to enable accurate, real-time stock tracking."
    ]
  }
];

const PROJECTS = [
  {
    title: "Signumology — Tri-AI-ge Healthcare Chatbot",
    role: "Full-Stack Developer",
    date: "Feb 2026 — Apr 2026",
    location: "Cardiff, Wales",
    summary: "A bilingual (English & Cymraeg), AI-powered triage chatbot that guides patients to the right dermatology/allergy care pathway — built to help reduce NHS phone waiting times.",
    bullets: [
      "Wired the triage conversation up as a LangGraph agent that checks every answer against a red-flag list (chest pain, breathing difficulty, etc.) before it's allowed to continue, so urgent cases get flagged instead of finishing the questionnaire.",
      "Weighted the dermatology, allergy and general question banks by keyword relevance so Gemma3-4B (run locally through Ollama) picks the next most useful question instead of following a fixed script.",
      "Kept every session auditable — turns, keyword matches and a JSONB snapshot of the patient summary land in Postgres so a reviewer can see exactly why the bot reached a given recommendation.",
      "Containerized the five-service stack (Next.js, ASP.NET Core gateway, FastAPI/Ollama, Postgres, model runner) with Docker Compose and a GitLab CI pipeline covering frontend, backend and database constraint tests."
    ],
    tags: ["Next.js", "ASP.NET Core 8", "FastAPI", "LangGraph", "Ollama / Gemma3", "PostgreSQL", "Docker Compose"],
    media: [
      { type: "gif", src: "assets/signumology-demo.gif", alt: "Live demo of the Tri-AI-ge chatbot triaging a skin condition" },
      { type: "image", src: "assets/signumology-team.jpg", alt: "Project handover with the Signumology team" }
    ],
    links: [
      { label: "View on GitHub", url: "https://github.com/Noryxnn/signumology-triage-client_project" }
    ]
  },
  {
    title: "GameAble",
    role: "Full-Stack Developer",
    date: "Nov 2025 — Dec 2025",
    location: "Cardiff, Wales",
    summary: "A MERN platform that helps gamers with disabilities find games that actually work for them, built with a 4-person Agile team at Cardiff University.",
    bullets: [
      "Built a voice-command layer on the Web Speech API — a wake phrase hands control to a parser that turns natural sentences like \"filter by voice control games\" into navigation, search, and filter actions, for players who can't rely on a mouse.",
      "Designed the accessibility search around how people actually filter: genres match on OR logic, but accessibility tags (captions, one-touch play, colour-blind modes...) stack as AND, so results only show games meeting every need selected.",
      "Added friend-gated messaging and a request-review-submit pipeline, with Passport.js sessions, JWT-protected routes, and Google OAuth with automatic account linking by email.",
      "Stood up an admin dashboard for game submissions and moderation, with role tiers (main admin vs co-admin) enforced down at the middleware level."
    ],
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Web Speech API", "OAuth 2.0"],
    media: [
      { type: "gif", src: "assets/gameable-demo.gif", alt: "Demo of GameAble's game discovery homepage with accessibility filters" }
    ],
    links: [
      { label: "View on GitHub", url: "https://github.com/Noryxnn/gameable-university-project" }
    ]
  },
  {
    title: "HomeCare — Apartment Maintenance & Grocery Tracker",
    role: "Android Developer (Solo)",
    date: "2024 / 2025",
    location: "Cardiff, Wales",
    summary: "A native Android app for students and young adults sharing an apartment — combining a maintenance-task manager with a grocery tracker, built solo for a university mobile development module.",
    bullets: [
      "Architected the app with MVVM, pairing a ViewModel and LiveData per feature for reactive UI updates and lifecycle-safe state.",
      "Modeled Bill, GroceryItem, and MaintenanceTask entities in a Room database with DAOs for CRUD operations and persistent local storage.",
      "Built a due-date reminder system combining a custom WorkManager worker with Android's Notification API, handling Android 13+ runtime permissions.",
      "Implemented tab-based navigation with Jetpack Navigation and BottomNavigationView across Maintenance, Grocery, and Bills."
    ],
    tags: ["Android", "Java", "MVVM", "Room", "WorkManager", "Jetpack Navigation"],
    media: [
      { type: "gif", src: "assets/homecare-demo.gif", alt: "Demo of the HomeCare Android app showing maintenance, grocery and bills tabs" }
    ],
    links: [
      { label: "View on GitHub", url: "https://github.com/Noryxnn/HomeCare" }
    ]
  },
  {
    title: "Wales & West Utilities — Visitor Management System",
    role: "Full-Stack Developer",
    date: "Nov 2024 — Dec 2024",
    location: "Cardiff, Wales",
    summary: "A visitor management system built for a real utility-company client — handling site locations, visit requests, and secure QR-code check-ins with role-based access for admins, staff, and visitors.",
    bullets: [
      "Structured the Spring Boot backend into controller/service/repository layers per domain (locations, requests, visits, users), backed by a MariaDB database.",
      "Encrypted each visitor's QR code with a dedicated AES utility, so a code could be validated at the gate without exposing the visitor's identity in the data it carried.",
      "Set up Spring Security with Google OAuth2 alongside standard login, and separate dashboards so admins could review and approve visit requests before a QR code was issued.",
      "Wrote controller, service, repository, and security tests across the codebase to keep the system reliable through client demos and handover."
    ],
    tags: ["Spring Boot", "MariaDB", "Spring Security", "OAuth 2.0", "QR Codes", "JUnit"],
    media: [
      { type: "gif", src: "assets/wwu-admin-accept.gif", alt: "Admin dashboard accepting a visitor's access request" },
      { type: "gif", src: "assets/wwu-visitor-qr.gif", alt: "Visitor receiving their encrypted QR code after approval" },
      { type: "image", src: "assets/wwu-access-granted.jpg", alt: "QR scan result screen showing access granted" },
      { type: "image", src: "assets/wwu-access-denied.jpg", alt: "QR scan result screen showing access denied" }
    ],
    links: [
      { label: "View on GitHub", url: "https://github.com/Noryxnn/westwalesutilities-clientproject" }
    ]
  },
  {
    title: "Cyber Innovation Hub — Bedtest™ Simulation Dashboard",
    role: "Full-Stack Developer",
    date: "Nov 2023 — Jan 2024",
    location: "Cardiff, Wales",
    summary: "A customized web interface for cybersecurity firm Bedtest™ to interact with a supercomputer simulating physical and cyber attacks on real-world models.",
    bullets: [
      "Wrote the authentication by hand rather than reaching for a library — salting and hashing every credential with bcrypt and checking it against a SQLite users table on each login.",
      "Pulled a device's attack-simulation history live from Bedtest's CSIL API into Chart.js graphs (with the date-fns adapter) so staff could read a device's telemetry at a glance.",
      "Gave moderators their own dashboard with accept/deny routes per booking, backed by a second SQLite database that tracked every demo request end-to-end.",
      "Built the landing page, device catalog and booking flow as a Flask app with Flask-CORS in front, so the frontend and API could evolve independently."
    ],
    tags: ["Python", "Flask", "SQLite", "Chart.js", "bcrypt", "REST APIs"],
    media: [
      { type: "video", src: "assets/cih-demo.mp4", alt: "Demo of the Cyber Innovation Hub landing page and booking flow" },
      { type: "image", src: "assets/cih-team.jpg", alt: "Team 13 working on the Cyber Innovation Hub project" }
    ],
    links: [
      { label: "View on GitHub", url: "https://github.com/Noryxnn/cyberinnhub-clientproject" }
    ]
  }
];
