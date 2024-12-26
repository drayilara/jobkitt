import Button from "@/app/components/shared/Button";
import usePushToAuth from "@/app/lib/push-to-auth";

function HowItWorks() {
  const pushToSignUp = usePushToAuth("sign-up");
  return (
  <section className="px-[20px] py-[60px] md:py-[120px] text-jkitt-dark-500 bg-jkitt-50">
    <div className="w-full flex justify-center items-center flex-col gap-[8px]">
      <h2 className="text-jkitt-dark-500 text-center text-[28px] md:text-[36px] font-[600]">
        How It Works
      </h2>
      <p className="text-[16px] md:text-[18px] text-center font-[400]">
        Simple and straightforward: Follow these 3 easy steps to get started.
      </p>
    </div>


      {/* get started section */}
      <div className="flex flex-wrap flex-col-reverse items-center justify-center lg:flex-row lg:px-[60px] gap-4 lg:gap-[100px] sm:py-[100px] py-10 z-1000">
        <div className="">
          <div className="absolute left-0 max-sm:hidden">
            <SemicircleTop />
          </div>
          <img className="hidden lg:block" src="/assets/icons/hero-build-icon.svg" />
          <div className="mt-[25px]">
            <h3 className="text-[20px] md:text-[24px]  font-[600] mb-[8px]">
              Build From Scratch/Upload Existing Resume
            </h3>
            <p className="text-[16px] md:text-[18px] font-[400] mb-[8px] max-w-[500px]">
              Effortlessly create a new resume from scratch or upload and refine
              your existing one. <br /> Our intuitive tools make it simple to
              customize and polish your resume to perfection
            </p>
          </div>

          <div className="mt-[40px]">
            <Button type="button" colorScheme="primary" onClick={pushToSignUp}>
              Get started
            </Button>
          </div>
        </div>

        <div>
          <img src="/assets/icons/hero-import-icon.svg" />
        </div>
      </div>

      {/* details and customisation section */}
      <div className="flex flex-wrap items-center justify-center lg:flex-row lg:px-[60px] lg:gap-[100px] gap-4 sm:py-[100px] py-10">
        <div>
          <img src="/assets/icons/landing-hiw-customise.svg" />
        </div>

        <div className="">
          <img className="hidden lg:block" src="/assets/icons/landing-hiw-edit.svg" />
          <div className="mt-[25px]">
            <h3 className="text-[20px] md:text-[24px]  font-[600] mb-[8px]">
              Add Your Details & Customize with Ease
            </h3>
            <p className="text-[16px] md:text-[18px] font-[400] max-w-[500px]">
              Fill in your information and tailor each section to match your
              style. No design skills needed—just simple, guided steps for a
              standout resume.
            </p>
          </div>

          <div className="mt-[40px]">
            <Button type="button" colorScheme="primary" onClick={pushToSignUp}>
              Get started
            </Button>
          </div>
        </div>
      </div>

      {/* download section */}
      <div className="flex flex-wrap flex-col-reverse items-center justify-center lg:flex-row lg:px-[60px] lg:gap-[100px] gap-4 sm:py-[100px] py-10 relative">           
        <div>
          <img className="hidden lg:block" src="/assets/icons/landing-download-icon.svg" />
          
          <div className="mt-[25px]">
            <h3 className="text-[20px] md:text-[24px]  font-[600] mb-[8px]">
              Download Your Resume
            </h3>
            <p className="text-[16px] md:text-[18px] font-[400] max-w-[500px]">
              Save your resume in both Word and PDF formats with a single click.
              Apply confidently with professional files ready for any job
              application.
            </p>
          </div>

          <div className="mt-[40px]">
            <Button type="button" colorScheme="primary" onClick={pushToSignUp}>
              Get started
            </Button>
          </div>
        </div>

        <div>
          <img src="/assets/icons/landing-download-ui.svg" />
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;



const SemicircleTop = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="35" height="502" fill="none" viewBox="0 0 35 502">
  <g filter="url(#filter1234)">
    <circle cx="-216" cy="251" r="241" stroke="#F0ECFE" stroke-width="20"/>
  </g>
  <defs>
    <filter id="filter1234" width="1302" height="1302" x="-867" y="-400" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse">
      <feFlood flood-opacity="0" result="BackgroundImageFix"/>
      <feGaussianBlur in="BackgroundImageFix" stdDeviation="200"/>
      <feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_2902_10642"/>
      <feBlend in="SourceGraphic" in2="effect1_backgroundBlur_2902_10642" result="shape"/>
    </filter>
  </defs>
</svg>
  )
}


 