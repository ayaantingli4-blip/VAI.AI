import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { VAI_BRAND, WORKSPACE_NAV_ITEMS } from '../data/vaiData';
import { BrandLogo } from './BrandLogo';

interface SidebarProps {
  onShowIllustrativeToast: (customMessage?: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onShowIllustrativeToast }) => {
  return (
    <aside
      id="app-sidebar"
      className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col bg-dark-surface-container-lowest border-r border-dark-outline-variant min-h-screen"
    >
      <div className="p-5 border-b border-dark-outline-variant flex items-center justify-between gap-3">
        <Link
          to="/"
          className="flex items-center gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-secondary rounded"
        >
          <BrandLogo sizeClass="w-9 h-9" />
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-dark-on-surface">
              {VAI_BRAND.name}
            </span>
            <span className="font-label text-label-md text-dark-secondary">
              {VAI_BRAND.tagline}
            </span>
          </div>
        </Link>
      </div>

      <nav aria-label="Workspace navigation" className="flex-1 p-4 flex flex-col gap-1.5">
        {WORKSPACE_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) =>
              `min-h-[44px] w-full flex items-center gap-3 px-3 py-2.5 rounded font-label text-label-lg text-left transition-colors ${
                isActive
                  ? 'bg-dark-primary-container text-dark-on-primary-container'
                  : 'text-dark-on-surface-variant hover:bg-dark-surface-container hover:text-dark-on-surface'
              }`
            }
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {item.icon}
            </span>
            <span className="whitespace-nowrap">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-dark-outline-variant flex flex-col gap-2">
        <button
          type="button"
          onClick={() =>
            onShowIllustrativeToast(
              'Illustrative shell control: login, profile, settings, search, and notifications are non-functional in this design-stage prototype.'
            )
          }
          className="min-h-[44px] flex items-center justify-between px-3 py-2 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface font-label text-label-md cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              settings
            </span>
            <span>Settings</span>
          </span>
          <span className="px-1.5 py-0.5 rounded bg-dark-surface-container-high text-dark-on-surface-variant">
            Illustrative
          </span>
        </button>
        <Link
          to="/"
          className="min-h-[44px] flex items-center gap-2 px-3 py-2 rounded text-dark-on-surface-variant hover:text-dark-on-surface font-label text-label-md"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Landing</span>
        </Link>
      </div>
    </aside>
  );
};
