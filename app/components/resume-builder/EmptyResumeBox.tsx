import WhitePlusIcon from "../icons/WhitePlusIcon";
import PreStudioBtn from "./PreStudioBtn";

const EmptyResumeBox = ({ onClick }) => {
  return (
    <section className="flex-col justify-center items-center gap-12 flex h-full">
      <div className="h-[184px] flex-col justify-center items-center gap-12 flex">
        <div className="flex-col justify-center items-center gap-6 flex">
          <span className="text-center text-[#928e9e] text-[25px] font-semibold  leading-[30px]">
            It’s empty here...
          </span>
          <p className="xsm:w-[292px] w-full text-center text-[#928e9e] text-sm font-medium  leading-[21px]">
            You don’t have any resume for now, click on the button below to get
            started.
          </p>
        </div>

        <PreStudioBtn
          onClick={onClick}
          btnClass={
            "h-10  px-8 py-2 bg-gradient-to-b from-[#6b41f6] to-[#8967f8] justify-center items-center gap-2 flex"
          }
          isIcon={<WhitePlusIcon />}
          cta={"Create a Resume"}
          type="button"
          isNextBtn
        />
      </div>
    </section>
  );
};

export default EmptyResumeBox;
