import Button from "@/app/components/shared/Button";

function HowItWorks (){
    return (
      <section className="pl-[120px] pr-[135px] text-jkitt-dark-500 bg-jkitt-50">
        <div className="mt-[80px] w-full flex justify-center items-center flex-col gap-[8px]">
          <h2 className="text-jkitt-dark-500 text-[36px] font-[600]">
            How It Works
          </h2>
          <p className="text-[18px] font-[400]">
            Simple and straightforward: Follow these 3 easy steps to get
            started.
          </p>
        </div>

        {/* get started section */}
        <div className="flex items-center justify-between py-[100px]">
          <div className="">
            <img src="/assets/icons/hero-build-icon.svg" />
            <div className="mt-[25px]">
              <h3 className="text-[24px] font-[600] mb-[8px]">
                Build From Scratch/Upload Existing Resume
              </h3>
              <p className="text-[18px] font-[400] mb-[8px] max-w-[500px]">
                Effortlessly create a new resume from scratch or upload and
                refine your existing one. <br /> Our intuitive tools make it
                simple to customize and polish your resume to perfection
              </p>
            </div>

            <div className="mt-[40px]">
              <Button type="button" colorScheme="primary">
                Get started
              </Button>
            </div>
          </div>

          <div>
            <img src="/assets/icons/hero-import-icon.svg" />
          </div>
        </div>

        {/* details and customisation section */}
        <div className="flex items-center justify-between py-[100px]">
          <div>
            <img src="/assets/icons/landing-hiw-customise.svg" />
          </div>

          <div className="">
            <img src="/assets/icons/landing-hiw-edit.svg" />
            <div className="mt-[25px]">
              <h3 className="text-[24px] font-[600] mb-[8px]">
                Add Your Details & Customize with Ease
              </h3>
              <p className="text-[18px] font-[400] max-w-[500px]">
                Fill in your information and tailor each section to match your
                style. No design skills needed—just simple, guided steps for a
                standout resume.
              </p>
            </div>

            <div className="mt-[40px]">
              <Button type="button" colorScheme="primary">
                Get started
              </Button>
            </div>
          </div>
        </div>

        {/* download section */}
        <div className="flex items-center justify-between py-[100px]">
          <div>
            <img src="/assets/icons/landing-download-icon.svg" />
            <div className="mt-[25px]">
              <h3 className="text-[24px] font-[600] mb-[8px]">
                Download Your Resume
              </h3>
              <p className="text-[18px] font-[400] max-w-[500px]">
                Save your resume in both Word and PDF formats with a single
                click. Apply confidently with professional files ready for any
                job application.
              </p>
            </div>

            <div className="mt-[40px]">
              <Button type="button" colorScheme="primary">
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