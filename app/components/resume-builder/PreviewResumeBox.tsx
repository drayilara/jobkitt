import DropDownIcon from "../icons/DropDownIcon";
import Pencil from "../icons/Pencil";
import RenamePencil from "../icons/RenamePencil";
import DeleteTrashIcon from "../icons/DeleteTrashIcon";
import OptionsDropdown from "../shared/OptionsDropdown";
import EllipsisButton from "../shared/EllipsisButton";
import PdfIcon from "../icons/PdfIcon";
import DocxIcon from "../icons/DocxIcon";

const PreviewResumeBox = ({ resumePreview, resumeTitle }) => {
  const downloadOptions = [
    {
      label: "Download as Pdf",
      icon: "PdfIcon",
      onClick: () => alert("Downloading as PDF"),
      styles: "text-gray-600 hover:text-gray-800",
    },
    {
      label: "Download as Docx",
      icon: "DocxIcon",
      onClick: () => alert("Downloading as Doc"),
      styles: "text-gray-600 hover:text-gray-800 text-sm",
    },
  ];

  // Pencil color="#605a72" width="17" height="16" viewBox="0 0 17 16"
  const editOptions = [
    {
      label: "Edit",
      icon: `Pencil`,
      onClick: () => alert("edit"),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
    {
      label: "Rename",
      icon: `RenamePencil`,
      onClick: () => alert("rename"),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
    {
      label: "Delete",
      icon: `DeleteTrashIcon`,
      onClick: () => alert("delete"),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
  ];

  return (
    <div className="w-[189px] h-[298px] p-3 bg-gray-50 rounded-xl flex-col justify-start items-center gap-3 flex">
      <div className=" h-[274px] flex-col justify-start items-end gap-3 flex">
        <OptionsDropdown
          trigger={
            <EllipsisButton className="  bg-white rounded-lg  border-[#f0f3f6] w-[32px] h-[32px]" />
          }
          options={editOptions}
          higlightTrigger={false}
          orientation=""
          triggerHandler={() => console.log("Trigger clicked")}
        />

        <div className=" h-[230px] flex-col justify-start items-start gap-3 flex">
          <div className=" h-[150px] rounded flex-col justify-start items-start flex">
            <img
              src={resumePreview}
              alt={"resumePreview"}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-6 flex-col justify-start items-start gap-1 flex">
            <span className="text-[#11092d] text-base font-semibold  leading-normal">
              {resumeTitle}
            </span>
          </div>

          <OptionsDropdown
            trigger={
              <div className="w-[165px] h-8 px-[8.5px] py-2 bg-white rounded-lg border border-[#f0f3f6] justify-between items-center flex cursor-pointer">
                <span className="text-[#928e9e] text-sm font-semibold leading-[21px]">
                  Download pdf
                </span>
                <DropDownIcon />
              </div>
            }
            options={downloadOptions}
            higlightTrigger={false}
            orientation=""
            triggerHandler={() => console.log("Trigger clicked")}
          />
        </div>
      </div>
    </div>
  );
};

export default PreviewResumeBox;
