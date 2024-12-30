"use client";

import HeaderLogoAndSavingSection from "./HeaderLogoAndSavingSection";
import DownloadSection from "./HeaderDownloadSection";
import useIsMobile from "@/app/hooks/useIsMobile";
import useIsXs from "@/app/hooks/useIsXs";

const Header = () => {
  const isMobile = useIsMobile();
  const isXs = useIsXs();

  const containerStyles = `${
    isMobile
      ? "bg-jkitt-neutral-200"
      : "bg-jkitt-neutral-50 rounded-[24px] shadow-sm"
  }`;

  return (
    <header
      className={`flex items-center justify-between w-full min-h-[75px] px-[32px] max-sm:px-4 ${containerStyles}`}
    >
      <HeaderLogoAndSavingSection />
      {!isMobile && <DownloadSection resume={""}/>}
    </header>
  );
};

export default Header;
