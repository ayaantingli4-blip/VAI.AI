import React from 'react';
import { VAI_BRAND } from '../data/vaiData';
import { DemoStatusBadge } from './StatusBadge';

export const Footer: React.FC = () => (
  <footer className="border-t border-dark-outline-variant bg-dark-surface-container-lowest py-10 px-4 sm:px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div className="flex flex-col gap-1.5">
        <span className="font-headline text-title-md text-dark-on-surface">
          {VAI_BRAND.name} · {VAI_BRAND.tagline}
        </span>
        <p className="font-body text-body-md text-dark-on-surface-variant">
          {VAI_BRAND.footerCredit}
        </p>
        <p className="font-label text-label-md text-dark-on-surface-variant">
          Guide: {VAI_BRAND.guide} · Team: {VAI_BRAND.students.join(', ')}
        </p>
      </div>
      <DemoStatusBadge />
    </div>
  </footer>
);
