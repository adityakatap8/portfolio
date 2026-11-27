import Link from "next/link";
import { engineeringProfile, learning, siteConfig, stack } from "@/content/profile";
import { anuvu } from "@/content/projects";
import { AgentDiagram, IndexingDiagram } from "./architecture";
import { Arrow, Disclosure, SectionHeading, Tags } from "./ui";

export function About() {
  return <section id="biography"><div className="about-grid"><SectionHeading number="02" label="Engineering profile" title="Owning the whole picture." /><div className="prose"><p>I’m a Full Stack Engineer based in Pune, India, with 6+ years of overall IT experience and approximately 4+ years of hands-on experience building full-stack applications.</p><p>At Entertainment Technologists, my work spans client discussions, architecture decisions, React interfaces, Node.js APIs, databases, AWS integration, and production support.</p><p>I’m building on that foundation with Java, the Spring ecosystem, and AI application engineering.</p></div></div><div className="profile-grid">{engineeringProfile.map(item => <article key={item.number}><span className="eyebrow">{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>;
}

const primaryStack = [
  { icon: "</>", name: "React / Next.js", category: "Frontend" },
  { icon: "N", name: "Node.js", category: "Backend" },
  { icon: "SQL", name: "PostgreSQL", category: "Database" },
  { icon: "aws", name: "AWS", category: "Cloud" },
  { icon: "[▤]", name: "Docker", category: "Containers" },
  { icon: "{J}", name: "Java", category: "Currently learning" },
];
export function TechStack() {
  return <section id="stack"><SectionHeading number="03" label="Tech stack" title="Tools of the trade." description="From the browser to the cloud." /><div className="stack-grid">{primaryStack.map(item => <div key={item.name}><span className="stack-icon">{item.icon}</span><h3>{item.name}</h3><p>{item.category}</p></div>)}</div><div className="stack-details">{stack.map(group => <Disclosure key={group.title} title={group.title}><p>{group.note}</p><Tags items={group.items} /></Disclosure>)}</div></section>;
}

export function FeaturedProjects() {
  return <section id="projects"><SectionHeading number="04" label="Projects" title="A closer look at the work." description="Three projects. The details behind each build." /><article className="featured"><div className="project-title"><span className="project-number">01 / FEATURED PROJECT</span><h3>Anuvu Image<br />Processing Portal</h3><p>Image processing · Web application</p><Link href="/projects/anuvu/" className="text-link">Explore the case study <span aria-hidden="true">↗</span></Link></div><div className="project-visual" aria-label="Case study topics"><span className="visual-label">CASE STUDY / ANUVU</span><div className="topic"><span>01</span> Architecture</div><div className="topic"><span>02</span> Technologies</div><div className="topic"><span>03</span> Contributions</div><div className="topic"><span>04</span> Performance</div></div><div id="anuvu-details" className="details"><Disclosure title="Architecture"><p>{anuvu.approach}</p><p>900,000+ S3 objects and approximately 18,000 historical titles. A near-real-time indexing approach uses pagination, batches, scheduled incremental processing, and persisted metadata.</p><Link href="/projects/anuvu/#architecture" className="text-link">View the architecture <span>↗</span></Link></Disclosure><Disclosure title="Technologies"><Tags items={anuvu.stack} /></Disclosure><Disclosure title="My contributions"><p>Full Stack Engineer / End-to-End Project Owner · January 2025 — Present.</p><p>Working alongside one Java image-processing developer, I handle client requirements, technical discussions, estimation, architecture, frontend and backend development, database work, AWS integration, access control, performance, deployment-related work, production support, and phase 2 development.</p></Disclosure><Disclosure title="Performance improvements"><p>PostgreSQL connection pooling was increased from approximately 10 to 20 connections while considering max_connections. Redis caches image dimensions and frequently accessed metadata to reduce repeated expensive operations.</p><p>Further work covers lazy loading, LCP/FCP optimisation, image optimisation, fewer unnecessary requests, caching, asynchronous processing, and worker threads where appropriate. No unsupported benchmark improvements are claimed.</p></Disclosure></div></article><div className="other-projects"><article><span className="project-number">02 / PROJECT</span><h3>MediaShippers</h3><p>Media/content management and processing for 4,000+ titles, spanning React, Node.js, MongoDB, AWS S3, authentication, and deployment.</p><Link href="/projects/mediashippers/" className="text-link">Read the case study <span>↗</span></Link></article><article><span className="project-number">03 / PERSONAL & EXPERIMENTAL</span><h3>Mingloo</h3><p>A flexible visual workspace exploring semantic features, AI-powered content, and interactive 3D interfaces.</p><a href="#mingloo" className="text-link">Explore the concept <span>↘</span></a></article></div></section>;
}

export function Engineering() {
  return <section id="engineering"><SectionHeading number="05" label="Architecture / engineering" title="Behind the application." description="Design decisions from the Anuvu Image Processing Portal." /><IndexingDiagram /><div className="engineering-notes"><Disclosure title="Freshness and processing cost" open><p>For 900,000+ S3 objects, I worked on near-real-time indexing with pagination, batching, scheduled incremental processing, metadata persistence, and database indexing. This complements the traditional 24-hour S3 Inventory approach without claiming a specific refresh SLA.</p></Disclosure><Disclosure title="Database capacity and caching"><p>The PostgreSQL pool was increased from approximately 10 to 20 connections within the max_connections budget. Redis caches image dimensions and frequently accessed metadata to reduce repeated expensive operations.</p></Disclosure><Disclosure title="Access across application boundaries"><p>Okta/Auth0, JWT, RBAC, and presigned S3 URLs support controlled access to assets. The frontend, APIs, and storage have separate responsibilities; these controls do not imply a security certification.</p></Disclosure></div><Link href="/projects/anuvu/#architecture" className="text-link">View the full architecture <span>↗</span></Link></section>;
}

export function AiDirection() {
  return <section id="ai"><SectionHeading number="06" label="Engineering → AI" title="Where I’m going." description="Expanding from full-stack engineering into AI/ML and Agentic AI." /><div className="prose"><p>I’m exploring how production APIs can be exposed as tools for AI agents, using my existing backend and application experience as a foundation. This is my current learning direction, not a claim of production ML experience.</p></div><AgentDiagram /><Tags items={["Generative AI", "RAG", "LangGraph", "Agentic AI", "MLOps", "Vercel AI SDK", "AWS Bedrock", "AI-powered applications", "LLM tool integration"]} /></section>;
}

export function Mingloo() {
  return <section id="mingloo"><SectionHeading number="07" label="Personal / experimental projects" title="Mingloo." description="A flexible visual workspace for ideas, collections, and learning." /><div className="about-grid"><div className="prose"><p>The concept brings together calendars, mood boards, collections, word boards, language-learning boards, and semantic / AI-powered content.</p><p>It explores modern frontend architecture, AI application architecture, vector search, semantic features, interactive UI, and 3D interfaces.</p><p className="honesty-note">AI provider: planned / under exploration. These AI capabilities are an experimental direction, not a claimed production integration.</p></div><div className="mingloo-architecture"><span className="eyebrow">CURRENT ARCHITECTURE</span><div><span>Interface</span><strong>Next.js · Three.js · 3D Builder</strong></div><div><span>Application intelligence</span><strong>Vercel AI SDK · provider under exploration</strong></div><div><span>Data & retrieval</span><strong>PostgreSQL · vector database</strong></div></div></div></section>;
}

export function Experience() {
  return <section id="experience" className="experience"><SectionHeading number="08" label="Experience" title="The journey so far." /><div className="timeline"><article><span className="eyebrow">MAY 2024 — PRESENT</span><h3>Full Stack Engineer</h3><p className="company">Entertainment Technologists</p><p>Client-facing development, architecture decisions, cloud integration, performance optimisation, and production support. End-to-end ownership of Anuvu from January 2025, alongside a Java image-processing developer.</p></article><article><span className="eyebrow">DEC 2021 — JAN 2024</span><h3>Codify Software Services</h3><p>Earlier project work across an OTP Service, Insurance Transaction CMS, and Pharmacy CRM.</p><div className="earlier-projects"><h4>OTP Service</h4><p>Designed around OTP generation/delivery and API integration.</p><Tags items={["Node.js", "AWS SES", "AWS SNS", "Airtel DLT", "Auth Key API", "Swagger"]} /><div className="earlier-project-names"><span>Insurance Transaction CMS</span><span>Pharmacy CRM</span></div></div></article></div></section>;
}

export function EducationAndLearning() {
  return <><section id="education" className="about-grid"><SectionHeading number="09" label="Education" title="The foundation." /><div className="education-content"><span className="eyebrow">2015 — 2018</span><h3>Bachelor of Engineering — Electronics</h3><p>Walchand Institute of Technology</p><p>JLPT N5 certified · Currently learning Japanese N4.</p></div></section><section id="learning"><SectionHeading number="10" label="Currently learning" title="The next chapter." /><div className="learning-grid">{learning.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p><Tags items={item.tags} /></article>)}</div></section></>;
}

export function Contact() {
  const { links } = siteConfig;

  return (
    <section id="contact" className="about-grid">
      <SectionHeading
        number="11"
        label="Contact"
        title="Let’s build something."
        description="Full-stack engineering, backend systems, and thoughtful software. Pune, India."
      />
      <div className="contact-links">
        {links.email && <a href={`mailto:${links.email}`}>{links.email} <Arrow diagonal /></a>}
        {links.linkedin && <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow diagonal /></a>}
        {links.phone && <a href={`tel:${links.phone}`}>+91 88550 33534 <Arrow diagonal /></a>}
        <a href="/portfolio/resume.pdf" download="Aditya_Katap_Resume.pdf">Download Resume <Arrow /></a>
      </div>
    </section>
  );
}
