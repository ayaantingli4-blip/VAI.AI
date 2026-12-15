export type RouteId =
  | 'landing'
  | 'dashboard'
  | 'scan-config'
  | 'live-results'
  | 'ai-insights'
  | 'reports';

export type WorkspacePath =
  | '/dashboard'
  | '/scan-config'
  | '/live-results'
  | '/ai-insights'
  | '/reports';

export interface WorkspaceNavItem {
  id: Exclude<RouteId, 'landing'>;
  path: WorkspacePath;
  label: string;
  icon: string;
  pageTitle: string;
}

export const WORKSPACE_NAV_ITEMS: WorkspaceNavItem[] = [
  {
    id: 'dashboard',
    path: '/dashboard',
    label: 'Overview',
    icon: 'dashboard',
    pageTitle: 'Overview — VAI.AI Dashboard',
  },
  {
    id: 'scan-config',
    path: '/scan-config',
    label: 'New Scan',
    icon: 'radar',
    pageTitle: 'New Scan — VAI.AI Scan Config',
  },
  {
    id: 'live-results',
    path: '/live-results',
    label: 'Live Results',
    icon: 'bug_report',
    pageTitle: 'Live Results — VAI.AI Assessment View',
  },
  {
    id: 'ai-insights',
    path: '/ai-insights',
    label: 'AI Insights',
    icon: 'auto_awesome',
    pageTitle: 'AI Insights — VAI.AI Advisory Modules',
  },
  {
    id: 'reports',
    path: '/reports',
    label: 'Reports',
    icon: 'description',
    pageTitle: 'Reports — VAI.AI Assessment Reports',
  },
];

export type StageType = 'ai' | 'tool' | 'human';
export type Severity = 'Critical' | 'High' | 'Medium' | 'Low' | 'Informational';
export type HumanStatus = 'Pending' | 'Confirmed' | 'False positive' | 'Needs manual check';
export type TemplateReviewStatus = 'pending' | 'approved' | 'rejected';

export interface PipelineStage {
  step: number;
  name: string;
  actor: string;
  stageType: StageType;
  summary: string;
}

export interface AIModule {
  id: string;
  name: string;
  stage: string;
  role: string;
  constraint: string;
  example: string;
}

export interface TargetHost {
  host: string;
  tech: string[];
  status: string;
}

export interface Finding {
  id: string;
  title: string;
  severity: Severity;
  asset: string;
  humanStatus: HumanStatus;
  aiSuggestedPriority: Severity;
  description: string;
  evidence: string;
  aiExplanation: string;
  remediation: string;
}

export interface ScanRecord {
  id: string;
  target: string;
  scopeHosts: string[];
  createdAt: string;
}

export const LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAWVSl7Cn_C6JTdaOuWUKb9JTI7XdkMGU2FvwnlfFphBNd1IlYBjhYpTQ5OM5465U4NC7CMQG8ep6T2A1Iwup1PdI9wYGUdaQczd3vCquwLa3yhyXgtINpqXLGC20ORTM3Y0Gv4IYno9P1jEr22zKGHrSCpuSWjGIwo6q0au7mRkSlNNqHfOq6GQ281fxcJzlLHc4qwjKJSZJ-85JrqlFTAREDfKzUpH0-jB4X6K1bMqKnn7oxFHHtCsQ';

