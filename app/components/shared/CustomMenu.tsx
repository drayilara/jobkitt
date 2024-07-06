import Image from "next/image";
import React from "react";


const CustomMenu = ({options, selected, setSelected}) => {
 
  

  return (
                    <ul>
                      {options.map(({ name, icon: Icon, dontHighlight = false, specialStyles }) => (
                        <div
                          key={name}
                          className={`flex gap-[8px] p-[8px] items-center ${
                            selected === name && !dontHighlight &&
                            "bg-jkitt-purple-50"
                          } rounded-[12px] cursor-pointer ${specialStyles.container}`}
                          onClick={() => setSelected(name)}
                        >
                          <Icon selected={selected === name} />
                            <p
                              className={`${
                                selected === name && !dontHighlight && "text-jkitt-purple-500"
                              } text-[14px] font-[500] leading-[19.6px] cursor-pointer w-full ${specialStyles.text}`}
                            >
                              {name}
                            </p>

                        </div>
                      ))}
                    </ul>

  );
};

export default CustomMenu;
