import React, { useState } from "react";
import { Menu, Transition } from "@headlessui/react";
import DownIcon from "@/app/components/icons/DownIcon";
import Search from "@/app/components/shared/Search";

const boards = [
  { name: "Project Management" },
  { name: "Development" },
  { name: "Design" },
  { name: "Marketing" },
];

const placeholder = { name: "Select a board" };

const BoardLinkage = () => {
  const [selectedBoard, setSelectedBoard] = useState(placeholder);

  return (
    <div className="relative inline-block text-left">
      <Menu>
        {({ open }) => (
          <>
            <Menu.Button className="flex justify-between items-center w-full rounded-[12px] px-[12px] py-[8px] gap-[8px] bg-jkitt-neutral-200">
              <div className="text-left">
                <p className="text-jkitt-dark-200 text-[12px] font-[500]">
                  Board
                </p>
                <span
                  className={`text-[14px] font-[600] ${
                    selectedBoard.name === placeholder.name
                      ? "text-jkitt-purple-500"
                      : "text-jkitt-dark-500"
                  }`}
                >
                  {selectedBoard.name}
                </span>
              </div>
              <DownIcon />
            </Menu.Button>

            <Transition
              show={open}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items
                static
                className="absolute -top-[220px] left-0 mt-2 w-full rounded-[12px] shadow-lg bg-white max-h-[200px] overflow-scroll z-[100] opacity-[100]"
              >
                <div className="p-[12px] space-y-[10px]">
                  <Search />
                  <div>
                    <h3 className="text-[12px] font-[500] text-jkitt-dark-100 px-[8px] mb-[10px]">
                      All boards
                    </h3>
                    <div>
                      {boards.map((board, index) => (
                        <Menu.Item key={index}>
                          {({ active }) => (
                            <button
                              onClick={() => setSelectedBoard(board)}
                              className={`${
                                active ? "bg-jkitt-neutral-200" : "bg-white"
                              } group flex items-center p-[8px] gap-1 rounded-[6px] text-sm text-gray-700 w-full text-left`}
                            >
                              <span className="text-[14px] font-[600] text-jkitt-dark-500">
                                {board.name}
                              </span>
                            </button>
                          )}
                        </Menu.Item>
                      ))}
                    </div>
                  </div>
                </div>
              </Menu.Items>
            </Transition>
          </>
        )}
      </Menu>
    </div>
  );
};

export default BoardLinkage;
