"use client";

import { XMarkIcon } from '@heroicons/react/24/outline';

interface TagProps {
  text: string;
  onCancel: () => void;
}

const Tagger: React.FC<TagProps> = ({ text, onCancel }) => {
  return (
    <div className="absolute z-100 top-3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-sm shadow-md flex items-center justify-between w-full">
      <span></span>
      <span>{text}</span>
      <button
        onClick={onCancel}
        className="ml-2 text-white hover:text-gray-300 focus:outline-none"
      >
        <XMarkIcon className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
};

export default Tagger;