import Image from 'next/image';
import React from 'react';

const Divider = ({ text }: { text?: string }) => {
  return (
    <div className="flex items-center gap-[20px] justify-between w-full">
      <Image
        className="w-full"
        src="/assets/icons/divider.svg"
        alt="button icon"
        width={100}
        height={100}
      />
      <span className="text-[12px] text-[#B5B3BE]">{text}</span>
      <Image
        className="w-full"
        src="/assets/icons/divider.svg"
        alt="button icon"
        width={100}
        height={100}
      />
    </div>
  );
};

export default Divider;
