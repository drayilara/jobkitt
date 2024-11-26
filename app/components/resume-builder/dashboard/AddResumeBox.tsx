import WhitePlusIcon from "../../icons/WhitePlusIcon";

const AddResumeBox = ({ onClick }) => {
  return (
    <div className="w-[189px] h-[298px] p-3 bg-gray-50 rounded-xl flex-col justify-center items-center gap-6 flex">
      <div
        className="w-8 h-8 p-1 bg-[#6b41f6] rounded-[133.33px] justify-center items-center flex cursor-pointer"
        onClick={onClick}
      >
        <WhitePlusIcon width="24" height="24" />
      </div>
      <span className="self-stretch text-center text-jkitt-dark-500 text-sm font-semibold  leading-[21px]">
        Add Resume
      </span>
    </div>
  );
};

export default AddResumeBox;
