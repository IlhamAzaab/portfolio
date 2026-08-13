export const profile = {
  name: "Muhammadu Ilham",
  firstName: "Muhammadu",
  lastName: "Ilham",
  role: "Full-Stack Developer & ML Engineer",
  tagline: "Computer Science & Engineering Undergraduate",
  university: "University of Moratuwa",
  quote: "Ship it, then make it fast.",
  location: "Trincomalee, Sri Lanka",
  email: "muhammadui.23@cse.mrt.ac.lk",
  phone: "+94 75 958 7979",
  phoneRaw: "+94759587979",
  github: "https://github.com/IlhamAzaab",
  githubHandle: "IlhamAzaab",
  linkedin: "https://www.linkedin.com/in/iqbalilhamme/",
  linkedinHandle: "iqbalilhamme",
  website: "https://meezo.lk",
  cv: "/Muhammadu-Ilham-CV.pdf",
  bio: `I'm Muhammadu Ilham, a full-stack developer and Computer Science & Engineering undergraduate at the University of Moratuwa. I build production systems that hold up outside a demo — from a live food-delivery marketplace serving thousands of real users across Sri Lanka, to machine-learning pipelines published at peer-reviewed conferences. I care about the parts most demos skip: routing costs, database egress, settlement maths, and what happens at 2 a.m. when an order is stuck.`,
  bioShort: `A full-stack developer and CSE undergraduate at the University of Moratuwa, building production systems in applied machine learning and real-time platforms.`,
};

export const stats = [
  { value: 2000, suffix: "+", label: "Users Served", sub: "on live products" },
  { value: 1600, suffix: "+", label: "Orders Delivered", sub: "through Meezo" },
  { value: 7, suffix: "+", label: "Projects Shipped", sub: "production & research" },
  { value: 3.25, suffix: "/4.00", label: "CGPA", sub: "University of Moratuwa", decimals: 2 },
];

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  period: string;
  role?: string;
  status?: string;
  accent: string;
  accentRgb: string;
  summary: string;
  highlights: string[];
  metrics?: { value: string; label: string }[];
  tech: string[];
  links: { label: string; href: string; kind: "live" | "store" | "code" | "paper" | "data" }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "meezo",
    title: "Meezo",
    subtitle: "Multi-Vendor Food Delivery Platform",
    period: "Dec 2025 — Present",
    role: "Founder & Full-Stack Developer",
    status: "Live in production",
    accent: "#22d3ee",
    accentRgb: "34 211 238",
    summary:
      "A hyperlocal food-delivery marketplace operating across Trincomalee district. One React Native codebase serves four completely different role-gated applications — customer, driver, restaurant manager and admin — backed by a 220-endpoint Express API with live tracking over a self-hosted routing engine.",
    highlights: [
      "Designed and shipped the platform end-to-end — iOS and Android apps, a React web client, and a 226-endpoint Express API supporting 4 role-based interfaces across 120+ screens from a single codebase.",
      "Built live order and driver tracking with Socket.IO and Supabase Realtime over a self-hosted OSRM engine, using a dual-profile routing strategy (foot profile for distance, driving profile for ETA) that produced 20–30% shorter delivery routes and lower customer fees.",
      "Implemented the full financial layer — tiered commissions with per-restaurant rates, distance-based driver earnings, and cash settlement with manager verification and daily payout snapshots.",
      "Hardened for production with Row-Level Security across 29+ Postgres tables, JWT rotation, phone-OTP login, tiered rate limiting and IDOR ownership checks; deployed via Docker with 85 versioned SQL migrations.",
      "Audited a production database egress overrun: traced 91% of traffic to N+1 patterns, 43 unbounded SELECT * queries and 2–5s polling loops, then specified and shipped a fix plan projected to cut usage ~75%.",
    ],
    metrics: [
      { value: "2,000+", label: "Registered users" },
      { value: "1,600+", label: "Orders fulfilled" },
      { value: "25+", label: "Partner restaurants" },
      { value: "25+", label: "Delivery partners" },
    ],
    tech: [
      "React Native",
      "Expo",
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Supabase",
      "Socket.IO",
      "Docker",
      "AWS",
      "OSRM",
      "Cloudinary",
    ],
    links: [
      { label: "meezo.lk", href: "https://meezo.lk", kind: "live" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.nearme.mobile",
        kind: "store",
      },
    ],
    featured: true,
  },
  {
    slug: "sed-lex",
    title: "Sed Lex Antea Diversi",
    subtitle: "Legislative Versioning Platform for Sri Lankan Law",
    period: "In progress",
    role: "Research & Engineering",
    status: "In development",
    accent: "#a78bfa",
    accentRgb: "167 139 250",
    summary:
      "A GitHub-inspired change-tracking system for Sri Lankan legislation covering every Act issued — provision-level change detection, legislative version history, side-by-side diffs and semantic search over the corpus.",
    highlights: [
      "Provision-level diff generation aligns tree nodes across legislative structures and classifies amendment patterns — insertion, repeal, substitution and renumbering.",
      "Evaluated the alignment model against structural, lexical and semantic-embedding baselines to quantify where each approach breaks down.",
      "Stores versioned provision trees as JSONB in PostgreSQL, enabling time-travel queries against any historical state of an Act.",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "JSONB", "React", "Sentence Embeddings", "scikit-learn"],
    links: [],
    featured: true,
  },
  {
    slug: "brightbuy",
    title: "BrightBuy",
    subtitle: "E-Commerce Platform",
    period: "2025",
    role: "Full-Stack Developer",
    accent: "#34d399",
    accentRgb: "52 211 153",
    summary:
      "An online electronics store with a customer storefront and a full admin portal — variant-level catalogue, cart, delivery estimation, checkout, order tracking, inventory management and sales reporting.",
    highlights: [
      "Built a three-tier architecture with JWT role-based access control and a normalised MySQL schema handling product variants, stock and order state.",
      "Customer storefront covers variant-level browsing, cart, delivery estimation, checkout and order tracking.",
      "Admin portal handles inventory, order fulfilment and sales reporting with Cloudinary-backed media.",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MySQL", "JWT", "Docker", "Cloudinary"],
    links: [
      { label: "Source", href: "https://github.com/IlhamAzaab/BrightBuy", kind: "code" },
    ],
  },
  {
    slug: "medipulse",
    title: "MediPulse",
    subtitle: "Real-Time Healthcare Monitoring System",
    period: "2025",
    role: "Frontend Developer",
    accent: "#f472b6",
    accentRgb: "244 114 182",
    summary:
      "A real-time vitals monitoring dashboard rendering live patient telemetry and alert states, streamed over Socket.IO from a Kafka and PyTorch inference pipeline served on Kubernetes.",
    highlights: [
      "Built the frontend for live patient telemetry — streaming vitals, threshold alerts and per-patient monitoring views.",
      "Consumed a Socket.IO event stream fed by a Kafka + PyTorch inference pipeline running on Kubernetes.",
      "Typed the full client surface in TypeScript to keep telemetry contracts honest across the stream boundary.",
    ],
    tech: ["React", "TypeScript", "Socket.IO", "Kafka", "PyTorch", "Kubernetes"],
    links: [
      { label: "Organisation", href: "https://github.com/Healthcare-Monitoring-System", kind: "code" },
    ],
  },
];

