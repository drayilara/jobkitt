import React, { useState } from "react";
import { Menu, Transition } from "@headlessui/react";
import DownIcon from "@/app/components/icons/DownIcon";
import Search from "@/app/components/shared/Search";

const jobs = [
  { name: "Software Engineer" },
  { name: "Product Manager" },
  { name: "Designer" },
  { name: "Others" },
];

const placeholder = { name: "Select a job" };

const JobLinkage = () => {
  const [selectedJob, setSelectedJob] = useState(placeholder);

  return (
    <div className="relative inline-block text-left">
      <Menu>
        {({ open }) => (
          <>
            <div
              style={{ backgroundColor: "rgba(240, 236, 254, 0.50)" }}
              className="w-full rounded-[12px] border-[1px] border-dashed border-jkitt-purple-500"
            >
              <Menu.Button className="flex justify-between items-center w-full rounded-[12px] px-[16px] py-[8px] gap-[8px]">
                <div className="space-x-1">
                  <span
                    className={`text-[14px] font-[600] ${
                      selectedJob.name === placeholder.name
                        ? "text-jkitt-purple-500"
                        : "text-jkitt-dark-500"
                    }`}
                  >
                    {selectedJob.name}
                  </span>
                </div>
                <DownIcon />
              </Menu.Button>
            </div>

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
                className="origin-top-right absolute left-0 mt-2 w-full rounded-[12px] shadow-lg bg-white opacity-[100] z-[100] max-h-[200px] overflow-scroll"
              >
                <div className="p-[12px] space-y-[10px]">
                  <Search />
                  <div>
                    <h3 className="text-[12px] font-[500] text-jkitt-dark-100 px-[8px] mb-[10px]">
                      All jobs
                    </h3>
                    <div>
                      {jobs.map((job, index) => (
                        <Menu.Item key={index}>
                          {({ active }) => (
                            <button
                              onClick={() => setSelectedJob(job)}
                              className={`${
                                active ? "bg-jkitt-neutral-200" : "bg-white"
                              } group flex items-center p-[8px] gap-1 rounded-[6px] text-sm text-gray-700 w-full text-left`}
                            >
                              <span className="text-[14px] font-[600] text-jkitt-dark-500">
                                {job.name}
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

export default JobLinkage;
