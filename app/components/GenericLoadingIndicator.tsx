import React, { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface ToastProps {
  content?: string | ReactNode;
  class_name?: string;
}

const GenericLoadingIndicator = ({ content, class_name }: ToastProps) => {
  const default_body_classes = `p-4 grid grid-cols-[2rem_1fr_2rem] gap-2 items-start bg-white text-black`;
  // TODO: close programmatically
  return (
    <div className={twMerge(default_body_classes, class_name)}>
      {/* TODO: Add spinner icon */}
      <figure className="text-sm animate-spin">🟢</figure>
      <div>
        <h3 className="text-sm">Loading</h3>
        <p className="text-xs text-gray-800">
          {content || 'Please wait, processing your request.'}
        </p>
      </div>
    </div>
  );
};

export default GenericLoadingIndicator;
