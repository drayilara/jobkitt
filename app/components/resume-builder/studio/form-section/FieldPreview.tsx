import DeleteTrashIcon from "@/app/components/icons/DeleteTrashIcon";
import Pencil from "@/app/components/icons/Pencil";
import ConfirmationModal from "@/app/components/shared/ConfirmationModal";
import { EllipsisWithoutBorder } from "@/app/components/shared/EllipsisButton";
import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import { useState } from "react";

const FieldPreview = ({
  handleRemoveCard,
  mainText,
  subText,
  range,
  description,
  modalTitle,
  modalSubtext,
  editFunc = null,
  mapped = true,
}) => {
  const options = [
    {
      label: "Edit",
      icon: Pencil,
      onClick: editFunc,
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
    {
      label: "Delete",
      icon: DeleteTrashIcon,
      onClick: () => setIsModalOpen(true),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
  ];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleOk = async () => {
    setLoading(true);
    // Perform your confirmation action here
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate async action
    handleRemoveCard();
    setLoading(false);
    setIsModalOpen(false); // Close the modal after action
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="rounded-xl p-4 w-full border-[1.5px] bg-jkitt-neutral-50 border-jkitt-neutral-600 gap-3 flex flex-col">
      <div className="flex justify-between items-start gap-3">
        {/* Text Container */}
        <div className="flex flex-col gap-1 flex-grow">
          <span className="text-sm text-jkitt-dark-500 font-bold break-words">
            {mainText}
          </span>
          <span className="text-xs text-jkitt-dark-300 font-medium break-words">
            {subText}
          </span>
        </div>

        {/* Options Dropdown */}
        <div className="flex-shrink-0">
          <OptionsDropdown
            trigger={<EllipsisWithoutBorder />}
            options={options}
            highlightTrigger={false}
            orientation="left"
            triggerHandler={() => console.log("Trigger clicked")}
          />
        </div>
      </div>

      <p className="text-xs font-medium text-jkitt-dark-200">{range}</p>
      {/* <div className="w-full">
        <img
          src="/assets/icons/wavy_line.svg"
          alt=""
          className="w-full h-[17px]"
        />
      </div> */}
      {/* {mapped ? (
        <ul>
          {description.map((ach, idx) => (
            <li
              key={idx}
              className="list-disc list-inside text-[#8A8A8A] text-[12px] font-[400] mt-[12px]"
              dangerouslySetInnerHTML={{ __html: ach.html || ach.text }}
            />
          ))}
        </ul>
      ) : (
        <p
          className="text-xs font-medium text-jkitt-dark-200 leading-[18px]"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      )} */}

      <ConfirmationModal
        open={isModalOpen}
        config={{
          title: modalTitle,
          subtext: modalSubtext,
          cancelText: "Cancel",
          okText: "Yes, Delete",
          handleOk,
          handleCancel,
          loading,
        }}
      />
    </div>
  );
};

export default FieldPreview;
