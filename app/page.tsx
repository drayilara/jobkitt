"use client";
import { useState, useEffect } from "react";
import Navbar from "@/app/components/landing-page/Navbar";
import Hero from "@/app/components/landing-page/Hero";
import HowItWorks from "@/app/components/landing-page/HowItWorks";
import WhyJobkitt from "@/app/components/landing-page/WhyJobkitt";
import Pricing from "@/app/components/landing-page/Pricing";
import FAQ from "@/app/components/landing-page/FAQ";
import SpecialCTA from "@/app/components/landing-page/SpecialCTA";
import Footer from "@/app/components/landing-page/Footer";
import CoverLetter from "@/app/components/landing-page/CoverLetter";
import { useRouter } from "next/navigation";
import Legal from "@/app/components/landing-page/Legal";
import { termsData, privacyPolicy } from "@/app/components/landing-page/data";
import PricingModal from "@/app/components/shared/PricingConversion";
import useUser from "@/app/hooks/useUser";
import { useGlobalContext } from "@/app/context/GlobalContext";

function LandingPage() {
  const [current, setCurrent] = useState("Home");
  const router = useRouter();
  const { user, loading } = useUser();

  const scrollToSection = (id) => {
    router.push(`#${id}`, undefined);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const { openPricingModal, setOpenPricingModal } = useGlobalContext();

  const handleClosePricingModal = () => {
    setOpenPricingModal(false);
  };

  const handleNavChange = (nav) => {
    setCurrent(nav);

    if (nav === "FAQ" || nav === "Pricing") {
      scrollToSection(nav);
      return;
    }

    if (nav === "Privacy" || nav === "Terms") {
      scrollToSection("Legal");
    }
  };

  useEffect(() => {
    if (user) {
      router.push("/resume-builder/dashboard");
    }
  }, [user]);

  return (
    <main>
      <PricingModal
        open={openPricingModal}
        handleClose={handleClosePricingModal}
      />
      <Navbar handleNavChange={handleNavChange} current={current} />
      {(current === "Home" || current === "FAQ" || current === "Pricing") && (
        <>
          <Hero />
          <HowItWorks />
          <WhyJobkitt />
          <Pricing />
          <FAQ />
        </>
      )}
      {current === "Cover Letter" && <CoverLetter />}
      {current === "Terms" && <Legal data={termsData} />}
      {current === "Privacy" && <Legal data={privacyPolicy} />}
      <SpecialCTA />
      <Footer handleNavChange={handleNavChange} />
    </main>
  );
}

export default LandingPage;
