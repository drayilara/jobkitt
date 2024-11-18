"use client";
import Button from "@/app/components/shared/Button";
import Search from "@/app/components/shared/Search";
import BoardCard from "@/app/components/board/BoardCard"


const AllBoard = () => {

  const boards = [
  {
    name: "Summer 2022 Search",
    owner: "Sodiq Ayilara",
    lastActive: "3d",
    totalContacts: 3,
    totalJobs: 100
  },
  {
    name: "Fall 2022 Applications",
    owner: "Jane Doe",
    lastActive: "2d",
    totalContacts: 5,
    totalJobs: 50
  },
  {
    name: "Spring 2022 Interviews",
    owner: "John Smith",
    lastActive: "1d",
    totalContacts: 10,
    totalJobs: 200
  },
  {
    name: "Winter 2021 Follow-ups",
    owner: "Emily Johnson",
    lastActive: "5d",
    totalContacts: 7,
    totalJobs: 75
  },
  {
    name: "Summer 2021 Offers",
    owner: "Michael Brown",
    lastActive: "4d",
    totalContacts: 6,
    totalJobs: 150
  },
  {
    name: "Fall 2021 Negotiations",
    owner: "Jessica Davis",
    lastActive: "6d",
    totalContacts: 4,
    totalJobs: 30
  },
  {
    name: "Spring 2021 Rejections",
    owner: "Chris Wilson",
    lastActive: "8d",
    totalContacts: 8,
    totalJobs: 40
  },
  {
    name: "Winter 2020 Inquiries",
    owner: "Patricia Taylor",
    lastActive: "7d",
    totalContacts: 2,
    totalJobs: 120
  },
  {
    name: "Summer 2020 On Hold",
    owner: "Linda Martinez",
    lastActive: "9d",
    totalContacts: 1,
    totalJobs: 60
  },
  {
    name: "Fall 2020 Closed",
    owner: "David Anderson",
    lastActive: "10d",
    totalContacts: 9,
    totalJobs: 90
  }
];

  return (
    <main>
      <div className="flex justify-end items-center w-full">
        <div className="max-w-min">
        <Button
          children="Add new"
          iconPosition="left"
          iconPath="/assets/icons/plus.svg"
          colorScheme="light"
        />
        </div>
      </div>

      <div className="flex justify-between items-center w-full mt-[128px] mb-[64px]">
        <h3 className="font-[700] text-[32px]">All Job boards  📂</h3>
        <Search />
      </div>

      <div className="flex justify-start items-center w-full p-[16px] gap-[16px] bg-jkitt-neutral-200 rounded-[12px] pr-[100px] flex-wrap">
          {
            boards.map(board => (
              <BoardCard board={board}/>
            ))
          }
      </div>

    </main>
  );
};

export default AllBoard;
