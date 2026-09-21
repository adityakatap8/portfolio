import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study";
import { anuvu } from "@/content/projects";
export const metadata: Metadata = {
  title: "Anuvu Image Processing Portal — Engineering Case Study", description: anuvu.summary,
  alternates: { canonical: "/projects/anuvu/" },
  openGraph: { title: "Anuvu Image Processing Portal — Aditya Katap", description: anuvu.summary, url: "/projects/anuvu/", type: "article" },
  twitter: { card: "summary", title: "Anuvu Image Processing Portal — Aditya Katap", description: anuvu.summary },
};
export default function AnuvuPage() { return <CaseStudy project={anuvu} />; }
