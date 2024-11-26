import Image from "next/image";
import DropDownIcon from "../icons/DropDownIcon";
import { useState } from "react";
import DropDownMenu from "./DropDownMenu";
import { PiFileDocLight, PiFilePdfLight } from "react-icons/pi";
import Pencil from "../icons/Pencil";
import RenamePencil from "../icons/RenamePencil";
import DeleteTrashIcon from "./DeleteTrashIcon";

const PreviewResumeBox = ({ resumePreview, resumeTitle }) => {
  const [isOpenDownload, setisOpenDownload] = useState(false);
  const [isOpenEditOptions, setisOpenEditOptions] = useState(false);
  const toggleDownloadDropdown = () => setisOpenDownload((prev) => !prev);

  const toggleEditOptionsDropdown = () => setisOpenEditOptions((prev) => !prev);

  const closeDownloadDropdown = () => setisOpenDownload(false);
  const closeEditDropdown = () => setisOpenEditOptions(false);

  const downloadOptions = [
    {
      icon: <PiFilePdfLight className="text-2xl text-jkitt-dark-300" />,
      action: "Download as Pdf",
      onClick: () => {
        alert("Downloading as PDF");
        setisOpenDownload(false);
      },
    },
    {
      icon: <PiFileDocLight className="text-2xl text-jkitt-dark-300" />,
      action: "Download as Docx",
      onClick: () => {
        alert("Downloading as Doc");
        setisOpenDownload(false);
      },
    },
  ];

  const editOptions = [
    {
      icon: (
        <Pencil color="#605a72" width="17" height="16" viewBox="0 0 17 16" />
      ),
      action: "Edit",
      onClick: () => {
        alert("edit");
        setisOpenDownload(false);
      },
    },
    {
      icon: <RenamePencil />,
      action: "Rename",
      onClick: () => {
        alert("rename");
        setisOpenDownload(false);
      },
    },
    {
      icon: <DeleteTrashIcon />,
      action: "Delete",
      onClick: () => {
        alert("delete");
        setisOpenDownload(false);
      },
    },
  ];

  return (
    <div className="w-[189px] h-[298px] p-3 bg-gray-50 rounded-xl flex-col justify-start items-center gap-3 flex">
      <div className="self-stretch h-[274px] flex-col justify-start items-end gap-3 flex">
        <div className="relative">
          <div
            className="w-8 h-8  bg-white rounded-lg border border-[#f0f3f6] justify-center items-center gap-2 flex cursor-pointer"
            onClick={toggleEditOptionsDropdown}
          >
            <Image
              src={"/assets/icons/More.svg"}
              alt={"..."}
              width={18}
              height={18}
            />
          </div>
          {isOpenEditOptions && (
            <DropDownMenu
              isOpen={isOpenEditOptions}
              options={editOptions}
              className="absolute top-10 p-3 w-[98px] gap-[10px] "
              optionStyle=" py-1 gap-1"
              smallText
              onClose={closeEditDropdown}
            />
          )}
        </div>

        <div className="self-stretch h-[230px] flex-col justify-start items-start gap-3 flex">
          <div className="self-stretch h-[150px] rounded flex-col justify-start items-start flex">
            <img
              src={resumePreview}
              alt={"..."}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-6 flex-col justify-start items-start gap-1 flex">
            <span className="text-[#11092d] text-base font-semibold  leading-normal">
              {resumeTitle}
            </span>
          </div>

          <div className="justify-end items-center gap-2 flex relative">
            <div
              className="w-[165px] h-8 px-[8.5px] py-2 bg-white rounded-lg border border-[#f0f3f6] justify-between items-center flex cursor-pointer"
              onClick={toggleDownloadDropdown}
            >
              <span className="text-[#928e9e] text-sm font-semibold leading-[21px]">
                Download pdf
              </span>
              <DropDownIcon />
            </div>
            {isOpenDownload && (
              <DropDownMenu
                isOpen={isOpenDownload}
                options={downloadOptions}
                className="absolute top-10 p-3 w-[193px] h-[98px] gap-[10px] flex flex-col"
                optionStyle="px-2 py-1 gap-[10px]"
                onClose={closeDownloadDropdown}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewResumeBox;
