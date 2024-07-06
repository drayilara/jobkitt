"use client";
import Button from "@/app/components/shared/Button";
import Search from "@/app/components/shared/Search";
import BoardCard from "@/app/components/board/BoardCard"
import ToDoCard from "@/app/components/board/ToDoCard"


const AllToDos = () => {

  const toDos = [
    {
        company: "Google",
        companyLogoURL: "",
        title: "Write cover letters",
        jobRole: "Sr. Product Designer",
        timeLine: "24 Jun — 4 Jul",
        status: "Completed",
        totalTaskCount: "4",
        completedTaskCount: "1",
        taskPercentage: 25,
    },
];

  return (
      <div className="flex justify-start items-center w-full gap-[16px] rounded-[12px] pr-[100px] flex-wrap">
          {
            toDos.map(toDos => (
              <ToDoCard toDos={toDos}/>
            ))
          }
      </div>
  );
};

export default AllToDos;
