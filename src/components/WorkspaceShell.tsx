import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { IllustrativeToast } from './IllustrativeToast';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

interface WorkspaceShellProps {
  onShowIllustrativeToast: (customMessage?: string) => void;
  toastMessage: string | null;
}

export const WorkspaceShell: React.FC<WorkspaceShellProps> = ({
  onShowIllustrativeToast,
  toastMessage,
}) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileDrawerOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar onShowIllustrativeToast={onShowIllustrativeToast} />

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          mobileDrawerOpen={mobileDrawerOpen}
          onToggleMobileDrawer={() => setMobileDrawerOpen((prev) => !prev)}
          onCloseMobileDrawer={() => setMobileDrawerOpen(false)}
          onShowIllustrativeToast={onShowIllustrativeToast}
        />

        <IllustrativeToast message={toastMessage} />

        {/* Main Workspace */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
