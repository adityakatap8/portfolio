import type { ReactNode } from "react";
export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={diagonal ? "M5 19 19 5M5 5h14v14" : "M4 12h16m-6-6 6 6-6 6"} /></svg>;
}
export function SectionHeading({ number, label, title, description }: { number: string; label: string; title: string; description?: string }) {
  return <div className="section-head"><div className="eyebrow">{number} / {label.toUpperCase()}</div><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}
export function Tags({ items }: { items: readonly string[] }) {
  return <ul className="tags" aria-label="Technologies and topics">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
export function Disclosure({ title, children, open = false }: { title: string; children: ReactNode; open?: boolean }) {
  return <details className="disclosure" open={open}><summary>{title}<span aria-hidden="true">+</span></summary><div className="disclosure-content">{children}</div></details>;
}
