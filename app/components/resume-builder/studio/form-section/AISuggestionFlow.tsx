import AIicon from "@/app/components/icons/AIicon";
import {
  Dialog,
  DialogPanel,
  Popover,
  PopoverButton,
  PopoverPanel,
} from "@headlessui/react";
import {
  AiEmptyState,
  AiNoExperienceState,
  AiPopulatedState,
} from "./AiSuggestionStates";
import { AnimatePresence, motion } from "framer-motion";
import useIsMobile from "@/app/hooks/useIsMobile";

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
  const isMobile = useIsMobile();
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

      {!isMobile && openModal && (
        <PopoverPanel
          static
          anchor="right start"
          className="ml-[40px] max-[1000px]:hidden flex items-center justify-center  transition duration-200 ease-in-out data-[closed]:-translate-y-1 data-[closed]:opacity-0  "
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

      {isMobile && (
        <AnimatePresence>
          <Dialog
            className="hidden max-[1000px]:flex z-100 fixed inset-0 "
            open={openModal}
            onClose={() => {}}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
            />
            <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
              <div className="flex min-h-full justify-center p-4 text-center items-center sm:p-0">
                <DialogPanel
                  as={motion.div}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative transform overflow-hidden rounded-[16px] bg-jkitt-neutral-50 p-4  text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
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
                </DialogPanel>
              </div>
            </div>
          </Dialog>
        </AnimatePresence>
      )}
    </Popover>
  );
};

export default AISuggestionFlow;
