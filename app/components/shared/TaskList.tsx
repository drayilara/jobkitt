import React from "react";
import CancelIcon from "../icons/Cancel";
import PurplePlusIcon from "../icons/PurplePlusIcon";
import { motion } from "framer-motion";

const TaskList = ({
  tasks,
  onTaskToggle,
  onTaskDelete,
  onAddTask,
  newTask,
  setNewTask,
  isAddingTask,
  handleAddTask,
}) => {
  const completedTasks = tasks.filter((task) => task.completed);
  const pendingTasks = tasks.filter((task) => !task.completed);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-[12px]">
        <h2 className="text-[12px] text-jkitt-dark-500 font-[600] mb-[12px]">
          Tasks
        </h2>
        <div className="flex gap-[4px] items-center cursor-pointer" onClick={onAddTask}>
          <PurplePlusIcon />
          <span className="text-[12px] font-[600] text-jkitt-purple-500">
            {isAddingTask ? "Cancel" : "Add Task"}
          </span>
        </div>
      </div>

      {tasks.length > 0 && (
        <div className="flex items-center gap-[12px] mb-[24px]">
          <span className="text-jkitt-dark-200 font-[500] text-[12px]">
            {Math.round((completedTasks.length / tasks.length) * 100)}%
          </span>

          <div className="w-full bg-gray-200 rounded-full h-[6px]">
            <div
              className="bg-jkitt-purple-500 h-[6px] rounded-full"
              style={{
                width: `${(completedTasks.length / tasks.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      )}

      {isAddingTask && (
        <div className="relative mb-[12px]">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className={`py-[8px] px-[12px] border-none bg-[#F9FAFB] w-full text-[#11092D] text-[14px] font-[500] leading-[19.6px] placeholder:text-[#928E9E] rounded-[12px]`}
            placeholder="Enter new task"
          />
          <button className="absolute top-[25%] right-[15px]" onClick={handleAddTask}>
           <CompletedIcon />
          </button>
        </div>
      )}

      {pendingTasks.length > 0 && (
        <div>
          <h3 className="text-[#11092D] text-[12px] font-[500] mb-[12px]">
            Pending
          </h3>
          {pendingTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() => onTaskToggle(task.id)}
              onDelete={() => onTaskDelete(task.id)}
            />
          ))}
        </div>
      )}

      {completedTasks.length > 0 && (
        <div className="mb-4">
          <h3 className="text-[#11092D] text-[12px] font-[500] mb-[12px]">
            Completed
          </h3>
          {completedTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() => onTaskToggle(task.id)}
              onDelete={() => onTaskDelete(task.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const TaskItem = ({ task, onToggle, onDelete }) => (
  <div className="flex items-center justify-between mb-[12px] px-[12px] py-[8px] rounded-[8px] bg-jkitt-neutral-200">
    <div className="flex items-center gap-[8px]">
      <label className="flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          className="hidden"
        />
        <span className="w-4 h-4 flex items-center justify-center">
          {task.completed ? <CompletedIcon /> : <PendingIcon />}
        </span>
      </label>
      <span
        className={
          task.completed
            ? "line-through text-jkitt-dark-200"
            : "text-jkitt-dark-200"
        }
      >
        {task.name}
      </span>
    </div>
    <button onClick={onDelete}>
      <CancelIcon />
    </button>
  </div>
);

const CompletedIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="0.533691"
      y="0.330811"
      width="15.338"
      height="15.338"
      rx="3.06759"
      fill="#6B41F6"
    />
    <path
      d="M4.75171 8.53665L6.94285 10.684L11.6538 5.31567"
      stroke="white"
      strokeWidth="1.5338"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PendingIcon = () => (
  <svg
    width="15"
    height="14"
    viewBox="0 0 15 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.5711 1.63171V12.3683H1.83449V1.63171H12.5711ZM12.5712 0.0979004H1.83458C0.99099 0.0979004 0.300781 0.788109 0.300781 1.6317V12.3683C0.300781 13.2119 0.99099 13.9021 1.83458 13.9021H12.5712C13.4147 13.9021 14.105 13.2119 14.105 12.3683V1.6317C14.105 0.788109 13.4147 0.0979004 12.5712 0.0979004Z"
      fill="#928E9E"
    />
  </svg>
);

export default TaskList;
