import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import {
  Finding,
  HumanStatus,
  INITIAL_FINDINGS,
  INITIAL_SCANS_COUNT,
  ScanRecord,
  TemplateReviewStatus,
  WORKSPACE_NAV_ITEMS,
} from './data/vaiData';
import { WorkspaceShell } from './components/WorkspaceShell';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { ScanConfigPage } from './pages/ScanConfigPage';
import { LiveResultsPage } from './pages/LiveResultsPage';
import { AIInsightsPage } from './pages/AIInsightsPage';
import { ReportsPage } from './pages/ReportsPage';

const STORAGE_KEY = 'vai_ai_prototype_state_v1';
const LANDING_TITLE = 'VAI.AI — Smarter Security Assessment Through AI-Assisted Analysis';

interface PersistedState {
  findings: Finding[];
  scans: ScanRecord[];
  templateStatus: TemplateReviewStatus;
}

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (Array.isArray(parsed.findings) && parsed.findings.length > 0) {
        return {
          findings: parsed.findings,
          scans: Array.isArray(parsed.scans) ? parsed.scans : [],
          templateStatus: parsed.templateStatus || 'pending',
        };
      }
    }
  } catch {
    // Fall back to default demonstration state
  }
  return {
    findings: INITIAL_FINDINGS,
    scans: [],
    templateStatus: 'pending',
  };
}

export default function App() {
  const location = useLocation();
  const [persisted, setPersisted] = useState<PersistedState>(loadInitialState);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }, [persisted]);

  useEffect(() => {
    const matchedNav = WORKSPACE_NAV_ITEMS.find((item) => item.path === location.pathname);
    document.title = matchedNav ? matchedNav.pageTitle : LANDING_TITLE;
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  const showToast = useCallback((msg?: string) => {
    setToastMessage(
      msg ||
        'Illustrative shell control: login, profile, settings, search, and notifications are non-functional in this design-stage prototype.'
    );
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  const handleAddScan = useCallback((target: string, scopeHosts: string[]) => {
    setPersisted((prev) => ({
      ...prev,
      scans: [
        {
          id: `scan-${Date.now()}`,
          target,
          scopeHosts,
          createdAt: new Date().toISOString(),
        },
        ...prev.scans,
      ].slice(0, 5),
    }));
  }, []);

  const handleUpdateHumanStatus = useCallback((id: string, status: HumanStatus) => {
    setPersisted((prev) => ({
      ...prev,
      findings: prev.findings.map((f) => (f.id === id ? { ...f, humanStatus: status } : f)),
    }));
  }, []);

  const handleUpdateTemplateStatus = useCallback((templateStatus: TemplateReviewStatus) => {
    setPersisted((prev) => ({
      ...prev,
      templateStatus,
    }));
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={<LandingPage onShowIllustrativeToast={showToast} toastMessage={toastMessage} />}
      />
      <Route
        element={
          <WorkspaceShell onShowIllustrativeToast={showToast} toastMessage={toastMessage} />
        }
      >
        <Route
          path="/dashboard"
          element={
            <DashboardPage
              findings={persisted.findings}
              scans={persisted.scans}
              scansCount={INITIAL_SCANS_COUNT + persisted.scans.length}
              templateStatus={persisted.templateStatus}
            />
          }
        />
        <Route path="/scan-config" element={<ScanConfigPage onAddScan={handleAddScan} />} />
        <Route
          path="/live-results"
          element={
            <LiveResultsPage
              findings={persisted.findings}
              onUpdateHumanStatus={handleUpdateHumanStatus}
            />
          }
        />
        <Route
          path="/ai-insights"
          element={
            <AIInsightsPage
              templateStatus={persisted.templateStatus}
              onUpdateTemplateStatus={handleUpdateTemplateStatus}
            />
          }
        />
        <Route
          path="/reports"
          element={
            <ReportsPage findings={persisted.findings} onShowIllustrativeToast={showToast} />
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
