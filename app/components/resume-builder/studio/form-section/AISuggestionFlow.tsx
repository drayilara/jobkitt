import AIicon from "@/app/components/icons/AIicon";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import {
  AiEmptyState,
  AiNoExperienceState,
  AiPopulatedState,
} from "./AiSuggestionStates";

const AISuggestionFlow = ({
  setOpenModal,
  openModal,
  setContent = null,
  userText,
  AiSuggestions = [],
  experienceArr = [""],
  setEditorContent,
  selectMultiple = true,
}) => {
  return (
    <Popover>
      <PopoverButton>
        <div
          className=" flex gap-[6px] rounded-xl py-[6px] px-3 border-jkitt-neutral-600 border"
          onClick={() => {
            setOpenModal(true);
          }}
        >
          <AIicon />
          <span className="text-[10px] text-jkitt-purple-500">
            Generate with AI
          </span>
        </div>
      </PopoverButton>
      {openModal && (
        <PopoverPanel
          static
          anchor="right start"
          className="ml-[40px]  flex items-center justify-center  transition duration-200 ease-in-out data-[closed]:-translate-y-1 data-[closed]:opacity-0  "
        >
          {experienceArr.length === 0 ? (
            <AiNoExperienceState setOpenModal={setOpenModal} />
          ) : userText.length < 15 ? (
            <AiEmptyState setOpenModal={setOpenModal} />
          ) : (
            <AiPopulatedState
              setOpenModal={setOpenModal}
              setContent={setContent}
              AiSuggestions={AiSuggestions}
              setEditorContent={setEditorContent}
              selectMultiple={selectMultiple}
            />
          )}
        </PopoverPanel>
      )}
    </Popover>
  );
};

export default AISuggestionFlow;
