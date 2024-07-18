import { Draggable } from "react-beautiful-dnd";
import {useState, useEffect} from "react";
import { doc, getDoc, updateDoc, deleteField, arrayRemove, deleteDoc } from 'firebase/firestore';
import Image from "next/image";
import Attachment from "@/app/components/icons/Attachment";
import ContactAvatar from "@/app/components/icons/ContactAvatar";
import {useKanban} from "@/app/context/KanbanContext"
import { firestore as db } from "@/firebase"
import { parseISO, differenceInDays } from "date-fns";
import useUser from "@/app/hooks/useUser"



const JobCard = ({ job, index, setBoardMappings, column, boardId }) => {
  const {handleOpenConfirmModal, jobModalConfig, handleCloseConfirmModal, setConfirmationModalConfig} = useKanban();
  const [deleting, setDeleting] = useState(false)
  const {user} = useUser();

  const { handleOpenEditJobModal, handleCloseJobModal } = jobModalConfig
  
  const calculateDaysAgo = (lastActiveDate) => {
    const parsedDate = parseISO(lastActiveDate);
    const today = new Date();
    return differenceInDays(today, parsedDate);
  };

 const handleDeleteJob = async () => {
  try {
    setDeleting(true)
    console.log("deleting job");
    const jobId = job.id;
    const userId = user.uid;
    const columnId = column.id;

    console.log({jobId, userId, columnId, boardId})

    // Remove the job from the jobs collection
    const jobDocRef = doc(db, "jobs", jobId);
    await deleteDoc(jobDocRef);
    console.log(`Job ${jobId} deleted from jobs collection`);

    // Remove the job ID from the user's document in the users collection
    const userDocRef = doc(db, "users", userId);
    await updateDoc(userDocRef, {
      jobs: arrayRemove(jobId),
    });
    console.log(`Job ${jobId} removed from user ${userId}`);

    // Remove the job from the jobs object in boardMappings and from jobIds array of the column
    const boardDocRef = doc(db, "boards", boardId);
    await updateDoc(boardDocRef, {
      [`boardMappings.jobs.${jobId}`]: deleteField(),
      [`boardMappings.columns.${columnId}.jobIds`]: arrayRemove(jobId),
      jobIds: arrayRemove(jobId),
    });

    console.log(`Job ${jobId} removed from boardMappings of board ${boardId}`);


    /* TODO: 
    Update all the resources that have a reference to the job.
    
    */

    // Update local state
    setBoardMappings((prevState) => {
      const newState = { ...prevState };
      delete newState.jobs[jobId];

      const column = newState.columns[columnId];
      column.jobIds = column.jobIds.filter(id => id !== jobId);

      return newState;
    });
    console.log("Local state updated");
    handleCloseConfirmModal()
  } catch (error) {
    console.error("Error deleting job:", error);
  } finally{
    setDeleting(false)
  }
};


    const confirmation = {
    title: `Delete ${job.title?.slice(0, 10)}... @ ${job.companyName}`,
    subtext: "You will lose all information and resources associated with this job, do you still want to proceed?",
    cancelText: "Cancel",
    okText: "Yes, Delete",
    handleOk: () => handleDeleteJob(),
    loading: deleting
  }

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const jobDocRef = doc(db, "jobs", job.id);
        const jobDoc = await getDoc(jobDocRef);
        if (jobDoc.exists()) {
          const jobData = jobDoc.data();
          const daysAgo = calculateDaysAgo(jobData.lastActive);
          setBoardMappings((prevState) => {
            const newState = { ...prevState }
            newState.jobs[job.id] = {
              ...newState.jobs[job.id],
              ...jobData,
              daysAgo,

            };
            return newState;
          });
        } else {
          console.error("No such document!");
        }
      } catch (error) {
        console.error("Error fetching job:", error);
      }
    };

    if (job.id) {
      fetchJobDetails();
    }
  }, [job.id]);


  useEffect(() => {
    setConfirmationModalConfig((prev) => (
      {
        ...prev,
        loading: deleting,
      }
    ))
  }, [deleting]);


  if (!job) {
    return null;
  }

  /*  snapshot.isDragging ? "bg-jkitt-neutral-300" : `bg-[${jobDetails?.color.color}]` */

   return (
    <Draggable index={index} draggableId={job.id}>
      {(provided, snapshot) => (
        <div
          onClick={() => handleOpenEditJobModal(job.id)}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`${
            snapshot.isDragging ? "bg-jkitt-neutral-300" : "bg-jkitt-neutral-50"
          } rounded-[6px] shadow cursor-pointer p-[12px]`}
        >
          <div className="space-y-[24px]">
            <div className="flex justify-between items-center">
              {/* company logo */}
              <div className="flex items-center gap-x-[8px]">
                <img
                  src={job?.companyLogoURL}
                  alt="Company Logo"
                  className="w-[16px] h-[16px]"
                />
                <span className="text-[12px] text-jkitt-dark-500 leading-[18px] font-[600]">
                  {job?.companyName}
                </span>
              </div>
              <div
              onClick={(event) => {
              event.stopPropagation();
              handleOpenConfirmModal(confirmation);
              }}
              >
                <DeleteBasket />
              </div>
            </div>
            <div className="mt-4">
              <h3 className="font-[700] text-[14px] leading-[17px] text-jkitt-dark-500">
                {job?.title}
              </h3>
              <p className="font-[500] text-[12px] leading-[18px] text-jkitt-dark-300">
                {job?.location}
              </p>
            </div>

            <Image
              src="/assets/icons/divider.svg"
              width={200}
              height={24}
              alt="divider"
            />
          </div>

          <div className="mt-[12px] flex justify-between items-center">
            {/* attachment icon */}
            <div className="flex items-center space-x-[4px]">
              <Attachment />
              <span className="font-[600] text-[12px] leading-[18px] text-jkitt-dark-500">
                {job?.attachmentsCount}
              </span>
            </div>

            {/* contact avatar */}
            <div className="flex items-center space-x-[4px]">
              <ContactAvatar />
              <span className="font-[600] text-[12px] leading-[18px] text-jkitt-dark-500">
                {job?.contactsCount}
              </span>
            </div>

            <span className="font-[500] text-[12px] leading-[18px] text-jkitt-dark-300">
              {job?.daysAgo} days ago
            </span>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default JobCard;

const DeleteBasket = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
  <path d="M6.9375 2.25C6.9375 1.93934 7.18934 1.6875 7.5 1.6875H10.5C10.8107 1.6875 11.0625 1.93934 11.0625 2.25V2.8125H14.25C14.5607 2.8125 14.8125 3.06434 14.8125 3.375C14.8125 3.68566 14.5607 3.9375 14.25 3.9375H3.75C3.43934 3.9375 3.1875 3.68566 3.1875 3.375C3.1875 3.06434 3.43934 2.8125 3.75 2.8125H6.9375V2.25Z" fill="#11092D"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M4.67992 5.95859C4.70102 5.76868 4.86155 5.625 5.05263 5.625H12.9474C13.1384 5.625 13.299 5.76868 13.3201 5.95859L13.4702 7.3096C13.7408 9.74483 13.7408 12.2025 13.4702 14.6378L13.4554 14.7708C13.3569 15.6577 12.6695 16.3649 11.7857 16.4887C9.93757 16.7474 8.06242 16.7474 6.2143 16.4887C5.33053 16.3649 4.64314 15.6577 4.54459 14.7708L4.52981 14.6378C4.25923 12.2025 4.25923 9.74483 4.52981 7.3096L4.67992 5.95859ZM8.0625 8.55C8.0625 8.23934 7.81066 7.9875 7.5 7.9875C7.18934 7.9875 6.9375 8.23934 6.9375 8.55L6.9375 13.8C6.9375 14.1107 7.18934 14.3625 7.5 14.3625C7.81066 14.3625 8.0625 14.1107 8.0625 13.8L8.0625 8.55ZM11.0625 8.55C11.0625 8.23934 10.8107 7.9875 10.5 7.9875C10.1893 7.9875 9.9375 8.23934 9.9375 8.55V13.8C9.9375 14.1107 10.1893 14.3625 10.5 14.3625C10.8107 14.3625 11.0625 14.1107 11.0625 13.8V8.55Z" fill="#11092D"/>
</svg>
);


