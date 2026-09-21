import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study";
import { mediashippers } from "@/content/projects";
export const metadata: Metadata = {
  title: "MediaShippers — Engineering Case Study", description: mediashippers.summary,
  alternates: { canonical: "/projects/mediashippers/" },
  openGraph: { title: "MediaShippers — Aditya Katap", description: mediashippers.summary, url: "/projects/mediashippers/", type: "article" },
  twitter: { card: "summary", title: "MediaShippers — Aditya Katap", description: mediashippers.summary },
};
export default function MediaShippersPage() { return <CaseStudy project={mediashippers} />; }