export const publication = {
  title: "Environmental Drivers of Respiratory Disease: A District Level Analysis",
  venue: "Moratuwa Engineering Research Conference (MERCon) 2026",
  status: "Accepted, 2026",
  summary:
    "A district-level panel study quantifying how environmental exposure drives respiratory disease across Sri Lanka, linking satellite, pollutant and hospital-admission data.",
  highlights: [
    "Assembled an 11-year panel dataset across all 25 Sri Lankan districts from satellite, pollutant and health-admission sources.",
    "Built temporally validated XGBoost models for respiratory admission rate and monthly PM₂.₅ concentration.",
    "SHAP analysis identified air-quality burden as the dominant driver of admissions at 80.1% relative contribution.",
  ],
  results: [
    { value: "0.937", label: "R² — admission rate model" },
    { value: "0.976", label: "R² — PM₂.₅ model" },
    { value: "80.1%", label: "SHAP air-quality contribution" },
    { value: "25", label: "Districts, 11-year panel" },
  ],
  links: [
    { label: "arXiv", href: "https://arxiv.org/pdf/2607.04416", kind: "paper" as const },
    {
      label: "Code",
      href: "https://github.com/asfiahamed0404/Environmental-Drivers-of-Respiratory-Disease-Sri-Lanka",
      kind: "code" as const,
    },
    {
      label: "Dataset",
      href: "https://huggingface.co/datasets/group10/environmental-drivers-respiratory-disease-sri-lanka",
      kind: "data" as const,
    },
  ],
};

export type Tool = { name: string; category: string; icon: string; color: string };

