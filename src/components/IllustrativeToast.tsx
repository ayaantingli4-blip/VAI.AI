import React from 'react';

interface IllustrativeToastProps {
  message: string | null;
  title?: string;
}

export const IllustrativeToast: React.FC<IllustrativeToastProps> = ({ message, title }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-5 right-5 z-50 max-w-sm p-4 rounded-md bg-dark-surface-container-high border border-dark-outline-variant shadow-lg"
    >
      <div className="flex items-start gap-3">
        <span
          className="material-symbols-outlined text-[20px] text-dark-secondary shrink-0"
          aria-hidden="true"
        >
          info
        </span>
        {title ? (
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-dark-on-surface">{title}</span>
            <p className="font-body text-body-md text-dark-on-surface-variant">{message}</p>
          </div>
        ) : (
          <p className="font-body text-body-md text-dark-on-surface-variant">{message}</p>
        )}
      </div>
    </div>
  );
};
