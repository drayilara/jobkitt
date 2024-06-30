import { Dialog, DialogPanel } from "@headlessui/react";
import CancelIcon from "@/app/components/icons/Cancel";
import InputField from "./InputField";
import TextAreaField from "./TextAreaField";
import CustomColorPicker from "@/app/components/shared/CustomColorPicker";
import Image from "next/image"
import JobLinkage from "./JobLinkage"
import BoardLinkage from "./BoardLinkage"
import Button from "@/app/components/shared/Button"

export default function FilePreviewAndSavingModal({ open, config }) {
    const { handleCloseFileSavingModal } = config;
    
    const categories = [
      { name: "White (default)", color: "#FFFFFF" },
      { name: "Tomato", color: "#FF6347" },
      { name: "Forest green", color: "#228B22" },
    ];
  
    const handleSubmit = (event) => {
        event.preventDefault()
    }

  return (
    <Dialog
      className="relative z-10"
      open={open}
      onClose={() => {}}
    >
      <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
          <DialogPanel className="relative transform overflow-scroll rounded-[16px] grid grid-cols-5 h-[620px] w-[800px]">
            <div
              className="bg-cover bg-center col-span-3 max-[842px]:col-span-5 max-[842px]:w-[100%] max-[842px]:h-[250px] w-full h-full"
              style={{
                backgroundImage:
                  "url('/assets/icons/random_xter_background.svg')",
              }}
            >
              {/* Preview content here */}
            </div>

            <div className="col-span-2 max-[842px]:col-span-5 bg-white p-[24px]">
              <div className="flex justify-end items-center mb-[8px]">
                <div onClick={handleCloseFileSavingModal} className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer">
                  <CancelIcon />
                </div>
              </div>

              <form className="text-left" onSubmit={handleSubmit}>

                    <div className="mb-[12px]">
                      <InputField
                        label="Title*"
                        name="titleForNewDocEntry"
                        type="text"
                      />
                      </div>
                      
                      <div className="mb-[12px]">
                      <CustomColorPicker
                        colors={categories}
                        label="Category*"
                        defaultColor={categories[0]}
                      />
                    </div>

                    <div className="mb-[24px]">
                    <TextAreaField 
                    label="Description"
                    name="newDocumentUploadDescription"
                    place_holder="What is this doc about"
                    height="50"
                    />
                </div>

                <div className="flex items-center justify-between mb-[24px]">
                    <Image src="/assets/icons/divider.svg" width={100} height={4} alt="divider" />
                    <p className="text-jkitt-dark-100 text-[12px] font-[500]">Link doc</p>
                    <Image src="/assets/icons/divider.svg" width={100} height={4} alt="divider" />
                </div>
                
                <div className="flex flex-col gap-y-[24px]">
                    <JobLinkage />

                    <BoardLinkage />

                    <div className="space-y-[8px]">

                      <Button children="Create" colorScheme="primary"/>

                      <Button children="Cancel" colorScheme="light"/>

                    </div>
                </div>

                  
              </form>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
