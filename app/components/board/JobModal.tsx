import { useState , useEffect } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import BoardNavigation from "@/app/components/board/BoardNavigation";
import ContactsIcon from "@/app/components/icons/Contacts";
import DocsIcon from "@/app/components/icons/Docs";
import ToDoIcon from "@/app/components/icons/ToDo";
import BoltIcon from "@/app/components/icons/BoltIcon";
import CancelIcon from "@/app/components/icons/Cancel";
import JobModalGeneralIcon from "@/app/components/icons/JobModalGeneralIcon";
import GeneralTab from "@/app/components/board/GeneralTabJobModal";
import EmptyFolderIcon from "@/app/components/icons/EmptyFolder";
import LargeContactAvatarIcon from "@/app/components/icons/LargeContactAvatar";
import ToDoListIcon from "@/app/components/icons/ToDoListIcon";
import LargeSparklesIcon from "@/app/components/icons/LargeSparklesIcon";
import EmptyStateJobModal from "@/app/components/board/EmptyStateJobModal"
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { firestore as db } from "@/firebase"
import {
  addDoc,
  collection,
  updateDoc,
  arrayUnion,
  doc,
  getDoc
} from "firebase/firestore";
import useUser from "@/app/hooks/useUser";
import { formatISO } from 'date-fns';



const navItems = [
  { name: "General", icon: JobModalGeneralIcon },
  { name: "Docs", icon: DocsIcon },
  { name: "Contacts", icon: ContactsIcon },
  { name: "To-do", icon: ToDoIcon },
  { name: "Insights", icon: BoltIcon },
];

const urlPattern = /^(https?:\/\/|www\.)/;

const jobFormSchema = z.object({
  salary: z.string()
    .min(1, { message: "Salary is required" })
    .regex(/^\d+$/, { message: "Salary must be a number" }),
  companyLogo: z.string()
    .regex(urlPattern, { message: "URL must start with https://, http://, or www." })
    .optional()
    .optional()
    .or(z.literal('')),
  jobRole: z.string()
    .min(1, { message: "Role is required" }),
  companyName: z.string()
    .min(1, { message: "Company name is required" }),
  jobDescription: z.string()
    .min(1, { message: "Job description is required" }),
  companyUrl: z.string()
    .regex(urlPattern, { message: "URL must start with https://, http://, or www." })
    .optional()
    .optional()
    .or(z.literal('')),
  postUrl: z.string()
    .regex(urlPattern, { message: "URL must start with https://, http://, or www." })
    .optional()
    .optional()
    .or(z.literal('')),
  jobLocation: z.string()
    .min(1, { message: "Job location is required" })
});

  const jobColorOptions = [
  {name: "white (default)", color: "#FFFFFF"},
  { name: "Teal", color: "#008080" },
  { name: "Slate Blue", color: "#6A5ACD" },
  { name: "Crimson", color: "#DC143C" },
  { name: "Gold", color: "#FFD700" },
  { name: "Forest Green", color: "#228B22" },
  { name: "Coral", color: "#FF7F50" },
  { name: "Medium Orchid", color: "#BA55D3" },
  { name: "Royal Blue", color: "#4169E1" },
  { name: "Orange Red", color: "#FF4500" },
  { name: "Deep Sky Blue", color: "#00BFFF" },
  { name: "Tomato", color: "#FF6347" },
  { name: "Dodger Blue", color: "#1E90FF" },
  { name: "Lime Green", color: "#32CD32" },
  { name: "Violet", color: "#EE82EE" },
  { name: "Turquoise", color: "#40E0D0" },
];


  const fields = [
    {
      label: "Salary",
      name: "salary",
      placeholder: "60,000",
      type: "text",
    },
    {
      label: "Job role",
      name: "jobRole",
      placeholder: "Snr. Frontend Engineer",
      type: "text",
    },
    {
      label: "Company Logo URL",
      name: "companyLogo",
      placeholder: "https://linkedin.com/jobs",
      type: "text",
    },
    {
      label: "Company name",
      name: "companyName",
      placeholder: "Jobkittco",
      type: "text",
    },
    {
      label: "Company URL",
      name: "companyUrl",
      placeholder: "https://jobkitt.com",
      type: "text",
    },
    {
      label: "Post URL",
      name: "postUrl",
      placeholder: "https://linkedin.com/jobs",
      type: "text",
    },
    {
      label: "Location",
      name: "jobLocation",
      placeholder: "Remote or say San F.",
      type: "text",
    },
  ];


