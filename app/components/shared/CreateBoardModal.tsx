/* @ts-nocheck */
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import CancelIcon from "@/app/components/icons/Cancel";
import LoadingIcon from "@/app/components/icons/LoadingIcon";
import InputField from "./InputField";
import SmallPurpleExclamationMarkIcon from "@/app/components/icons/SmallPurpleExclamationMarkIcon"

export default function CreateBoardModal({ open, config }) {
  const {
    title,
    cancelText,
    okText,
    handleOk,
    handleCancel,
    fields,
    register,
    handleSubmit,
    errors,
    loading
  } = config;


  return (
    <AnimatePresence>
      <Dialog className="z-100 fixed inset-0" open={open} onClose={() => {}}>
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
              className="relative transform overflow-hidden rounded-[16px] bg-jkitt-neutral-50 px-4 p-[24px] text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6"
            >
              <form onSubmit={handleSubmit(handleOk)}>
                <div>
                  <div className="flex justify-between items-center">
                    <DialogTitle
                      as="h3"
                      className="text-[18px] font-[600] leading-6 text-jkitt-dark-500"
                    >
                      {title}
                    </DialogTitle>
                    <div onClick={() => handleCancel()} className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer">
                      <CancelIcon />
                    </div>
                  </div>
                  <div className="text-center sm:mt-0 sm:text-left">
                    <div className="mt-[16px]">
                      {fields.map(({ label, name, placeholder, type }) => (
                        <InputField
                          type={type}
                          key={label}
                          label={label}
                          name={name}
                          register={register(name)}
                          place_holder={placeholder}
                          error={errors[name]?.message}
                        />
                      ))}
                    </div>

                    <div className="flex items-center bg-jkitt-neutral-200 px-[12px] py-[8px] rounded-[6px] gap-[8px] mt-[16px] mb-[32px]">
                        <div className="flex-shrink-0">
                            <SmallPurpleExclamationMarkIcon />
                        </div>
                        <div>
                        <p className="text-jkitt-dark-200 text-[12px] font-[500]">
                            We strongly suggest having only one board for a period of job search, such that all the information for that period of job search is neatly arranged in one place.
                            Just ask yourself, do I really need another board?
                        </p>
                        </div>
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
                    type="submit"
                    style={{
                      background:
                        "linear-gradient(180deg, #6B41F6 0%, #8967F8 100%)",
                    }}
                    className="inline-flex w-full justify-center items-center gap-2 rounded-[12px] px-[32px] py-[8px] text-[14px] font-[600] text-white shadow-sm ring-1 ring-inset ring-gray-300 sm:mt-0 sm:w-auto"
                  >
                    {loading && <LoadingIcon />}
                    {okText}
                  </button>
                </div>
              </form>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </AnimatePresence>
  );
}