export const VAI_BRAND = {
  name: 'VAI.AI',
  tagline: 'SCAN • ANALYZE • STAY SECURE',
  demoBadge: 'Demonstration data · Design-stage prototype',
  footerCredit: 'Academic DTI project · Trinity Academy of Engineering, Pune · Design stage',
  guide: 'Prof. Anita A. Patil',
  students: [
    '[Student Name 1]',
    '[Student Name 2]',
    '[Student Name 3]',
    '[Student Name 4]',
    '[Student Name 5]',
  ],
};

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: 1,
    name: 'Target & Scope',
    actor: 'human + system',
    stageType: 'human',
    summary: 'Authorized target entered; backend rejects anything out of scope.',
  },
  {
    step: 2,
    name: 'Reconnaissance',
    actor: 'tools',
    stageType: 'tool',
    summary: 'Subfinder, Amass (subdomains), httpx (live hosts, technologies), Katana (crawl).',
  },
  {
    step: 3,
    name: 'Recon Decision Engine',
    actor: 'AI',
    stageType: 'ai',
    summary: 'Picks hosts and pages worth deeper testing.',
  },
  {
    step: 4,
    name: 'Scan Strategist',
    actor: 'AI',
    stageType: 'ai',
    summary: 'Plans Nmap ports and Nuclei categories at low request rates.',
  },
  {
    step: 5,
    name: 'Templates: Selector + Generator',
    actor: 'AI',
    stageType: 'ai',
    summary:
      'Selector picks existing Nuclei templates; Generator drafts a new one for human approval before use.',
  },
  {
    step: 6,
    name: 'Scanning',
    actor: 'tools',
    stageType: 'tool',
    summary: 'Nmap and Nuclei in Docker containers; progress streams to the dashboard.',
  },
  {
    step: 7,
    name: 'Finding Triage',
    actor: 'AI',
    stageType: 'ai',
    summary: 'Groups duplicates, suggests priority, explains simply, flags findings needing manual checks.',
  },
  {
    step: 8,
    name: 'Human Review & Reports',
    actor: 'human',
    stageType: 'human',
    summary: 'A person checks findings; export HTML, PDF, JSON.',
  },
];

export const AI_MODULES: AIModule[] = [
  {
    id: 'recon-decision-engine',
    name: 'Recon Decision Engine',
    stage: 'Stage 3',
    role: 'Prioritizes live hosts and crawled endpoints from Subfinder, Amass, httpx, and Katana summaries.',
    constraint: 'Advisory only — cannot expand target scope. Backend enforces allowed hosts before any tool runs.',
    example:
      'Suggested focus: app.example-target.test (/uploads/, WordPress) & api.example-target.test (/.env check)',
  },
  {
    id: 'scan-strategist',
    name: 'Scan Strategist',
    stage: 'Stage 4',
    role: 'Plans Nmap port ranges and Nuclei template categories at low request rates.',
    constraint: 'No aggressive, destructive, or DoS profiles.',
    example: 'Suggested plan: Nmap top web ports (80, 443, 8080) + Nuclei low-rate template categories',
  },
  {
    id: 'template-selector',
    name: 'Template Selector',
    stage: 'Stage 5',
    role: 'Matches detected technologies (such as WordPress or nginx) to existing Nuclei templates.',
    constraint: 'Selects only from verified template library.',
    example:
      'Suggested templates: nginx-headers, exposed-env, apache-dir-listing, wordpress-config (WordPress host only)',
  },
  {
    id: 'template-generator',
    name: 'Template Generator',
    stage: 'Stage 5',
    role: 'Drafts a candidate YAML template when no existing template fits a detected pattern.',
    constraint: 'Draft: human approval required before use. Never runs automatically.',
    example: 'Drafted: draft-missing-security-headers.yaml — Draft: human approval required before use',
  },
  {
    id: 'finding-triage',
    name: 'Finding Triage',
    stage: 'Stage 7',
    role: 'Groups duplicate outputs, suggests priority, writes plain-language explanations, and flags manual checks.',
    constraint: 'Human reviewer assigns final status.',
    example:
      'Grouped 6 sample findings; flagged Directory listing & Lab reflected input for Needs manual check',
  },
];

export const TARGET_HOSTS: TargetHost[] = [
  { host: 'example-target.test', tech: ['nginx', 'PHP'], status: 'Live (Demo)' },
  { host: 'app.example-target.test', tech: ['Apache', 'WordPress', 'MySQL'], status: 'Live (Demo)' },
  { host: 'api.example-target.test', tech: ['nginx', 'PHP'], status: 'Live (Demo)' },
  { host: 'dvwa.lab.test', tech: ['Apache', 'PHP', 'MySQL'], status: 'Lab Target (Demo)' },
];

