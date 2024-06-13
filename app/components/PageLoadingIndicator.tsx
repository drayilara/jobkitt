import React from 'react';
import { twMerge } from 'tailwind-merge';

const PageLoadingIndicator = ({ with_opacity }: { with_opacity?: boolean }) => {
  return (
    <div
      className={twMerge(
        'fixed z-100 top-0 left-0 w-full h-screen grid place-items-center bg-blue-500 text-white',
        with_opacity && 'bg-opacity-50'
      )}
    >
      <div className="animate-pulse">
        <h2 className="animate-bounce text-4xl">LOGO</h2>
      </div>
    </div>
  );
};

export default PageLoadingIndicator;
