import Card from "@/app/components/landing-page/WhyJobkittCard";

function WhyJobkitt() {
  const cards = [
    {
      title: "Tailor Resume to Job Description",
      description:
        "We use AI to extract keywords that position you to beat the ATS screen.",
      icon: "/assets/icons/ykitt-tailor.svg",
      variant: "default",
    },
    {
      title: "AI Content Generation",
      description:
        "Use AI to generate job-specific content that highlights your strengths and saves you time.",
      icon: "/assets/icons/ykitt-aicontent.svg",
      variant: "default",
    },
    {
      title: "Automatically improve old resume",
      description:
        "Automatically enhance your old resumes with optimized formatting, structure, and content updates.",
      icon: "/assets/icons/ykitt-autoimprove.svg",
      variant: "default",
    },
    {
      title: "Templates & Variants",
      description:
        "Choose from a variety of templates and variants to match your style and career goals.",
      icon: "/assets/icons/ykitt-templates.svg",
      variant: "default",
    },
    {
      title: "Cover Letter Generation",
      description:
        "Quickly generate personalized cover letters tailored to any job application.",
      icon: "/assets/icons/ykitt-cover-letter.svg",
      variant: "comingSoon",
    },
    {
      title: "Sharing & Collaboration",
      description:
        "Easily share your resume and collaborate with others for feedback and improvements.",
      icon: "/assets/icons/ykitt-sharing.svg",
      variant: "comingSoon",
    },
  ];

  return (
    <section className="py-[60px] md:py-[120px] text-jkitt-dark-500 bg-jkitt-purple-50">
      <div className="md:pb-[80px] pb-10 w-full flex justify-center items-center flex-col gap-[8px]">
        <h2 className="text-jkitt-dark-500 text-[36px] font-[600] text-center">
          Why JobKitt
        </h2>
        <p className="text-[16px] md:text-[18px] font-[400] text-center">
          Unlock the features that make resume building effortless and
          impactful.
        </p>
      </div>

      <div className="flex items-center justify-center gap-[48px] flex-wrap">
        {cards.map((card, index) => (
          <Card
            key={index}
            title={card.title}
            description={card.description}
            icon={card.icon}
            variant={card.variant}
          />
        ))}
      </div>
    </section>
  );
}

export default WhyJobkitt;

