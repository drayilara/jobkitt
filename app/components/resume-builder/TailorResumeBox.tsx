import { useForm } from "react-hook-form";
import Image from "next/image";
import PreStudioBtn from "./PreStudioBtn";

const TailorResumeBox = () => {
  const {
    handleSubmit,
    register,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = (data: any) => {};
  return (
    <section className="w-full mt-[66px] px-[52px] max-sm:px-5 max-xsm:px-3 lg:min-w-[962px]">
      <h2 className="text-[25px] leading-[30px] text-jkitt-dark-500 font-semibold max-lg:text-center">
        Tailor Your Resume to Your Dream Job
      </h2>
      <p className="text-jkitt-dark-300 text-base font-medium mt-1 max-lg:text-center">
        Provide details about the job you’re targeting, and let our AI{" "}
        <br className="max-sm:hidden" /> craft a resume that highlights your
        most relevant skills and <br className="max-sm:hidden" />
        experiences.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-[42px]">
        <section className="flex justify-between w-full">
          <div className="flex  flex-col w-full">
            <label className="font-semibold text-xs leading-[18px] text-jkitt-dark-500">
              Job Description
            </label>
            <textarea
              placeholder="Paste the job description or key requirements here"
              {...register("description", {
                required: true,
              })}
              className="resize-none mt-2 placeholder:text-jkitt-dark-200 text-xs placeholder:font-medium leading-[18px] flex flex-start sm:w-[378px] w-full h-[155px] py-2 px-3 bg-jkitt-neutral-200 rounded-xl border-none focus:outline-none focus:ring-0"
            />
          </div>
          <div>
            <Image
              className="flex-shrink-0 max-lg:hidden"
              src={"/assets/icons/prestudio_flow_icon.svg"}
              alt="gif"
              width={300}
              height={300}
            />
          </div>
        </section>
        <div className="flex  mt-[26px] gap-[13px] lg:mb-[196px] mb-12">
          <PreStudioBtn
            onClick={() => {}}
            btnClass={"leading-[19.6px]"}
            cta={"Go to studio"}
            type="submit"
            isNextBtn
            disabled={isSubmitting}
          />
          <PreStudioBtn
            onClick={() => {}}
            btnClass={" leading-[19.6px]"}
            cta={"Skip"}
            type="button"
          />
        </div>
      </form>
    </section>
  );
};

export default TailorResumeBox;
