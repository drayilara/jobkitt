import { Draggable } from "react-beautiful-dnd";
import Image from "next/image";
import Attachment from "@/app/components/icons/Attachment";
import JobTrippleEllipseIcon from "@/app/components/icons/JobTrippleEllipseIcon";

const JobCard = ({ job, index }) => {
  return (
    <Draggable index={index} draggableId={job.id}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`${
            snapshot.isDragging ? "bg-indigo-200" : "bg-jkitt-neutral-50"
          } rounded-[6px] shadow cursor-pointer p-[12px]`}
        >
          <div className="space-y-[24px]">
          <div className="flex justify-between items-center">
            {/* company logo */}
            <div className="flex items-center gap-x-[8px]">
              <Image
                src={job.companyLogoURL}
                alt="Company Logo"
                width={16}
                height={16}
              />
              <span className="text-[12px] text-jkitt-dark-500 leading-[18px] font-[600]">{job.companyName}</span>
            </div>
            <JobTrippleEllipseIcon />
          </div>
          <div className="mt-4">
            <h3 className="font-[700] text-[14px] leading-[17px] text-jkitt-dark-500">{job.title}</h3>
            <p className="font-[500] text-[12px] leading-[18px] text-jkitt-dark-300">{job.location}</p>
          </div>

          <Image src="/assets/icons/divider.svg" width={200} height={24} alt="divider" />
          </div>

          <div className="mt-[12px] flex justify-between items-center">
            {/* Placeholder for attachment icon */}
            <div className="flex items-center space-x-[4px]">
              <Attachment />
              <span className="font-[600] text-[12px] leading-[18px] text-jkitt-dark-500">{job.attachmentsCount}</span>
            </div>
            <span className="font-[500] text-[12px] leading-[18px] text-jkitt-dark-300">{job.daysAgo}d</span>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default JobCard;
