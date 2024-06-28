import Image from "next/image";
import Attachment from "@/app/components/icons/Attachment";
import ContactAvatar from "@/app/components/icons/ContactAvatar";
import JobCountIcon from "@/app/components/icons/JobCountIcon";
import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import SingleEllipseIcon from "@/app/components/icons/SingleEllipse";
import DeleteBasket from "@/app/components/icons/DeleteBasket";
import BoardPurpleOwnerAvatarIcon from "@/app/components/icons/BoardPurpleOwnerAvatarIcon"

const BoardCard = ({board}) => {
    const options = [
    {
      onClick: () => {},
      label: "Delete",
      icon: DeleteBasket,
    },
  ];


  return (
    <div
      className="bg-jkitt-neutral-50 rounded-[6px] shadow cursor-pointer p-[24px]"
    >
      <div className="space-y-[24px]">
        <div className="flex justify-between items-center">
          <h3 className="font-[500] text-[12px] leading-[18px] text-jkitt-dark-200">
            Board
          </h3>
          <OptionsDropdown trigger={<SingleEllipseIcon />} options={options} />
        </div>
        <div className="space-y-[8px]">
            <h3 className="font-[700] text-[14px] leading-[17px] text-jkitt-dark-500">
            {board.name}
            </h3>
            <div className="flex items-center gap-[8px]">
                 <BoardPurpleOwnerAvatarIcon />
                <span className="text-[12px] text-jkitt-purple-500 leading-[18px] font-[500] underline">
                {board.owner}
                </span>
            </div>
        </div>

        <Image
          src="/assets/icons/divider.svg"
          width={200}
          height={24}
          alt="divider"
        />
      </div>

      <div className="mt-[12px] flex justify-between items-center">
        {/* total jobs icon */}
        <div className="flex items-center space-x-[4px]">
          <JobCountIcon />
          <span className="font-[600] text-[12px] leading-[18px] text-jkitt-dark-500">
            {board.totalJobs}
          </span>
        </div>

        {/* total contacts */}
        <div className="flex items-center space-x-[4px]">
          <ContactAvatar />
          <span className="font-[600] text-[12px] leading-[18px] text-jkitt-dark-500">
            {board.totalContacts}
          </span>
        </div>

        <span className="font-[500] text-[12px] leading-[18px] text-jkitt-dark-300">
          {board.lastActive}
        </span>
      </div>
    </div>
  );
};

export default BoardCard;
