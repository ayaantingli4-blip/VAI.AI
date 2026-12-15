import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'human' | 'ghost';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg vai-card-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary cursor-pointer whitespace-nowrap',
  secondary:
    'inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-label-lg vai-card-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary cursor-pointer whitespace-nowrap',
  human:
    'inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded bg-stage-human text-on-stage-human font-label text-label-lg vai-card-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-secondary cursor-pointer whitespace-nowrap',
  ghost:
    'inline-flex items-center gap-1.5 font-label text-label-md text-dark-primary hover:underline cursor-pointer',
};

interface ActionButtonBaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

interface ActionLinkProps extends ActionButtonBaseProps {
  to: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

interface ActionNativeButtonProps extends ActionButtonBaseProps {
  to?: undefined;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  ariaLabel?: string;
}

export type ActionButtonProps = ActionLinkProps | ActionNativeButtonProps;

export const ActionButton: React.FC<ActionButtonProps> = (props) => {
  const { variant = 'primary', className = '', children } = props;
  const combinedClass = `${VARIANT_CLASSES[variant]} ${className}`.trim();

  if (typeof props.to === 'string') {
    return (
      <Link to={props.to} onClick={props.onClick} className={combinedClass}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type || 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={props.ariaLabel}
      className={combinedClass}
    >
      {children}
    </button>
  );
};
