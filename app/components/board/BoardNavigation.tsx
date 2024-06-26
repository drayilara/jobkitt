import React from 'react';
import BoardSlate from "@/app/components/icons/BoardSlate";
import ContactsIcon from "@/app/components/icons/Contacts";
import DocsIcon from "@/app/components/icons/Docs";
import ToDoIcon from "@/app/components/icons/ToDo";
import MetricsIcon from "@/app/components/icons/Metrics";


const navItems = [
  { name: 'Board', icon: BoardSlate },
  { name: 'Docs', icon: DocsIcon },
  { name: 'Contacts', icon: ContactsIcon},
  { name: 'To-do', icon: ToDoIcon },
  { name: 'Metrics', icon: MetricsIcon },
];

const BoardNavigation = ({activeItem, setActiveItem}) => {

  return (
    <nav className="bg-jkitt-neutral-300 p-[4px] rounded-[12px] flex space-x-[2px] min-w-max">
      {navItems.map(({ name, icon }) => (
        <li
          onClick={() => setActiveItem(name)}
          className={`flex items-center px-[12px] py-[4px] rounded-[8px] gap-[8px] transition cursor-pointer ${
            activeItem === name
              ? "bg-jkitt-neutral-50 text-jkitt-dark-500"
              : "bg-jkitt-neutral-300 text-jkitt-dark-200"
          }`}
        >
          {React.createElement(icon, { selected: name === activeItem })}
          <span>{name}</span>
        </li>
      ))}
    </nav>
  );
};

export default BoardNavigation;
