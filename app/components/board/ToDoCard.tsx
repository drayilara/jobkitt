import Image from "next/image";
import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import SingleEllipseIcon from "@/app/components/icons/SingleEllipse";
import DeleteBasket from "@/app/components/icons/DeleteBasket";
import Pencil from "@/app/components/icons/Pencil";
import GrayCalendarIcon from "@/app/components/icons/GrayCalendarIcon";
import Label from "./ToDoLabel"
import Fraction from "./Fraction"
import PercentageProgress from "./PercentageProgress"

const ToDoCard = ({ toDos }) => {
  const options = [
    {
      onClick: () => {},
      label: "Edit",
      icon: Pencil,
    },
    {
      onClick: () => {},
      label: "Mark as completed",
      icon: DeleteBasket,
    },
    {
      onClick: () => {},
      label: "Delete",
      icon: DeleteBasket,
    },
  ];

  return (
    <div className="bg-jkitt-neutral-400 rounded-[6px] cursor-pointer p-[24px]">
      <div className="space-y-[24px]">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-[8px]">
            <Image src={toDos.companyLogoURL} alt="company-logo" height={12} width={12} />
            <p className="font-[600] text-[12px] leading-[18px] text-jkitt-dark-500">
              {toDos.company}
            </p>
          </div>

          <OptionsDropdown 
          trigger={<SingleEllipseIcon />} 
          options={options} 
          higlightTrigger={false} 
          orientation = "right" 
          />
          
        </div>
        <div className="space-y-[2px]">
          <h3 className="font-[700] text-[14px] leading-[17px] text-jkitt-dark-500">
            {toDos.title}
          </h3>
          <p className="text-jkitt-dark-300 font-[500] text-[12px]">{toDos.jobRole}</p>
          <div className="flex items-center gap-[4px]">
              <GrayCalendarIcon />
              <span className="text-jkitt-dark-200 font-[500] text-[12px]">{toDos.timeLine}</span>
          </div>
        </div>

        <Image
          src="/assets/icons/divider.svg"
          width={200}
          height={24}
          alt="divider"
        />
      </div>

      <div className="mt-[12px] flex justify-between items-center">

        <Label status={toDos.status} />

        <Fraction num={toDos.completedTaskCount} denom={toDos.totalTaskCount}/>

        <PercentageProgress percentage={toDos.taskPercentage}/>
      </div>
    </div>
  );
};

export default ToDoCard;
