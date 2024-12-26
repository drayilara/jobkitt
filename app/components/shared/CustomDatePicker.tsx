"use client";
import { useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";

const CustomMonthYearPicker = ({
  register,
  label,
  left,
  name,
  setValue,
  marginBottom = "mb-2",
}: {
  register?: UseFormRegisterReturn;
  label: string;
  left?: boolean;
  name: string;
  setValue: (name: string, value: any) => void;
  marginBottom?: string;
}) => {
  const [selected, setSelected] = useState<Date | undefined>();
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [month, setMonth] = useState<string | number>("Month"); // Default Month
  const [year, setYear] = useState<string | number>("Year"); // Default Year
  const [isYearDropdownOpen, setIsYearDropdownOpen] = useState(false);
  const [isMonthDropdownOpen, setIsMonthDropdownOpen] = useState(false);

  // Generate an array of years (e.g., from 1990 to the current year)
  const years = Array.from(
    { length: 50 },
    (_, i) => new Date().getFullYear() - i
  );

  return (
    <div className="relative w-full">
      {/* Input Field */}
      <label
        className={`text-[#11092D] text-[12px] font-semibold ${marginBottom} block`}
      >
        {label}
      </label>
      <input
        type="text"
        className={`py-[8px] px-[12px] border-none bg-[#F9FAFB] w-full text-xs font-[500] leading-[19.6px] text-[#928E9E] placeholder:text-[#928E9E] rounded-[12px] cursor-pointer `}
        readOnly
        placeholder="MM/YYYY"
        value={selected ? `${month}, ${year}` : "MM/YYYY"}
        onClick={() => {
          setIsPickerOpen(!isPickerOpen);
        }}
        {...register}
      />

      {/* Calendar */}
      {isPickerOpen && (
        <div
          className={`absolute ${
            left ? "left-0" : "right-0"
          } mt-2 bg-white shadow-[0_3px_10px_rgb(0,0,0,0.2)] rounded-lg z-10`}
          style={{
            width: "100%", // Matches the input field's width
            minHeight: "50px", // Ensures sufficient height
          }}
        >
          {/* Year and Month Custom Dropdowns */}
          <div className="flex justify-between items-center px-4 py-2">
            {/* Year Dropdown */}
            <div className="relative w-1/2">
              <button
                type="button"
                className="border border-gray-300 rounded-md px-2 py-1 text-xs w-full text-center"
                onClick={() => setIsYearDropdownOpen((prevState) => !prevState)}
              >
                {year}
              </button>
              {isYearDropdownOpen && (
                <div className="absolute bg-white shadow-lg rounded-md max-h-[150px] mt-2 overflow-y-auto z-20 w-full">
                  {years.map((yearOption) => (
                    <div
                      key={yearOption}
                      className="text-xs text-gray-400 hover:text-gray-600 hover:bg-jkitt-neutral-300 rounded-[8px] p-[12px] cursor-pointer"
                      onClick={() => {
                        setYear(yearOption);
                        setIsYearDropdownOpen(false);
                      }}
                    >
                      {yearOption}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Month Dropdown */}
            <div className="relative w-1/2">
              <button
                className="border border-gray-300 rounded-md px-2 py-1 text-xs w-full text-center"
                type="button"
                onClick={() =>
                  setIsMonthDropdownOpen((prevState) => !prevState)
                }
              >
                {month}
              </button>
              {isMonthDropdownOpen && (
                <div className="absolute bg-white shadow-lg rounded-md max-h-[150px] mt-2 overflow-y-auto z-20 w-full">
                  {Array.from({ length: 12 }, (_, i) => i).map((monthIndex) => (
                    <div
                      key={monthIndex}
                      className="text-xs text-gray-400 hover:text-gray-600 hover:bg-jkitt-neutral-300 rounded-[8px] p-[12px] cursor-pointer"
                      onClick={() => {
                        setMonth(
                          new Date(0, monthIndex).toLocaleString("default", {
                            month: "short",
                          })
                        );
                        setIsMonthDropdownOpen(false);
                      }}
                    >
                      {new Date(0, monthIndex).toLocaleString("default", {
                        month: "short",
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Confirm Selection */}
          <div className="p-2 flex justify-center">
            <button
              className=" text-white px-3 py-1 rounded-md text-xs w-full bg-jkitt-purple-600"
              type="button"
              onClick={() => {
                if (month === "Month" || year === "Year") {
                  return; // Prevent confirmation if defaults are not changed
                }
                const selectedDate = `${month} / ${year}`;
                setSelected(new Date(year as number, new Date().getMonth())); // For internal state
                setValue(name, selectedDate); // Set the value in the form
                setIsPickerOpen(false); // Close the picker
              }}
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomMonthYearPicker;
