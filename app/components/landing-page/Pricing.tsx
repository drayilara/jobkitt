import Card from "@/app/components/landing-page/PricingCard";
import usePushToAuth from "@/app/lib/push-to-auth";

function PricingSection() {
  const pushToSignUp = usePushToAuth("sign-up");

 const plans = [
   {
     title: "7-day Trial",
     price: "$3",
     description: "Renews automatically at $24.95/mo.",
     features: [
       "Basic Templates — Access to a limited selection of clean, professional templates.",
       "Resume Builder Tool — Create and edit your resume with essential features.",
       "Instant Preview — View your resume as you build it to ensure accuracy.",
       "ATS Optimization — Ensure your resume is optimized for Applicant Tracking Systems.",
       "AI-Powered Content Suggestions — Receive personalized content suggestions.",
     ],
     buttonText: "Get Started",
     isHighlighted: true,
     onButtonClick: pushToSignUp,
   },
   {
     title: "3 Months Access",
     price: "$56.13",
     description: "25% off (Save $18.72)",
     features: [
       "Basic Templates — Access to a limited selection of clean, professional templates.",
       "Resume Builder Tool — Create and edit your resume with essential features.",
       "Instant Preview — View your resume as you build it to ensure accuracy.",
       "ATS Optimization — Ensure your resume is optimized for Applicant Tracking Systems.",
       "AI-Powered Content Suggestions — Receive personalized content suggestions.",
     ],
     buttonText: "Get Started",
     isHighlighted: false,
     onButtonClick: pushToSignUp,
   },
   {
     title: "6 Months Access",
     price: "$74.88",
     description: "50% off (Save $74.82)",
     features: [
       "Basic Templates — Access to a limited selection of clean, professional templates.",
       "Resume Builder Tool — Create and edit your resume with essential features.",
       "Instant Preview — View your resume as you build it to ensure accuracy.",
       "ATS Optimization — Ensure your resume is optimized for Applicant Tracking Systems.",
       "AI-Powered Content Suggestions — Receive personalized content suggestions.",
     ],
     buttonText: "Get Started",
     isHighlighted: false,
     onButtonClick: pushToSignUp,
   },
 ];

  return (
    <section id="Pricing" className="py-[60px] md:py-[120px] sm:px-[10px] p-[20px] text-jkitt-dark-500 bg-jkitt-neutral-50 relative">
      <div className="mb:py-[80px] py-10 w-full flex justify-center items-center flex-col gap-[8px]">
        <h2 className="text-jkitt-dark-500 text-[40px] md:text-[60px] font-[600]">
          Pricing
        </h2>
        <p className="text-[18px] md:text-[25px] font-[500] px-[25px] text-center">
          Choose the plan that fits your needs and start building a standout resume today.
        </p>
      </div>

      <Semicircle className="absolute right-0 z-1"/>

      <div className="flex items-center justify-center gap-[24px] flex-wrap z-100 transform">
        {plans.map((plan, index) => (
          <Card
            key={plan.title}
            title={plan.title}
            price={plan.price}
            description={plan.description}
            features={plan.features}
            buttonText={plan.buttonText}
            isHighlighted={plan.isHighlighted}
            onButtonClick={plan.onButtonClick}
          />
        ))}
      </div>
    </section>
  );
}

export default PricingSection;


const Semicircle = ({className}) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="388" height="714" viewBox="0 0 388 714" fill="none">
  <path d="M67.8781 112.702C2.95112 185.652 -10.2502 278.162 10.9215 368.505C32.087 458.822 87.6145 547.073 160.324 611.786C232.961 676.434 303.525 711.675 372.271 712.405C441.072 713.135 507.694 679.299 572.411 606.585C637.075 533.931 691.059 439.268 710.7 346.517C730.348 253.739 715.651 162.669 642.616 97.6665C569.757 32.8199 458.465 0.226508 349.304 1.9653C240.15 3.704 132.781 39.7796 67.8781 112.702Z" stroke="url(#paint0_linear_2908_5772)" stroke-width="3"/>
  <defs>
    <linearGradient id="paint0_linear_2908_5772" x1="620.813" y1="549.946" x2="96.2531" y2="83.0771" gradientUnits="userSpaceOnUse">
      <stop stop-color="#6B41F6"/>
      <stop offset="1" stop-color="#8967F8"/>
    </linearGradient>
  </defs>
</svg>
);
