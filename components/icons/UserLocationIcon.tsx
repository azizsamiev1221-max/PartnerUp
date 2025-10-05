import React from 'react';

export const UserLocationIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor"
    {...props}
  >
    <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.3">
      <animate 
        attributeName="r" 
        from="6" 
        to="12" 
        dur="1.5s" 
        begin="0s" 
        repeatCount="indefinite"
      />
      <animate 
        attributeName="opacity" 
        from="0.6" 
        to="0" 
        dur="1.5s" 
        begin="0s" 
        repeatCount="indefinite"
      />
    </circle>
    <circle cx="12" cy="12" r="5" fill="currentColor" />
  </svg>
);