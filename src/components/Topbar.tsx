import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { WORKSPACE_NAV_ITEMS } from '../data/vaiData';
import { DemoStatusBadge } from './StatusBadge';

interface TopbarProps {
  mobileDrawerOpen: boolean;
  onToggleMobileDrawer: () => void;
  onCloseMobileDrawer: () => void;
  onShowIllustrativeToast: (customMessage?: string) => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  mobileDrawerOpen,
  onToggleMobileDrawer,
  onCloseMobileDrawer,
  onShowIllustrativeToast,
}) => {
  return (
    <header className="sticky top-0 z-30 vai-glass border-b border-dark-outline-variant px-4 sm:px-6 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileDrawerOpen}
            onClick={onToggleMobileDrawer}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileDrawerOpen ? 'close' : 'menu'}
            </span>
          </button>
          <DemoStatusBadge />
        </div>

        <div className="flex items-center gap-2.5">
          <div
            onClick={() =>
              onShowIllustrativeToast(
                'Illustrative shell control: login, profile, settings, search, and notifications are non-functional in this design-stage prototype.'
              )
            }
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded bg-dark-surface-container-low border border-dark-outline-variant cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-[16px] text-dark-on-surface-variant"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="text"
              readOnly
              value="Search (Illustrative)"
              aria-label="Global search illustrative shell"
              className="bg-transparent border-0 p-0 text-label-md text-dark-on-surface-variant focus:ring-0 focus:outline-none w-36 cursor-not-allowed"
            />
          </div>
          <button
            type="button"
            aria-label="Notifications (Illustrative)"
            onClick={() =>
              onShowIllustrativeToast(
                'Illustrative shell control: login, profile, settings, search, and notifications are non-functional in this design-stage prototype.'
              )
            }
            className="min-h-[44px] px-3 rounded bg-dark-surface-container-low border border-dark-outline-variant inline-flex items-center gap-1.5 text-dark-on-surface-variant hover:text-dark-on-surface font-label text-label-md cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              notifications
            </span>
            <span className="hidden md:inline">Illustrative</span>
          </button>
          <button
            type="button"
            aria-label="User profile (Illustrative)"
            onClick={() =>
              onShowIllustrativeToast(
                'Illustrative shell control: login, profile, settings, search, and notifications are non-functional in this design-stage prototype.'
              )
            }
            className="min-h-[44px] px-3 rounded bg-dark-surface-container-low border border-dark-outline-variant inline-flex items-center gap-1.5 text-dark-on-surface-variant hover:text-dark-on-surface font-label text-label-md cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              account_circle
            </span>
            <span className="hidden md:inline">Reviewer (Illustrative)</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Links */}
      {mobileDrawerOpen && (
        <nav
          aria-label="Mobile workspace navigation"
          className="lg:hidden mt-3 pt-3 border-t border-dark-outline-variant grid grid-cols-2 gap-2"
        >
          {WORKSPACE_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              onClick={onCloseMobileDrawer}
              className={({ isActive }) =>
                `min-h-[44px] flex items-center gap-2 px-3 rounded font-label text-label-md text-left ${
                  isActive
                    ? 'bg-dark-primary-container text-dark-on-primary-container'
                    : 'bg-dark-surface-container text-dark-on-surface'
                }`
              }
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </NavLink>
          ))}
          <Link
            to="/"
            onClick={onCloseMobileDrawer}
            className="min-h-[44px] flex items-center gap-2 px-3 rounded bg-dark-surface-container text-dark-on-surface-variant font-label text-label-md text-left"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Landing Page</span>
          </Link>
        </nav>
      )}
    </header>
  );
};
