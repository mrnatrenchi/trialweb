export interface ProcessStage {
  step: string;
  id: string;
  title: string;
  summary: string;
  inputs: string[];
  engineeringWork: string[];
  artifacts: string[];
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    id: 'scope-architecture',
    title: 'Scope & System Architecture',
    summary:
      'Before writing product code, we map domain boundaries, constraints, failure modes, and data flows so engineering decisions are explicit.',
    inputs: [
      'Product goals, user workflows, and hard constraints',
      'Existing repositories, schemas, or integration docs',
      'Target release window and operational budget',
    ],
    engineeringWork: [
      'Decompose domain entities and service boundaries',
      'Define typed API contracts and relational schemas',
      'Document key technical trade-offs in written ADRs',
    ],
    artifacts: [
      'System Architecture Blueprint',
      'Architecture Decision Records (ADRs)',
      'Milestone Build Plan',
    ],
  },
  {
    step: '02',
    id: 'systems-prototype',
    title: 'Vertical Slice & Interface Spec',
    summary:
      'We ship a thin, working end-to-end slice early—real UI wired to real contracts—so assumptions are tested in running software, not slide decks.',
    inputs: [
      'Approved Architecture Blueprint',
      'Core user journeys and priority edge cases',
      'Brand visual constraints and accessibility targets',
    ],
    engineeringWork: [
      'Establish design tokens and reusable UI primitives',
      'Stand up repository, linting, CI, and staging deploy',
      'Wire one complete critical workflow end to end',
    ],
    artifacts: [
      'Live Staging Vertical Slice',
      'Tokenized UI Component Baseline',
      'Automated CI/CD Pipeline',
    ],
  },
  {
    step: '03',
    id: 'production-engineering',
    title: 'Iterative Production Build',
    summary:
      'Work moves in structured weekly increments with small pull requests, readable tests, and verifiable staging builds you can inspect directly.',
    inputs: [
      'Verified vertical slice and backlog priorities',
      'Weekly stakeholder feedback from staging builds',
      'Real integration credentials and test datasets',
    ],
    engineeringWork: [
      'Implement core features behind clear module boundaries',
      'Write automated unit, integration, and contract tests',
      'Track latency, bundle budget, and error states continuously',
    ],
    artifacts: [
      'Reviewed Pull Requests & Changelogs',
      'Automated Test Suite Coverage',
      'Weekly Demoable Staging Builds',
    ],
  },
  {
    step: '04',
    id: 'hardening-handoff',
    title: 'Hardening, Launch & Handoff',
    summary:
      'Shipping is only complete when your team can operate, debug, and extend the codebase without relying on undocumented tribal knowledge.',
    inputs: [
      'Feature-complete staging release candidate',
      'Production environment and security checklist',
      'Internal engineering team onboarding roster',
    ],
    engineeringWork: [
      'Run accessibility, load, and failure-recovery checks',
      'Configure structured logs, metrics, and alert thresholds',
      'Conduct full repository walkthrough and runbook transfer',
    ],
    artifacts: [
      'Production Deployment & Rollback Plan',
      'Operations & Maintainer Runbooks',
      '100% Clean Repository & IP Transfer',
    ],
  },
];
