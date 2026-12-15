import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { StageBadge } from '../components/StatusBadge';

interface ScanConfigPageProps {
  onAddScan: (target: string, scopeHosts: string[]) => void;
}

function extractHost(raw: string): string {
  const cleaned = (raw || '').trim().toLowerCase();
  return cleaned.replace(/^https?:\/\//, '').split('/')[0].split(':')[0];
}

export const ScanConfigPage: React.FC<ScanConfigPageProps> = ({ onAddScan }) => {
  const [targetUrl, setTargetUrl] = useState('https://app.example-target.test');
  const [scopeHostsRaw, setScopeHostsRaw] = useState(
    'example-target.test, app.example-target.test, api.example-target.test, dvwa.lab.test'
  );
  const [authConfirmed, setAuthConfirmed] = useState(false);
  const [submittedTarget, setSubmittedTarget] = useState<string | null>(null);

  const host = useMemo(() => extractHost(targetUrl), [targetUrl]);
  const scopeList = useMemo(
    () =>
      scopeHostsRaw
        .split(/[\n,]+/)
        .map((s) => extractHost(s))
        .filter(Boolean),
    [scopeHostsRaw]
  );

  const inScope = Boolean(host) &&
    scopeList.some((allowed) => host === allowed || host.endsWith('.' + allowed));
  const canStart = inScope && authConfirmed;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canStart) return;
    onAddScan(host, scopeList);
    setSubmittedTarget(host);
  };

  return (
    <>
      {/* Page Heading */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <StageBadge stageType="human" label="Stage 1 · Target & Scope" />
          </div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
            Scan Configuration
          </h1>
          <p className="font-body text-body-md text-dark-on-surface-variant mt-1 max-w-2xl">
            Define an authorized target and allowed scope. This demonstration validates scope rules
            and written permission before enabling the illustrative scan action.
          </p>
        </div>
      </section>

      {/* Prominent Backend Scope & Safety Notice */}
      <section
        aria-label="Scope and authorization guardrails"
        className="p-5 rounded-md bg-stage-human-container/30 border border-stage-human/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start gap-3">
          <span
            className="material-symbols-outlined text-[24px] text-stage-human mt-0.5 shrink-0"
            aria-hidden="true"
          >
            verified_user
          </span>
          <div className="flex flex-col gap-1">
            <h2 className="font-title text-title-md text-dark-on-surface">
              Scope enforced in backend code before every tool runs
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Written permission is mandatory. Requests run at low rates with no aggressive,
              destructive, DoS, or authenticated scanning options.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-dark-surface-container-lowest border border-stage-human/40 font-label text-label-md text-on-stage-human-container shrink-0">
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            lock
          </span>
          <span>Authorized Targets Only</span>
        </span>
      </section>

      {/* Form + Configuration Summary Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-outline-variant pb-4">
            <h2 className="font-title text-title-lg text-dark-on-surface">
              Target &amp; Scope Definition
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setTargetUrl('https://app.example-target.test');
                  setSubmittedTarget(null);
                }}
                className="min-h-[36px] px-3 py-1 rounded bg-dark-surface-container border border-dark-outline-variant text-label-md text-dark-on-surface hover:border-dark-primary cursor-pointer"
              >
                Load Demo Target
              </button>
              <button
                type="button"
                onClick={() => {
                  setTargetUrl('https://unauthorized-external.test');
                  setSubmittedTarget(null);
                }}
                className="min-h-[36px] px-3 py-1 rounded bg-dark-surface-container border border-sev-high/40 text-label-md text-on-sev-high-container hover:border-sev-high cursor-pointer"
              >
                Test Out-of-Scope Rejection
              </button>
            </div>
          </div>

          {/* Target URL */}
          <div className="flex flex-col gap-2">
            <label htmlFor="target-url" className="font-label text-label-lg text-dark-on-surface">
              Target URL (Authorized or Lab Target)
            </label>
            <input
              id="target-url"
              name="targetUrl"
              type="url"
              value={targetUrl}
              onChange={(e) => {
                setTargetUrl(e.target.value);
                setSubmittedTarget(null);
              }}
              placeholder="https://dvwa.lab.test"
              className="min-h-[44px] w-full px-3.5 py-2.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface font-mono text-mono-md focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none"
            />
            <span className="font-label text-label-md text-dark-on-surface-variant">
              Demo targets: example-target.test, app.example-target.test, api.example-target.test,
              dvwa.lab.test
            </span>
          </div>

          {/* Allowed Scope */}
          <div className="flex flex-col gap-2">
            <label htmlFor="scope-hosts" className="font-label text-label-lg text-dark-on-surface">
              Allowed Scope (Hosts / Ranges)
            </label>
            <textarea
              id="scope-hosts"
              name="scopeHosts"
              rows={3}
              value={scopeHostsRaw}
              onChange={(e) => {
                setScopeHostsRaw(e.target.value);
                setSubmittedTarget(null);
              }}
              className="w-full px-3.5 py-2.5 rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface font-mono text-mono-md focus:border-dark-secondary focus:ring-1 focus:ring-dark-secondary focus:outline-none"
            />
            <span className="font-label text-label-md text-dark-on-surface-variant">
              Any discovered subdomain or URL outside this list is rejected in backend code before
              tools execute.
            </span>
          </div>

          {/* Validation / Warning Banner */}
          {!host ? (
            <div
              role="alert"
              className="p-4 rounded bg-sev-high-container/40 border border-sev-high/50 flex items-start gap-3"
            >
              <span
                className="material-symbols-outlined text-[20px] text-sev-high shrink-0 mt-0.5"
                aria-hidden="true"
              >
                warning
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-lg text-dark-on-surface">
                  Target URL required
                </span>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Enter an authorized .test or lab target URL to validate scope.
                </p>
              </div>
            </div>
          ) : !inScope ? (
            <div
              role="alert"
              className="p-4 rounded bg-sev-critical-container/50 border border-sev-critical/60 flex items-start gap-3"
            >
              <span
                className="material-symbols-outlined text-[20px] text-sev-critical shrink-0 mt-0.5"
                aria-hidden="true"
              >
                block
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-lg text-dark-on-surface">
                  Out-of-scope host rejected
                </span>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {host} is not in the allowed scope list. Backend scope enforcement blocks
                  execution.
                </p>
              </div>
            </div>
          ) : (
            <div
              role="alert"
              className="p-4 rounded bg-stage-tool-container/30 border border-stage-tool/40 flex items-start gap-3"
            >
              <span
                className="material-symbols-outlined text-[20px] text-stage-tool shrink-0 mt-0.5"
                aria-hidden="true"
              >
                check_circle
              </span>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-lg text-dark-on-surface">
                  Scope check passed (Demonstration)
                </span>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {host} matches the authorized scope list.
                </p>
              </div>
            </div>
          )}

          {/* Low Request-Rate & Safety Profile */}
          <div className="p-4 rounded bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-lg text-dark-on-surface">
                Rate &amp; Safety Policy
              </span>
              <span className="font-label text-label-md px-2 py-0.5 rounded-full bg-dark-surface-container-high text-dark-secondary">
                Low Request Rate
              </span>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Scan Strategist plans Nmap ports and Nuclei categories at low request rates.
              Destructive checks, DoS testing, authenticated scanning, and CVSS scoring are excluded
              by design.
            </p>
          </div>

          {/* Mandatory Written Authorization Checkbox */}
          <label
            htmlFor="auth-confirm"
            className="min-h-[44px] p-4 rounded bg-dark-surface-container border border-stage-human/40 flex items-start gap-3 cursor-pointer"
          >
            <input
              id="auth-confirm"
              type="checkbox"
              checked={authConfirmed}
              onChange={(e) => {
                setAuthConfirmed(e.target.checked);
                if (!e.target.checked) setSubmittedTarget(null);
              }}
              className="mt-1 h-5 w-5 rounded bg-dark-surface-container-lowest border-dark-outline-variant text-stage-human focus:ring-dark-secondary"
            />
            <span className="flex flex-col gap-1">
              <span className="font-label text-label-lg text-dark-on-surface">
                Written Authorization Confirmation (Required)
              </span>
              <span className="font-body text-body-md text-dark-on-surface-variant">
                I confirm written permission exists for this target and scope, and that testing will
                stop immediately if real passwords or personal data appear.
              </span>
            </span>
          </label>

          {/* Submit Button */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span className="font-label text-label-md text-dark-on-surface-variant">
              {canStart
                ? 'Ready to preview illustrative scan submission.'
                : !inScope
                  ? 'Target must match allowed scope before scanning.'
                  : 'Confirm written authorization above to enable Start Scan.'}
            </span>
            <button
              type="submit"
              disabled={!canStart}
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg transition-transform ${
                canStart ? 'cursor-pointer vai-card-lift' : 'opacity-50 cursor-not-allowed'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                play_arrow
              </span>
              <span>Start Scan (Illustrative Demo)</span>
            </button>
          </div>

          {/* Confirmation State */}
          {submittedTarget && canStart && (
            <div className="p-4 rounded bg-stage-human-container/40 border border-stage-human/50 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-stage-human-container">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    task_alt
                  </span>
                  Illustrative Configuration Accepted ({submittedTarget})
                </span>
                <Link
                  to="/live-results"
                  className="font-label text-label-md text-dark-primary hover:underline"
                >
                  View Demo Results →
                </Link>
              </div>
              <p className="font-body text-body-md text-dark-on-surface">
                No real scan was executed (design-stage prototype). In the proposed system, FastAPI
                would validate scope and queue the 8-stage pipeline as an asyncio background task.
              </p>
            </div>
          )}
        </form>

        {/* Right: Configuration Summary & 8-Stage Pipeline */}
        <aside className="lg:col-span-5 flex flex-col gap-6">
          <article className="p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-4">
            <h2 className="font-title text-title-lg text-dark-on-surface">Configuration Summary</h2>

            <dl className="flex flex-col gap-3 text-body-md">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-dark-outline-variant">
                <dt className="text-dark-on-surface-variant">Target</dt>
                <dd className="font-mono text-mono-sm text-dark-secondary truncate">
                  {host || 'None'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-dark-outline-variant">
                <dt className="text-dark-on-surface-variant">Scope Entries</dt>
                <dd className="font-mono text-mono-sm text-dark-on-surface tabular-nums">
                  {scopeList.length} {scopeList.length === 1 ? 'host' : 'hosts'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-dark-outline-variant">
                <dt className="text-dark-on-surface-variant">Request Rate</dt>
                <dd className="font-label text-label-md text-dark-on-surface">
                  Low-rate, non-destructive
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-dark-on-surface-variant">Authorization</dt>
                <dd
                  className={`font-label text-label-md ${
                    authConfirmed ? 'text-on-stage-human-container' : 'text-on-sev-high-container'
                  }`}
                >
                  {authConfirmed ? 'Confirmed (Demo)' : 'Not confirmed'}
                </dd>
              </div>
            </dl>
          </article>

          <article className="p-6 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-title-md text-dark-on-surface">
                Planned 8-Stage Execution
              </h2>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                5 AI Modules
              </span>
            </div>
            <ol className="flex flex-col gap-2 text-label-md">
              <li className="flex items-center justify-between p-2 rounded bg-dark-surface-container border border-stage-human/30">
                <span>1. Target &amp; Scope</span>
                <span className="text-on-stage-human-container">Human + System</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-dark-surface-container border border-stage-tool/30">
                <span>2. Reconnaissance</span>
                <span className="text-on-stage-tool-container">Tools</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-dark-surface-container border border-stage-ai/30">
                <span>3. Recon Decision Engine</span>
                <span className="text-on-stage-ai-container">AI</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-dark-surface-container border border-stage-ai/30">
                <span>4. Scan Strategist</span>
                <span className="text-on-stage-ai-container">AI</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-dark-surface-container border border-stage-ai/30">
                <span>5. Templates: Selector + Generator</span>
                <span className="text-on-stage-ai-container">AI (Draft Gate)</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-dark-surface-container border border-stage-tool/30">
                <span>6. Scanning</span>
                <span className="text-on-stage-tool-container">Tools</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-dark-surface-container border border-stage-ai/30">
                <span>7. Finding Triage</span>
                <span className="text-on-stage-ai-container">AI</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded bg-dark-surface-container border border-stage-human/30">
                <span>8. Human Review &amp; Reports</span>
                <span className="text-on-stage-human-container">Human</span>
              </li>
            </ol>
          </article>
        </aside>
      </section>
    </>
  );
};
