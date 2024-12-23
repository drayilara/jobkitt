import InputField from "@/app/components/shared/InputField";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";

const PersonalInfo = () => {
  const {
    form: {
      register,
      getValues,
      formState: { errors },
    },
  } = useResumeBuilder();

  const allFields = getValues();
  return (
    <form className="w-full flex flex-col gap-3">
      <div className="flex gap-3">
        <div className="basis-1/2">
          <InputField
            label={"First Name"}
            name={"firstName"}
            type={"text"}
            labelWeight="font-semibold"
            place_holder={"Clifford"}
            defaultValue={allFields.personalInfo.firstName}
            smallPlaceHolder
            register={register("personalInfo.firstName", {
              required: "First Name is required",
            })}
          />
          {errors?.personalInfo?.firstName && (
            <p className="text-red-500 text-xs">
              {errors.personalInfo.firstName.message}
            </p>
          )}
        </div>

        <div className="basis-1/2">
          <InputField
            label={"Last Name"}
            name={"lastName"}
            type={"text"}
            place_holder={"Elega"}
            defaultValue={allFields.personalInfo.lastName}
            smallPlaceHolder
            labelWeight="font-semibold"
            register={register("personalInfo.lastName", {
              required: "Last Name is required",
            })}
          />
          {errors?.personalInfo?.lastName && (
            <p className="text-red-500 text-xs">
              {errors.personalInfo.lastName.message}
            </p>
          )}
        </div>
      </div>
      <div>
        <InputField
          label={"Target Job title"}
          name={"targetJobTitle"}
          labelWeight="font-semibold"
          type={"text"}
          place_holder={"Senior Product Designer"}
          smallPlaceHolder
          register={register("personalInfo.jobTitle", {
            required: "Job title is required",
          })}
        />
        {errors?.personalInfo?.jobTitle && (
          <p className="text-red-500 text-xs">
            {errors.personalInfo.jobTitle.message}
          </p>
        )}
      </div>
    </form>
  );
};

export default PersonalInfo;
