import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { siteConfig } from "@/content/profile";
import { About, TechStack, FeaturedProjects, Engineering, AiDirection, Mingloo, Experience, EducationAndLearning, Contact } from "@/components/home-sections";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const person = {
    "@context": "https://schema.org", "@type": "Person", name: siteConfig.name,
    jobTitle: siteConfig.role, url: siteConfig.url, description: siteConfig.description,
    address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Walchand Institute of Technology" },
    worksFor: { "@type": "Organization", name: "Entertainment Technologists" },
    knowsAbout: ["React", "Node.js", "PostgreSQL", "AWS S3", "Full-stack application development"],
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin].filter(Boolean),
  };
  return <main id="main"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} /><Hero /><About /><TechStack /><FeaturedProjects /><Engineering /><AiDirection /><Mingloo /><Experience /><EducationAndLearning /><Contact /></main>;
}
