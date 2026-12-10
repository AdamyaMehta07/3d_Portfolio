export const profile = {
  name: "Adamya Mehta",
  role: "Full-Stack Engineer",
  tagline: ["Full-stack engineer.", "AI products.", "Shipped solo."],
  email: "mehtaadamya7@gmail.com",
  phone: "+91 9183155787",
  linkedin: "https://linkedin.com/in/adamya-mehta",
  github: "https://github.com/AdamyaMehta07",
  portrait: "/images/portrait.jpg",
  summary:
    "Full-stack engineer, 1.5+ years. Founding engineer at Ujjain Samachar, and two live AI SaaS products shipped solo.",
      resume: "/Adamya_Mehta_Resume.pdf",
};

export const projects = [
  {
    id: "01",
    title: "AI Code Reviewer",
    stack: ["MERN", "Groq AI", "GitHub API"],
    stat: { value: "60%", label: "fewer LLM tokens" },
    blurb:
      "Reviews GitHub repos across 9 quality dimensions. Filters noise before the LLM sees it.",
    live: "https://aicodereviewer-ten.vercel.app/",
    repo: "https://github.com/AdamyaMehta07/aicodereviewer",
    slug: "aicodereviewer", count: 4, ext: "png",
  },
  {
    id: "02",
    title: "AI Resume to Portfolio",
    stack: ["React", "Node.js", "MongoDB", "Groq AI", "Netlify API"],
    stat: { value: "85%", label: "less build time" },
    blurb:
      "Turns a resume into a deployed portfolio in under 10 seconds, with one-click Netlify deploy.",
    live: "https://ai-resume2portfolio.vercel.app/",
    repo: "https://github.com/AdamyaMehta07/AI-resume2portfolio",
    slug: "airesume2portfolio", count: 8, ext: "png",
  },
  {
    id: "03",
    title: "InvoiceForge",
    stack: ["React", "Tailwind", "jsPDF"],
    stat: { value: "40%", label: "faster page load" },
    blurb:
      "Invoice generator with zero-layout-shift PDF export and 50+ invoices stored locally.",
    live: "https://invoice-forge-beige.vercel.app/",
    repo: "https://github.com/AdamyaMehta07/InvoiceForge",
    slug: "invoiceforge", count: 3, ext: "png",
  },
];

export const experience = [
  {
    role: "Founding Full Stack Engineer",
    company: "Ujjain Samachar",
    place: "Ujjain",
    period: "Jun 2026 - Present",
    points: [
      "Shaped roadmap, features and architecture with a 2-3 person founding team",
      "Built the full Next.js frontend for 200+ daily readers, mobile and desktop",
      "Worked on MongoDB structure and data workflows alongside the Python backend",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Affimintus",
    place: "Indore",
    period: "Jun 2025 - Dec 2025",
    points: [
      "Built MERN apps with MVC, 25% faster queries via indexing",
      "Reusable React components for consistent state management",
      "JWT and bcrypt auth workflows",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Jobsense",
    place: "Ujjain",
    period: "Apr 2023 - Oct 2023",
    points: [
      "Responsive layouts, 100% cross-browser accuracy",
      "Interactive UI modules with Flexbox and Grid",
    ],
  },
];

export const skills = {
  Frontend: ["React", "Next.js", "Tailwind CSS", "TanStack Query", "Framer Motion"],
  Backend: ["Node.js", "Express", "REST", "FastAPI", "JWT"],
  "AI / LLM": ["Groq API", "OpenAI", "Prompt Engineering", "LLM Pipelines"],
  Data: ["MongoDB", "MySQL", "PostgreSQL"],
  Languages: ["JavaScript", "TypeScript", "Java", "Python", "SQL"],
};

export const orbits = [
  { name: "Frontend", radius: 2.0, speed: 0.12, items: ["React", "Next.js", "TypeScript", "Tailwind", "R3F"] },
  { name: "Backend", radius: 3.1, speed: -0.09, items: ["Node.js", "Express", "FastAPI", "JWT", "REST"] },
  { name: "AI + Data", radius: 4.2, speed: 0.06, items: ["Groq", "OpenAI", "Prompt Eng", "MongoDB", "PostgreSQL"] },
];

// tagline: ["Full-stack engineer.", "AI products.", "Founding team."]

export const card = {
  ovr: 82,
  position: "FSE",
  club: "UJN",
  stats: [
    { key: "FRO", label: "Frontend", value: 88 },
    { key: "BAC", label: "Backend", value: 78 },
    { key: "AI", label: "AI / LLM", value: 80 },
    { key: "DB", label: "Database", value: 76 },
    { key: "DEP", label: "Deploy", value: 80 },
    { key: "SHP", label: "Shipping", value: 85 },
  ],
};

  