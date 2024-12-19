import { useState, useEffect } from "react";
import TipsAndGenerate from "./Tips";
import dynamic from "next/dynamic";
import useIsMobile from "@/app/hooks/useIsMobile";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import debounce from "lodash/debounce";

//api call gets suggestion
const AiSuggestions = [
  {
    text: "Creative and detail-oriented Product Designer with expertise in crafting user-centered designs for web and mobile platforms. Skilled in UX research, prototyping, and delivering intuitive interfaces that drive engagement. Experienced in collaborating with cross-functional teams to bring ideas to life and solve complex problems. Passionate about creating seamless user experiences that align with business goals.",
    match: "98%",
  },
  {
    text: "Results-driven Senior Product Designer with over 7 years of experience crafting user-centered designs for SaaS, e-commerce, and fintech platforms. Skilled in design systems, prototyping, and user research, with a proven track record of delivering impactful solutions that enhance user satisfaction and business growth. Adept at collaborating with cross-functional teams to create innovative and scalable products.",
    match: "80%",
  },
];

const DynamicQuillTextArea = dynamic(
  () => import("@/app/components/shared/QuillTextArea"),
  {
    ssr: false,
    loading: () => <p className="text-xs font-semibold">Loading Editor...</p>,
  }
);
const ProfessionalSummary = () => {
  const {
    form: {
      formState: { errors },
      setValue,
      getValues,
    },
  } = useResumeBuilder();
  const experienceArr = getValues("experience");
  const professionalArr = getValues("professional");

  const [content, setContent] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [userText, setUserText] = useState(content);
  const isMobile = useIsMobile();

  const handleContentChange = (newContent) => {
    console.log("newContent: ", newContent)
    setContent(newContent);
    setValue(`professional.text`, newContent.replace(/<\/?[^>]+(>|$)/g, ""));
    setValue(`professional.html`, newContent);
  };
  const debouncedHandleContentChange = debounce(handleContentChange, 300);

    useEffect(() => {
      const defaultProfessionalSummary = getValues("professional");

      const hasSomeSummary = defaultProfessionalSummary.text.length > 0

      if (hasSomeSummary) {
            setContent([{text:defaultProfessionalSummary.text, html: defaultProfessionalSummary.text}])
      }
    }, []);


  return (
    <section className="flex flex-col gap-3">
      <div className="relative ">
        <DynamicQuillTextArea
          onContentChange={debouncedHandleContentChange}
          editContent={content}
          name={"professionalSummary"}
          label={"About yourself"}
          setOpenModal={setOpenModal}
          openModal={openModal}
          description={
            "Write 2-6 short sentences about yourself. Talk about your role, what you did, and any big achievements. Share what inspires you and the skills you’re good at."
          }
          AiSuggestions={AiSuggestions}
          userText={userText}
          experienceArrCheck={
            experienceArr.length === 0 || !experienceArr[0]?.jobTitle
          }
          selectMultiple={false}
        />
      </div>
      {(isMobile || openModal) && (
        <TipsAndGenerate
          setUserText={setUserText}
          content={content}
          textCta="Here are some examples of excellent professional summaries"
          setOpenModal={setOpenModal}
        />
      )}
    </section>
  );
};

export default ProfessionalSummary;
