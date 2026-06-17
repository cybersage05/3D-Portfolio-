// All narrative content: regions, scroll sections, and points of interest.

export type RegionId = 'valley' | 'plateau' | 'canyon' | 'citadel' | 'highlands'

export interface Section {
  id: string
  at: number
  eyebrow?: string
  title?: string
  quote?: string
}

export interface Poi {
  id: string
  region: RegionId
  dx: number
  z: number
  title: string
  lines: string[]
  kind?: 'anomaly' | 'arch-diagram' | 'stlc'
}

export const SECTIONS: Section[] = [
  { id: 'hero', at: 0 },
  { id: 'valley',    at: 0.09, eyebrow: 'EOX Vantage · Remote · 2021' },
  { id: 'plateau',   at: 0.27, eyebrow: 'Ericsson · Bangalore, India · 2021–2024' },
  { id: 'canyon',    at: 0.43, eyebrow: 'Defect Investigation' },
  { id: 'citadel',   at: 0.57, eyebrow: 'Cal-Comp Electronics · Bangkok, Thailand · 2024–Present' },
  { id: 'highlands', at: 0.71, eyebrow: 'Tools & Automation' },
  { id: 'summit',    at: 0.87 },
]

export const REGION_COLORS: Record<RegionId, string> = {
  valley:    '#38BDF8',
  plateau:   '#6db3d8',
  canyon:    '#c47a5a',
  citadel:   '#8bafd4',
  highlands: '#9dc4a8',
}

export const REGION_LABELS: Record<RegionId, string> = {
  valley:    'EOX Vantage · Remote · 2021',
  plateau:   'Ericsson · Bangalore · 2021–2024',
  canyon:    'Defect Investigation',
  citadel:   'Cal-Comp Electronics · Bangkok · 2024–Present',
  highlands: 'Tools & Automation',
}

export const POIS: Poi[] = [
  // ─── EOX Vantage ───
  {
    id: 'eox-automation',
    region: 'valley',
    dx: -12,
    z: -185,
    title: 'EOX Automation',
    lines: [
      'Designed and deployed 5+ RPA bots using UiPath, Selenium, and Python for TWFG client projects.',
      'Each bot eliminated a repetitive business workflow — reducing manual processing load by 75%.',
      'Stack: UiPath · Selenium · Python · ERP Integration · SCM',
    ],
  },
  {
    id: 'eox-vantage',
    region: 'valley',
    dx: 13,
    z: -265,
    title: 'EOX Vantage',
    lines: [
      'Full automation lifecycle: process analysis, test case design, edge case validation, deployment support, and documentation.',
      'Integrated automation solutions directly with ERP and Supply Chain Management systems — connecting platforms that previously required manual handoffs.',
    ],
  },

  // ─── Ericsson ───
  {
    id: 'att',
    region: 'plateau',
    dx: -15,
    z: -430,
    title: 'AT&T Prepaid Platform',
    lines: [
      'AT&T prepaid — Self Care, KIC Care, and Reseller Care — supporting 10M+ subscribers.',
      'Primary domain: Reporting and Usage History. Ensuring customers always see accurate account data.',
    ],
    kind: 'arch-diagram',
  },
  {
    id: 'aws',
    region: 'plateau',
    dx: 14,
    z: -530,
    title: 'AWS Cloud Migration',
    lines: [
      'Migrated AT&T prepaid infrastructure from on-premises (Plano, TX) to AWS over 1.5 years.',
      'Validated every layer: charging systems, mediation, databases, APIs, reporting platforms, and customer portals. Zero data loss and identical functional behaviour post-migration.',
      'Services: EC2 · S3 · CloudWatch · IAM · RDS',
    ],
  },

  // ─── Defect Investigation ───
  {
    id: 'rca',
    region: 'canyon',
    dx: -8,
    z: -700,
    kind: 'anomaly',
    title: 'Root Cause Analysis',
    lines: [
      'Collect logs, reproduce failures, perform root cause analysis, and validate fixes through re-testing.',
      'Running Linux commands on Red Hat servers to trace failures across charging, mediation, and reporting systems.',
      'Acting as the bridge between development teams and production operations.',
    ],
  },
  {
    id: 'repro',
    region: 'canyon',
    dx: 8,
    z: -760,
    kind: 'anomaly',
    title: 'Defect Lifecycle',
    lines: [
      'Reliable reproduction steps are half the fix. Once reproducible, the path to resolution is clear.',
      'Coverage: Smoke · Sanity · System · Integration · SIT · UAT · Regression · Performance · Load',
    ],
  },

  // ─── Cal-Comp Electronics ───
  {
    id: 'fwtest',
    region: 'citadel',
    dx: -13,
    z: -930,
    title: 'Software & Firmware Validation',
    lines: [
      'Review release notes, assess risk, plan tests, execute, report defects, and confirm release readiness.',
      'Working with customer development teams, Quality teams, IT teams, and production engineers.',
    ],
    kind: 'stlc',
  },
  {
    id: 'npi',
    region: 'citadel',
    dx: 12,
    z: -990,
    title: 'New Product Introduction',
    lines: [
      'Standing at the point where brand-new hardware meets brand-new software for the first time.',
      'NPI projects require careful validation before any release reaches the production floor.',
    ],
  },
  {
    id: 'falcon',
    region: 'citadel',
    dx: -10,
    z: -1045,
    title: 'Production Analytics',
    lines: [
      'Built production analytics dashboards using Python — real-time visibility into release health and production metrics.',
      'Integrated with Shop Floor Control: every unit carries its full validation record through the manufacturing process.',
    ],
  },

  // ─── Tools & Automation ───
  {
    id: 'batch',
    region: 'highlands',
    dx: -12,
    z: -1175,
    title: 'Python · PowerShell · Bash',
    lines: [
      'Practical automation using Python, PowerShell, Bash and SQL — tools that removed friction from everyday engineering work.',
      'If a task was done manually more than twice, it became a script.',
    ],
  },
  {
    id: 'analytics',
    region: 'highlands',
    dx: 13,
    z: -1255,
    title: '40% Reduction in Manual Effort',
    lines: [
      'Deployment automation, validation tools, and version management utilities reduced manual effort at Cal-Comp by 40%.',
      'From analytics dashboards to deployment pipelines — tools built to last, not just for the moment.',
    ],
  },
]

export const TOTAL_POIS = POIS.length
export const CANYON_POIS = POIS.filter((p) => p.kind === 'anomaly').map((p) => p.id)

export const CONTACT = {
  name: "Reevan D'Souza",
  role: 'Software QA & Test Engineer',
  location: 'Bangkok, Thailand',
  github: 'https://github.com/cybersage05',
  githubLabel: 'github.com/cybersage05',
  email: 'reevan5dsouza@gmail.com',
  tagline: 'Building quality into every release.',
}
