import Button from "@/app/components/shared/Button";
import { LightBulbIcon } from "./FormIcons";
import { useState } from "react";
import AISuggestionSampleModal from "@/app/components/shared/AISuggestionSampleModal";
import useIsMobile from "@/app/hooks/useIsMobile";

export default function TipsAndGenerate({
  setUserText,
  content,
  textCta = "Here are some examples of excellent achievements",
  setOpenModal,
}) {
  const isMobile = useIsMobile();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleGenerate = () => {
    setUserText(content);
    //passes content to backend for ai suggestions
    if (isMobile) {
      setOpenModal(true);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <div className="mb-1">
      <div className="flex items-start gap-1 mb-4">
        <span className="w-4 h-4">
          <LightBulbIcon />
        </span>
        <p className="text-[10px] leading-[150%] text-jkitt-dark-200 font-medium">
          Tips: The more details you provide about yourself, the better the
          results will reflect your unique experiences and skills. Share your
          accomplishments, strengths, and areas of expertise to help create a
          tailored response that highlights your true potential. The richer the
          input, the stronger the outcome!
        </p>
      </div>

      <button
        type="button"
        className="text-[10px] text-[#5856D6] underline leading-[150%] font-medium  text-left"
        onClick={() => setIsModalOpen(true)}
      >
        {textCta}.
      </button>
      <div
        className={`flex ${
          isMobile ? "justify-start mt-7" : "justify-end mt-10"
        } `}
      >
        <Button type="button" colorScheme="primary" onClick={handleGenerate}>
          Generate
        </Button>
      </div>
      <AISuggestionSampleModal
        open={isModalOpen}
        config={{
          title: "Examples of what you can write",
          subtextArr: [
            "Led a cross-functional team in redesigning a SaaS platform, enhancing usability and increasing user retention by 35%. ",
            "Developed a design strategy for a fintech mobile app, focusing on accessibility and user delight",
            "Designed and launched a scalable, multilingual e-commerce platform used in 15 countries. Integrated analytics-driven insights to improve checkout flow, reducing cart abandonment rates by 25%.",
          ],
          cancelText: "Cancel",

          handleCancel,
        }}
      />
    </div>
  );
}
