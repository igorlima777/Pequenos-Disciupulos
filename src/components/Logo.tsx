import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className = "w-6 h-6", size }: LogoProps) {
  const sizeStyle = size ? { width: size, height: size } : {};
  return (
    <svg 
      viewBox="0 0 220 250" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="11" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      className={className}
      style={sizeStyle}
      id="logo-chokurei"
    >
      {/* Top horizontal anchor bar with elegant hook */}
      <path 
        d="M 114 30 L 195 30 C 205 30 205 34 195 38 L 180 43" 
        strokeWidth="13"
      />
      
      {/* Central vertical alignment axis */}
      <path 
        d="M 114 30 L 114 220" 
        strokeWidth="12"
      />
      
      {/* Concentric spiritual energy loops (Cho Ku Rei spiral) */}
      <path 
        d="M 114 140 
           C 114 153, 103 158, 96 148 
           C 89 138, 97 122, 114 122 
           C 131 122, 137 142, 120 165 
           C 103 188, 76 174, 76 140 
           C 76 106, 114 96, 144 114 
           C 174 132, 157 190, 114 205 
           C 71 220, 42 170, 42 140 
           C 42 88, 114 68, 165 98 
           C 216 128, 198 212, 114 228 
           C 65 238, 22 195, 22 150" 
        strokeWidth="10.5"
      />
    </svg>
  );
}
