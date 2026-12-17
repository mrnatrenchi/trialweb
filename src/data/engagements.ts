export interface EngagementModel {
  code: string;
  id: string;
  name: string;
  bestFor: string;
  cadence: string;
  ownership: string;
  highlights: string[];
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    code: 'MOD-01',
    id: 'scoped-build',
    name: 'Scoped Milestone Build',
    bestFor:
      'Defined v1 products, platform rebuilds, or critical subsystems with a clear functional target.',
    cadence: 'Fixed architectural milestones with weekly staging reviews',
    ownership: '100% source repository, infrastructure code, and IP transfer',
    highlights: [
      'Upfront Architecture Blueprint & written milestone spec',
      'Dedicated principal + senior product engineers',
      'Documented handoff with CI/CD and runbooks included',
    ],
  },
  {
    code: 'MOD-02',
    id: 'embedded-engineering',
    name: 'Dedicated Product Engineering',
    bestFor:
      'Startups and engineering leaders shipping an evolving roadmap alongside an internal team.',
    cadence: 'Continuous sprint execution inside your repo, Slack, and issue tracker',
    ownership: 'Direct pull requests into your organization from day one',
    highlights: [
      'Zero black-box agency walls—shared PR reviews and ADRs',
      'Frontend, mobile, and backend coverage matched to roadmap needs',
      'Built to leave your codebase cleaner than we found it',
    ],
  },
  {
    code: 'MOD-03',
    id: 'architecture-audit',
    name: 'Architecture & Systems Audit',
    bestFor:
      'Teams preparing to scale, untangling legacy bottlenecks, or validating a system design pre-build.',
    cadence: 'Focused 1–2 week technical deep dive and architecture review',
    ownership: 'Written audit ledger, prioritized remediation plan, and pairing sessions',
    highlights: [
      'Codebase, schema, API contract, and delivery pipeline review',
      'Concrete risk ranking—no generic boilerplate slide decks',
      'Optional follow-on execution to land the critical fixes',
    ],
  },
];
