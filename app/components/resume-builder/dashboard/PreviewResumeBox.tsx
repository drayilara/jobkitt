import DropDownIcon from "../../icons/DropDownIcon";
import Pencil from "../../icons/Pencil";
import RenamePencil from "../../icons/RenamePencil";
import DeleteTrashIcon from "../../icons/DeleteTrashIcon";
import OptionsDropdown from "../../shared/OptionsDropdown";
import EllipsisButton from "../../shared/EllipsisButton";
import PdfIcon from "../../icons/PdfIcon";
import DocxIcon from "../../icons/DocxIcon";
import {useRouter} from "next/navigation"
import BasicInputModal from "@/app/components/shared/BasicInputModal"
import {useState} from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import {updateResume} from "@/app/lib/db"
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {fetchResumeData, deleteResumeById} from "@/app/lib/db";
import generateAndDownloadPdf from "@/app/lib/generateAndDownloadPdf";
import ConfirmationModal from "@/app/components/shared/ConfirmationModal";

const PreviewResumeBox = ({ previewUrl, title, id }) => {
  const router = useRouter();
  const [editOpen, setEditOpen] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const {allResumes, setAllResumes} = useResumeBuilder();
  const [loadingDownload, setLoadingDownload] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleDownloadResume = async () => {
  setLoadingDownload(true);

  try {
    const html = await fetchResumeData(id, "html");
    if (html) {
      await generateAndDownloadPdf(html, `${title}.pdf`);
      toast.success("Resume downloaded successfully!");
    } else {
      throw new Error("Failed to fetch resume data");
    }
  } catch (error) {
    toast.dismiss();
    toast.error("An error occurred while downloading the resume.");
    console.error("Download error:", error);
  } finally {
    setLoadingDownload(false);
  }
};

  const {
    register: editRegister,
    handleSubmit: editHandleSubmit,
    formState: { errors: editErrors },
    reset: editReset,
  } = useForm({
    defaultValues: {
      title: title,
    },
  });

  const handleEditOpen = () => {
    editReset({ title: title }); // Reset form to current title
    setEditOpen(true);
  };

  const handleEditClose = () => {
    setEditOpen(false);
  };

  const handleEditSave = async (data) => {
    setEditLoading(true);

    try {
      await updateResume(id, "title", data.title)
      setAllResumes((prevResumes) =>
      prevResumes.map((resume) =>
        resume.id === id ? { ...resume, title: data.title } : resume
      )
    );
      toast.success("Title updated successfully!");
      setEditOpen(false);
    } catch (error) {
      toast.error("Failed to update title. Please try again.");
    } finally {
      setEditLoading(false);
    }
  };

    const handleDeleteOpen = () => {
    setDeleteOpen(true);
  };

  const handleDeleteClose = () => {
    setDeleteOpen(false);
  };

  const handleDeleteConfirm = async () => {
    setDeleteLoading(true);

    try {
      await deleteResumeById(id);
      setAllResumes((prevResumes) =>
        prevResumes.filter((resume) => resume.id !== id)
      );

      toast.success(`Resume "${title}" deleted successfully!`);
      setDeleteOpen(false);
    } catch (error) {
      toast.error("Failed to delete resume. Please try again.");
    } finally {
      setDeleteLoading(false);
    }
  };


  const downloadOptions = [
    {
      label: "Download as Pdf",
      icon: PdfIcon,
      onClick: () => alert("Downloading as PDF"),
      styles: "text-gray-600 hover:text-gray-800",
    },
    {
      label: "Download as Docx",
      icon: DocxIcon,
      onClick: () => alert("Downloading as Doc"),
      styles: "text-gray-600 hover:text-gray-800 text-sm",
    },
  ];

  const editOptions = [
    {
      label: "Edit",
      icon: Pencil,
      onClick: () => router.push(`/resume-builder/studio?resumeId=${id}`),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
    {
      label: "Rename",
      icon: RenamePencil,
      onClick: handleEditOpen,
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
    {
      label: "Delete",
      icon: DeleteTrashIcon,
      onClick: handleDeleteOpen,
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
  ];

  return (
    <>
    <ConfirmationModal
        open={deleteOpen}
        config={{
          title: "Delete Resume",
          subtext: `Are you sure you want to delete the resume titled "${title}"? This action cannot be undone.`,
          cancelText: "Cancel",
          okText: "Delete",
          handleOk: handleDeleteConfirm,
          handleCancel: handleDeleteClose,
          loading: deleteLoading,
        }}
      />

    <BasicInputModal
        open={editOpen}
        config={{
          title: "Edit Resume Title",
          cancelText: "Cancel",
          okText: "Rename",
          handleOk: handleEditSave,
          handleCancel: handleEditClose,
          fields: [
            {
              label: "Title",
              name: "title",
              placeholder: "Enter your resume title",
              type: "text",
            },
          ],
          register: editRegister,
          handleSubmit: editHandleSubmit,
          errors: editErrors,
          loading: editLoading,
        }}
      />
    <div className="w-[189px] h-[298px] p-3 bg-gray-50 rounded-xl flex-col justify-start items-center gap-3 flex">
      <div className=" h-[274px] flex-col justify-start items-end gap-3 flex">
        <OptionsDropdown
          trigger={
            <EllipsisButton
              className="  bg-white rounded-lg  border-[#f0f3f6] "
              square
            />
          }
          options={editOptions}
          highlightTrigger={false}
          orientation=""
          triggerHandler={() => console.log("Trigger clicked")}
        />

        <div className=" h-[230px] flex-col justify-start items-start gap-3 flex">
          <div className=" h-[150px] rounded flex-col justify-start items-start flex">
            <img
              src={previewUrl}
              alt={"resumePreview"}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-6 flex-col justify-start items-start gap-1 flex">
            <span className="text-[#11092d] text-base font-semibold  leading-normal">
              {title ? title : "Untitled"}
            </span>
          </div>

            {/* We may offer more oprions in the future */}
          {/* <OptionsDropdown
            trigger={
              <div className="w-[165px] h-8 px-[8.5px] py-2 bg-white rounded-lg border border-[#f0f3f6] justify-between items-center flex cursor-pointer">
                <span className="text-[#928e9e] text-sm font-semibold leading-[21px]">
                  Download pdf
                </span>
                <DropDownIcon />
              </div>
            }
            options={downloadOptions}
            highlightTrigger={false}
            orientation=""
            triggerHandler={() => console.log("Trigger clicked")}
          /> */}

           <button
              onClick={handleDownloadResume}
              disabled={loadingDownload}
              className={`relative flex items-center justify-center w-[200px] h-[50px] rounded-[8px] 
                bg-jkitt-purple-600 text-white text-[16px] font-medium transition duration-300
              `}
            >
              {loadingDownload ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Download"
              )}
            </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default PreviewResumeBox;
