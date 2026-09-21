/** Add your real links here. Empty values never render as broken links. */
export const siteConfig = {
  name: "Aditya Katap",
  role: "Full Stack Engineer",
  location: "Pune, India",
  url: "https://adityakatap8.github.io/portfolio",
  description: "Aditya Katap, Full Stack Engineer in Pune, India. Production experience with React, Node.js, PostgreSQL and AWS, with a growing focus on Java and AI-powered applications.",
  links: {
    github: "https://github.com/adityakatap8",
    linkedin: "https://www.linkedin.com/in/aditya-katap-62767b198/",
    email: "adityakatap8@gmail.com",
    phone: "+918855033534",
    // Add public/resume.pdf, then set this to "/portfolio/resume.pdf".
    resume: "",
  },
};

export const navigation = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Engineering", href: "/#engineering" },
  { label: "AI", href: "/#ai" },
  { label: "Contact", href: "/#contact" },
];

export const engineeringProfile = [
  { number: "01", title: "End-to-end ownership", text: "Client discussions, estimation, architecture, implementation, deployment-related work, and production support." },
  { number: "02", title: "Systems behind the interface", text: "APIs, data models, cloud storage, asynchronous workloads, and the boundaries that keep them understandable." },
  { number: "03", title: "Performance in context", text: "From rendering and request patterns to database connections, caching, and large-scale asset processing." },
];

export const stack = [
  { title: "Frontend", note: "Interfaces & application state", items: ["JavaScript", "TypeScript", "React", "Next.js", "Redux", "TanStack Query", "HTML / CSS", "Tailwind CSS", "Responsive UI", "Performance optimisation"] },
  { title: "Backend & identity", note: "APIs & access boundaries", items: ["Node.js", "Express.js", "REST APIs", "API design", "Authentication / Authorisation", "JWT", "RBAC", "Okta", "Auth0"] },
  { title: "Data", note: "Persistence & caching", items: ["PostgreSQL", "MongoDB", "Redis", "Database optimisation", "Connection pooling"] },
  { title: "Cloud & infrastructure", note: "Storage, delivery & operations", items: ["AWS S3", "AWS SES", "AWS SNS", "AWS SQS", "Docker", "Nginx", "PM2", "Datadog"] },
  { title: "Engineering", note: "Designing for real workloads", items: ["HLD / LLD", "Asynchronous processing", "Worker threads", "Event-driven architecture", "Presigned URLs", "Cloud storage architecture", "Scalable data processing"] },
  { title: "Testing & workflow", note: "Validation & collaboration", items: ["Jest", "Cypress", "Postman", "Swagger", "Git", "Figma"] },
];

export const learning = [
  { title: "Java & Spring", description: "Building on production Node.js experience while developing capability in Java and the Spring ecosystem.", tags: ["Java", "Spring ecosystem"] },
  { title: "AI application engineering", description: "Exploring retrieval, agent workflows, and the operational foundations of intelligent applications.", tags: ["AI / ML", "Generative AI", "RAG", "LangGraph", "Agentic AI", "MLOps", "AWS Bedrock", "Vercel AI SDK"] },
  { title: "Japanese", description: "JLPT N5 certified. Currently working towards N4.", tags: ["JLPT N5", "Learning N4"] },
];
