'use client';

import { usePathname } from 'next/navigation';

/**
 * Hook to get a specific segment of the current pathname.
 * @param {number} index - The index of the path segment to retrieve.
 * @returns {string | undefined} - The path segment at the specified index, or undefined if the index is out of bounds.
 */
const usePathSegment = (index: number) => {
  const pathname = usePathname();

  if (!pathname) return undefined;

  const segments = pathname.split('/').filter(Boolean); // Split and filter out empty segments
  return segments[index];
};

export default usePathSegment;
