"use client"

import HeaderLogoAndSavingSection from "./HeaderLogoAndSavingSection"
import ResumeTailorIndicator from "./ResumeTailorIndicator"
import DownloadSection from "./HeaderDownloadSection"

const Header = () => {
  return (
    <header className="flex bg-jkitt-neutral-50 rounded-[24px] items-center justify-between px-[32px] w-full h-[96px]">
      <HeaderLogoAndSavingSection />

      {/* <ResumeTailorIndicator /> */} {/* the position of this needs to change in the ui */}

      <DownloadSection />
    </header>
  );
};

export default Header;
