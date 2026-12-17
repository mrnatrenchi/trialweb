export interface ServicePractice {
  code: string;
  id: string;
  shortLabel: string;
  title: string;
  summary: string;
  problemSolved: string;
  deliverables: string[];
  handoffArtifacts: string[];
  typicalScope: string;
}

export const SERVICE_PRACTICES: ServicePractice[] = [
  {
    code: 'PATH-01',
    id: 'web-systems',
    shortLabel: 'Web Systems',
    title: 'Custom Web & Product Applications',
    summary:
      'Production frontend and full-stack software built with strict TypeScript contracts, predictable state models, and accessible component libraries.',
    problemSolved:
      'When off-the-shelf SaaS breaks down under domain-specific workflows, or an early prototype needs to be rebuilt into durable software.',
    deliverables: [
      'React & TypeScript application architecture',
      'Design-system component libraries & tokens',
      'End-to-end typed API integration',
      'Automated unit, integration, and browser tests',
    ],
    handoffArtifacts: [
      'Component Spec & Token Sheet',
      'Typed OpenAPI / Schema Contracts',
      'CI Test & Build Pipeline',
    ],
    typicalScope: 'Client portals, B2B product surfaces, internal operations suites',
  },
  {
    code: 'PATH-02',
    id: 'mobile-systems',
    shortLabel: 'Mobile Apps',
    title: 'Mobile & Cross-Platform Systems',
    summary:
      'Responsive iOS and Android applications engineered for offline resilience, tight memory budgets, and consistent interaction cadence.',
    problemSolved:
      'When field teams or end users need reliable mobile execution without maintaining two drifting codebases or brittle WebView wrappers.',
    deliverables: [
      'React Native / native module architecture',
      'Local-first persistence and background sync',
      'Release automation & crash telemetry wiring',
      'Platform-specific accessibility and input polish',
    ],
    handoffArtifacts: [
      'Offline Sync State Diagram',
      'Automated Store Signing & Release Pipeline',
      'Performance & Cold-Start Baseline',
    ],
    typicalScope: 'Customer-facing mobile products, field companion tools, companion hardware apps',
  },
  {
    code: 'PATH-03',
    id: 'developer-tools',
    shortLabel: 'DevTools',
    title: 'Developer Tools & Internal Platforms',
    summary:
      'CLIs, SDKs, build tooling, and internal developer portals that remove manual bottlenecks and enforce repeatable engineering standards.',
    problemSolved:
      'When engineering teams lose hours every week to fragile scripts, inconsistent deployments, or undocumented internal APIs.',
    deliverables: [
      'Typed SDKs, CLI workflows, and code generators',
      'Internal admin consoles and telemetry dashboards',
      'Schema validation, linting, and release tooling',
      'Clear technical documentation and migration guides',
    ],
    handoffArtifacts: [
      'Published SDK / CLI Package',
      'Versioned Reference Documentation',
      'Maintainer Runbook',
    ],
    typicalScope: 'Public API SDKs, developer consoles, deployment and QA automation',
  },
  {
    code: 'PATH-04',
    id: 'scalable-architecture',
    shortLabel: 'Architecture',
    title: 'Scalable Architecture & API Foundations',
    summary:
      'Clean service boundaries, relational data modeling, and fault-tolerant APIs designed to stay legible as traffic and team size grow.',
    problemSolved:
      'When slow queries, tightly coupled monoliths, or ad-hoc integrations stall product releases and turn minor changes into production risk.',
    deliverables: [
      'Domain-driven schema & relational data design',
      'REST / GraphQL / RPC service engineering',
      'Queue workers, idempotency, and observability',
      'Load profiling and incremental legacy migration',
    ],
    handoffArtifacts: [
      'Architecture Decision Records (ADRs)',
      'Infrastructure-as-Code Modules',
      'Observability & Alerting Spec',
    ],
    typicalScope: 'Core platform APIs, data pipelines, multi-tenant backend foundations',
  },
];
