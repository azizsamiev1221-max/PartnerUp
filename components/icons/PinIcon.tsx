import React from 'react';

export const PinIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className="h-5 w-5" 
    viewBox="0 0 20 20" 
    fill="currentColor"
    {...props}
    >
    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5.068l4.243 4.243a1 1 0 01-1.414 1.414L10 11.414l-3.829 3.829a1 1 0 01-1.414-1.414L8 10.068V4a1 1 0 011-1z" clipRule="evenodd" />
    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM2 10a8 8 0 1116 0 8 8 0 01-16 0z" />
  </svg>
);
