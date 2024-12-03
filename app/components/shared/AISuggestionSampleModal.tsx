/* @ts-nocheck */
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import CancelIcon from "@/app/components/icons/Cancel";
import Button from "./Button";

export default function AISuggestionSampleModal({ open, config }) {
  const { title, subtextArr, cancelText, handleCancel } = config;

  return (
    <AnimatePresence>
      <Dialog className="z-100 fixed inset-0" open={open} onClose={() => {}}>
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
              className="relative transform overflow-hidden rounded-[16px] bg-jkitt-neutral-50 px-4 p-[24px] text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
            >
              <div>
                <div className="flex justify-between items-center">
                  <div className="flex gap-2 items-center">
                    <DialogTitle
                      as="span"
                      className="text-[10px] font-[500]  text-jkitt-dark-500"
                    >
                      {title}
                    </DialogTitle>
                  </div>
                  <div
                    onClick={() => handleCancel()}
                    className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
                  >
                    <CancelIcon />
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  {subtextArr.map((item, idx) => (
                    <div className="my-[16px] px-2" key={idx}>
                      <p className="text-xs text-jkitt-dark-200">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end mt-10">
                <Button
                  type="button"
                  colorScheme="primary"
                  onClick={() => handleCancel()}
                  data-autofocus
                >
                  {cancelText}
                </Button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </AnimatePresence>
  );
}
