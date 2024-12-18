"use client";
import Button from "@/app/components/shared/Button";
import Search from "@/app/components/shared/Search";
import BoardCard from "@/app/components/board/BoardCard"
import DocumentCard from "@/app/components/board/DocCard"


const AllBoard = () => {

  const boards = [
  {
    name: "Summer 2022 Search",
    owner: "Sodiq Ayilara",
    lastActive: "3d",
    totalContacts: 3,
    totalJobs: 100
  },
  
];

  return (
      <div className="flex justify-start items-center w-full gap-[16px] rounded-[12px] pr-[100px] flex-wrap">
          {
            boards.map(board => (
              <DocumentCard />
            ))
          }
      </div>
  );
};

export default AllBoard;
