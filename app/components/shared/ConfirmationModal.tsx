/* @ts-nocheck */
import {
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from 'framer-motion';
import CancelIcon from "@/app/components/icons/Cancel";
import LoadingIcon from "@/app/components/icons/LoadingIcon"

export default function ConfirmationModal({ open, config }) {
  const { title, subtext, cancelText, okText, handleOk, handleCancel, loading } = config;

  console.log("Loading from confirm modal: ", loading)

  return (
    <AnimatePresence>
      <Dialog className="z-100 fixed inset-0" open={open} onClose={() => { }}>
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
                    <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
                      <ExclamationTriangleIcon
                        className="h-6 w-6 text-jkitt-flame-100"
                        aria-hidden="true"
                      />
                    </div>
                    <DialogTitle
                      as="h3"
                      className="text-[18px] font-[600] leading-6 text-jkitt-flame-100"
                    >
                      {title}
                    </DialogTitle>
                  </div>
                  <div onClick={() => handleCancel()} className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer">
                    <CancelIcon />
                  </div>
                </div>
                <div className="text-center sm:ml-12 sm:mt-0 sm:text-left">
                  <div className="mt-[16px] mb-[36px]">
                    <p className="text-sm text-gray-500">
                      {subtext}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-[12px]">
                <button
                  type="button"
                  className="inline-flex w-full justify-center rounded-[12px] bg-jkitt-neutral-50 px-[32px] py-[8px] text-[14px] font-[600] text-jkitt-dark-200 shadow-sm hover:bg-jkitt-neutral-200 border-[1.5px] border-jkitt-neutral-600 sm:ml-3 sm:w-auto"
                  onClick={() => handleCancel()}
                  data-autofocus
                >
                  {cancelText}
                </button>
                <button
                  type="button"
                  className="flex w-full justify-center items-center rounded-[12px] bg-jkitt-flame-100 px-[32px] py-[8px] text-[14px] font-[600] text-white shadow-sm ring-1 ring-inset ring-gray-300 sm:mt-0 sm:w-auto"
                  onClick={() => handleOk()}
                >
                  {loading && <LoadingIcon />}
                  {okText}
                </button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </AnimatePresence>
  );
}