export default function JobModal({ open, config }) {
  const [activeItem, setActiveItem] = useState("General");
  const [jobColor, setJobColor] = useState(jobColorOptions[0]);
   const { handleCloseJobModal, addingJob, jobToEdit } = config;
  const { user } = useUser()
  const [savingJob, setSavingJob] = useState(false)
  const [job, setJob] = useState(null)

   const { register: registerJob, handleSubmit: handleSubmitJobWrapper, reset, formState: { errors: jobFormErrors } } = useForm({
    resolver: zodResolver(jobFormSchema),
    mode: "onChange"
  });

  const handleSubmitJob = async (data) => {
    try {
      setSavingJob(true);
      const job = {
        color: jobColor,
        attachmentsCount: 0,
        contactsCount: 0,
        docs: 0,
        lastActive: formatISO(new Date()),
        boardId: config.boardId,
        userId: user?.uid,
        companyLogoURL: data.companyLogo,
        title: data.jobRole,
        location: data.jobLocation,
        daysAgo: 0,
        description: data.jobDescription,
        companyURL: data.companyUrl,
        salary: data.salary,
        postURL: data.postUrl,
        companyName: data.companyName
      };

      console.log("job: ", job)

      const jobCollection = collection(db, "jobs");
      const docRef = await addDoc(jobCollection, job);
      console.log("Job added with ID: ", docRef.id);

      const jobId = docRef.id;
      const userId = user?.uid;
      const columnId = config.column;

      console.log("Job reference added to user's document.");

      // Update local state
      config.setBoardMappings((prevState) => {
        const newState = { ...prevState };
        if (!newState.columns[columnId]) {
          newState.columns[columnId] = {
            id: columnId,
            jobIds: [],
          };
        }
        newState.columns[columnId].jobIds.push(jobId);
        newState.jobs[jobId] = {
          id: jobId,
          title: data.jobRole,
          location: data.jobLocation,
          companyLogoURL: data.companyLogo,
          daysAgo: 0,
          attachmentsCount: 0,
          contactsCount: 0,
          companyName: data.companyName,
        };
        return newState;
      });

      // Update Firestore
      const boardDocRef = doc(db, "boards", config.boardId);
      await updateDoc(boardDocRef, {
        [`boardMappings.columns.${columnId}.jobIds`]: arrayUnion(jobId),
        [`boardMappings.jobs.${jobId}`]: {
          id: jobId, /* rather than stroring and updating the job here, just store a refernce and have a single source of truth. */
        },
        jobIds: arrayUnion(jobId)
      });

      /* update associations */

       const userDocRef = doc(db, "users", userId);
      await updateDoc(userDocRef, {
        jobs: arrayUnion(jobId),
      });

    } catch (error) {
        console.error("Error adding job: ", error);
      } finally {
        console.log("handleSubmitJob function execution completed.");
        setSavingJob(false)
      }
  }

  const handleUpdateJob = async (data) => {
  try {
    setSavingJob(true);

    const jobUpdate = {
      color: jobColor,
      lastActive: formatISO(new Date()),
      companyLogoURL: data.companyLogo,
      title: data.jobRole,
      location: data.jobLocation,
      description: data.jobDescription,
      companyURL: data.companyUrl,
      salary: data.salary,
      postURL: data.postUrl,
      companyName: data.companyName,
    };

    console.log("Updated job: ", jobUpdate);

    const jobDocRef = doc(db, "jobs", jobToEdit);
    await updateDoc(jobDocRef, jobUpdate);
    console.log("Job updated with ID: ", jobToEdit);

     config.setBoardMappings((prevState) => {
      const newState = { ...prevState };
      newState.jobs[jobToEdit] = {
        ...newState.jobs[jobToEdit],
        ...jobUpdate,
      };
      return newState;
    });

  } catch (error) {
    console.error("Error updating job: ", error);
  } finally {
    console.log("handleUpdateJob function execution completed.");
    setSavingJob(false);
  }
};

     useEffect(() => {
    const fetchJob = async (id) => {
      try {
        const jobDocRef = doc(db, "jobs", id);
        const jobDoc = await getDoc(jobDocRef);
        if (jobDoc.exists()) {
          const jobData = jobDoc.data();
          setJob(jobData)
        } else {
          console.error("No such document!");
        }
      } catch (error) {
        console.error("Error fetching job:", error);
      }
    };

    if (!addingJob && jobToEdit) {
      fetchJob(jobToEdit);
    }
  }, [addingJob, jobToEdit]);



  return (
    <AnimatePresence>
      <Dialog className="relative z-10" open={open} onClose={() => {}}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center text-center sm:items-center sm:p-0">
            <DialogPanel
              as={motion.div}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative transform overflow-y-scroll max-h-[700px]  min-w-max rounded-[16px] bg-white py-[24px] px-[32px] text-left shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out data-[leave]:ease-in data-[closed]:sm:translate-y-0 data-[closed]:sm:scale-95"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h1 className="text-[18px] font-[600] text-jkitt-dark-500">
                    {addingJob ? "Add a job" : `Edit ${job?.title.slice(0, 20)} @ ${job?.companyName}`}
                  </h1>
                  <div
                    onClick={handleCloseJobModal}
                    className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
                  >
                    <CancelIcon />
                  </div>
                </div>

                <div className="mb-[32px]">
                  <BoardNavigation
                    navItems={navItems}
                    activeItem={activeItem}
                    setActiveItem={setActiveItem}
                  />
                </div>

                {activeItem === "General" && (
                  <GeneralTab
                    fields={fields}
                    handleCloseJobModal={handleCloseJobModal}
                    register={registerJob}
                    errors={jobFormErrors}
                    handleSubmit={handleSubmitJobWrapper}
                    submitJob={handleSubmitJob}
                    editJob={handleUpdateJob}
                    colors={jobColorOptions}
                    selectedColor={jobColor}
                    setSelectedColor={setJobColor}
                    loading={savingJob}
                    addingJob={addingJob}
                    job={job}
                    reset={reset}
                  />
                )}

                {activeItem === "Docs" && (
                  <div className="my-[100px]">
                    <EmptyStateJobModal
                      headingText="It’s empty here"
                      subText="You don’t have any documents."
                      actionText="Upload file"
                      icon={<EmptyFolderIcon />}
                    />
                  </div>
                )}

                {activeItem === "Contacts" && (
                  <div className="my-[100px]">
                    <EmptyStateJobModal
                      headingText="No contacts"
                      subText="You don’t have any contacts."
                      actionText="Add contact"
                      icon={<LargeContactAvatarIcon />}
                    />
                  </div>
                )}

                {activeItem === "To-do" && (
                  <div className="my-[100px]">
                    <EmptyStateJobModal
                      headingText="No To-dos"
                      subText="You don’t have any to-dos."
                      actionText="Create To-do"
                      icon={<ToDoListIcon />}
                    />
                  </div>
                )}

                {activeItem === "Insights" && (
                  <div className="my-[100px]">
                    <EmptyStateJobModal
                      headingText="No insights"
                      subText="They are no insights available yet."
                      icon={<LargeSparklesIcon />}
                    />
                  </div>
                )}
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </AnimatePresence>
  );
}
