/* @ts-nocheck */
import { Dialog, DialogPanel } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import CancelIcon from "@/app/components/icons/Cancel";

export default function PreStudioModalContainer({ open, config, children }) {
  const { handleCancel } = config;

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
          <div className="flex min-h-full justify-center p-6 text-center items-center sm:p-0">
            <DialogPanel
              as={motion.div}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative transform overflow-hidden rounded-[16px] bg-jkitt-neutral-50  text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in lg:my-10 my-24  data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
            >
              <div className="flex justify-end items-center absolute top-[47px] right-[66px] max-sm:right-5 max-sm:top-[37px]">
                <div
                  onClick={() => handleCancel()}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
                >
                  <CancelIcon />
                </div>
              </div>
              <div className="w-full flex justify-center items-center">
                {
                  children //children element
                }
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </AnimatePresence>
  );
}

// relative transform overflow-hidden rounded-[16px] bg-jkitt-neutral-50 p-[60px] text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full lg:max-w-[800px] md:h-[592px]  sm:max-w-[562px]  data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95
