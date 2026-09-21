export type CaseStudy = {
  slug: string; number: string; title: string; category: string; summary: string;
  role: string; duration?: string; team?: string; stack: string[];
  facts: { value: string; label: string }[];
  problem: string; approach: string; ownership: string[];
  challenges: { title: string; problem: string; solution: string; tradeoff: string }[];
  impact: string[]; takeaways: string[];
};

export const anuvu: CaseStudy = {
  slug: "anuvu", number: "01", title: "Anuvu Image Processing Portal",
  category: "PRODUCTION / CLIENT-FACING",
  summary: "End-to-end ownership of a portal connecting large-scale asset indexing, searchable metadata, and a multi-service image-processing pipeline.",
  role: "Full Stack Engineer / End-to-End Project Owner",
  duration: "January 2025 — Present",
  team: "Two engineers: myself and a Java image-processing developer.",
  stack: ["React", "Node.js", "Express.js", "PostgreSQL", "AWS S3", "Redis", "Okta / Auth0", "RBAC", "Datadog", "Java image-processing services", "Cloudinary"],
  facts: [{ value: "900,000+", label: "S3 objects in the system" }, { value: "~18,000", label: "Historical titles" }, { value: "~10 → 20", label: "PostgreSQL pool connections" }],
  problem: "Hundreds of thousands of media assets need to be discoverable, manageable, and available to an image-processing workflow. The application also handles approximately 18,000 historical titles. Relying only on a traditional 24-hour S3 Inventory cycle leaves a gap between changing storage and the metadata available to the application.",
  approach: "Keep the user interface, application APIs, metadata layer, and image-processing services distinct. React communicates with Node.js / Express APIs. PostgreSQL persists searchable metadata, Redis caches expensive image-related information, and Java services handle image-processing workloads. AWS S3 and Cloudinary participate in the asset pipeline.",
  ownership: ["Client requirement and technical discussions", "Estimation and architecture decisions", "React frontend and Node.js backend development", "Database work and AWS integration", "Authentication and authorisation", "Performance optimisation", "Deployment-related work and production support", "Phase 2 development and production troubleshooting"],
  challenges: [
    { title: "Indexing 900,000+ S3 objects", problem: "Expose useful asset metadata without treating a large S3 collection as one operation or relying only on a daily inventory.", solution: "Worked on near-real-time indexing using S3 pagination, batching, incremental and scheduled processing, metadata persistence, and database indexing. The application can work with indexed metadata instead of repeatedly scanning storage.", tradeoff: "Freshness must be balanced with processing cost and operational load. Near-real-time describes the approach; no refresh SLA is asserted." },
    { title: "Making historical titles usable", problem: "Approximately 18,000 historical titles bring title and image metadata into the same application workflow.", solution: "Process title/image metadata and persist it in a form that can be searched and managed through the portal.", tradeoff: "Bulk data processing and interactive requests have different responsibilities and should be designed accordingly." },
    { title: "Tuning PostgreSQL connections", problem: "Application concurrency needs to fit the database's available connection capacity.", solution: "Optimised connection pooling by increasing the pool from approximately 10 to 20 connections while considering PostgreSQL max_connections.", tradeoff: "More connections are not automatically faster. Pool sizing needs to respect the database budget and the total number of application instances." },
    { title: "Avoiding repeated image operations", problem: "Repeatedly obtaining image dimensions and frequently accessed metadata can perform the same expensive work many times.", solution: "Used Redis to cache image-related information such as dimensions and frequently accessed metadata, reducing repeated expensive operations.", tradeoff: "Cached metadata needs a freshness strategy. No particular hit rate, TTL, or measured latency improvement is claimed." },
    { title: "Improving the full request path", problem: "Frontend loading, unnecessary requests, heavy image operations, and backend work all influence the experience.", solution: "Worked on lazy loading, LCP/FCP optimisation, image optimisation, fewer unnecessary requests, caching, and asynchronous processing, with worker threads where appropriate for the workload.", tradeoff: "Deferring work, caching it, and parallelising it solve different problems. Optimisation needs to address the actual bottleneck." },
    { title: "Controlling access across services", problem: "User identity and asset access cross the frontend, API, and storage boundaries.", solution: "Used Okta/Auth0, JWT, RBAC, and presigned S3 URLs to support controlled access to assets while keeping frontend, API, and storage responsibilities separate.", tradeoff: "Authentication, authorisation, and storage access are distinct checks. These controls do not imply an audit, certification, or security guarantee." },
  ],
  impact: ["A production portal spanning client requirements, application development, cloud integration, and ongoing support.", "An indexing approach for a system involving 900,000+ S3 objects, alongside approximately 18,000 historical titles.", "Reduced repetition of expensive image-related operations through caching, with frontend and backend optimisation work across the request path.", "Continued ownership through phase 2 development and production issue investigation."],
  takeaways: ["Scale changes how data should be discovered: an indexed metadata layer is a different responsibility from object storage.", "Connection pools and caches are bounded resources, not universal performance fixes.", "A small team benefits from explicit service boundaries and clear ownership of application versus image-processing work."],
};

export const mediashippers: CaseStudy = {
  slug: "mediashippers", number: "02", title: "MediaShippers", category: "PRODUCTION / MEDIA PLATFORM",
  summary: "Full-stack engineering for a media and content management platform spanning 4,000+ titles, cloud storage, authentication, and deployment.",
  role: "Full-stack development",
  stack: ["React", "Node.js", "Express", "MongoDB", "AWS S3", "Docker", "Nginx", "PM2", "Okta", "Presigned URLs"],
  facts: [{ value: "4,000+", label: "Titles on the platform" }],
  problem: "A media/content management and processing platform needs to connect title records, application interactions, and cloud-hosted assets while managing identity and deployment concerns.",
  approach: "Use React for the interface, Node.js / Express for application APIs, MongoDB for application data, and AWS S3 for media storage. Okta supports authentication, while presigned URLs provide controlled asset access. Docker, Nginx, and PM2 form part of the deployment toolset.",
  ownership: ["Full-stack application development", "Media and content management workflows", "Cloud storage integration", "Authentication and presigned asset access", "Scalable API design", "Deployment-related engineering"],
  challenges: [
    { title: "Connecting media and application data", problem: "The platform covers 4,000+ titles and needs a clear separation between application records and media objects.", solution: "Worked across React, Node.js / Express, MongoDB, and AWS S3 to connect media management with the application's data and API layers.", tradeoff: "Media bytes and application metadata have different access and storage concerns; explicit responsibilities support clearer API design." },
    { title: "Identity and access to stored assets", problem: "Application authentication and access to cloud-hosted media are related but separate concerns.", solution: "Worked with Okta authentication and presigned S3 URLs as part of the application's asset-access flow.", tradeoff: "A signed asset URL provides scoped access; the application must still make the relevant authorisation decisions." },
    { title: "Taking the application into deployment", problem: "The application needs an operating environment beyond local development.", solution: "Worked with Docker, Nginx, and PM2 in the deployment toolset alongside the Node.js application.", tradeoff: "Container packaging, request routing, and process management serve different operational responsibilities." },
  ],
  impact: ["Full-stack contribution to a media/content management and processing platform covering 4,000+ titles.", "Work spanning application interfaces, backend APIs, storage access, authentication, and deployment."],
  takeaways: ["Media platforms benefit from clear boundaries between metadata, storage, and access control.", "A production feature includes how it is deployed and operated, as well as its frontend and API code."],
};
