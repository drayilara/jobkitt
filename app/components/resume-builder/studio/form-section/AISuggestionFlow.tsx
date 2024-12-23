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
  setEditorContent,
  selectableSuggestions,
  section = "education"
}) => {
  const isMobile = useIsMobile();

  return (
    <Popover>
      {/* Popover Button - Always Visible for sections that has AI generation. */}
      {
        section !== "education" && (
            <PopoverButton>
              <div
                className="flex gap-[6px] rounded-xl py-[6px] px-3 border-jkitt-neutral-600 border"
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
        )
      }
      

      {/* Conditionally Render the Rest Based on AiSuggestions */}
      {AiSuggestions.length > 0 && (
        <>
          {/* Desktop Popover Panel */}
          {!isMobile && openModal && (
            <PopoverPanel
              static
              anchor="right start"
              className="ml-[40px] max-[1000px]:hidden flex items-center justify-center transition duration-200 ease-in-out data-[closed]:-translate-y-1 data-[closed]:opacity-0"
            >
              <AiPopulatedState
                setOpenModal={setOpenModal}
                setContent={setContent}
                AiSuggestions={AiSuggestions}
                setEditorContent={setEditorContent}
                selectableSuggestions={selectableSuggestions}
              />
            </PopoverPanel>
          )}

          {/* Mobile Dialog */}
          {isMobile && (
            <AnimatePresence>
              {openModal && (
                <Dialog
                  className="hidden max-[1000px]:flex z-100 fixed inset-0"
                  open={openModal}
                  onClose={() => setOpenModal(false)}
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                  />
                  <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex min-h-full justify-center p-4 text-center items-center sm:p-0">
                      <DialogPanel
                        as={motion.div}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative transform overflow-hidden rounded-[16px] bg-jkitt-neutral-50 p-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6"
                      >
                        <AiPopulatedState
                          setOpenModal={setOpenModal}
                          setContent={setContent}
                          AiSuggestions={AiSuggestions}
                          setEditorContent={setEditorContent}
                        />
                      </DialogPanel>
                    </div>
                  </div>
                </Dialog>
              )}
            </AnimatePresence>
          )}
        </>
      )}
    </Popover>
  );
};

export default AISuggestionFlow;
