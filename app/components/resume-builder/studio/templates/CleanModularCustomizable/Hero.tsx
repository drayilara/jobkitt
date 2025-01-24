import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const Hero = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const contactInformation = getValues("contactInformation");
  const personalInfo = getValues("personalInfo");
  return (
    <div className="flex flex-col justify-center text-center">
      <h1
        className={`font-bold ${config.textColor} tracking-[2.56px] uppercase`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "heading"),
        }}
      >
        {`${personalInfo.firstName} ${personalInfo.lastName}`}
      </h1>
      <div
        className={`justify-center items-center gap-1.5 flex ${config.textColor} font-[500] mb-2  flex-wrap`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "contactValue"),
        }}
      >
        {renderIfNotEmpty(
          contactInformation?.address?.city,
          <div className={` border-r ${config.border} pr-[7px]`}>
            <span>
              {(contactInformation.address.city.length > 0 ||
                contactInformation.address.state.length > 0 ||
                contactInformation.address.country.length > 0) &&
                `${contactInformation.address.city}, ${contactInformation.address.state}, ${contactInformation.address.country}`}
            </span>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.phone,
          <div className={` border-r ${config.border} pr-[7px]`}>
            <span>{contactInformation.phone}</span>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.email,
          <div className={` border-r ${config.border} pr-[7px]`}>
            <span>{contactInformation.email}</span>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.linkedIn,
          <div className={` border-r ${config.border} pr-[7px]`}>
            <span>{contactInformation.linkedIn}</span>
          </div>
        )}

        <div
          className={` ${
            contactInformation.otherLinks.length > 0
              ? `border-r ${config.border} pr-[7px]`
              : ""
          } `}
        >
          <span>{contactInformation.website} </span>
        </div>
        {contactInformation.otherLinks.length > 0 && (
          <div className=" ">
            <span>{contactInformation.otherLinks}</span>
          </div>
        )}
      </div>
      <p
        className={`${config.textColor} font-semibold  tracking-wide uppercase`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "subheading"),
        }}
      >
        {" "}
        {personalInfo.jobTitle}
      </p>
    </div>
  );
};

export default Hero;
