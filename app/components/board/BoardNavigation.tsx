import React from 'react';

const BoardNavigation = ({activeItem, setActiveItem, navItems, addingJob}) => {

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
