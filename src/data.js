export const projects = [
  
  {
    id: "hearth-field",
    tag: "React · Motion Design",
    title: "Hearth & Field",
    image: "/projects/hearth-field.png",
    liveUrl: "https://hearth-and-field.vercel.app/",
    summary:
      "A concept landing page for a fictional seasonal cooking studio — an exploration of premium, editorial web design rather than a generic hero-stats-footer template.",
    built: [
      "An asymmetric hero and alternating image/text storytelling sections",
      "A scrolling in-season ingredients marquee tied to the brand's subject matter",
      "A full-bleed \"Today's Card\" section that deliberately breaks the page's own layout grid — a site built around a menu that changes daily shouldn't have a rhythm that never does",
      "A built-in, expandable design-notes section documenting the actual process, including an honest note that the stock photography undercuts the brand's growers-intimacy claim",
    ],
    note: "The self-critique is left in on purpose — it's more useful than pretending the concept has no gaps.",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "fastapi-ecommerce",
    tag: "FastAPI · SQLAlchemy · REST",
    title: "E-commerce Product API",
    image: "/projects/fastapi-ecommerce.png",
    liveUrl: "https://fastapi-e-commerce-product-production.up.railway.app/docs",
    summary:
      "A REST API for managing products — full CRUD, category filtering, token-gated write routes, and request logging, backed by a real SQLite database via SQLAlchemy.",
    built: [
      "Full product CRUD (create, read, update, delete) plus category filtering",
      "Bearer-token auth guarding write routes while keeping reads public",
      "Custom middleware that logs every request's method, path, and response time",
      "Pydantic validation on every write (name length, price > 0, etc.)",
    ],
    note: "Started as an in-memory list with a couple of real bugs in the write routes — rebuilt on SQLAlchemy/SQLite so data actually persists, and the auth now reads a proper Authorization header instead of a query param. One caveat: on the free hosting tier, data resets if the service redeploys or restarts, since there's no persistent disk at that tier.",
    stack: ["FastAPI", "SQLAlchemy", "SQLite", "Pydantic"],
  },
  {
    id: "analysts-desk",
    tag: "AI / ML · Data",
    title: "The Analyst's Desk",
    image: "/projects/analysts-desk.png",
    liveUrl: "https://analysts-desk.vercel.app/",
    summary:
      "An AI-assisted CSV briefing tool built around one rule: the model never does the math. All statistics are computed locally in JavaScript, and the AI only narrates numbers it's already been given.",
    built: [
      "Client-side CSV parsing and stat computation — mean, min/max, standard deviation, trend, and z-score outlier detection",
      "A serverless proxy endpoint that keeps the API key server-side, never exposed to the frontend",
      "A demo dataset included so the feature works with zero setup",
    ],
    note: "Scope, honestly: CSV only for now (no .xlsx yet), and outlier detection uses a simple z-score threshold.",
    stack: ["React", "Tailwind CSS", "PapaParse", "Anthropic API"],
  },
  {
    id: "advisor-dashboard",
    tag: "Excel · VBA · Banking",
    title: "Advisor Activity Dashboard",
    image: "/projects/advisor-dashboard.jpg",
    liveUrl: null,
    summary:
      "A full Excel reporting system for a wealth management client, replacing a manual process where every advisor interaction, branch lookup, and weekly report had to be entered and compiled by hand.",
    built: [
      "One-click activity logging via a Command Centre, with automatic manager/segment lookup from a roster",
      "Auto-generated KPI dashboard tracking AUM progress, revenue progress, and interaction trends by branch and type",
      "Group training logging that posts to all advisors in a branch at once",
      "A Teams import feature that pulls attendee lists directly into the activity log",
      "Table-referenced VBA so the workbook survives column insertions without breaking",
    ],
    note: "Eliminated the client's manual weekly reporting workflow and made the system resilient to structural changes going forward.",
    stack: ["Excel", "VBA", "Power Query"],
  },
  
];

export const alsoBuilt = [
  {
    label: "Console-based chess engine in C++",
    detail: "OOP, move validation, castling",
  },
];

export const skills = [
  {
    cmd: "languages",
    items: ["Python", "C++", "JavaScript", "SQL"],
  },
  {
    cmd: "frontend",
    items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    cmd: "backend",
    items: ["Flask", "FastAPI", "REST APIs"],
  },
  {
    cmd: "data",
    items: ["Excel (Advanced + VBA)", "Power BI", "Google Sheets"],
  },
  {
    cmd: "tools",
    items: ["Git", "GitHub", "VS Code", "Vercel"],
  },
];

export const experience = {
  role: "Freelance Data Analytics & Web Development Associate",
  company: "Redline Intelligence · via Upwork",
  points: [
    "Built Microsoft Excel dashboards with advanced reporting, automation, and VBA",
    "Built Google Sheets dashboards for data organization and reporting",
    "Developed Power BI dashboards as part of ongoing skill development",
    "Built web applications using Python, Flask, HTML, CSS, JavaScript, and Next.js",
    "Collaborated with senior developers on real-world freelance projects",
  ],
};

export const education = {
  degree: "BS in Artificial Intelligence",
  school: "FAST — National University of Computer and Emerging Sciences",
  status: "Completed First Year · Expected 2029",
};
