
import React from 'react';
import { Feature } from '../types';

interface FeatureIconProps {
  feature: Feature;
  className?: string;
}

const FeatureIcon: React.FC<FeatureIconProps> = ({ feature, className = "w-6 h-6" }) => {
  switch (feature) {
    case Feature.Quiet:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75 19.5 12m0 0 2.25 2.25M19.5 12l-2.25 2.25m-10.5-6 4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
        </svg>
      );
    case Feature.Group:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m-7.5-2.962a3.75 3.75 0 0 1 5.25 0m4.5 0a3.75 3.75 0 0 1 5.25 0M4.5 19.5a3 3 0 0 1-4.682-2.72 9.094 9.094 0 0 1 3.741.479m-.375 2.25a3.75 3.75 0 0 1 5.25 0m3.75 0a3.75 3.75 0 0 1 5.25 0M12 15.75a3 3 0 0 1-4.682-2.72 9.094 9.094 0 0 1 3.741.479m3.75 2.25a3.75 3.75 0 0 1 5.25 0M12 12.75a3 3 0 0 1 4.682 2.72 9.094 9.094 0 0 1-3.741-.479m-3.75-2.25a3.75 3.75 0 0 1-5.25 0M4.5 15a3 3 0 0 1 4.682 2.72 9.094 9.094 0 0 1-3.741-.479" />
        </svg>
      );
    case Feature.Coffee:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 21a.75.75 0 0 1-.75-.75v-3.83c0-.38.238-.721.599-.878l.48-.192a2.25 2.25 0 0 0 1.921-.434l.217-.217a2.25 2.25 0 0 0-.434-1.921l-.192-.48a.75.75 0 0 1 .63-1.06l4.28-1.427a.75.75 0 0 1 .936.936l-1.427 4.28a.75.75 0 0 1-1.06.63l-.48-.192a2.25 2.25 0 0 0-1.921.434l-.217.217a2.25 2.25 0 0 0 .434 1.921l.192.48a.75.75 0 0 1-.878.599h-3.83a.75.75 0 0 1-.75-.75Zm0-18a.75.75 0 0 1 .75.75v3.83c0 .38-.238.721-.599.878l-.48.192a2.25 2.25 0 0 0-1.921.434l-.217.217a2.25 2.25 0 0 0 .434 1.921l.192.48a.75.75 0 0 1-1.06.63l-4.28 1.427a.75.75 0 0 1-.936-.936l1.427-4.28a.75.75 0 0 1 1.06-.63l.48.192a2.25 2.25 0 0 0 1.921-.434l.217-.217a2.25 2.25 0 0 0-.434-1.921l-.192-.48a.75.75 0 0 1 .878-.599h3.83a.75.75 0 0 1 .75.75Z" />
        </svg>
      );
    case Feature.Outlets:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 4.5l7.5 7.5-7.5 7.5M4.5 12h14.25" />
        </svg>
      );
    case Feature.Comfy:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l7.5-7.5 7.5 7.5M4.5 5.25l7.5 7.5 7.5-7.5" />
        </svg>
      );
    case Feature.Computers:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25Z" />
        </svg>
      );
    case Feature.Views:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639l4.25-6.5a1.012 1.012 0 0 1 1.634 0l4.25 6.5a1.012 1.012 0 0 1 0 .639l-4.25 6.5a1.012 1.012 0 0 1-1.634 0l-4.25-6.5Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
      );
    case Feature.Printing:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6 3.189m0 10.64L6 3.189m0 10.64l-3.35-3.35a1.5 1.5 0 0 1 0-2.122l3.35-3.35m0 10.64 3.35 3.35a1.5 1.5 0 0 1 0 2.122l-3.35 3.35M6 3.189l3.35 3.35a1.5 1.5 0 0 1 0 2.122l-3.35 3.35m0 0 .01.011M12 12h.01M17.28 13.829c.24.03.48.062.72.096m-.72-.096c3.183.154 6.136.796 8.814 1.839m-19.188 0c2.678-1.043 5.631-1.685 8.814-1.839m10.374 0-3.35 3.35a1.5 1.5 0 0 1-2.122 0l-3.35-3.35m0 0-3.35 3.35a1.5 1.5 0 0 1-2.122 0l-3.35-3.35M17.28 3.189l3.35 3.35a1.5 1.5 0 0 1 0 2.122l-3.35 3.35m0 0-.01.011M12 12h.01" />
        </svg>
      );
    default:
      return null;
  }
};

export default FeatureIcon;
