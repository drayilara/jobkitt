import { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { format } from "date-fns";
import { UseFormRegisterReturn } from "react-hook-form";

const CustomDatePicker = ({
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
  const [month, setMonth] = useState(new Date()); // Track the current month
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
        placeholder="dd/mm/yyyy"
        value={selected ? format(selected, "dd/MM/yyyy") : "dd/mm/yyyy"}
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
          } mt-2 bg-white shadow-[0_3px_10px_rgb(0,0,0,0.2)] rounded-lg z-10 p-1`}
        >
          {/* Year and Month Custom Dropdowns */}
          <div className="flex justify-between items-center p-2">
            {/* Year Dropdown */}
            <div className="relative">
              <button
                type="button"
                className="border border-gray-300 rounded-md px-2 py-1 text-xs"
                onClick={() => setIsYearDropdownOpen((prevState) => !prevState)}
              >
                {month.getFullYear()}
              </button>
              {isYearDropdownOpen && (
                <div className="absolute bg-white shadow-lg rounded-md max-h-[150px] mt-2 overflow-y-auto z-20 sidebar_scrollbar">
                  {years.map((year) => (
                    <div
                      key={year}
                      className="text-xs text-gray-400 hover:text-gray-600 hover:bg-jkitt-neutral-300 rounded-[8px] p-[12px] cursor-pointer"
                      onClick={() => {
                        setMonth(new Date(year, month.getMonth()));
                        setIsYearDropdownOpen(false);
                      }}
                    >
                      {year}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Month Dropdown */}
            <div className="relative">
              <button
                className="border border-gray-300 rounded-md px-2 py-1 text-xs"
                type="button"
                onClick={() =>
                  setIsMonthDropdownOpen((prevState) => !prevState)
                }
              >
                {new Date(0, month.getMonth()).toLocaleString("default", {
                  month: "long",
                })}
              </button>
              {isMonthDropdownOpen && (
                <div className="absolute bg-white shadow-lg rounded-md max-h-[150px] mt-2 overflow-y-auto z-20 sidebar_scrollbar">
                  {Array.from({ length: 12 }, (_, i) => i).map((monthIndex) => (
                    <div
                      key={monthIndex}
                      className="text-xs text-gray-400 hover:text-gray-600 hover:bg-jkitt-neutral-300 rounded-[8px] p-[12px] cursor-pointer"
                      onClick={() => {
                        setMonth(new Date(month.getFullYear(), monthIndex));
                        setIsMonthDropdownOpen(false);
                      }}
                    >
                      {new Date(0, monthIndex).toLocaleString("default", {
                        month: "long",
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* DayPicker */}
          <DayPicker
            mode="single"
            selected={selected}
            onSelect={(date) => {
              if (date) {
                setSelected(date); // Update the selected state
                setValue(name, format(date, "dd/MM/yyyy")); // Use the `date` directly
                setIsPickerOpen(false); // Close the picker
              }
            }}
            month={month} // Controlled month
            onMonthChange={(newMonth) => setMonth(newMonth)}
            modifiersClassNames={{
              today: " text-jkitt-purple-500 font-bold", // Customize today’s date
            }}
            styles={{
              caption: { textAlign: "center", fontWeight: "bold" },
              day: { margin: "0 " },
            }}
          />
        </div>
      )}
    </div>
  );
};

export default CustomDatePicker;
