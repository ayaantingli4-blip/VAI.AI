import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { VAI_BRAND } from '../data/vaiData';
import { BrandLogo } from './BrandLogo';

interface NavigationProps {
  onShowIllustrativeToast: (customMessage?: string) => void;
}

const ANCHOR_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#technology', label: 'Technology' },
];

export const Navigation: React.FC<NavigationProps> = ({ onShowIllustrativeToast }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 vai-glass border-b border-dark-outline-variant">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary rounded"
        >
          <BrandLogo sizeClass="w-10 h-10" />
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-dark-on-surface tracking-tight">
              {VAI_BRAND.name}
            </span>
            <span className="font-label text-label-md text-dark-secondary">
              {VAI_BRAND.tagline}
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {ANCHOR_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-secondary rounded whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <Link
            to="/dashboard"
            className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-on-surface py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-secondary rounded whitespace-nowrap"
          >
            Dashboard
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              onShowIllustrativeToast(
                'Account onboarding is a non-functional shell in this design-stage prototype. Use Explore Dashboard to inspect the system screens.'
              )
            }
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-label-lg vai-card-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary cursor-pointer whitespace-nowrap"
          >
            <span>Get Started</span>
            <span className="font-label text-label-md px-2 py-0.5 rounded-full bg-dark-surface-container-lowest text-dark-on-surface-variant border border-dark-outline-variant">
              Illustrative
            </span>
          </button>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-secondary cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-dark-outline-variant bg-dark-surface-container-low px-4 py-4">
          <div className="flex flex-col gap-2">
            {ANCHOR_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center px-3 rounded font-label text-label-lg text-dark-on-surface hover:bg-dark-surface-container"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] flex items-center px-3 rounded font-label text-label-lg text-dark-on-surface hover:bg-dark-surface-container text-left"
            >
              Dashboard
            </Link>
            <button
              type="button"
              onClick={() =>
                onShowIllustrativeToast(
                  'Account onboarding is a non-functional shell in this design-stage prototype. Use Explore Dashboard to inspect the system screens.'
                )
              }
              className="min-h-[44px] flex items-center justify-between px-3 rounded bg-dark-surface-container-high border border-dark-outline-variant font-label text-label-lg text-dark-on-surface cursor-pointer"
            >
              <span>Get Started</span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                Illustrative
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
