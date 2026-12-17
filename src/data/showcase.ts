export interface CaseStudyBlueprint {
  id: string;
  code: string;
  category: string;
  statusTag: string;
  projectTitle: string;
  clientLabel: string;
  problemStatement: string;
  architectureSummary: string;
  stackTags: string[];
  outcomeMetrics: {
    label: string;
    value: string;
  }[];
  diagramNodes: string[];
}

export const SHOWCASE_BLUEPRINTS: CaseStudyBlueprint[] = [
  {
    id: 'case-01',
    code: 'BUILD-01',
    category: 'Custom Web & Product Application',
    statusTag: 'TEMPLATE SLOT — READY FOR REAL PROJECT',
    projectTitle: '[INSERT REAL PROJECT: B2B Product / Web Platform Title]',
    clientLabel: '[INSERT REAL CLIENT OR INDUSTRY: e.g. Logistics Ops Team]',
    problemStatement:
      '[INSERT REAL PROBLEM: Describe the concrete operational or engineering bottleneck that triggered this build.]',
    architectureSummary:
      '[INSERT REAL ARCHITECTURE: Outline the frontend architecture, core API boundary, data store, and key trade-off made.]',
    stackTags: ['React', 'TypeScript', 'PostgreSQL', 'OpenAPI'],
    outcomeMetrics: [
      { label: 'Primary Outcome', value: '[INSERT REAL METRIC]' },
      { label: 'Delivery Cadence', value: '[INSERT REAL TIMELINE]' },
    ],
    diagramNodes: ['Typed Web Client', 'API Contract Layer', 'Relational Core', 'Audit Worker'],
  },
  {
    id: 'case-02',
    code: 'BUILD-02',
    category: 'Developer Tooling / Internal Platform',
    statusTag: 'TEMPLATE SLOT — READY FOR REAL PROJECT',
    projectTitle: '[INSERT REAL PROJECT: Developer Tool, SDK, or Internal Console]',
    clientLabel: '[INSERT REAL CLIENT OR INDUSTRY: e.g. FinTech Engineering Org]',
    problemStatement:
      '[INSERT REAL PROBLEM: Explain the manual workflow, fragile script, or integration overhead the team faced.]',
    architectureSummary:
      '[INSERT REAL ARCHITECTURE: Detail the CLI/SDK design, validation pipeline, or control-plane service engineered.]',
    stackTags: ['TypeScript', 'Node.js', 'CLI / SDK', 'CI Automation'],
    outcomeMetrics: [
      { label: 'Engineering Impact', value: '[INSERT REAL METRIC]' },
      { label: 'Handoff Scope', value: '[INSERT REAL ARTIFACT]' },
    ],
    diagramNodes: ['CLI / SDK Surface', 'Schema Validator', 'Control API', 'CI Pipeline'],
  },
  {
    id: 'case-03',
    code: 'BUILD-03',
    category: 'Mobile & Scalable Backend Architecture',
    statusTag: 'TEMPLATE SLOT — READY FOR REAL PROJECT',
    projectTitle: '[INSERT REAL PROJECT: Mobile App or Distributed API Foundation]',
    clientLabel: '[INSERT REAL CLIENT OR INDUSTRY: e.g. Field Operations Platform]',
    problemStatement:
      '[INSERT REAL PROBLEM: State the reliability, offline sync, or throughput constraint that needed solving.]',
    architectureSummary:
      '[INSERT REAL ARCHITECTURE: Summarize the mobile sync engine, service decomposition, or infrastructure design.]',
    stackTags: ['React Native', 'Go / Node', 'Redis', 'Observability'],
    outcomeMetrics: [
      { label: 'Measured Reliability', value: '[INSERT REAL METRIC]' },
      { label: 'Deployment Scope', value: '[INSERT REAL SCOPE]' },
    ],
    diagramNodes: ['Offline Client', 'Sync Gateway', 'Queue Worker', 'Telemetry Store'],
  },
];
