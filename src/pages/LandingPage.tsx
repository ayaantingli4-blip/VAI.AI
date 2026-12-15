import React from 'react';
import { Link } from 'react-router-dom';
import { AI_MODULES, PIPELINE_STAGES } from '../data/vaiData';
import { ActionButton } from '../components/ActionButton';
import { Footer } from '../components/Footer';
import { IllustrativeToast } from '../components/IllustrativeToast';
import { Navigation } from '../components/Navigation';
import { DemoStatusBadge, StageBadge } from '../components/StatusBadge';

interface LandingPageProps {
  onShowIllustrativeToast: (customMessage?: string) => void;
  toastMessage: string | null;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onShowIllustrativeToast,
  toastMessage,
}) => {

  const stageStyles = {
    human: {
      border: 'border-stage-human/40',
      badge: 'bg-stage-human-container text-on-stage-human-container',
      icon: 'person_check',
      label: 'Human + System',
    },
    tool: {
      border: 'border-stage-tool/40',
      badge: 'bg-stage-tool-container text-on-stage-tool-container',
      icon: 'terminal',
      label: 'Tools',
    },
    ai: {
      border: 'border-stage-ai/40',
      badge: 'bg-stage-ai-container text-on-stage-ai-container',
      icon: 'auto_awesome',
      label: 'AI',
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Persistent Design-Stage Disclaimer Banner */}
      <div className="w-full bg-dark-surface-container-lowest border-b border-dark-outline-variant px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <DemoStatusBadge />
          <span className="font-label text-label-md text-dark-on-surface-variant">
            Authorized targets only · AI assists, human verifies
          </span>
        </div>
      </div>

      <Navigation onShowIllustrativeToast={onShowIllustrativeToast} />

      <IllustrativeToast message={toastMessage} title="Illustrative control" />

      <main id="top" className="flex-1">
        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-2">
                <StageBadge stageType="tool" label="Authorized Targets Only" icon="shield_lock" />
                <StageBadge stageType="human" label="Human-Verified Results" icon="person_check" />
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
                Smarter Security Assessment Through AI-Assisted Analysis
              </h1>

              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                VAI.AI pairs trusted security tools—Subfinder, Amass, httpx, Katana, Nmap, and
                Nuclei—with five advisory LLM modules that prioritize targets, suggest templates,
                and organize findings for human verification.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <ActionButton to="/dashboard" variant="primary" className="py-3">
                  <span>Explore Dashboard</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </ActionButton>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-3 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-label-lg vai-card-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary whitespace-nowrap"
                >
                  <span>Discover How It Works</span>
                </a>
              </div>

              <p className="font-label text-label-md text-dark-on-surface-variant">
                Proposed system architecture · Design-stage prototype using illustrative .test
                &amp; DVWA lab data
              </p>
            </div>

            {/* Hero Radar + Floating Dashboard Preview */}
            <div className="lg:col-span-6 relative">
              <div className="relative p-6 rounded-lg bg-dark-surface-container-lowest border border-dark-outline-variant overflow-hidden">
                <div className="flex items-center justify-center py-4">
                  <svg
                    viewBox="0 0 320 320"
                    className="w-64 h-64 sm:w-72 sm:h-72"
                    role="img"
                    aria-label="Illustrative target scope radar visualization"
                  >
                    <defs>
                      <linearGradient id="radarSweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4CD7F6" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="160"
                      cy="160"
                      r="140"
                      fill="none"
                      stroke="#434655"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <circle cx="160" cy="160" r="98" fill="none" stroke="#434655" strokeWidth="1" />
                    <circle cx="160" cy="160" r="56" fill="none" stroke="#434655" strokeWidth="1" />
                    <line
                      x1="20"
                      y1="160"
                      x2="300"
                      y2="160"
                      stroke="#434655"
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />
                    <line
                      x1="160"
                      y1="20"
                      x2="160"
                      y2="300"
                      stroke="#434655"
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />

                    <g
                      className="vai-radar-arm"
                      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    >
                      <path
                        d="M160,160 L160,20 A140,140 0 0,1 281,90 Z"
                        fill="url(#radarSweepGrad)"
                      />
                      <line
                        x1="160"
                        y1="160"
                        x2="160"
                        y2="20"
                        stroke="#4CD7F6"
                        strokeWidth="1.5"
                      />
                    </g>

                    <circle cx="160" cy="160" r="7" fill="#2563EB" />
                    <circle cx="222" cy="88" r="5" fill="#0EA5E9" />
                    <circle cx="96" cy="120" r="5" fill="#8B5CF6" />
                    <circle cx="215" cy="218" r="5" fill="#14B8A6" />
                  </svg>
                </div>

                {/* Floating Dashboard Preview Card */}
                <div className="vai-glass border rounded-md p-4 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-outline-variant pb-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-[16px] text-dark-secondary"
                        aria-hidden="true"
                      >
                        sensors
                      </span>
                      <span className="font-mono text-mono-sm text-dark-secondary">
                        Illustrative Scan Preview (Demo)
                      </span>
                    </div>
                    <span className="font-label text-label-md text-dark-on-surface-variant">
                      example-target.test
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded bg-stage-ai-container/40 border border-stage-ai/40 flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 text-on-stage-ai-container">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          auto_awesome
                        </span>
                        <span className="font-label text-label-md">AI-suggested</span>
                      </div>
                      <span className="font-body text-body-md text-dark-on-surface">
                        Exposed configuration file
                      </span>
                    </div>

                    <div className="p-3 rounded bg-stage-human-container/40 border border-stage-human/40 flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 text-on-stage-human-container">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          person_check
                        </span>
                        <span className="font-label text-label-md">Human status</span>
                      </div>
                      <span className="font-body text-body-md text-dark-on-surface">
                        Pending verification
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES (Bento Grid) */}
        <section
          id="features"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-t border-dark-outline-variant"
        >
          <div className="max-w-2xl mb-10">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface mb-3 text-balance">
              Built around proven tools, guided by bounded AI
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              Six core capabilities connect deterministic reconnaissance and containerized scanning
              with plain-language triage and human sign-off.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {/* Bento Featured Card */}
            <article className="lg:col-span-2 p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col justify-between gap-4 vai-card-lift">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-tool-container text-on-stage-tool-container border border-stage-tool/40">
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    terminal
                  </span>
                  <span className="font-label text-label-md">Tool Execution</span>
                </span>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                  Subfinder · Amass · httpx · Katana
                </span>
              </div>
              <div>
                <h3 className="font-title text-title-lg text-dark-on-surface mb-2">
                  Intelligent Reconnaissance
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Discovers subdomains, checks live web servers, fingerprints technologies (nginx,
                  Apache, PHP, MySQL, WordPress), and crawls endpoints strictly within
                  backend-verified scope.
                </p>
              </div>
            </article>

            {/* Card 2 */}
            <article className="p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col justify-between gap-4 vai-card-lift">
              <span className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-ai-container text-on-stage-ai-container border border-stage-ai/40">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  auto_awesome
                </span>
                <span className="font-label text-label-md">AI Advisory</span>
              </span>
              <div>
                <h3 className="font-title text-title-lg text-dark-on-surface mb-2">
                  AI-Assisted Scan Planning
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Recon Decision Engine and Scan Strategist pick high-value hosts and plan Nmap
                  ports and Nuclei categories at low request rates.
                </p>
              </div>
            </article>

            {/* Card 3 */}
            <article className="p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col justify-between gap-4 vai-card-lift">
              <span className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-ai-container text-on-stage-ai-container border border-stage-ai/40">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  code
                </span>
                <span className="font-label text-label-md">Human Gate on Drafts</span>
              </span>
              <div>
                <h3 className="font-title text-title-lg text-dark-on-surface mb-2">
                  Smart Template Selection
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Template Selector matches detected stacks to existing Nuclei templates. Template
                  Generator drafts YAML only when needed—never run without human approval.
                </p>
              </div>
            </article>

            {/* Card 4 */}
            <article className="p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col justify-between gap-4 vai-card-lift">
              <span className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-tool-container text-on-stage-tool-container border border-stage-tool/40">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  deployed_code
                </span>
                <span className="font-label text-label-md">Docker Isolation</span>
              </span>
              <div>
                <h3 className="font-title text-title-lg text-dark-on-surface mb-2">
                  Vulnerability Detection via Nmap and Nuclei
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Executes port discovery and template checks inside isolated Docker containers
                  while showing illustrative scan progress on the dashboard.
                </p>
              </div>
            </article>

            {/* Card 5 */}
            <article className="p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col justify-between gap-4 vai-card-lift">
              <span className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-ai-container text-on-stage-ai-container border border-stage-ai/40">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  sort
                </span>
                <span className="font-label text-label-md">AI Advisory</span>
              </span>
              <div>
                <h3 className="font-title text-title-lg text-dark-on-surface mb-2">
                  Intelligent Finding Triage
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Groups duplicate findings, suggests priority, explains technical issues in plain
                  words, and flags items needing manual checks.
                </p>
              </div>
            </article>

            {/* Bento Wide Card */}
            <article className="md:col-span-2 lg:col-span-3 p-6 rounded-md bg-dark-surface-container border border-dark-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-6 vai-card-lift">
              <div className="flex flex-col gap-2 max-w-2xl">
                <span className="self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-human-container text-on-stage-human-container border border-stage-human/40">
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    person_check
                  </span>
                  <span className="font-label text-label-md">Human Review</span>
                </span>
                <h3 className="font-title text-title-lg text-dark-on-surface">
                  Human-Verified Reports
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  A person reviews every finding (Confirmed, False positive, Needs manual check, or
                  Pending) before exporting structured HTML, PDF, or JSON assessment reports.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <span className="font-mono text-mono-sm px-3 py-1.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface">
                  HTML
                </span>
                <span className="font-mono text-mono-sm px-3 py-1.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface">
                  PDF
                </span>
                <span className="font-mono text-mono-sm px-3 py-1.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface">
                  JSON
                </span>
              </div>
            </article>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          id="how-it-works"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-t border-dark-outline-variant"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface mb-3">
                The 8-Stage Assessment Pipeline
              </h2>
              <p className="font-body text-body-lg text-dark-on-surface-variant">
                Every stage has a strict boundary: tools execute, AI advises, and humans approve.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-3"
              aria-label="Stage type colour legend"
            >
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-ai-container text-on-stage-ai-container border border-stage-ai/40">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  auto_awesome
                </span>
                <span className="font-label text-label-md">AI (Violet)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-tool-container text-on-stage-tool-container border border-stage-tool/40">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  terminal
                </span>
                <span className="font-label text-label-md">Tools (Cyan-Blue)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-human-container text-on-stage-human-container border border-stage-human/40">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  person_check
                </span>
                <span className="font-label text-label-md">Human (Teal)</span>
              </span>
            </div>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PIPELINE_STAGES.map((stage) => {
              const st = stageStyles[stage.stageType];
              const badgeLabel =
                stage.step === 1 ? 'Human + System' : stage.step === 8 ? 'Human' : st.label;
              return (
                <li
                  key={stage.step}
                  className={`p-5 rounded-md bg-dark-surface-container-low border ${st.border} flex flex-col gap-3`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                      Stage {stage.step}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${st.badge} font-label text-label-md`}
                    >
                      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                        {st.icon}
                      </span>
                      <span>{badgeLabel}</span>
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-dark-on-surface">{stage.name}</h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {stage.summary}
                  </p>
                </li>
              );
            })}
          </ol>

          {/* 5 AI Modules Summary Strip */}
          <div className="mt-8 p-5 rounded-md bg-dark-surface-container border border-dark-outline-variant">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span className="font-title text-title-md text-dark-on-surface">
                Five Advisory AI Modules
              </span>
              <span className="font-label text-label-md text-on-stage-ai-container">
                AI suggests · Human decides
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {AI_MODULES.map((mod) => (
                <Link
                  key={mod.id}
                  to={`/ai-insights?module=${mod.id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-stage-ai-container text-on-stage-ai-container font-label text-label-md border border-stage-ai/40 hover:border-stage-ai"
                >
                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                    auto_awesome
                  </span>
                  {mod.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNOLOGY STACK */}
        <section
          id="technology"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-t border-dark-outline-variant"
        >
          <div className="max-w-2xl mb-10">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface mb-3">
              Proposed Architecture Stack
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant">
              Containerized security tooling orchestrated by FastAPI, REST APIs, and SQLAlchemy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-md bg-dark-surface-container-low border border-dark-outline-variant">
              <h3 className="font-label text-label-md text-dark-secondary uppercase tracking-wider mb-3">
                Frontend &amp; API
              </h3>
              <p className="font-body text-body-md text-dark-on-surface">
                React, TypeScript, Tailwind CSS, REST APIs
              </p>
            </div>
            <div className="p-5 rounded-md bg-dark-surface-container-low border border-dark-outline-variant">
              <h3 className="font-label text-label-md text-dark-secondary uppercase tracking-wider mb-3">
                Backend &amp; Tasks
              </h3>
              <p className="font-body text-body-md text-dark-on-surface">
                Python, FastAPI, asyncio background tasks (Celery + Redis optional)
              </p>
            </div>
            <div className="p-5 rounded-md bg-dark-surface-container-low border border-dark-outline-variant">
              <h3 className="font-label text-label-md text-dark-secondary uppercase tracking-wider mb-3">
                Recon &amp; Scanning
              </h3>
              <p className="font-body text-body-md text-dark-on-surface">
                Subfinder, Amass, httpx, Katana, Nmap, Nuclei
              </p>
            </div>
            <div className="p-5 rounded-md bg-dark-surface-container-low border border-dark-outline-variant">
              <h3 className="font-label text-label-md text-dark-secondary uppercase tracking-wider mb-3">
                AI, Data &amp; Containers
              </h3>
              <p className="font-body text-body-md text-dark-on-surface">
                OpenAI / Claude API, SQLAlchemy, SQLite (dev) / PostgreSQL (prod), Docker + Docker
                Compose
              </p>
            </div>
          </div>
        </section>

        {/* WHY AI-ASSISTED SECURITY & SAFETY CONTROLS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-t border-dark-outline-variant">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div>
                <span className="font-label text-label-md text-dark-secondary">
                  From published research, not results of this project
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface mt-2">
                  Why AI Assists—Never Replaces—Human Review
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-md bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-2">
                  <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-primary tabular-nums">
                    Up to 13%
                  </span>
                  <p className="font-body text-body-md text-dark-on-surface">
                    Best agent exploited only up to 13% of real critical vulnerabilities [9].
                  </p>
                  <span className="font-label text-label-md text-dark-on-surface-variant">
                    CVE-Bench [9], 2025 · Published research
                  </span>
                </div>

                <div className="p-5 rounded-md bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-2">
                  <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-primary tabular-nums">
                    69 of 132
                  </span>
                  <p className="font-body text-body-md text-dark-on-surface">
                    Only 69 of 132 reported successful runs had proper evidence [10].
                  </p>
                  <span className="font-label text-label-md text-dark-on-surface-variant">
                    Failure study [10], 2026 · Published research
                  </span>
                </div>
              </div>
            </div>

            {/* Safety Controls */}
            <div className="lg:col-span-6 p-6 rounded-md bg-dark-surface-container-low border border-stage-human/40 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-[20px] text-stage-human"
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <h3 className="font-title text-title-lg text-dark-on-surface">
                  Built-in Safety &amp; Ethical Controls
                </h3>
              </div>
              <ul className="flex flex-col gap-3">
                {[
                  'Written permission required; scope checked in backend code before every tool runs.',
                  'Low request rates; no destructive or DoS testing.',
                  'Target content is treated as data, never instructions.',
                  'If real passwords or personal data appear, testing stops and the data is not kept.',
                  'Practice on lab targets such as DVWA.',
                ].map((control) => (
                  <li key={control} className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-[18px] text-stage-human mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-dark-on-surface">{control}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-t border-dark-outline-variant">
          <div className="p-8 sm:p-10 rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-headline text-headline-md text-dark-on-surface mb-2">
                Inspect the Design-Stage Prototype
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Walk through the dashboard, authorized scan configuration, live triage view, AI
                module inspector, and report preview using demonstration data.
              </p>
            </div>
            <ActionButton to="/dashboard" variant="primary" className="px-6 py-3 shrink-0">
              <span>Explore Dashboard</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </ActionButton>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
