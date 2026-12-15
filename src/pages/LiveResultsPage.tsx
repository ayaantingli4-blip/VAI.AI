import React, { useMemo, useState } from 'react';
import { Finding, HumanStatus, Severity, TARGET_HOSTS } from '../data/vaiData';
import { ActionButton } from '../components/ActionButton';
import { SeverityBadge } from '../components/StatusBadge';

interface LiveResultsPageProps {
  findings: Finding[];
  onUpdateHumanStatus: (id: string, status: HumanStatus) => void;
}

export const LiveResultsPage: React.FC<LiveResultsPageProps> = ({
  findings,
  onUpdateHumanStatus,
}) => {
  const [severityFilter, setSeverityFilter] = useState<'All' | Severity>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | HumanStatus>('All');

  const filteredFindings = useMemo(
    () =>
      findings.filter(
        (f) =>
          (severityFilter === 'All' || f.severity === severityFilter) &&
          (statusFilter === 'All' || f.humanStatus === statusFilter)
      ),
    [findings, severityFilter, statusFilter]
  );

  return (
    <>
      {/* Header + Illustrative Status Chip */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dark-surface-container-high text-dark-secondary border border-dark-secondary/40">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                play_circle
              </span>
              <span className="font-label text-label-md">Illustrative Demo Progress</span>
            </span>
            <span className="font-mono text-mono-sm text-dark-on-surface-variant">
              Scope: example-target.test, dvwa.lab.test
            </span>
          </div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
            Assessment Results &amp; Triage (Demo)
          </h1>
        </div>
        <ActionButton to="/reports" variant="human" className="shrink-0">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            description
          </span>
          <span>Open Report Preview</span>
        </ActionButton>
      </section>

      {/* Demo Safety Stop Alert */}
      <section
        role="alert"
        className="p-4 rounded-md bg-sev-high-container/40 border border-sev-high/60 flex items-start gap-3"
      >
        <span
          className="material-symbols-outlined text-[22px] text-sev-high shrink-0 mt-0.5"
          aria-hidden="true"
        >
          gpp_maybe
        </span>
        <div className="flex flex-col gap-0.5">
          <span className="font-label text-label-lg text-dark-on-surface">
            Demo Safety Control Triggered (Illustrative)
          </span>
          <p className="font-body text-body-md text-on-sev-high-container">
            Sensitive data detected: testing stopped, data not stored.
          </p>
        </div>
      </section>

      {/* ScanStatus + 8-Stage Timeline + Tool Chips */}
      <section className="p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-title text-title-lg text-dark-on-surface">
              ScanStatus &amp; 8-Stage Timeline
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Static demonstration snapshot — Stage 7 in progress, Stage 8 awaiting human review
            </p>
          </div>
          <span className="font-mono text-mono-md text-dark-secondary tabular-nums">
            75% Complete (Demo)
          </span>
        </div>

        {/* Progress Bar */}
        <div
          className="w-full h-3 rounded-full bg-dark-surface-container-highest overflow-hidden"
          role="progressbar"
          aria-valuenow={75}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Illustrative scan progress"
        >
          <div className="h-full bg-dark-primary-container rounded-full" style={{ width: '75%' }} />
        </div>

        {/* Exact 8 Stages */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <li className="p-3.5 rounded bg-dark-surface-container border border-stage-human/40 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                1. Human + System
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-human-container text-on-stage-human-container font-label text-label-md">
                <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                  check_circle
                </span>
                Completed
              </span>
            </div>
            <span className="font-title text-title-md text-dark-on-surface">Target &amp; Scope</span>
          </li>

          <li className="p-3.5 rounded bg-dark-surface-container border border-stage-tool/40 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">2. Tools</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-tool-container text-on-stage-tool-container font-label text-label-md">
                <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                  check_circle
                </span>
                Completed
              </span>
            </div>
            <span className="font-title text-title-md text-dark-on-surface">Reconnaissance</span>
          </li>

          <li className="p-3.5 rounded bg-dark-surface-container border border-stage-ai/40 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">3. AI</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-ai-container text-on-stage-ai-container font-label text-label-md">
                <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                  check_circle
                </span>
                Completed
              </span>
            </div>
            <span className="font-title text-title-md text-dark-on-surface">
              Recon Decision Engine
            </span>
          </li>

          <li className="p-3.5 rounded bg-dark-surface-container border border-stage-ai/40 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">4. AI</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-ai-container text-on-stage-ai-container font-label text-label-md">
                <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                  check_circle
                </span>
                Completed
              </span>
            </div>
            <span className="font-title text-title-md text-dark-on-surface">Scan Strategist</span>
          </li>

          <li className="p-3.5 rounded bg-dark-surface-container border border-stage-ai/40 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">5. AI</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-ai-container text-on-stage-ai-container font-label text-label-md">
                <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                  check_circle
                </span>
                Completed
              </span>
            </div>
            <span className="font-title text-title-md text-dark-on-surface">
              Templates: Selector + Generator
            </span>
          </li>

          <li className="p-3.5 rounded bg-dark-surface-container border border-stage-tool/40 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">6. Tools</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-tool-container text-on-stage-tool-container font-label text-label-md">
                <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                  check_circle
                </span>
                Completed
              </span>
            </div>
            <span className="font-title text-title-md text-dark-on-surface">Scanning</span>
          </li>

          <li className="p-3.5 rounded bg-stage-ai-container/30 border border-stage-ai flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-on-stage-ai-container">7. AI</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-ai text-on-stage-ai font-label text-label-md">
                <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                  autorenew
                </span>
                In Progress
              </span>
            </div>
            <span className="font-title text-title-md text-dark-on-surface">Finding Triage</span>
          </li>

          <li className="p-3.5 rounded bg-dark-surface-container border border-stage-human/40 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">8. Human</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stage-human-container text-on-stage-human-container font-label text-label-md">
                <span className="material-symbols-outlined text-[12px]" aria-hidden="true">
                  schedule
                </span>
                Pending
              </span>
            </div>
            <span className="font-title text-title-md text-dark-on-surface">
              Human Review &amp; Reports
            </span>
          </li>
        </ol>

        {/* Tool Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-dark-outline-variant">
          <span className="font-label text-label-md text-dark-on-surface-variant mr-1">
            Tool Execution (Docker):
          </span>
          {['Subfinder', 'Amass', 'httpx', 'Katana', 'Nmap', 'Nuclei'].map((tool) => (
            <span
              key={tool}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stage-tool-container text-on-stage-tool-container font-mono text-mono-sm"
            >
              <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                terminal
              </span>
              {tool}: Completed
            </span>
          ))}
        </div>
      </section>

      {/* Tool-Generated Recon Summary vs Illustrative Mono Event Log */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <article className="lg:col-span-6 p-6 rounded-md bg-dark-surface-container-low border border-stage-tool/40 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-lg text-dark-on-surface">
              Tool-Generated Recon Summary
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stage-tool-container text-on-stage-tool-container font-label text-label-md">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                terminal
              </span>
              Tool Output
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-dark-outline-variant text-label-md text-dark-on-surface-variant">
                  <th className="py-2 pr-3">Host (Demo)</th>
                  <th className="py-2 pr-3">Technologies</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="text-body-md divide-y divide-dark-outline-variant/50">
                {TARGET_HOSTS.map((t) => (
                  <tr key={t.host}>
                    <td className="py-2.5 pr-3 font-mono text-mono-sm text-dark-on-surface">
                      {t.host}
                    </td>
                    <td className="py-2.5 pr-3 text-dark-on-surface-variant">
                      {t.tech.join(', ')}
                    </td>
                    <td
                      className={`py-2.5 ${
                        t.status.includes('Lab')
                          ? 'text-on-stage-human-container'
                          : 'text-on-stage-tool-container'
                      }`}
                    >
                      {t.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="lg:col-span-6 p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-lg text-dark-on-surface">
              Illustrative Event Log
            </h2>
            <span className="font-label text-label-md text-dark-on-surface-variant">
              Static Demo Transcript
            </span>
          </div>
          <pre className="p-4 rounded bg-dark-surface-container-lowest border border-dark-outline-variant font-mono text-mono-sm text-dark-on-surface-variant overflow-x-auto leading-relaxed">
            {`[DEMO] Stage 1: Scope verified in backend for *.example-target.test, dvwa.lab.test
[DEMO] Stage 2: Subfinder + Amass -> 4 in-scope hosts resolved via httpx
[DEMO] Stage 3: Recon Decision Engine (AI) -> prioritized app & api hosts
[DEMO] Stage 4: Scan Strategist (AI) -> low-rate Nmap + Nuclei plan generated
[DEMO] Stage 5: Template Selector -> matched WordPress & nginx templates
[DEMO] Stage 6: Nmap & Nuclei completed inside isolated Docker containers
[DEMO] Safety: Sensitive data detected on sample probe -> stopped, not stored
[DEMO] Stage 7: Finding Triage (AI) -> 6 sample findings grouped for human review`}
          </pre>
        </article>
      </section>

      {/* Findings Panel with Filters & AI vs Human Split */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-headline-md text-dark-on-surface">
              Findings (Demonstration Data)
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              AI-suggested priority and explanations are kept separate from human review status.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-label-md text-dark-on-surface-variant">
              <span>Severity:</span>
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value as 'All' | Severity)}
                className="min-h-[44px] rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface text-label-md px-3"
              >
                <option value="All">All Severities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
                <option value="Informational">Informational</option>
              </select>
            </label>

            <label className="flex items-center gap-2 text-label-md text-dark-on-surface-variant">
              <span>Human Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'All' | HumanStatus)}
                className="min-h-[44px] rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface text-label-md px-3"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="False positive">False positive</option>
                <option value="Needs manual check">Needs manual check</option>
              </select>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {filteredFindings.length === 0 ? (
            <div className="p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-wrap items-center justify-between gap-4">
              <p className="text-body-md text-dark-on-surface-variant">
                No demonstration findings match the selected filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSeverityFilter('All');
                  setStatusFilter('All');
                }}
                className="min-h-[36px] px-3 py-1.5 rounded bg-dark-surface-container border border-dark-outline-variant text-label-md text-dark-on-surface hover:border-dark-primary cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredFindings.map((f) => {
              return (
                <article
                  key={f.id}
                  className="p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-4 vai-card-lift"
                >
                  <header className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <SeverityBadge severity={f.severity} />
                      <h3 className="font-title text-title-lg text-dark-on-surface">{f.title}</h3>
                    </div>
                    <span className="font-mono text-mono-sm text-dark-secondary">{f.asset}</span>
                  </header>

                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {f.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded bg-stage-ai-container/40 border border-stage-ai/40 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2 text-on-stage-ai-container">
                        <span className="inline-flex items-center gap-1.5 font-label text-label-md">
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                            auto_awesome
                          </span>
                          AI-suggested (Finding Triage)
                        </span>
                        <span className="font-label text-label-md">
                          Priority: {f.aiSuggestedPriority}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-dark-on-surface">
                        {f.aiExplanation}
                      </p>
                    </div>

                    <div className="p-4 rounded bg-stage-human-container/40 border border-stage-human/40 flex flex-col justify-between gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-label text-label-md text-on-stage-human-container">
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                            person_check
                          </span>
                          Human status
                        </span>
                        <span className="font-label text-label-md text-dark-on-surface">
                          {f.humanStatus}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateHumanStatus(f.id, 'Confirmed')}
                          className={`min-h-[36px] px-3 py-1 rounded font-label text-label-md cursor-pointer ${
                            f.humanStatus === 'Confirmed'
                              ? 'bg-stage-human text-on-stage-human'
                              : 'bg-stage-human/80 text-on-stage-human hover:bg-stage-human'
                          }`}
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateHumanStatus(f.id, 'Needs manual check')}
                          className={`min-h-[36px] px-3 py-1 rounded border font-label text-label-md cursor-pointer ${
                            f.humanStatus === 'Needs manual check'
                              ? 'bg-stage-human-container border-stage-human text-on-stage-human-container'
                              : 'bg-dark-surface-container border-dark-outline-variant text-dark-on-surface hover:border-stage-human/50'
                          }`}
                        >
                          Manual Check
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateHumanStatus(f.id, 'False positive')}
                          className={`min-h-[36px] px-3 py-1 rounded border font-label text-label-md cursor-pointer ${
                            f.humanStatus === 'False positive'
                              ? 'bg-dark-surface-container-high border-dark-outline text-dark-on-surface'
                              : 'bg-dark-surface-container border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
                          }`}
                        >
                          False Positive
                        </button>
                      </div>
                    </div>
                  </div>

                  <details className="pt-2 border-t border-dark-outline-variant">
                    <summary className="cursor-pointer font-label text-label-md text-dark-primary select-none">
                      Evidence placeholder &amp; suggested remediation
                    </summary>
                    <div className="mt-3 flex flex-col gap-2 text-body-md">
                      <p className="font-mono text-mono-sm text-dark-on-surface bg-dark-surface-container-lowest p-3 rounded border border-dark-outline-variant">
                        {f.evidence}
                      </p>
                      <p className="text-dark-on-surface-variant">
                        <strong className="text-dark-on-surface">Suggested remediation:</strong>{' '}
                        {f.remediation}
                      </p>
                    </div>
                  </details>
                </article>
              );
            })
          )}
        </div>
      </section>
    </>
  );
};
