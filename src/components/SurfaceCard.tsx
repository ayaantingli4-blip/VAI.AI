import React from 'react';

interface SurfaceCardProps {
  as?: 'article' | 'div' | 'section';
  elevated?: boolean;
  interactive?: boolean;
  borderClass?: string;
  className?: string;
  children: React.ReactNode;
}

export const SurfaceCard: React.FC<SurfaceCardProps> = ({
  as = 'article',
  elevated = false,
  interactive = false,
  borderClass = 'border-dark-outline-variant',
  className = '',
  children,
}) => {
  const Tag = as;
  const bgClass = elevated ? 'bg-dark-surface-container' : 'bg-dark-surface-container-low';
  const liftClass = interactive ? 'vai-card-lift' : '';

  return (
    <Tag className={`p-6 rounded-md ${bgClass} border ${borderClass} ${liftClass} ${className}`.trim()}>
      {children}
    </Tag>
  );
};
