import Button from "@/app/components/shared/Button";
import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import EllipsisButton from "@/app/components/shared/EllipsisButton";

const options = [
  {
    label: "Settings",
    icon: "",
    onClick: () => alert("smaple clicked"),
    styles: "text-gray-600 hover:text-gray-800",
  },
];

const DownloadSection = () => {
  return (
    <div className="flex items-center space-x-[12px]">
      <Button type="button" colorScheme="primary">
        Download PDF
      </Button>

      {/* If we ever implement download docx - this is the button to trigger it */}
      {/* <OptionsDropdown
        trigger={<EllipsisButton />}
        options={options}
        highlightTrigger={false}
        orientation="left"
        triggerHandler={() => console.log("Trigger clicked")}
      /> */}
    </div>
  );
};

export default DownloadSection;

const EllipseIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
    >
      <path
        d="M12.75 9C12.75 9.41421 13.0858 9.75 13.5 9.75C13.9142 9.75 14.25 9.41421 14.25 9C14.25 8.58579 13.9142 8.25 13.5 8.25C13.0858 8.25 12.75 8.58579 12.75 9Z"
        stroke="#928E9E"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M8.25 9C8.25 9.41421 8.58579 9.75 9 9.75C9.41421 9.75 9.75 9.41421 9.75 9C9.75 8.58579 9.41421 8.25 9 8.25C8.58579 8.25 8.25 8.58579 8.25 9Z"
        stroke="#928E9E"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M3.75 9C3.75 9.41421 4.08579 9.75 4.5 9.75C4.91421 9.75 5.25 9.41421 5.25 9C5.25 8.58579 4.91421 8.25 4.5 8.25C4.08579 8.25 3.75 8.58579 3.75 9Z"
        stroke="#928E9E"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
