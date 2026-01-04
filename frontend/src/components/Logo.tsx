import React from "react";

type LogoProps = {
  className?: string;
  ring?: boolean; // show sustainability ring
};

export const Logo: React.FC<LogoProps> = ({ className = "h-8 w-8", ring = true }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      {/* Gradient and waves */}
      <defs>
        <linearGradient id="seaGradient" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="50%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0b1e2d" />
        </linearGradient>
        <clipPath id="clipS">
          {/* Stylized S path */}
          <path d="M36 13c0-6-6-9-14-9-8 0-12 3-12 8 0 4 3 7 14 11 8 3 10 5 10 9 0 5-5 8-12 8-7 0-12-3-12-9" />
        </clipPath>
      </defs>

      {ring && (
        <circle cx="24" cy="24" r="21" stroke="#22d3ee" strokeWidth="2.5" opacity="0.8" />
      )}

      {/* Filled S letter with ocean gradient */}
      <g clipPath="url(#clipS)">
        <rect x="0" y="0" width="48" height="48" fill="url(#seaGradient)" />
        {/* White wave streaks */}
        <path d="M-5 16c6 3 12 3 18 0 6-3 12-3 18 0 6 3 12 3 18 0" stroke="#e0f2fe" strokeWidth="2.2" opacity="0.9" />
        <path d="M-5 26c6 3 12 3 18 0 6-3 12-3 18 0 6 3 12 3 18 0" stroke="#bae6fd" strokeWidth="2" opacity="0.8" />
        <path d="M-5 36c6 3 12 3 18 0 6-3 12-3 18 0 6 3 12 3 18 0" stroke="#7dd3fc" strokeWidth="1.8" opacity="0.7" />
      </g>

      {/* Tiny sustainability leaf at bottom-right */}
      <path d="M29.5 36c2.6-3.2 5.6-3.4 7.7-3.1-.6 1.9-2.1 5-5.7 5.7-1.3.2-2.6-.2-2-.6z" fill="#22d3ee" />
      <path d="M29.5 36c0 2 1.3 3.2 2.7 3.5" stroke="#22d3ee" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
};

export default Logo;


