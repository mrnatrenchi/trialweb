export type StackLayerId = 'all' | 'client' | 'backend' | 'data' | 'delivery';

export interface StackLayer {
  id: Exclude<StackLayerId, 'all'>;
  index: string;
  label: string;
  principle: string;
  technologies: string[];
  standards: string[];
}

export const STACK_LAYERS: StackLayer[] = [
  {
    id: 'client',
    index: 'L1',
    label: 'Client & Interface Systems',
    principle:
      'Strict typing, semantic HTML, WCAG AA contrast, and lean bundles over heavy runtime abstractions.',
    technologies: [
      'React & TypeScript',
      'Next.js / Vite',
      'React Native',
      'Design Tokens & CSS Modules',
      'Playwright / Vitest',
    ],
    standards: [
      'Strict TypeScript compiler flags',
      'Keyboard & screen-reader verification',
      'Component boundary isolation',
    ],
  },
  {
    id: 'backend',
    index: 'L2',
    label: 'Services & API Boundaries',
    principle:
      'Explicit contracts, deterministic error handling, and idempotent operations built to survive retries.',
    technologies: [
      'Node.js / TypeScript',
      'Go',
      'Python (FastAPI)',
      'REST / OpenAPI 3.1',
      'GraphQL & WebSockets',
    ],
    standards: [
      'Schema-validated request/response payloads',
      'Rate limiting & explicit timeout budgets',
      'Zero-downtime contract versioning',
    ],
  },
  {
    id: 'data',
    index: 'L3',
    label: 'Data Modeling & Persistence',
    principle:
      'Normalized relational foundations first, backed by migrations, clear indexing, and intentional caching.',
    technologies: [
      'PostgreSQL',
      'Redis',
      'SQLite / Local-First Sync',
      'Message Queues & Workers',
      'Event Audit Logs',
    ],
    standards: [
      'Reversible versioned schema migrations',
      'Query plan inspection under load',
      'Strict tenant isolation & access controls',
    ],
  },
  {
    id: 'delivery',
    index: 'L4',
    label: 'Infrastructure, CI & Observability',
    principle:
      'Reproducible builds, infrastructure defined in version control, and telemetry that pinpoints root causes.',
    technologies: [
      'Docker & Containers',
      'Terraform / IaC',
      'GitHub Actions CI/CD',
      'AWS / GCP / Cloudflare',
      'OpenTelemetry & Structured Logs',
    ],
    standards: [
      'Automated checks on every pull request',
      'One-command reproducible local setup',
      'Actionable alerts tied to real SLOs',
    ],
  },
];
