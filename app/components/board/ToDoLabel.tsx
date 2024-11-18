"use client";


const Label = ({status}) => {

    const handleColor = (status) => {
        if(status === "Pending") {
            return {
                bg: "bg-jkitt-yellow-100",
                text: "textjkitt-yellow-900"
            }
        }else  if(status === "Past due") {
            return {
                bg: "bg-jkitt-tomato-50",
                text: "text-jkitt-tomato-500"
            }
        }else if(status === "In Progress") {
            return {
                bg: "bg-jkitt-blue-50",
                text: "text-jkitt-blue-500"
            }
        }else if(status === "Completed") {
            return {
                bg: "bg-[#0DC27B]",
                text: "text-jkitt-neutral-50"
            }
        }
    }

    const colors = handleColor(status);

  return (
      <div className={`px-[8px] rounded-[4px] ${colors.bg} flex justify-center items-center`}>
          <span className={`text-[12px] font-[600] leading-[18px] ${colors.text}`}>{status}</span>
      </div>
  );
};

export default Label;
