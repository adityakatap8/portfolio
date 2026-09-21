type Step = { name: string; detail: string };

const pipeline: Step[] = [
  { name: "React", detail: "Frontend" },
  { name: "Node / Express", detail: "Application API" },
  { name: "PostgreSQL + Redis", detail: "Metadata & cache" },
  { name: "AWS S3", detail: "Source assets" },
  { name: "Java", detail: "Image processing" },
  { name: "Cloudinary", detail: "Image pipeline" },
  { name: "AWS S3", detail: "Processed assets" },
];

export function Flow({ steps, label, variant = "default" }: { steps: Step[]; label: string; variant?: "default" | "compact" }) {
  return <ol className={`flow flow-${variant}`} aria-label={label}>{steps.map((step, index) => <li key={`${step.name}-${index}`}><span className="flow-index">{String(index + 1).padStart(2, "0")}</span><strong>{step.name}</strong><span className="flow-detail">{step.detail}</span>{index < steps.length - 1 && <span className="flow-arrow" aria-hidden="true">↓</span>}</li>)}</ol>;
}

export function AnuvuDiagram({ compact = false }: { compact?: boolean }) {
  return <figure className={`architecture-panel ${compact ? "architecture-compact" : ""}`}>
    <div className="diagram-heading"><span className="eyebrow">ANUVU / SYSTEM OVERVIEW</span><span className="diagram-badge">Conceptual</span></div>
    <div className="auth-boundary"><span className="auth-symbol" aria-hidden="true">⌑</span><strong>Okta / Auth0</strong><span>Identity · JWT · RBAC</span></div>
    <Flow steps={pipeline} label="Conceptual Anuvu application and image-processing flow" variant={compact ? "compact" : "default"} />
    {!compact && <figcaption>Logical responsibilities, rather than a literal network topology. The frontend calls Node.js APIs; Java handles image processing. Access to S3 assets is controlled through presigned URLs.</figcaption>}
  </figure>;
}

export function IndexingDiagram() {
  return <figure className="architecture-panel indexing-diagram"><div className="diagram-heading"><span className="eyebrow">S3 / INDEXING WORKFLOW</span><span className="diagram-badge">900,000+ objects</span></div><Flow steps={[
    { name: "Scheduled processing", detail: "Incremental runs" },
    { name: "S3 pagination", detail: "Read manageable pages" },
    { name: "Batch processing", detail: "Process object metadata" },
    { name: "PostgreSQL", detail: "Persist & index metadata" },
    { name: "Application APIs", detail: "Searchable asset records" },
  ]} label="S3 metadata indexing workflow" /><figcaption>A near-real-time indexing approach to complement the traditional 24-hour S3 Inventory cycle. No specific refresh interval or throughput is claimed.</figcaption></figure>;
}

export function AgentDiagram() {
  return <figure className="architecture-panel agent-diagram"><div className="diagram-heading"><span className="eyebrow">EXPLORATION / API AS A TOOL</span><span className="diagram-badge">Learning concept</span></div><Flow steps={[
    { name: "User", detail: "A natural-language request" },
    { name: "AI agent", detail: "Select an appropriate tool" },
    { name: "Tool / API", detail: "Call an existing backend" },
    { name: "PostgreSQL / S3", detail: "Retrieve permitted data" },
    { name: "Result", detail: "Return useful context" },
  ]} label="Exploratory AI agent tool integration" /><figcaption>Example: “Search processed media titles by airline name and job ID.” This is an exploration, not a shipped production feature.</figcaption></figure>;
}
