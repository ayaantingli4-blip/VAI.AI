import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AI_MODULES, DRAFT_TEMPLATE_YAML, TemplateReviewStatus } from '../data/vaiData';
import { StageBadge } from '../components/StatusBadge';

interface AIInsightsPageProps {
  templateStatus: TemplateReviewStatus;
  onUpdateTemplateStatus: (status: TemplateReviewStatus) => void;
}

export const AIInsightsPage: React.FC<AIInsightsPageProps> = ({
  templateStatus,
  onUpdateTemplateStatus,
}) => {
  const [searchParams] = useSearchParams();
  const requestedModuleId = searchParams.get('module');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(() => {
    if (requestedModuleId && AI_MODULES.some((m) => m.id === requestedModuleId)) {
      return requestedModuleId;
    }
    return AI_MODULES[0].id;
  });

  useEffect(() => {
    if (requestedModuleId && AI_MODULES.some((m) => m.id === requestedModuleId)) {
      setSelectedModuleId(requestedModuleId);
    }
  }, [requestedModuleId]);

  const selectedModule =
    AI_MODULES.find((m) => m.id === selectedModuleId) || AI_MODULES[0];

  return (
    <>
      {/* Heading + Persistent Advisory Notes */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <StageBadge stageType="ai" label="Five Advisory AI Modules" />
          </div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
            AI Insights &amp; Template Review
          </h1>
        </div>

        <div className="p-3.5 rounded-md bg-stage-human-container/30 border border-stage-human/40 flex flex-col gap-1 max-w-md">
          <span className="font-label text-label-lg text-on-stage-human-container">
            AI provides suggestions. Human review is required.
          </span>
          <span className="font-label text-label-md text-dark-on-surface-variant">
            Target content is treated as data, never instructions.
          </span>
        </div>
      </section>

      {/* 5 Module Selector Cards */}
      <section aria-label="Select an advisory AI module">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {AI_MODULES.map((mod) => {
            const isSelected = mod.id === selectedModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedModuleId(mod.id)}
                className={`text-left p-4 rounded-md flex flex-col gap-2 min-h-[44px] vai-card-lift cursor-pointer ${
                  isSelected
                    ? 'bg-stage-ai-container/40 border-2 border-stage-ai'
                    : 'bg-dark-surface-container-low border border-dark-outline-variant hover:border-stage-ai/60'
                }`}
              >
                <span className="font-mono text-mono-sm text-on-stage-ai-container">
                  {mod.stage} · AI
                </span>
                <span className="font-title text-title-md text-dark-on-surface">{mod.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* AIInsight Detail Panel */}
      <section className="p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dark-outline-variant pb-4">
          <div>
            <span className="font-mono text-mono-sm text-on-stage-ai-container">
              {selectedModule.stage} · Advisory Module
            </span>
            <h2 className="font-headline text-headline-md text-dark-on-surface mt-0.5">
              {selectedModule.name}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stage-ai-container text-on-stage-ai-container border border-stage-ai/40 font-label text-label-md">
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
              auto_awesome
            </span>
            AI-Suggested Only
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded bg-stage-ai-container/30 border border-stage-ai/40 flex flex-col gap-2">
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-on-stage-ai-container">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                lightbulb
              </span>
              AI Output &amp; Recommendation
            </span>
            <p className="font-body text-body-md text-dark-on-surface">{selectedModule.role}</p>
            <p className="font-mono text-mono-sm text-dark-on-surface-variant bg-dark-surface-container-lowest p-3 rounded border border-dark-outline-variant">
              {selectedModule.example}
            </p>
          </div>

          <div className="p-4 rounded bg-stage-human-container/30 border border-stage-human/40 flex flex-col justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-on-stage-human-container">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                person_check
              </span>
              Human Boundary &amp; Safety Constraint
            </span>
            <p className="font-body text-body-md text-dark-on-surface">
              {selectedModule.constraint}
            </p>
            <span className="font-label text-label-md text-on-stage-human-container">
              Human review status: Required before action
            </span>
          </div>
        </div>
      </section>

      {/* TemplateViewer + Technology-to-Template Mapping */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <article className="lg:col-span-7 p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-title text-title-lg text-dark-on-surface">
                TemplateViewer (Template Generator)
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Sample AI-drafted Nuclei YAML for a missing-header check
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sev-high-container text-on-sev-high-container border border-sev-high/50 font-label text-label-md">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                pending_actions
              </span>
              Draft: human approval required before use
            </span>
          </div>

          <pre className="p-4 rounded bg-dark-surface-container-lowest border border-dark-outline-variant font-mono text-mono-sm text-dark-secondary overflow-x-auto leading-relaxed">
            {DRAFT_TEMPLATE_YAML}
          </pre>

          {/* Separate Human Approval Panel */}
          <div className="p-4 rounded bg-stage-human-container/30 border border-stage-human/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-stage-human-container">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  person_check
                </span>
                Human Review Gate (Never runs automatically)
              </span>
              <span
                className={`font-body text-body-md ${
                  templateStatus === 'approved'
                    ? 'text-on-stage-human-container'
                    : templateStatus === 'rejected'
                      ? 'text-on-sev-critical-container'
                      : 'text-dark-on-surface'
                }`}
              >
                {templateStatus === 'approved'
                  ? 'Status: Approved by human reviewer (Illustrative — manual execution only)'
                  : templateStatus === 'rejected'
                    ? 'Status: Rejected by human reviewer (Illustrative — template will not run)'
                    : 'Status: Pending human approval'}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onUpdateTemplateStatus('approved')}
                className="min-h-[44px] px-4 py-2 rounded bg-stage-human text-on-stage-human font-label text-label-lg inline-flex items-center gap-1.5 cursor-pointer hover:opacity-90"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  check_circle
                </span>
                Approve Draft
              </button>
              <button
                type="button"
                onClick={() => onUpdateTemplateStatus('rejected')}
                className="min-h-[44px] px-4 py-2 rounded bg-dark-surface-container border border-sev-critical/50 text-on-sev-critical-container font-label text-label-lg inline-flex items-center gap-1.5 cursor-pointer hover:border-sev-critical"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  cancel
                </span>
                Reject Draft
              </button>
            </div>
          </div>
        </article>

        {/* Technology-to-Template Overview & Manual Verification Indicators */}
        <article className="lg:col-span-5 p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-5">
          <div>
            <h2 className="font-title text-title-lg text-dark-on-surface">
              Technology-to-Template Mapping
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Template Selector maps httpx-detected stacks to existing templates
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="p-3.5 rounded bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-dark-secondary">
                app.example-target.test · Apache, WordPress, MySQL
              </span>
              <span className="font-body text-body-md text-dark-on-surface">
                Selected: WordPress config &amp; directory-listing checks
              </span>
            </div>
            <div className="p-3.5 rounded bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-dark-secondary">
                api.example-target.test · nginx, PHP
              </span>
              <span className="font-body text-body-md text-dark-on-surface">
                Selected: Exposed config (.env) &amp; header hygiene checks
              </span>
            </div>
            <div className="p-3.5 rounded bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-1">
              <span className="font-mono text-mono-sm text-dark-secondary">
                dvwa.lab.test · Apache, PHP, MySQL
              </span>
              <span className="font-body text-body-md text-dark-on-surface">
                Selected: Lab reflected-input check (manual verification flagged)
              </span>
            </div>
          </div>

          <div className="p-4 rounded bg-stage-ai-container/25 border border-stage-ai/40 flex flex-col gap-2">
            <span className="font-label text-label-md text-on-stage-ai-container">
              Finding Triage · Suggested Priorities (Demo)
            </span>
            <ul className="text-body-md text-dark-on-surface-variant flex flex-col gap-1.5">
              <li>
                • <strong className="text-dark-on-surface">Critical / High:</strong> Exposed config
                files (human confirmation required)
              </li>
              <li>
                • <strong className="text-dark-on-surface">Medium:</strong> Directory listing &amp;
                lab reflected input (manual check flagged)
              </li>
              <li>
                • <strong className="text-dark-on-surface">Low / Info:</strong> Missing headers
                &amp; server version banner
              </li>
            </ul>
          </div>
        </article>
      </section>

      {/* Exact 8-Stage Pipeline Reference */}
      <section className="p-5 rounded-md bg-dark-surface-container-low border border-dark-outline-variant">
        <h2 className="font-title text-title-md text-dark-on-surface mb-3">
          8-Stage Pipeline Context
        </h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-label-md">
          <li className="p-2.5 rounded bg-dark-surface-container border border-stage-human/30">
            1. Target &amp; Scope
          </li>
          <li className="p-2.5 rounded bg-dark-surface-container border border-stage-tool/30">
            2. Reconnaissance
          </li>
          <li className="p-2.5 rounded bg-dark-surface-container border border-stage-ai/50">
            3. Recon Decision Engine (AI)
          </li>
          <li className="p-2.5 rounded bg-dark-surface-container border border-stage-ai/50">
            4. Scan Strategist (AI)
          </li>
          <li className="p-2.5 rounded bg-dark-surface-container border border-stage-ai/50">
            5. Templates: Selector + Generator (AI)
          </li>
          <li className="p-2.5 rounded bg-dark-surface-container border border-stage-tool/30">
            6. Scanning
          </li>
          <li className="p-2.5 rounded bg-dark-surface-container border border-stage-ai/50">
            7. Finding Triage (AI)
          </li>
          <li className="p-2.5 rounded bg-dark-surface-container border border-stage-human/30">
            8. Human Review &amp; Reports
          </li>
        </ol>
      </section>
    </>
  );
};
