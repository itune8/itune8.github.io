export const ME = {
  name: "Sahil Kumar",
  role: "Chief Technology Officer @ Blend",
  tagline: "I design systems that don't break when everyone shows up at once. CTO at Blend, the ticketing and event platform scaling across MENA.",
  location: "Dubai, UAE",
  email: "sahilgulmohur@gmail.com",
  github: "https://github.com/itune8",
  linkedin: "https://www.linkedin.com/in/sahils90/",
  medium: "https://medium.com/@sahil_520",
  devto: "https://dev.to/sahilsblend90",
  company: "https://blendapp.ai",
  resume: "https://drive.google.com/file/d/1qBbpNGWBBRRFeIYI3fiTLIaQuE6RKKt5/preview",
};

export const experiences = [
  {
    id: 1,
    company: "Blend",
    position: "Chief Technology Officer",
    type: "Full-time",
    duration: "Dec 2025 - Present",
    location: "Dubai, UAE (On-site)",
    description: [
      "Architected a multi-tenant ticketing platform serving 300,000+ people across parallel live events with zero double bookings",
      "Zero-downtime deploys with multi-zone failover, plus a waiting room load-tested for 1M users",
      "Atomic seat holds with TTL expiry and fail-closed payments across 11 payment rails with continuous reconciliation",
      "Cut hot-path latency by up to 87%, analytics time by 80% and background database reads by 93%",
      "Built Blenny, an AI agent on 671 internal tools over MCP, with human-confirmed actions and tenant isolation",
      "Linked checkout, payments, door scans, CRM and messaging through durable event queues, with session recordings, heatmaps and a data warehouse",
      "Lead go-to-market: sales and marketing pipelines, SEO / GEO, Google Ads and GTM engineering"
    ],
  },
  {
    id: 2,
    company: "HyperBrain Labs",
    position: "Lead Founding Engineer",
    type: "Full-time",
    duration: "Oct 2025 - Dec 2025",
    location: "Bengaluru",
    description: [
      "Led the frontend architecture for web and mobile SaaS products using React, React Native and Next.js, improving UI performance by 30%",
      "Collaborated with backend teams to integrate APIs, enhancing data-loading efficiency by 25%",
      "Implemented UI/UX enhancements across the SaaS platform built with Next.js and Turborepo, increasing user engagement and reducing bounce rates by 20%"
    ],
  },
  {
    id: 3,
    company: "Josh Technology Group",
    position: "Software Test Engineer",
    type: "Internship",
    duration: "Jul 2025 - Nov 2025",
    location: "Gurugram",
    description: [
      "Tested React-based web applications to ensure UI functionality and performance",
      "Created 200+ test cases for frontend features including forms, buttons, and API integrations",
      "Built automated test scripts that reduced testing time by 40%",
      "Worked in Agile sprints to report bugs and helped developers fix issues quickly, reducing production bugs by 30%"
    ],
  },
  {
    id: 4,
    company: "PwC",
    position: "Salesforce Cloud Trainee",
    type: "Apprenticeship",
    duration: "Jul 2025 - Aug 2025",
    location: "India",
    description: [
      "Trained in Cloud technologies, Salesforce CRM, automation, and data analytics",
      "Assisted in developing cloud-based solutions and automation workflows"
    ],
  },
  {
    id: 5,
    company: "Showera",
    position: "Web Developer",
    type: "Internship",
    duration: "Nov 2024 - Feb 2025",
    location: "Remote",
    description: [
      "Designed and implemented backend architecture using the MVC design pattern, resulting in a 25% code maintainability improvement",
      "Developed RESTful APIs for movie ticket booking and scanning, leading to a 30% faster booking process",
      "Created unified APIs improving cross-platform performance by 20%"
    ],
  },
  {
    id: 6,
    company: "TailUX",
    position: "FrontEnd Developer",
    type: "Internship",
    duration: "Mar 2024 - Jun 2024",
    location: "Remote",
    description: [
      "Developed frontend for e-commerce platform using React and JavaScript",
      "Built product listing pages, shopping cart, and checkout flow with React components",
      "Connected frontend with backend APIs to display products, manage cart, and process orders",
      "Created responsive layouts using CSS3 and HTML5 for better mobile experience"
    ],
  }
];

