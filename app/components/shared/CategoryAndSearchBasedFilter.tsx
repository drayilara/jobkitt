import React, { useState } from 'react';
import { Menu, Transition } from '@headlessui/react';
import DownIcon from "@/app/components/icons/DownIcon";
import Search from "@/app/components/shared/Search"

const categories = [
  { name: 'All', count: 41 },
  { name: 'Transcript', count: 12 },
  { name: 'CV/Resume', count: 3 },
  { name: 'Cover letter', count: 7 },
  { name: 'Others', count: 9 }
];

const CategoryAndSearchBasedFilter = () => {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  return (
    <div className="relative inline-block text-left">
      <Menu>
        {({ open }) => (
          <>
            <Menu.Button className="flex justify-center items-center w-full rounded-[12px] px-[16px] py-[8px] gap-[8px] bg-jkitt-neutral-200 hover:bg-jkitt-neutral-300">
                <div className="space-x-1">
                    <span className="text-[14px] font-[600] text-jkitt-dark-500">{selectedCategory.name}</span>
                    <span className="text-[14px] font-[600] text-jkitt-dark-200">{selectedCategory.count}</span>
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
              <Menu.Items static className="origin-top-right absolute left-0 mt-2 w-56 rounded-[12px] shadow-lg bg-white z-[100]">
                <div className="p-[12px] space-y-[10px]">
                  <Search />
                  <div>
                    <h3 className="text-[12px] font-[500] text-jkitt-dark-100 px-[8px] mb-[10px]">
                      Filter
                    </h3>
                    <div>
                      {categories.map((category, index) => (
                        <Menu.Item key={index}>
                          {({ active }) => (
                            <button
                              onClick={() => setSelectedCategory(category)}
                              className={`${
                                active ? 'bg-jkitt-neutral-200' : 'bg-white'
                              } group flex items-center p-[8px] gap-1 rounded-[6px] text-sm text-gray-700 w-full text-left`}
                            >
                              <span className="text-[14px] font-[600] text-jkitt-dark-500">{category.name}</span>
                              
                              <span className="text-[14px] font-[600] text-jkitt-dark-200">{category.count}</span>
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

export default CategoryAndSearchBasedFilter;
