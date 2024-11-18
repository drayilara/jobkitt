/* @ts-nocheck */
import { useState } from "react";
import { Dialog, DialogTitle } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import CancelIcon from "@/app/components/icons/Cancel";

const FileUploadModal = ({ open, config }) => {
    const {handleCloseFileUploadModal } = config;

  const [file, setFile] = useState(null);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Handle file upload logic here
    console.log(file);
  };

  return (
    <AnimatePresence>
        <Dialog
          className="z-100 fixed inset-0"
          open={open}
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
              <Dialog.Panel
                as={motion.div}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative transform overflow-hidden rounded-[16px] bg-white p-[24px] text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-lg"
              >
                <div>
                  <div className="flex justify-between items-center mb-[32px]">
                    <DialogTitle
                      as="h3"
                      className="text-[18px] font-[600] leading-6 text-jkitt-dark-500"
                    >
                      Add a file
                    </DialogTitle>
                    <div
                      onClick={handleCloseFileUploadModal}
                      className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
                    >
                      <CancelIcon />
                    </div>
                  </div>
                  <form onSubmit={handleSubmit}>
                      <label
                        htmlFor="file-upload"
                        className="flex flex-col justify-center text-center items-center w-full px-[100px] py-[24px] border-[1px] border-dashed border-jkitt-dark-50 bg-jkitt-neutral-50 rounded-[8px] cursor-pointer space-y-[10px]"
                      >
                        <span className="text-[16px] font-[600] text-jkitt-dark-500">
                          Choose file
                        </span>
                        <span className="text-[14px] font-[500] text-jkitt-dark-200 w-full">
                          Drag or drop files from your computer, or
                        </span>
                        <span className="text-[14px] font-[500] text-indigo-600">
                          Browse
                        </span>
                        <input
                          id="file-upload"
                          type="file"
                          className="sr-only"
                          onChange={handleFileChange}
                        />
                        <p className="text-[12px] text-jkitt-dark-100">
                        pdf, png, doc, docx
                        </p>
                      </label>
                  </form>
                </div>
              </Dialog.Panel>
            </div>
          </div>
        </Dialog>
    </AnimatePresence>
  );
};

export default FileUploadModal;