export const INITIAL_FINDINGS: Finding[] = [
  {
    id: 'F-DEMO-01',
    title: 'Sample critical configuration exposure',
    severity: 'Critical',
    asset: 'api.example-target.test',
    humanStatus: 'Pending',
    aiSuggestedPriority: 'Critical',
    description:
      'Illustrative critical-severity entry showing how high-impact exposures are surfaced for immediate human verification.',
    evidence: 'GET /config/backup.json -> 200 OK (Demonstration placeholder)',
    aiExplanation:
      'AI-suggested: Exposed administrative or credential configuration file can allow unauthorized system access if confirmed.',
    remediation:
      'Remove public access to configuration paths and rotate any exposed secrets after human confirmation.',
  },
  {
    id: 'F-DEMO-02',
    title: 'Exposed configuration file',
    severity: 'High',
    asset: 'api.example-target.test',
    humanStatus: 'Confirmed',
    aiSuggestedPriority: 'High',
    description: 'Publicly reachable environment configuration file detected during scoped Nuclei check.',
    evidence: 'GET /.env -> 200 OK (Demonstration placeholder)',
    aiExplanation:
      'AI-suggested: Environment files often store database connection strings or API keys and should never be served over HTTP.',
    remediation:
      'Block dotfile access at the nginx server block and relocate environment variables outside the web root.',
  },
  {
    id: 'F-DEMO-03',
    title: 'Directory listing enabled',
    severity: 'Medium',
    asset: 'app.example-target.test',
    humanStatus: 'Needs manual check',
    aiSuggestedPriority: 'Medium',
    description: 'Web server returns an auto-generated index of files under /uploads/.',
    evidence: 'GET /uploads/ -> Index of /uploads (Demonstration placeholder)',
    aiExplanation:
      'AI-suggested: Directory browsing reveals internal file names and backups; flagged for human check to verify sensitivity.',
    remediation: 'Disable autoindex in Apache/nginx configuration for public directories.',
  },
  {
    id: 'F-DEMO-04',
    title: 'Reflected input in search parameter on lab target',
    severity: 'Medium',
    asset: 'dvwa.lab.test',
    humanStatus: 'Pending',
    aiSuggestedPriority: 'Medium',
    description:
      'Query parameter value echoed in HTML response on the deliberately vulnerable DVWA lab target.',
    evidence: 'GET /search?q=test_probe -> reflected in response body (Demonstration placeholder)',
    aiExplanation:
      'AI-suggested: Unescaped user input in HTML output may indicate cross-site scripting risk; requires human verification.',
    remediation: 'Apply context-aware output encoding before rendering user-supplied query parameters.',
  },
  {
    id: 'F-DEMO-05',
    title: 'Missing security headers',
    severity: 'Low',
    asset: 'example-target.test',
    humanStatus: 'Confirmed',
    aiSuggestedPriority: 'Low',
    description: 'Response omits Content-Security-Policy and X-Frame-Options headers.',
    evidence: 'HTTP/1.1 200 OK — missing CSP, X-Frame-Options (Demonstration placeholder)',
    aiExplanation:
      'AI-suggested: Missing defence-in-depth headers increases exposure to clickjacking and script injection.',
    remediation: 'Configure standard security response headers at the reverse proxy layer.',
  },
  {
    id: 'F-DEMO-06',
    title: 'Server version disclosed',
    severity: 'Informational',
    asset: 'example-target.test',
    humanStatus: 'False positive',
    aiSuggestedPriority: 'Informational',
    description: 'HTTP Server header includes web server software version banner.',
    evidence: 'Server: nginx/1.x (Demonstration placeholder)',
    aiExplanation:
      'AI-suggested: Version banners help fingerprint software; marked informational for low-priority hygiene.',
    remediation: 'Set server_tokens off in nginx if banner minimization is desired.',
  },
];

export const DRAFT_TEMPLATE_YAML = `id: draft-missing-security-headers
info:
  name: Missing Security Headers Check (Draft)
  author: vai-ai-template-generator
  severity: low
  description: >
    Draft: human approval required before use.
    Checks whether key defensive HTTP headers are absent.
http:
  - method: GET
    path:
      - "{{BaseURL}}"
    matchers:
      - type: word
        part: header
        words:
          - "Content-Security-Policy"
        negative: true`;

export const INITIAL_SCANS_COUNT = 4;