export const projects = [
  {
    id: 0,
    title: "Blend",
    description: "The ticketing and event platform I lead as CTO. Multi-tenant, built for sell-outs: a waiting room load-tested for 1M users, atomic seat holds, fail-closed payments across 11 rails, door scanning and Blenny, an AI agent on 671 internal tools.",
    tags: ["System Design", "Multi-Tenant", "Payments", "AI Agents"],
    icon: "🎟️",
    link: "https://blendapp.ai",
    image: "/projects/blend.jpg",
    featured: true
  },
  {
    id: 1,
    title: "AllowBox",
    description: "Led 100% of front-end development for a scalable multi-tenant SaaS platform using React, Next.js, and Turborepo. Improved UI performance by ~40% and enhanced workflows across 4 major panels resulting in ~30% faster navigation.",
    tags: ["React", "Next.js", "Turborepo", "SaaS"],
    icon: "🏫",
    link: "https://allow-box-frontend-web.vercel.app/",
    image: "/projects/allow.jpg",
    featured: true
  },
  {
    id: 2,
    title: "SwiftPatch",
    description: "The mobile deployment platform for React Native teams. Push deployments instantly, roll back in seconds, and monitor every release. Like Vercel, but for mobile.",
    tags: ["React Native", "Deployment", "CI/CD", "SaaS"],
    icon: "🚀",
    link: "https://swiftpatch.io",
    image: "/projects/Swift_patch.jpg",
    featured: true
  },
  {
    id: 3,
    title: "LitterLift",
    description: "Smart IoT solution with camera-enabled bin that captures litter, uploads to dashboard, and coordinates municipal cleanup using Google APIs.",
    tags: ["IoT", "Computer Vision", "Maps API"],
    icon: "🗑️",
    video: "https://drive.google.com/file/d/152vUByZILcnee_o-SyZ206mfWms-zVfu/preview",
    link: "https://litter-lift.vercel.app/",
    image: "/projects/Litterlift.jpg",
    featured: false
  },
  {
    id: 4,
    title: "Banking Management",
    description: "Comprehensive banking management system handling user accounts, transactions, and admin analytics with secure authentication.",
    tags: ["Java", "OOP", "MySQL"],
    icon: "🏦",
    link: "http://banking-management.gt.tc/",
    image: "/projects/banking.jpg",
    featured: false
  }
];

export const skills = {
  "System Design": ["Distributed Systems", "Multi-Tenant Architecture", "Event Queues", "Zero-Downtime Deploys", "Caching & TTL", "Idempotency"],
  "Platform": ["Next.js", "React", "React Native", "Node.js", "TypeScript", "MongoDB", "Redis", "AWS"],
  "AI & Data": ["AI Agents", "MCP", "Session Replay", "Heatmaps", "Data Warehouse"],
  "Go-To-Market": ["SEO / GEO", "Google Ads", "Sales Pipeline", "Marketing Pipeline", "GTM Engineering"]
};

export const typewriterRoles = [
  "Chief Technology Officer",
  "System Design at Scale",
  "Zero-Downtime Platforms",
  "Go-To-Market Engineer"
];

export const stats = {
  commitsLabel: "30,000+",
  commitsYear: "2026",
  linkedInImpressions: "540K+",
  yearsExperience: "2+",
  projectsCount: "5+",
  hackathons: "2× Winner",
  hackathonsSubtitle: "2× Runner-up",
  testSuites: "100+",
  testSuitesSubtitle: "Manual & Automated"
};

export const scaleStats = [
  { value: 300000, suffix: "+", label: "People served across parallel events" },
  { value: 0, suffix: "", label: "Double bookings" },
  { value: 11, suffix: "", label: "Payment rails, fail-closed" },
  { value: 671, suffix: "", label: "Internal tools behind Blenny" },
];

export const writing = [
  {
    platform: "Medium",
    handle: "@sahil_520",
    href: "https://medium.com/@sahil_520",
    blurb: "Long-form notes on system design, scaling live events and building a platform that survives sell-outs.",
  },
  {
    platform: "dev.to",
    handle: "sahilsblend90",
    href: "https://dev.to/sahilsblend90",
    blurb: "Hands-on engineering write-ups: queues, caching, payments and the bugs that taught us the most.",
  },
  {
    platform: "Blend Engineering",
    handle: "blendapp.ai/engineering",
    href: "https://blendapp.ai/engineering",
    blurb: "Write-ups from the platform I lead: what we built, what broke, and what we measured.",
  },
];

const ENG = "https://blendapp.ai/engineering";

export const blendArticles = [
  { title: "How ticketing sites stop double booking a seat", tag: "Concurrency", href: `${ENG}/seat-hold-during-payment` },
  { title: "Checkout audit: 18 rounds and 170 defects before a big sale", tag: "Reliability", href: `${ENG}/checkout-audit-18-rounds-before-big-sale` },
  { title: "Door scanner for 3,000 shows in one season", tag: "Scale", href: `${ENG}/door-scanner-3000-shows` },
  { title: "Replace polling with live updates on a seat map", tag: "Real-time", href: `${ENG}/replace-polling-with-live-updates-seat-map` },
  { title: "Stripe Connect direct charges: the webhook we missed", tag: "Payments", href: `${ENG}/stripe-connect-direct-charges-webhook` },
  { title: "Pay for one ticket, get several QR codes: a checkout bug", tag: "Postmortem", href: `${ENG}/checkout-ticket-over-issue-bug` },
  { title: "Stale prices from a correct CDN cache: an ETag bug", tag: "Caching", href: `${ENG}/cdn-etag-stale-prices` },
  { title: "MongoDB unique index missing in production", tag: "Databases", href: `${ENG}/mongodb-unique-index-missing-in-production` },
  { title: "AI agent guardrails: 4 actions our agent never takes", tag: "AI Agents", href: `${ENG}/ai-agent-guardrails-never-actions` },
];

export const blendEngineeringIndex = ENG;

export const marqueeWords = [
  "300,000+ people served",
  "Zero double bookings",
  "Zero-downtime deploys",
  "1M-user waiting room",
  "11 payment rails",
  "Atomic seat holds",
  "671 tools behind Blenny",
  "SEO · GEO · Google Ads",
];

export type Experience = typeof experiences[number];
export type Project = typeof projects[number];
