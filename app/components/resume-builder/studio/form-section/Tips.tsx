import Button from "@/app/components/shared/Button";
import { LightBulbIcon } from "./FormIcons";
import { useState } from "react";
import AISuggestionSampleModal from "@/app/components/shared/AISuggestionSampleModal";
import LoadingIcon from "@/app/components/icons/LoadingIcon"
import useIsMobile from "@/app/hooks/useIsMobile";

export default function TipsAndGenerate({
  loading,
  setOpenModal,
  action
}) {
  const isMobile = useIsMobile();

  console.log("LOADING: ", loading)
  return (
    <div className="mb-1">
      <div className="flex items-start gap-1 mb-4">
        <span className="w-4 h-4">
          <LightBulbIcon />
        </span>
        <p className="text-[10px] leading-[150%] text-jkitt-dark-200 font-medium">
          Tips: The more details you provide about yourself
        </p>
      </div>
      <div
        className={`flex ${
          isMobile ? "justify-start mt-7" : "justify-end mt-10"
        } `}
      >
          <Button type="button" colorScheme="primary" onClick={action}>
            {loading ?  <LoadingIcon /> : "Generate"}
          </Button>
      </div>
    </div>
  );
}
