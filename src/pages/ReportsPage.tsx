import React, { useMemo, useState } from 'react';
import { Finding } from '../data/vaiData';
import { SEVERITY_BADGE_CONFIG, StageBadge } from '../components/StatusBadge';

interface ReportsPageProps {
  findings: Finding[];
  onShowIllustrativeToast: (customMessage?: string) => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({
  findings,
  onShowIllustrativeToast,
}) => {
  const [selectedReportId, setSelectedReportId] = useState<'rep-1' | 'rep-2'>('rep-1');

  const reportFindings = useMemo(() => {
    if (selectedReportId === 'rep-2') {
      return findings.filter((f) => f.asset === 'dvwa.lab.test');
    }
    return findings;
  }, [findings, selectedReportId]);

  const counts = useMemo(() => {
    return {
      confirmed: reportFindings.filter((f) => f.humanStatus === 'Confirmed').length,
      manual: reportFindings.filter((f) => f.humanStatus === 'Needs manual check').length,
      fp: reportFindings.filter((f) => f.humanStatus === 'False positive').length,
      pending: reportFindings.filter((f) => f.humanStatus === 'Pending').length,
    };
  }, [reportFindings]);

  const allPendingCount = findings.filter((f) => f.humanStatus === 'Pending').length;

  const handleExportJson = () => {
    const payload = {
      reportTitle:
        selectedReportId === 'rep-2'
          ? 'Assessment Report — dvwa.lab.test (Lab Demo)'
          : 'Assessment Report — example-target.test',
      notice: 'Demonstration data · Design-stage prototype',
      humanReviewSummary: counts,
      findings: reportFindings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vai-ai-demo-report-${selectedReportId}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onShowIllustrativeToast(
      'Exported demonstration report JSON (design-stage sample data only).'
    );
  };

  const handleExportHtml = () => {
    const rowsHtml = reportFindings
      .map(
        (f) =>
          `<tr><td>${f.title}</td><td>${f.severity}</td><td>${f.asset}</td><td>${f.humanStatus}</td></tr>`
      )
      .join('');
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>VAI.AI Assessment Report (Demo)</title><style>body{font-family:sans-serif;background:#0d1322;color:#dde2f8;padding:32px}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #434655;padding:8px;text-align:left}</style></head><body><h1>${
      selectedReportId === 'rep-2'
        ? 'Assessment Report — dvwa.lab.test (Lab Demo)'
        : 'Assessment Report — example-target.test'
    }</h1><p>Demonstration data · Design-stage prototype</p><table><thead><tr><th>Finding</th><th>Severity</th><th>Asset</th><th>Human Status</th></tr></thead><tbody>${rowsHtml}</tbody></table></body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vai-ai-demo-report-${selectedReportId}.html`;
    a.click();
    URL.revokeObjectURL(url);
    onShowIllustrativeToast(
      'Exported demonstration report HTML (design-stage sample data only).'
    );
  };

  const handleExportPdf = () => {
    onShowIllustrativeToast(
      'Opening print preview for PDF export (demonstration data · design-stage prototype).'
    );
    window.print();
  };

  return (
    <>
      {/* Heading */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <StageBadge stageType="human" label="Stage 8 · Human Review & Reports" />
          </div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface">
            Assessment Reports (Demo)
          </h1>
          <p className="font-body text-body-md text-dark-on-surface-variant mt-1 max-w-2xl">
            Structured 6-section assessment report preview matching Fig. 4.1 of the DTI report.
            Export cards generate demonstration previews.
          </p>
        </div>
      </section>

      {/* Export Format Cards */}
      <section aria-label="Export formats" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={handleExportHtml}
          className="text-left p-5 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-between gap-4 vai-card-lift min-h-[44px] cursor-pointer hover:border-dark-primary/60"
        >
          <div className="flex flex-col gap-1">
            <span className="font-title text-title-md text-dark-on-surface">Export HTML</span>
            <span className="font-label text-label-md text-dark-on-surface-variant">
              Demonstration preview · Download
            </span>
          </div>
          <span className="material-symbols-outlined text-[24px] text-dark-primary" aria-hidden="true">
            html
          </span>
        </button>

        <button
          type="button"
          onClick={handleExportPdf}
          className="text-left p-5 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-between gap-4 vai-card-lift min-h-[44px] cursor-pointer hover:border-dark-primary/60"
        >
          <div className="flex flex-col gap-1">
            <span className="font-title text-title-md text-dark-on-surface">Export PDF</span>
            <span className="font-label text-label-md text-dark-on-surface-variant">
              Demonstration preview · Print PDF
            </span>
          </div>
          <span className="material-symbols-outlined text-[24px] text-dark-primary" aria-hidden="true">
            picture_as_pdf
          </span>
        </button>

        <button
          type="button"
          onClick={handleExportJson}
          className="text-left p-5 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-between gap-4 vai-card-lift min-h-[44px] cursor-pointer hover:border-dark-primary/60"
        >
          <div className="flex flex-col gap-1">
            <span className="font-title text-title-md text-dark-on-surface">Export JSON</span>
            <span className="font-label text-label-md text-dark-on-surface-variant">
              Demonstration preview · Download
            </span>
          </div>
          <span className="material-symbols-outlined text-[24px] text-dark-primary" aria-hidden="true">
            data_object
          </span>
        </button>
      </section>

      {/* Report History + 6-Section Assessment Report Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Report History Cards */}
        <aside className="lg:col-span-4 flex flex-col gap-4">
          <h2 className="font-title text-title-lg text-dark-on-surface">Report History (Demo)</h2>

          <button
            type="button"
            onClick={() => setSelectedReportId('rep-1')}
            className={`text-left p-4 rounded-md flex flex-col gap-2 min-h-[44px] vai-card-lift cursor-pointer ${
              selectedReportId === 'rep-1'
                ? 'bg-stage-human-container/30 border-2 border-stage-human'
                : 'bg-dark-surface-container-low border border-dark-outline-variant'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-sm text-dark-on-surface">
                example-target.test
              </span>
              <span
                className={`font-label text-label-md ${
                  selectedReportId === 'rep-1'
                    ? 'text-on-stage-human-container'
                    : 'text-dark-on-surface-variant'
                }`}
              >
                Active Preview
              </span>
            </div>
            <span className="font-body text-body-md text-dark-on-surface-variant tabular-nums">
              {findings.length} sample findings · {allPendingCount} pending human review
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedReportId('rep-2')}
            className={`text-left p-4 rounded-md flex flex-col gap-2 min-h-[44px] vai-card-lift cursor-pointer ${
              selectedReportId === 'rep-2'
                ? 'bg-stage-human-container/30 border-2 border-stage-human'
                : 'bg-dark-surface-container-low border border-dark-outline-variant'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-sm text-dark-on-surface">dvwa.lab.test</span>
              <span
                className={`font-label text-label-md ${
                  selectedReportId === 'rep-2'
                    ? 'text-on-stage-human-container'
                    : 'text-dark-on-surface-variant'
                }`}
              >
                Lab Demo
              </span>
            </div>
            <span className="font-body text-body-md text-dark-on-surface-variant">
              Reflected input &amp; header hygiene checks
            </span>
          </button>

          <div className="p-4 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-2">
            <span className="font-label text-label-md text-dark-secondary">
              5 AI Modules Used (Advisory)
            </span>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Recon Decision Engine · Scan Strategist · Template Selector · Template Generator ·
              Finding Triage
            </p>
          </div>
        </aside>

        {/* 6-Section Assessment Report Preview */}
        <article className="lg:col-span-8 p-6 sm:p-8 rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-col gap-6">
          <header className="border-b border-dark-outline-variant pb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-headline text-headline-md text-dark-on-surface">
                {selectedReportId === 'rep-2'
                  ? 'Assessment Report — dvwa.lab.test (Lab Demo)'
                  : 'Assessment Report — example-target.test'}
              </h2>
              <p className="font-label text-label-md text-dark-on-surface-variant mt-1">
                Proposed design preview (Fig. 4.1) · Demonstration data only, no real measurements
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stage-human-container text-on-stage-human-container border border-stage-human/40 font-label text-label-md">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                person_check
              </span>
              Human Gate Required
            </span>
          </header>

          {/* 1. Summary */}
          <section className="flex flex-col gap-2">
            <h3 className="font-title text-title-md text-dark-on-surface">1. Summary</h3>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              {selectedReportId === 'rep-2'
                ? 'Illustrative lab target report for dvwa.lab.test demonstrating reflected search parameter and security header checks under human review.'
                : `Illustrative assessment summary for authorized targets (example-target.test, app.example-target.test, api.example-target.test, dvwa.lab.test). Trusted tools executed scoped checks; Finding Triage grouped ${findings.length} sample findings for human review.`}
            </p>
          </section>

          {/* 2. Scope and authorization */}
          <section className="flex flex-col gap-2">
            <h3 className="font-title text-title-md text-dark-on-surface">
              2. Scope and authorization
            </h3>
            <div className="p-4 rounded bg-stage-human-container/25 border border-stage-human/40 flex flex-col gap-1 text-body-md text-dark-on-surface-variant">
              <span>
                • Written permission confirmed before execution; scope enforced in backend code
                before every tool runs.
              </span>
              <span>
                • Low request rates; no aggressive, DoS, destructive, or authenticated scanning; no
                CVSS scoring.
              </span>
            </div>
          </section>

          {/* 3. Findings (ranked) */}
          <section className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-dark-on-surface">3. Findings (ranked)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-dark-outline-variant text-label-md text-dark-on-surface-variant">
                    <th className="py-2 pr-3">Finding (Sample)</th>
                    <th className="py-2 pr-3">Severity</th>
                    <th className="py-2 pr-3">Asset</th>
                    <th className="py-2">Human Review Status</th>
                  </tr>
                </thead>
                <tbody className="text-body-md divide-y divide-dark-outline-variant/50">
                  {reportFindings.map((f) => (
                    <tr key={f.id}>
                      <td className="py-2.5 pr-3 text-dark-on-surface">{f.title}</td>
                      <td className="py-2.5 pr-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label text-label-md ${
                            SEVERITY_BADGE_CONFIG[f.severity].tableBadgeClass
                          }`}
                        >
                          {f.severity}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-mono-sm text-dark-on-surface-variant">
                        {f.asset}
                      </td>
                      <td
                        className={`py-2.5 ${
                          f.humanStatus === 'False positive'
                            ? 'text-dark-on-surface-variant'
                            : 'text-on-stage-human-container'
                        }`}
                      >
                        {f.humanStatus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. Evidence and explanation */}
          <section className="flex flex-col gap-2">
            <h3 className="font-title text-title-md text-dark-on-surface">
              4. Evidence and explanation
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded bg-dark-surface-container border border-dark-outline-variant">
                <span className="font-label text-label-md text-dark-on-surface-variant">
                  Evidence Placeholder (Tool Output)
                </span>
                <p className="font-mono text-mono-sm text-dark-secondary mt-1.5">
                  {selectedReportId === 'rep-2'
                    ? 'GET /search?q=test_probe -> reflected in response body (Demonstration placeholder)'
                    : 'GET /.env -> 200 OK (Demonstration placeholder)'}
                </p>
              </div>
              <div className="p-4 rounded bg-stage-ai-container/30 border border-stage-ai/40">
                <span className="font-label text-label-md text-on-stage-ai-container">
                  AI-Suggested Explanation (Finding Triage)
                </span>
                <p className="font-body text-body-md text-dark-on-surface mt-1.5">
                  {selectedReportId === 'rep-2'
                    ? 'Unescaped user input in HTML output may indicate cross-site scripting risk; requires human verification.'
                    : 'Environment files may expose configuration secrets and should not be publicly reachable.'}
                </p>
              </div>
            </div>
          </section>

          {/* 5. Suggested fix */}
          <section className="flex flex-col gap-2">
            <h3 className="font-title text-title-md text-dark-on-surface">5. Suggested fix</h3>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              {selectedReportId === 'rep-2'
                ? 'Apply context-aware output encoding before rendering user-supplied query parameters and verify defensive headers.'
                : 'Block dotfile access at the web server layer, disable directory autoindex, and configure standard defensive HTTP headers after human confirmation.'}
            </p>
          </section>

          {/* 6. Human review status */}
          <section className="flex flex-col gap-2">
            <h3 className="font-title text-title-md text-dark-on-surface">
              6. Human review status
            </h3>
            <div className="p-4 rounded bg-stage-human-container/30 border border-stage-human/40 flex flex-wrap items-center justify-between gap-3">
              <span className="font-body text-body-md text-dark-on-surface tabular-nums">
                {counts.confirmed} Confirmed · {counts.manual} Needs manual check · {counts.fp}{' '}
                False positive · {counts.pending} Pending
              </span>
              <span className="font-label text-label-md text-on-stage-human-container">
                Human sign-off required before final export
              </span>
            </div>
          </section>
        </article>
      </section>
    </>
  );
};
