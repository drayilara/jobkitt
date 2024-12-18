"use client"

import { useState, useEffect, useRef } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import CancelIcon from "@/app/components/icons/Cancel";
import EditableContent from "./EditableContent";
import CustomColorPicker from '@/app/components/shared/CustomColorPicker';
import { AnimatePresence, motion } from "framer-motion";
import JobLinkage from "./JobLinkage";
import BoardLinkage from "./BoardLinkage";
import Button from "./Button";
import { useIsClient } from "@/app/context/IsClientContext"
import CalendarIcon from "@/app/components/icons/CalendarIcon"
import TextAreaField from "@/app/components/shared/TextAreaField"
import TaskList from "@/app/components/shared/TaskList"


export default function ContactModal({ open, config }) {
  const [emails, setEmails] = useState<string[]>([]);
  const [phoneNumbers, setPhoneNumbers] = useState<number[]>([]);
  const { handleCloseToDoModal } = config;
  const startDateRef = useRef(null)
  const endDateRef = useRef(null)

  const isClient = useIsClient()

  const categories = [
    { name: 'Applications', color: '#FF0000' },
    { name: 'Interviews', color: '#FFA500' },
    { name: 'Networking', color: '#FFFF00' },
    { name: 'Follow-ups', color: '#008000' },
    { name: 'Research', color: '#0000FF' },
    { name: 'Skill Development', color: '#800080' },
    { name: 'Personal Branding', color: '#FFC0CB' },
    { name: 'Job Offers', color: '#A52A2A' },
    { name: 'Miscellaneous', color: '#808080' },
    { name: 'Admin', color: '#000000' },
  ];

  const [tasks, setTasks] = useState([
    { id: 1, name: "Draft cover letter", completed: true },
    { id: 2, name: "Craft Resume", completed: false },
  ]);
  const [newTask, setNewTask] = useState("");
  const [isAddingTask, setIsAddingTask] = useState(false);

  const handleTaskToggle = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleTaskDelete = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const handleAddTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), name: newTask, completed: false }]);
      setNewTask("");
      setIsAddingTask(false);
    }
  };

  // Toggle the input field visibility
  const toggleAddTaskInput = () => {
    setIsAddingTask(!isAddingTask);
    setNewTask(""); // Reset the input field when toggling
  };



    useEffect(() => {
      if (isClient) {
        (async () => {
          const { Datepicker } = await import("flowbite"); /* DatePicker is client only, cant be a static import because of ssr */

          if (startDateRef.current && endDateRef.current) {
            const today = new Date();

            const dateRangePickerElStart = startDateRef.current;
            const dateRangePickerElEnd = endDateRef.current;

            const startDatePicker = new Datepicker(dateRangePickerElStart, {
              autohide: true,
              format: "dd/mm/yyyy",
              minDate: today,
              orientation: "bottom",
            });

            const endDatePicker = new Datepicker(dateRangePickerElEnd, {
              autohide: true,
              format: "dd/mm/yyyy",
              minDate: today,
              orientation: "bottom",
            });  
          }
        })();
      }
    }, [isClient]);




  return (
    <AnimatePresence>
      <Dialog className="relative z-10" open={open} onClose={() => {}}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
        />

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center text-center sm:items-center sm:p-0">
            <DialogPanel
              as={motion.div}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative transform overflow-y-scroll max-h-[550px] md:min-w-[500px] max-w-lg rounded-[16px] bg-white py-[24px] px-[32px] text-left shadow-xl transition-all"
            >
              <div className="flex items-center justify-between mb-[32px]">
                <h1 className="text-[18px] font-[600] text-jkitt-dark-500">
                  Add a To-Do
                </h1>
                <div
                  onClick={handleCloseToDoModal}
                  className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
                >
                  <CancelIcon />
                </div>
              </div>

              <div className="mb-[36px] text-[32px] text-jkitt-dark-100 font-[600]">
                <EditableContent placeholder="Title" />
              </div>

            <div className="mb-[24px]">
              <CustomColorPicker
                colors={categories}
                label="Category*"
                placeholder="Select a category"
                defaultColor={null}
              />
            </div>

              <div className="w-full mb-[24px]">
                <div
                  id="date-range-picker"
                  date-rangepicker
                  className="grid grid-cols-6 gap-[24px] w-full"
                >
                  <div className="col-span-3">
                    <label className="text-[#11092D] text-[12px] font-[500]">
                      Start date
                    </label>
                    <div className="relative mt-2">
                      <input
                        id="datepicker-range-start"
                        name="start"
                        ref={startDateRef}
                        type="text"
                        className="py-[8px] px-[12px] w-full border-none bg-[#F9FAFB] text-[#11092D] text-[14px] font-[500] leading-[19.6px] placeholder:text-[#928E9E] rounded-[12px] focus:ring-0"
                        placeholder="Select start date"
                      />
                      <div className="absolute top-[25%] right-[15px]">
                      <CalendarIcon />
                      </div>

                    </div>
                  </div>

                  <div className="col-span-3">
                    <label className="text-[#11092D] text-[12px] font-[500]">
                      End date
                    </label>
                  <div className="relative mt-2"> 
                    <input
                      id="datepicker-range-end"
                      ref={endDateRef}
                      name="end"
                      type="text"
                      className="py-[8px] px-[12px] w-full border-none bg-[#F9FAFB] text-[#11092D] text-[14px] font-[500] leading-[19.6px] placeholder:text-[#928E9E] rounded-[12px] focus:ring-0"
                      placeholder="Select end date"
                    />
                    <div className="absolute top-[25%] right-[15px]">
                     <CalendarIcon />
                     </div>
                  </div>
                  </div>


                </div>
              </div>

              <div className="mb-[24px]">
                <TextAreaField label="Note" place_holder="Something important to note about the task or task group" name="aggregateToDoNote" height="400" />
              </div>

              <div className="mb-[24px]">
                <TaskList
                  tasks={tasks}
                  onTaskToggle={handleTaskToggle}
                  onTaskDelete={handleTaskDelete}
                  onAddTask={toggleAddTaskInput}
                  newTask={newTask}
                  setNewTask={setNewTask}
                  isAddingTask={isAddingTask}
                  handleAddTask={handleAddTask}
                />
              </div>


              <div className="flex flex-col mb-[32px] space-y-[24px]">
                <JobLinkage />
                <BoardLinkage />
              </div>

              <div className="flex items-center justify-end gap-[8px] max-w-[70%] ml-auto">
                <Button
                  type="button"
                  onClick={handleCloseToDoModal}
                  colorScheme="light"
                >
                  Cancel
                </Button>
                <Button type="button" onClick={() => {}} colorScheme="primary">
                  Submit
                </Button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </AnimatePresence>
  );
}
