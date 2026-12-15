import React from 'react';
import { Severity, StageType, VAI_BRAND } from '../data/vaiData';

interface DemoStatusBadgeProps {
  className?: string;
}

export const DemoStatusBadge: React.FC<DemoStatusBadgeProps> = ({ className = '' }) => (
  <span
    role="status"
    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant ${className}`}
  >
    <span className="material-symbols-outlined text-[14px] text-dark-secondary" aria-hidden="true">
      science
    </span>
    <span className="font-label text-label-md">{VAI_BRAND.demoBadge}</span>
  </span>
);

const STAGE_BADGE_MAP: Record<StageType, { className: string; defaultIcon: string }> = {
  ai: {
    className: 'bg-stage-ai-container text-on-stage-ai-container border border-stage-ai/40',
    defaultIcon: 'auto_awesome',
  },
  tool: {
    className: 'bg-stage-tool-container text-on-stage-tool-container border border-stage-tool/40',
    defaultIcon: 'terminal',
  },
  human: {
    className: 'bg-stage-human-container text-on-stage-human-container border border-stage-human/40',
    defaultIcon: 'person_check',
  },
};

interface StageBadgeProps {
  stageType: StageType;
  label: string;
  icon?: string;
  className?: string;
}

export const StageBadge: React.FC<StageBadgeProps> = ({
  stageType,
  label,
  icon,
  className = '',
}) => {
  const cfg = STAGE_BADGE_MAP[stageType];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label text-label-md ${cfg.className} ${className}`}
    >
      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
        {icon || cfg.defaultIcon}
      </span>
      <span>{label}</span>
    </span>
  );
};

export const SEVERITY_BADGE_CONFIG: Record<
  Severity,
  { icon: string; badgeClass: string; barClass: string; tableBadgeClass: string }
> = {
  Critical: {
    icon: 'error',
    badgeClass: 'bg-sev-critical-container text-on-sev-critical-container border-sev-critical/40',
    barClass: 'bg-sev-critical',
    tableBadgeClass: 'bg-sev-critical-container text-on-sev-critical-container',
  },
  High: {
    icon: 'warning',
    badgeClass: 'bg-sev-high-container text-on-sev-high-container border-sev-high/40',
    barClass: 'bg-sev-high',
    tableBadgeClass: 'bg-sev-high-container text-on-sev-high-container',
  },
  Medium: {
    icon: 'report_problem',
    badgeClass: 'bg-sev-medium-container text-on-sev-medium-container border-sev-medium/40',
    barClass: 'bg-sev-medium',
    tableBadgeClass: 'bg-sev-medium-container text-on-sev-medium-container',
  },
  Low: {
    icon: 'check_circle',
    badgeClass: 'bg-sev-low-container text-on-sev-low-container border-sev-low/40',
    barClass: 'bg-sev-low',
    tableBadgeClass: 'bg-sev-low-container text-on-sev-low-container',
  },
  Informational: {
    icon: 'info',
    badgeClass: 'bg-sev-info-container text-on-sev-info-container border-sev-info/40',
    barClass: 'bg-sev-info',
    tableBadgeClass: 'bg-sev-info-container text-on-sev-info-container',
  },
};

interface SeverityBadgeProps {
  severity: Severity;
  showIcon?: boolean;
  className?: string;
}

export const SeverityBadge: React.FC<SeverityBadgeProps> = ({
  severity,
  showIcon = true,
  className = '',
}) => {
  const cfg = SEVERITY_BADGE_CONFIG[severity] || SEVERITY_BADGE_CONFIG.Informational;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-label text-label-md ${cfg.badgeClass} ${className}`}
    >
      {showIcon && (
        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
          {cfg.icon}
        </span>
      )}
      <span>{severity}</span>
    </span>
  );
};
