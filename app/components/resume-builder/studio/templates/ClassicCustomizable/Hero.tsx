import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const Hero = ({
  config = {
    headlineText: "text-[#8A8A8A]",
    paragraphText: "text-jkitt-dark-200",
    border: "border-[#928e9e]",
    headlineBorderBottom: "border-jkitt-dark-500",
    wavy: false,
    squareBg: "bg-[#ebeef2]",
  },
}) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const contactInformation = getValues("contactInformation");
  const personalInfo = getValues("personalInfo");

  return (
    <div className="section    ">
      {/* Top Section: Name and Title */}
      <div>
        <h1
          className="font-bold text-jkitt-dark-500 mb-[8px]  tracking-[2.56px]  uppercase"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "heading"),
          }}
        >
          {`${personalInfo.firstName} ${personalInfo.lastName}`}
        </h1>
        <p
          className={` ${config.headlineText}  font-normal  tracking-wide uppercase`}
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "subheading"),
          }}
        >
          {personalInfo.jobTitle}
        </p>
      </div>
      {/* Bottom Section: Contact Details */}
      <div
        className={`h-3 justify-start items-center gap-1.5 flex ${config.paragraphText} font-normal  flex-wrap mt-[6.5px]`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "contactValue"),
        }}
      >
        {renderIfNotEmpty(
          contactInformation?.address?.city,
          <div className={`h-3 border-r ${config.border} pr-[7px]`}>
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
          <div className={`h-3 border-r ${config.border} pr-[7px]`}>
            <span>{contactInformation.phone}</span>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.email,
          <div className={`h-3 border-r ${config.border} pr-[7px]`}>
            <span>{contactInformation.email}</span>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.linkedIn,
          <div className={`h-3 border-r ${config.border} pr-[7px]`}>
            <span>{contactInformation.linkedIn}</span>
          </div>
        )}

        <div
          className={`h-3 ${
            contactInformation.otherLinks.length > 0
              ? `border-r ${config.border} pr-[7px]`
              : ""
          } `}
        >
          <span>{contactInformation.website} </span>
        </div>
        {contactInformation.otherLinks.length > 0 && (
          <div className="h-3 ">
            <span>{contactInformation.otherLinks}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hero;
