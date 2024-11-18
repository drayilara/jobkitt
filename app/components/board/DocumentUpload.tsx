"use client"

import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import WhitePlusIcon from "@/app/components/icons/WhitePlusIcon";
import toast from 'react-hot-toast';
import FilePreviewAndSavingModal from "@/app/components/shared/FilePreviewAndSavingModal";
import { pdfjs } from 'react-pdf';

/* pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();
 */

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function getFileExtension(file) {
  const fileName = file.name;  // Get the file name
  const extension = fileName.split('.').pop();  // Split by dot and take the last part
  return extension.toLowerCase();  // Return the extension in lowercase
}


const DocumentUpload = ({ icon, headingText, subText, onFileUpload }) => {

  
  const [openFileSavingModal, setOpenFileSavingModal] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewContent, setPreviewContent] = useState(null);
  const [fileType, setFileType] = useState("");

  const handleOpenFileSavingModal = () => {
    setOpenFileSavingModal(true);
  };

  const handleCloseFileSavingModal = () => {
    setOpenFileSavingModal(false);
  };


  const onDrop = (acceptedFiles) => {
      if(!acceptedFiles.length) {
        toast.error("The selected file type is not supported")
        return;
      }
      previewFile(acceptedFiles[0]);
      handleOpenFileSavingModal();
  };

   const previewFile = (file) => {
    const mimeType = file.type;
    const extension = getFileExtension(file)

    console.log("extension: ", extension);

    const url = URL.createObjectURL(file);

    console.log("objectUrl: ", url)

    if (mimeType === 'application/pdf') {
      setPreviewContent(url);
      setFileType('pdf');
    } else if (extension === "doc" || extension === "docx") {
      setFileType(extension);
      setPreviewContent(url);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
      "application/pdf": [".pdf"],
    },
  });

  const fileSavingModalConfig = {
    handleCloseFileSavingModal,
    handleOpenFileSavingModal,
    previewContent,
    fileType, 
    selectedFiles
  };

  23070630501;

  return (
    <>
    <FilePreviewAndSavingModal
        open={openFileSavingModal}
        config={fileSavingModalConfig}
      />
    <div  {...getRootProps()}
        className={`flex flex-col items-center justify-center border-2 border-dashed border-gray-300 py-[50px] rounded-lg cursor-pointer w-full max-w-lg
          ${isDragActive ? "border-indigo-600 bg-indigo-50" : ""}`}>
      <div className="flex flex-col items-center justify-center gap-4">
        <input {...getInputProps()} />
        {icon}
        <div>
          <h2 className="text-[16px] font-[600] text-jkitt-dark-200 text-center">
            {headingText}
          </h2>
          <div className="text-jkitt-dark-200 font-[500] text-[12px] text-center">
            {subText}
          </div>
        </div>

        <button
          style={{
            background: "linear-gradient(180deg, #6B41F6 0%, #8967F8 100%)",
          }}
          className="flex max-w-max justify-center items-center gap-[8px] rounded-[12px] px-[32px] py-[8px] text-[14px] font-[600] text-white shadow-sm ring-1 ring-inset ring-gray-300 sm:mt-0 sm:w-auto"
        >
          <WhitePlusIcon />
          <span className="mr-2">Select a file</span>
        </button>   
      </div>
    </div>
    </>
  );
};

export default DocumentUpload;
