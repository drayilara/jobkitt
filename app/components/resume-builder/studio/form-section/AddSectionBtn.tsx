import { FaPlus } from "react-icons/fa6";

const AddSectionBtn = ({ onClick, submitBtn, formBtn = false }) => {
  return (
    <div>
      {!submitBtn && (
        <button
          className="w-full p-2 rounded-[6px] border-[1.5px] border-jkitt-neutral-600 bg-jkitt-neutral-50 flex justify-center items-center"
          onClick={onClick}
          type="button"
        >
          <FaPlus className="text-jkitt-dark-500 text-xs " />
        </button>
      )}
      {submitBtn && formBtn && (
        <button
          className="w-full p-2 rounded-[6px] border-[1.5px] border-jkitt-neutral-600 bg-jkitt-neutral-50 flex justify-center items-center"
          type="button"
          onClick={onClick}
        >
          <FaPlus className="text-jkitt-dark-500 text-xs " />
        </button>
      )}
    </div>
  );
};

export default AddSectionBtn;
