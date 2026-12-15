import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Finding,
  PIPELINE_STAGES,
  ScanRecord,
  Severity,
  TARGET_HOSTS,
  TemplateReviewStatus,
} from '../data/vaiData';
import { ActionButton } from '../components/ActionButton';
import { SEVERITY_BADGE_CONFIG, SeverityBadge, StageBadge } from '../components/StatusBadge';
import { SurfaceCard } from '../components/SurfaceCard';

interface DashboardPageProps {
  findings: Finding[];
  scans: ScanRecord[];
  scansCount: number;
  templateStatus: TemplateReviewStatus;
}

const SEVERITY_ORDER: Severity[] = ['Critical', 'High', 'Medium', 'Low', 'Informational'];

export const DashboardPage: React.FC<DashboardPageProps> = ({
  findings,
  scans,
  scansCount,
  templateStatus,
}) => {
  const [selectedReconHost, setSelectedReconHost] = useState<{ host: string; tech: string }>({
    host: 'app.example-target.test',
    tech: 'Apache, WordPress, MySQL',
  });

  const pendingReviewsCount = findings.filter((f) => f.humanStatus === 'Pending').length;
  const totalFindings = findings.length;

  const templateStatusLabel =
    templateStatus === 'approved'
      ? '1 Approved (Human gate)'
      : templateStatus === 'rejected'
        ? '1 Rejected (Human gate)'
        : '1 Draft (Human gate)';

  return (
    <>
      {/* Overview Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
            Overview
          </h1>
          <p className="font-body text-body-md text-dark-on-surface-variant mt-1 max-w-2xl">
            Design-stage workspace preview for authorized web assessments. Trusted tools execute
            scans; five AI modules advise; a human verifies every finding.
          </p>
        </div>
        <ActionButton to="/scan-config" variant="primary" className="shrink-0">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add_circle
          </span>
          <span>Configure New Scan</span>
        </ActionButton>
      </section>

      {/* 4 Stat Cards */}
      <section
        aria-label="Sample workspace counters"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        <article className="p-5 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-2 vai-card-lift">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-lg text-dark-on-surface-variant">Scans</span>
            <span className="material-symbols-outlined text-[20px] text-dark-secondary" aria-hidden="true">
              radar
            </span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface tabular-nums">
              {scansCount}
            </span>
            <span className="font-label text-label-md text-dark-on-surface-variant">
              Sample value
            </span>
          </div>
        </article>

        <article className="p-5 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-2 vai-card-lift">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-lg text-dark-on-surface-variant">Targets</span>
            <span className="material-symbols-outlined text-[20px] text-stage-tool" aria-hidden="true">
              dns
            </span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface tabular-nums">
              {TARGET_HOSTS.length}
            </span>
            <span className="font-label text-label-md text-dark-on-surface-variant">
              Authorized .test / lab
            </span>
          </div>
        </article>

        <article className="p-5 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-2 vai-card-lift">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-lg text-dark-on-surface-variant">Findings</span>
            <span className="material-symbols-outlined text-[20px] text-dark-primary" aria-hidden="true">
              bug_report
            </span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface tabular-nums">
              {totalFindings}
            </span>
            <span className="font-label text-label-md text-dark-on-surface-variant">
              Sample value
            </span>
          </div>
        </article>

        <article className="p-5 rounded-md bg-dark-surface-container-low border border-stage-human/40 flex flex-col gap-2 vai-card-lift">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-lg text-dark-on-surface-variant">
              Pending human reviews
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-human-container text-on-stage-human-container font-label text-label-md">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                person_check
              </span>
              <span>Human</span>
            </span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface tabular-nums">
              {pendingReviewsCount}
            </span>
            <span className="font-label text-label-md text-dark-on-surface-variant">
              Sample value
            </span>
          </div>
        </article>
      </section>

      {/* Primary Focal Row: ReconMap Preview + Severity Distribution */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* ReconMap Preview */}
        <article className="lg:col-span-7 p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-title text-title-lg text-dark-on-surface">ReconMap Preview</h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Illustrative scoped host graph from Subfinder, Amass, and httpx
              </p>
            </div>
            <StageBadge stageType="tool" label="4 Scoped Hosts" icon="hub" />
          </div>

          {/* Interactive SVG ReconMap Graph */}
          <div className="p-4 rounded bg-dark-surface-container-lowest border border-dark-outline-variant">
            <svg
              viewBox="0 0 560 220"
              className="w-full h-48"
              role="img"
              aria-label="ReconMap illustrative host graph"
            >
              <line
                x1="110"
                y1="110"
                x2="290"
                y2="45"
                stroke="#0EA5E9"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <line x1="110" y1="110" x2="290" y2="110" stroke="#0EA5E9" strokeWidth="1.5" />
              <line
                x1="110"
                y1="110"
                x2="290"
                y2="175"
                stroke="#14B8A6"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />

              {/* Root Scope Node */}
              <g
                className="cursor-pointer"
                onClick={() =>
                  setSelectedReconHost({ host: 'example-target.test', tech: 'nginx, PHP' })
                }
              >
                <circle
                  cx="110"
                  cy="110"
                  r="18"
                  fill="#0C2D42"
                  stroke={
                    selectedReconHost.host === 'example-target.test' ? '#4CD7F6' : '#0EA5E9'
                  }
                  strokeWidth={selectedReconHost.host === 'example-target.test' ? '3' : '2'}
                />
                <text
                  x="110"
                  y="148"
                  textAnchor="middle"
                  fill="#DDE2F8"
                  fontSize="12"
                  fontFamily="JetBrains Mono"
                >
                  example-target.test
                </text>
              </g>

              {/* Child Nodes */}
              <g
                className="cursor-pointer"
                onClick={() =>
                  setSelectedReconHost({
                    host: 'app.example-target.test',
                    tech: 'Apache, WordPress, MySQL',
                  })
                }
              >
                <circle
                  cx="290"
                  cy="45"
                  r="14"
                  fill="#231446"
                  stroke={
                    selectedReconHost.host === 'app.example-target.test' ? '#4CD7F6' : '#8B5CF6'
                  }
                  strokeWidth={selectedReconHost.host === 'app.example-target.test' ? '3' : '2'}
                />
                <text
                  x="315"
                  y="49"
                  fill="#DDE2F8"
                  fontSize="12"
                  fontFamily="JetBrains Mono"
                >
                  app.example-target.test (WordPress)
                </text>
              </g>

              <g
                className="cursor-pointer"
                onClick={() =>
                  setSelectedReconHost({
                    host: 'api.example-target.test',
                    tech: 'nginx, PHP',
                  })
                }
              >
                <circle
                  cx="290"
                  cy="110"
                  r="14"
                  fill="#0C2D42"
                  stroke={
                    selectedReconHost.host === 'api.example-target.test' ? '#4CD7F6' : '#0EA5E9'
                  }
                  strokeWidth={selectedReconHost.host === 'api.example-target.test' ? '3' : '2'}
                />
                <text
                  x="315"
                  y="114"
                  fill="#DDE2F8"
                  fontSize="12"
                  fontFamily="JetBrains Mono"
                >
                  api.example-target.test (nginx, PHP)
                </text>
              </g>

              <g
                className="cursor-pointer"
                onClick={() =>
                  setSelectedReconHost({
                    host: 'dvwa.lab.test',
                    tech: 'Apache, PHP, MySQL',
                  })
                }
              >
                <circle
                  cx="290"
                  cy="175"
                  r="14"
                  fill="#0B3330"
                  stroke={selectedReconHost.host === 'dvwa.lab.test' ? '#4CD7F6' : '#14B8A6'}
                  strokeWidth={selectedReconHost.host === 'dvwa.lab.test' ? '3' : '2'}
                />
                <text
                  x="315"
                  y="179"
                  fill="#DDE2F8"
                  fontSize="12"
                  fontFamily="JetBrains Mono"
                >
                  dvwa.lab.test (Lab Target)
                </text>
              </g>
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-label-md text-dark-on-surface-variant">
            <span className="font-mono text-mono-sm text-dark-secondary">
              Selected: {selectedReconHost.host} · {selectedReconHost.tech}
            </span>
            <Link
              to="/live-results"
              className="font-label text-label-md text-dark-primary hover:underline"
            >
              Inspect findings →
            </Link>
          </div>
        </article>

        {/* Severity Breakdown */}
        <SurfaceCard className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div>
            <h2 className="font-title text-title-lg text-dark-on-surface">
              Sample Severity Breakdown
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Demonstration counts across {totalFindings} illustrative findings
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {SEVERITY_ORDER.map((severity) => {
              const cfg = SEVERITY_BADGE_CONFIG[severity];
              const count = findings.filter((f) => f.severity === severity).length;
              const pct = totalFindings > 0 ? Math.round((count / totalFindings) * 100) : 0;
              return (
                <div key={severity} className="flex items-center justify-between gap-3">
                  <SeverityBadge severity={severity} className="w-36" />
                  <div className="flex-1 h-2.5 rounded-full bg-dark-surface-container-highest overflow-hidden">
                    <div
                      className={`h-full ${cfg.barClass} rounded-full`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="font-mono text-mono-sm tabular-nums text-dark-on-surface w-6 text-right">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>

          <span className="font-label text-label-md text-dark-on-surface-variant">
            AI suggests priority · Human review sets final status
          </span>
        </SurfaceCard>
      </section>

      {/* Recent Scan Activity & AI Activity Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Recent Scan Activity */}
        <article className="lg:col-span-7 p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-lg text-dark-on-surface">
              Recent Scan Activity (Demo)
            </h2>
            <Link
              to="/live-results"
              className="font-label text-label-md text-dark-primary hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            {scans.map((scan) => (
              <div
                key={scan.id}
                className="p-3.5 rounded bg-dark-surface-container border border-stage-human/40 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex flex-col">
                  <span className="font-mono text-mono-md text-dark-on-surface">{scan.target}</span>
                  <span className="font-label text-label-md text-dark-on-surface-variant">
                    Authorized scope ({scan.scopeHosts.length} hosts) · Queued (Demo)
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-human-container text-on-stage-human-container font-label text-label-md">
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    task_alt
                  </span>
                  New Demo Scan
                </span>
              </div>
            ))}

            <div className="p-3.5 rounded bg-dark-surface-container border border-dark-outline-variant flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col">
                <span className="font-mono text-mono-md text-dark-on-surface">
                  api.example-target.test
                </span>
                <span className="font-label text-label-md text-dark-on-surface-variant">
                  nginx, PHP · Scoped Nuclei + Nmap
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-human-container text-on-stage-human-container font-label text-label-md">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  person_check
                </span>
                Human Review
              </span>
            </div>

            <div className="p-3.5 rounded bg-dark-surface-container border border-dark-outline-variant flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col">
                <span className="font-mono text-mono-md text-dark-on-surface">
                  app.example-target.test
                </span>
                <span className="font-label text-label-md text-dark-on-surface-variant">
                  Apache, WordPress, MySQL · Template Selector
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-ai-container text-on-stage-ai-container font-label text-label-md">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  auto_awesome
                </span>
                Finding Triage
              </span>
            </div>

            <div className="p-3.5 rounded bg-dark-surface-container border border-dark-outline-variant flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col">
                <span className="font-mono text-mono-md text-dark-on-surface">dvwa.lab.test</span>
                <span className="font-label text-label-md text-dark-on-surface-variant">
                  Apache, PHP, MySQL · Lab Target
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-tool-container text-on-stage-tool-container font-label text-label-md">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  terminal
                </span>
                Demo Complete
              </span>
            </div>
          </div>
        </article>

        {/* AI Activity Overview (5 Exact Modules) */}
        <article className="lg:col-span-5 p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-lg text-dark-on-surface">AI Activity Overview</h2>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-ai-container text-on-stage-ai-container font-label text-label-md">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                auto_awesome
              </span>
              Advisory Only
            </span>
          </div>

          <ul className="flex flex-col gap-2.5">
            <li className="flex items-center justify-between gap-2 p-2.5 rounded bg-dark-surface-container border border-stage-ai/30">
              <span className="font-label text-label-lg text-dark-on-surface">
                Recon Decision Engine
              </span>
              <span className="font-label text-label-md text-on-stage-ai-container">
                3 hosts prioritized
              </span>
            </li>
            <li className="flex items-center justify-between gap-2 p-2.5 rounded bg-dark-surface-container border border-stage-ai/30">
              <span className="font-label text-label-lg text-dark-on-surface">Scan Strategist</span>
              <span className="font-label text-label-md text-on-stage-ai-container">
                Low-rate plan ready
              </span>
            </li>
            <li className="flex items-center justify-between gap-2 p-2.5 rounded bg-dark-surface-container border border-stage-ai/30">
              <span className="font-label text-label-lg text-dark-on-surface">
                Template Selector
              </span>
              <span className="font-label text-label-md text-on-stage-ai-container">
                WordPress + nginx
              </span>
            </li>
            <li className="flex items-center justify-between gap-2 p-2.5 rounded bg-dark-surface-container border border-stage-ai/30">
              <span className="font-label text-label-lg text-dark-on-surface">
                Template Generator
              </span>
              <span className="font-label text-label-md text-on-stage-human-container">
                {templateStatusLabel}
              </span>
            </li>
            <li className="flex items-center justify-between gap-2 p-2.5 rounded bg-dark-surface-container border border-stage-ai/30">
              <span className="font-label text-label-lg text-dark-on-surface">Finding Triage</span>
              <span className="font-label text-label-md text-on-stage-ai-container tabular-nums">
                {totalFindings} grouped · {pendingReviewsCount} pending
              </span>
            </li>
          </ul>

          <Link
            to="/ai-insights"
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-label-lg hover:border-stage-ai/60"
          >
            Open AI Insights &amp; Draft Templates
          </Link>
        </article>
      </section>

      {/* Mini 8-Stage Pipeline */}
      <section className="p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-title text-title-lg text-dark-on-surface">
            8-Stage Assessment Pipeline
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-ai-container text-on-stage-ai-container font-label text-label-md">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                auto_awesome
              </span>
              AI
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-tool-container text-on-stage-tool-container font-label text-label-md">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                terminal
              </span>
              Tools
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-human-container text-on-stage-human-container font-label text-label-md">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                person_check
              </span>
              Human
            </span>
          </div>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PIPELINE_STAGES.map((stage) => {
            const borderClass =
              stage.stageType === 'human'
                ? 'border-stage-human/40'
                : stage.stageType === 'tool'
                  ? 'border-stage-tool/40'
                  : 'border-stage-ai/40';
            return (
              <li
                key={stage.step}
                className={`p-3 rounded bg-dark-surface-container border ${borderClass} text-label-md text-dark-on-surface`}
              >
                {stage.step}. {stage.name}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Quick Links */}
      <section
        aria-label="Quick navigation links"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Link
          to="/scan-config"
          className="p-4 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-between gap-3 vai-card-lift text-left"
        >
          <span className="font-label text-label-lg text-dark-on-surface">New Scan Config</span>
          <span className="material-symbols-outlined text-[20px] text-dark-primary" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
        <Link
          to="/live-results"
          className="p-4 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-between gap-3 vai-card-lift text-left"
        >
          <span className="font-label text-label-lg text-dark-on-surface">
            Live Results (Demo)
          </span>
          <span className="material-symbols-outlined text-[20px] text-dark-primary" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
        <Link
          to="/ai-insights"
          className="p-4 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-between gap-3 vai-card-lift text-left"
        >
          <span className="font-label text-label-lg text-dark-on-surface">AI Insights &amp; YAML</span>
          <span className="material-symbols-outlined text-[20px] text-dark-primary" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
        <Link
          to="/reports"
          className="p-4 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-between gap-3 vai-card-lift text-left"
        >
          <span className="font-label text-label-lg text-dark-on-surface">Assessment Reports</span>
          <span className="material-symbols-outlined text-[20px] text-dark-primary" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
      </section>
    </>
  );
};
