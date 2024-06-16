import React from "react";
import Image from "next/image";
import Link from 'next/link'

const Header = () => {
  return (
    <header className="w-full flex justify-between items-center bg-white">
      <div className="flex items-center gap-[8.64px]">
          <Image
            className="cursor-pointer"
            src="/assets/icons/jobkitt_logo.svg"
            alt="jobkitt"
            width={30}
            height={24}
          />

          <Image
            className={`cursor-pointer`}
            src="/assets/icons/jobkitt_font_logo.svg"
            alt="jobkitt"
            width={71}
            height={73}
          />
        </div>
      <Link href="#" className="flex items-center py-[48px]">
            <Image
            className={`cursor-pointer`}
            src="/assets/icons/question_help.svg"
            alt="get help"
            width={71}
            height={73}
          />
      </Link>
    </header>
  );
};

export default Header;
