import InputField from "@/app/components/shared/InputField";

const ContactInfo = ({ register }) => {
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
          register={register("email")}
          rightIconPath="/assets/icons/sms.svg"
          width={18}
          height={18}
        />
      </div>
      <div>
        <InputField
          label={"Phone Number"}
          name={"phoneNumber"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. xxx - xxx -xxx"}
          smallPlaceHolder
          register={register("phoneNumber")}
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
          register={register("linkedIn")}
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
          register={register("website")}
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
          register={register("otherLinks")}
          rightIconPath="/assets/icons/Link.svg"
          width={18}
          height={18}
        />
      </div>
      <div>
        <InputField
          label={"Country"}
          name={"country"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. Canada"}
          smallPlaceHolder
          register={register("country")}
        />
      </div>
    </form>
  );
};

export default ContactInfo;
