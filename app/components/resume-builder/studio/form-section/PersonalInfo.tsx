import InputField from "@/app/components/shared/InputField";

const PersonalInfo = ({ register, error = "" }) => {
  //   const onSubmit = (data: any) => {};
  return (
    <form className="w-full flex flex-col gap-3">
      <div className="flex gap-3">
        <InputField
          label={"First Name"}
          name={"firstName"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"Clifford"}
          smallPlaceHolder
          register={register("firstName", {
            required: true,
          })}
        />
        <InputField
          label={"Last Name"}
          name={"lastName"}
          type={"text"}
          place_holder={"Elega"}
          smallPlaceHolder
          labelWeight="font-semibold"
          register={register("lastName", {
            required: true,
          })}
        />
      </div>
      <div>
        <InputField
          label={"Target Job title"}
          name={"targetJobTitle"}
          labelWeight="font-semibold"
          type={"text"}
          place_holder={"Senior Product Designer"}
          smallPlaceHolder
          register={register("targetJobTitle")}
        />
      </div>
    </form>
  );
};

export default PersonalInfo;
