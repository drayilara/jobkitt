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
    <div
      className={`section text-center  ${
        personalInfo?.firstName ||
        personalInfo?.lastName ||
        personalInfo?.jobTitle
          ? `${config.dividerColor} border-b`
          : ""
      }   pb-4`}
    >
      <h1
        className={`font-bold ${config.headerText} tracking-[2.56px] uppercase`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "heading"),
        }}
      >
        {`${personalInfo.firstName} ${personalInfo.lastName}`}
      </h1>

      <p
        className={`${config.textColor} font-semibold  tracking-wide uppercase`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "subheading"),
        }}
      >
        {personalInfo.jobTitle}
      </p>
      <div
        className={`justify-center items-center gap-1.5 flex ${config.textColor} font-[500] mt-2  flex-wrap`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "contactValue"),
        }}
      >
        {renderIfNotEmpty(
          contactInformation?.address?.city,
          <div className={`flex gap-1.5 items-center `}>
            <span>
              {(contactInformation.address.city.length > 0 ||
                contactInformation.address.state.length > 0 ||
                contactInformation.address.country.length > 0) &&
                `${contactInformation.address.city}, ${contactInformation.address.state}, ${contactInformation.address.country}`}
            </span>
            <div className={`w-1 h-1 ${config.circleBg} rounded-full`} />
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.phone,
          <div className={`flex gap-2 items-center `}>
            <span>{contactInformation.phone}</span>
            <div className={`w-1 h-1 ${config.circleBg} rounded-full`} />
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.email,
          <div className={`flex gap-2 items-center`}>
            <span>{contactInformation.email}</span>
            <div className={`w-1 h-1 ${config.circleBg} rounded-full`} />
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.linkedIn,
          <div className={`flex gap-2 items-center`}>
            <span>{contactInformation.linkedIn}</span>
            <div className={`w-1 h-1 ${config.circleBg} rounded-full`} />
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
    </div>
  );
};

export default Hero;
