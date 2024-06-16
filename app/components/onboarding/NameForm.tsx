import React from 'react';
import Button from "../shared/Button";
import InputField from "../shared/InputField"

const NameForm = ({register, errors}) => {
  return (
    <div className="flex flex-col items-center justify-center px-[24px] gap-[48px]">
      <div className="space-y-[12px] md:px-0 mt-4 md:mt-0">
        <h1 className="text-[32px] font-[700] leading-[38.4px] tracking-[-0.96px] text-center">
          Tell us your full name
        </h1>
        <p className="text-center text-jkitt-dark-200 leading-[21px] text-[14px] font-[500]">
          So we know we can be respectful and avoid calling you an abbreviation
          like <em>AD</em>, very rude .
        </p>
      </div>

    <div className="w-[60%] space-y-4">
        <InputField
            label="First name"
            name="firstName"
            type="text"
            register={register("firstName", { required: "First name is required" })}
            error={errors.firstName?.message}
            place_holder="First name"
            auto_focus={true}
        />

        <InputField
            label="Last name"
            name="lastName"
            type="text"
            register={register("lastName", { required: "Last name is required" })}
            error={errors.lastName?.message}
            place_holder="Last name"
            auto_focus={true}
        />
      </div>

      <div className="w-[60%] space-y-[24px]">
        <Button isGradient type="button" colorScheme="primary">
          Continue
        </Button>
        <p className="font-[600] text-[12px] leading-[150%] text-jkitt-dark-200 text-center">
          We will never share or sell your data.
        </p>
      </div>
    </div>
  );
};

export default NameForm;
