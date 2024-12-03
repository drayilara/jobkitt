import InputField from "@/app/components/shared/InputField";
import CustomDatePicker from "@/app/components/shared/CustomDatePicker";
import AddSectionBtn from "./AddSectionBtn";

const Courses = ({ register, setValue, handleSubmit }) => {
  const onSubmit = (data: any) => {};
  return (
    <form
      className="w-full flex flex-col gap-3"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex gap-3">
        <InputField
          label={"Name"}
          name={"courseName"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. Design System"}
          smallPlaceHolder
          register={register("courseName")}
        />
        <InputField
          label={"Instituition"}
          name={"instituition"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. Udemy"}
          smallPlaceHolder
          register={register("instituition")}
        />
      </div>
      <div className="flex gap-3">
        <div className="basis-1/2">
          <InputField
            label={"Certificate URL"}
            name={"certificateURL"}
            type={"text"}
            labelWeight="font-semibold"
            place_holder={"e.g. rise.jkx.com"}
            smallPlaceHolder
            register={register("certificateURL")}
          />
        </div>
        <div className="basis-1/2">
          <CustomDatePicker
            label={"Completion Date"}
            register={register("completionDate")}
            name={"completionDate"}
            setValue={setValue}
          />
        </div>
      </div>

      <AddSectionBtn onClick={() => {}} submitBtn={true} formBtn />
    </form>
  );
};

export default Courses;