export const tools: Tool[] = [
  { name: "React", category: "Library", icon: "react", color: "#61DAFB" },
  { name: "Next.js", category: "Framework", icon: "nextjs", color: "" },
  { name: "React Native", category: "Mobile", icon: "reactnative", color: "#61DAFB" },
  { name: "TypeScript", category: "Language", icon: "typescript", color: "#3178C6" },
  { name: "JavaScript", category: "Language", icon: "javascript", color: "#F7DF1E" },
  { name: "Python", category: "Language", icon: "python", color: "#3776AB" },
  { name: "Java", category: "Language", icon: "java", color: "#f89820" },
  { name: "Node.js", category: "Runtime", icon: "nodejs", color: "#5FA04E" },
  { name: "Express", category: "Framework", icon: "express", color: "" },
  { name: "FastAPI", category: "Framework", icon: "fastapi", color: "#009688" },
  { name: "PostgreSQL", category: "Database", icon: "postgresql", color: "#4169E1" },
  { name: "MySQL", category: "Database", icon: "mysql", color: "#00758F" },
  { name: "MongoDB", category: "Database", icon: "mongodb", color: "#47A248" },
  { name: "Supabase", category: "Backend", icon: "supabase", color: "#3FCF8E" },
  { name: "Socket.IO", category: "Realtime", icon: "socketio", color: "" },
  { name: "Tailwind CSS", category: "Styling", icon: "tailwind", color: "#38BDF8" },
  { name: "Docker", category: "DevOps", icon: "docker", color: "#2496ED" },
  { name: "AWS", category: "Cloud", icon: "aws", color: "#FF9900" },
  { name: "Vercel", category: "Hosting", icon: "vercel", color: "" },
  { name: "Git & GitHub", category: "Version Control", icon: "github", color: "" },
  { name: "Expo", category: "Mobile", icon: "expo", color: "" },
  { name: "PyTorch", category: "ML", icon: "pytorch", color: "#EE4C2C" },
  { name: "scikit-learn", category: "ML", icon: "sklearn", color: "#F7931E" },
  { name: "VS Code", category: "Editor", icon: "vscode", color: "#007ACC" },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "Java", "JavaScript (ES2022+)", "TypeScript", "SQL", "HTML / CSS"],
  },
  {
    title: "Full-Stack",
    items: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS", "Node.js", "Express", "REST API design"],
  },
  {
    title: "Data & ML",
    items: ["PostgreSQL", "MySQL", "MongoDB", "XGBoost", "SHAP", "scikit-learn", "Sentence embeddings", "Query optimisation"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "Docker", "Supabase", "Vercel", "GitHub Actions", "Nginx", "Cloudinary", "Firebase Cloud Messaging"],
  },
  {
    title: "Systems",
    items: ["Socket.IO / WebSockets", "OSRM geospatial routing", "Row-Level Security", "JWT auth & rotation", "Push notifications", "Payment & commission logic"],
  },
];

export const experience = [
  {
    role: "Founder & Full-Stack Developer",
    org: "Meezo",
    period: "Dec 2025 — Present",
    location: "Trincomalee, Sri Lanka",
    points: [
      "Built and operate a live food-delivery platform across iOS, Android and web serving 2,000+ registered users and 1,600+ fulfilled orders.",
      "Own the full stack — Postgres schema, Express API, React Native apps, real-time driver tracking, and Play Store / App Store release management.",
      "Manage a network of 25+ partner restaurants and 25+ delivery partners; currently expanding into Ampara district.",
    ],
  },
  {
    role: "Freelance Web Developer",
    org: "Independent contract work",
    period: "2024 — Present",
    location: "Remote",
    points: [
      "Designed, built and deployed responsive business websites for paying clients across Sri Lanka and the Gulf.",
      "MobileOcean — mobile shop inventory management system.",
      "Kuwait restaurant — stock management platform.",
      "QARS — e-commerce website for a furniture retailer.",
    ],
  },
];

export const education = [
  {
    school: "University of Moratuwa",
    location: "Sri Lanka",
    degree: "B.Sc. Eng. (Hons) in Computer Science and Engineering",
    period: "Mar 2024 — Jun 2028 (Expected)",
    detail: "CGPA 3.25 / 4.00",
  },
  {
    school: "Kinniya Central College",
    location: "Kinniya",
    degree: "G.C.E. Advanced Level — Physical Science Stream",
    period: "2020 — 2023",
    detail: "3 A's · Z-Score 2.31",
  },
];

export const leadership = [
  {
    role: "Batch Representative",
    org: "Kinniya Undergraduates Students' Association",
    period: "2024 — Present",
    detail: "Representing the batch across association activities and student advocacy.",
  },
  {
    role: "Volunteer & Student Mentor",
    org: "Community & University of Moratuwa",
    period: "2024 — Present",
    detail:
      "Conduct educational seminars for G.C.E. A/L and O/L students on university admission pathways and career guidance. Volunteered at CSE Careers Day and the SLIoT Challenge.",
  },
];

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Stack", href: "/#stack" },
  { label: "Projects", href: "/#projects" },
  { label: "Research", href: "/#research" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];
