import { s } from "framer-motion/client";

export const personalInfo = {
  name: "Thomas Gil",
  title: "Full-Stack Developer · AI-Augmented",
  tagline:
    "I ship production-ready apps in weeks, not months. Clean architecture, tested code, zero technical debt.",
  email: "thomas.gil.dev@gmail.com",
  location: "Full Remote",
  availability: "Open to freelance & full-time roles",
  website: "www.thomas-gil.fr",
  phone: "+33 7 62 50 70 97",
  social: {
    github: "https://github.com/ThomasGil92",
    linkedin: "https://linkedin.com/in/thomas-gil-dev-web",
    malt: "https://www.malt.fr/profile/thomasgil",
  },
};

export const experiences = [
  {
    id: 1,
    company: "CAMPA",
    role: "Fullstack Developer",
    period: "2025",
    description:
      "Built an OCR platform that cut manual entry time by 90%. Now processing 5,000+ documents monthly with zero errors.",
    technologies: [
      "Next.js",
      "Nest.js",
      "AWS Textract",
      "TypeScript",
      "AWS S3",
    ],
  },
  {
    id: 2,
    company: "FLUENTICA",
    role: "Fullstack Developer",
    period: "2024",
    description:
      "Shipped a language learning SaaS with clean architecture and OpenAI integration. 100% tested domain — refactoring without fear.",
    technologies: ["Next.js", "Supabase", "TypeScript", "Redux", "Vitest"],
  },
  {
    id: 3,
    company: "ECOLE O'CLOCK",
    role: "Fullstack Trainer",
    period: "2022 - 2024",
    description:
      "Trained 300+ developers in fullstack development. 87% satisfaction rate. 83% landed jobs within 2 years.",
    technologies: ["React", "Node.js", "Svelte.js", "TDD", "Accessibility"],
  },
  {
    id: 4,
    company: "INTEGRATIVE PHENOMICS",
    role: "Fullstack Developer",
    period: "2022 - 2023",
    description:
      "Built B2B/B2C apps for microbiome analysis with D3.js visualizations and automated PDF reports. Cut analysis time by 70%.",
    technologies: ["Next.js", "Supabase", "D3.js", "Firebase", "TailwindCSS"],
  },
];

export const projects = [
  {
    id: 1,
    title: "OCR Document Platform",
    description:
      "OCR platform that automates invoice and document processing. No more manual data entry.",
    longDescription:
      "Full-stack document management system with automated OCR via AWS Textract. Features manual validation interface, real-time tracking (SSE), and advanced extraction rules for multi-page documents.",
    image: "/logo-campa.svg",
    technologies: [
      "Next.js",
      "Nest.js",
      "AWS Textract",
      "AWS S3",
      "TypeScript",
    ],
    metrics: [
      { label: "Time Saved", value: "90%" },
      { label: "Docs/Month", value: "5,000+" },
      { label: "Accuracy", value: "100%" },
    ],
    links: {
      live: undefined,
      github: undefined,
    },
    featured: true,
  },
  {
    id: 2,
    title: "Fluentica SaaS",
    description:
      "Language learning SaaS powered by OpenAI. Clean architecture that makes adding features painless.",
    longDescription:
      "Modular language learning platform built with clean architecture principles. OpenAI handles prompt management and dynamic content generation. 100% tested domain with Vitest.",
    image: "/fluentica.png",
    technologies: ["Next.js", "Supabase", "OpenAI", "Redux", "Vitest"],
    metrics: [
      { label: "Test Coverage", value: "100%" },
      { label: "Architecture", value: "Clean" },
      { label: "SSR", value: "Yes" },
    ],
    links: {
      live: undefined,
      github: undefined,
    },
    featured: true,
  },
  {
    id: 3,
    title: "Microbiome Analytics",
    description:
      "B2B/B2C apps for microbiome analysis. Scientific visualizations and automated PDF reports.",
    longDescription:
      "Patient dashboards with D3.js scientific visualizations, automated PDF report generation, and Firebase back-office for managing articles and analyses.",
    image: "/IMG_1175.PNG",
    technologies: ["Next.js", "D3.js", "Supabase", "Firebase", "TailwindCSS"],
    metrics: [
      { label: "Time Saved", value: "70%" },
      { label: "Team Size", value: "6" },
      { label: "Apps Built", value: "2" },
    ],
    links: {
      live: undefined,
      github: undefined,
    },
    featured: true,
  },
  {
    id: 4,
    title: "Developer Training",
    description:
      "Trained 300+ developers at O'clock. Real team projects, code reviews, and job-ready skills.",
    longDescription:
      "Real team projects with code review, CI/CD, and deployment. Continuously adapted content based on learner feedback to maximize job placement outcomes.",
    image: "/oclock.png",
    technologies: ["React", "Node.js", "Svelte.js", "TDD", "Accessibility"],
    metrics: [
      { label: "Students", value: "300+" },
      { label: "Satisfaction", value: "87.2%" },
      { label: "Job Rate", value: "83%" },
    ],
    links: {
      live: undefined,
      github: undefined,
    },
    featured: true,
  },
];

export const skills = {
  frontend: ["React", "Next.js", "TypeScript", "TailwindCSS", "Shadcn"],
  backend: ["Nest.js", "Node.js", "Supabase", "Firebase", "Directus"],
  tools: ["Docker", "Vercel", "Vitest", "Jest", "Cypress"],
  practices: [
    "Clean Architecture",
    "TDD / BDD",
    "Accessibility",
    "CI/CD",
    "Remote Work",
  ],
};

export const testimonials = [
  {
    id: 1,
    name: "Timothy Swartz",
    role: "Scientific Program Director",
    company: "Integrative Phenomics",
    content: `It was a pleasure working with Thomas on our front-end JavaScript development needs!
      \nThomas was dedicated to his work and very flexible and responsive to the project's needs. Furthermore, he offered excellent solutions to meet and exceed the project's requirements.`,
    avatar: "/avatars/1516761698653.jpeg",
  },
  {
    id: 2,
    name: "Nicolas Ramel",
    role: "Lead Developer",
    company: "CAMPA",
    content: `Thomas worked with our company as a freelance developer on several large-scale projects. His collaboration proved to be highly productive and fully met our expectations.

Technical Skills
Thomas demonstrated excellent expertise in both frontend and backend development. His versatility allowed him to adapt quickly to our various projects and provide relevant technical solutions. He integrated seamlessly into our existing development processes.

Quality of Work
Thomas showed great respect for our deployment procedures and quality standards. His code is clean, well-documented, and aligned with industry best practices. This level of rigor enabled us to maintain a high standard of quality across all deliverables.

Commitment and Reliability
All projects entrusted to Thomas were successfully completed on time. His ability to accurately estimate workloads and honor his commitments is a significant asset.

Conclusion
I wholeheartedly recommend Thomas for any web development assignment. His technical expertise, reliability, and professionalism make him a trusted and valuable collaborator.`,
    avatar: "/avatars/1533983627444.jpeg",
  },
  {
    id: 3,
    name: "Cyrille Lafont",
    role: "Head of operations",
    company: "Theodo",
    content: `On a été très satisfait de l'accompagnement de Thomas qui est très professionnel et a livré un travail de qualité dans les délais.
Je recommande !`,
    avatar: "/avatars/gaticasj92thbwmksbuy.png",
  },
];

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
