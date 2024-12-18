import InputField from "@/app/components/shared/InputField";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";

const ContactInfo = () => {
  const {
    form: {
      register,
      formState: { errors },
    },
    debouncedHandleInputChange,
  } = useResumeBuilder();
  return (
    <form className="w-full flex flex-col gap-3">
      <div>
        <InputField
          label={"Email Address"}
          name={"email"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"example@gmail.com"}
          smallPlaceHolder
          register={register("contactInformation.email", {
            required: "This is required.",
            onChange: (e) => {
              debouncedHandleInputChange(
                "contactInformation.email",
                e.target.value
              );
            },
          })}
          rightIconPath="/assets/icons/sms.svg"
          width={18}
          height={18}
        />
        {errors?.contactInformation?.email && (
          <p className="text-red-500 text-xs mt-1">This is required</p>
        )}
      </div>
      <div>
        <InputField
          label={"Phone Number"}
          name={"phone"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. xxx - xxx -xxx"}
          smallPlaceHolder
          register={register("contactInformation.phone", {
            onChange: (e) => {
              debouncedHandleInputChange(
                "contactInformation.phone",
                e.target.value
              );
            },
          })}
        />
      </div>
      <div>
        <InputField
          label={"LinkedIn"}
          name={"linkedIn"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. https//www.cliffordelega.com"}
          smallPlaceHolder
          register={register("contactInformation.linkedIn", {
            onChange: (e) => {
              debouncedHandleInputChange(
                "contactInformation.linkedIn",
                e.target.value
              );
            },
          })}
          rightIconPath="/assets/icons/LinkedIn.svg"
          width={18}
          height={18}
        />
      </div>
      <div>
        <InputField
          label={"Website"}
          name={"website"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. https//www.cliffordelega.com"}
          smallPlaceHolder
          register={register("contactInformation.website", {
            onChange: (e) => {
              debouncedHandleInputChange(
                "contactInformation.website",
                e.target.value
              );
            },
          })}
          rightIconPath="/assets/icons/Web.svg"
          width={18}
          height={18}
        />
      </div>
      <div>
        <InputField
          label={"Other Links"}
          name={"otherLinks"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. https//www.cliffordelega.com"}
          smallPlaceHolder
          register={register("contactInformation.otherLinks", {
            onChange: (e) => {
              debouncedHandleInputChange(
                "contactInformation.otherLinks",
                e.target.value
              );
            },
          })}
          rightIconPath="/assets/icons/Link.svg"
          width={18}
          height={18}
        />
      </div>
      <div className="flex gap-3">
        <div className="basis-1/2">
          <InputField
            label={"City"}
            name={"city"}
            type={"text"}
            place_holder={"city"}
            labelWeight="font-semibold"
            smallPlaceHolder
            register={register("contactInformation.address.city", {
              onChange: (e) => {
                debouncedHandleInputChange(
                  "contactInformation.address.city",
                  e.target.value
                );
              },
            })}
          />
        </div>

        <div className="basis-1/2">
          <InputField
            label={"State"}
            name={"state"}
            type={"text"}
            place_holder={"state"}
            smallPlaceHolder
            labelWeight="font-semibold"
            register={register("contactInformation.address.state", {
              onChange: (e) => {
                debouncedHandleInputChange(
                  "contactInformation.address.state",
                  e.target.value
                );
              },
            })}
          />
        </div>
      </div>
      <div>
        <InputField
          label={"Country"}
          name={"country"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. Canada"}
          smallPlaceHolder
          register={register("contactInformation.address.country", {
            onChange: (e) => {
              debouncedHandleInputChange(
                "contactInformation.address.country",
                e.target.value
              );
            },
          })}
        />
      </div>
    </form>
  );
};

export default ContactInfo;
