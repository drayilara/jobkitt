import Button from "../../shared/Button";

const EmptyResumeBox = ({ onClick }) => {
  return (
    <section className="flex-col justify-center items-center gap-12 flex h-full max-sm:mt-[177px]">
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
        <Button
          type="button"
          colorScheme="primary"
          onClick={onClick}
          iconPath="/assets/icons/white_plus_icon.svg"
          iconPosition="left"
        >
          Create a Resume
        </Button>
      </div>
    </section>
  );
};

export default EmptyResumeBox;
