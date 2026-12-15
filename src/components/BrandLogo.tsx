import React, { useState } from 'react';
import { LOGO_URL } from '../data/vaiData';

interface BrandLogoProps {
  sizeClass?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ sizeClass = 'w-9 h-9' }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        className={`${sizeClass} rounded bg-dark-surface-container-high border border-dark-outline-variant flex items-center justify-center shrink-0`}
        aria-label="VAI.AI Shield Logo"
      >
        <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
          <path
            d="M18 3L5 8.5v9c0 8.2 5.5 15.2 13 17.5 7.5-2.3 13-9.3 13-17.5v-9L18 3z"
            fill="#0C2D42"
            stroke="#4CD7F6"
            strokeWidth="2"
          />
          <path
            d="M12.5 14l5.5 10 5.5-10"
            fill="none"
            stroke="#DDE2F8"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={LOGO_URL}
      alt="VAI.AI Shield Logo"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${sizeClass} rounded object-cover border border-dark-outline-variant shrink-0`}
    />
  );
};
