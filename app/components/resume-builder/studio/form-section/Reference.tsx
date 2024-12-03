import InputField from "@/app/components/shared/InputField";
import AddSectionBtn from "./AddSectionBtn";

const Reference = ({ register }) => {
  return (
    <form className="w-full flex flex-col gap-3">
      <div>
        <InputField
          label={"Name"}
          name={"refName"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. Lateef Jakande"}
          smallPlaceHolder
          register={register("refName")}
        />
      </div>
      <div>
        <InputField
          label={"Relationship"}
          name={"relationship"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. Line Manager"}
          smallPlaceHolder
          register={register("relationship")}
        />
      </div>
      <div>
        <InputField
          label={"Company"}
          name={"company"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. Radane"}
          smallPlaceHolder
          register={register("company")}
        />
      </div>
      <div>
        <InputField
          label={"Email"}
          name={"refEmail"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. lateef@gmail.com"}
          smallPlaceHolder
          register={register("refEmail")}
        />
      </div>
      <div>
        <InputField
          label={"PhoneNumber"}
          name={"refPhoneNumber"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"e.g. rise.jkx.com"}
          smallPlaceHolder
          register={register("080135524313")}
        />
      </div>
      <AddSectionBtn onClick={() => {}} submitBtn={true} formBtn />
    </form>
  );
};

export default Reference;
