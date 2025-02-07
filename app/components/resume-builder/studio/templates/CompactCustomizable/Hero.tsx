import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const Hero = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const contactInformation = getValues("contactInformation");
  const personalInfo = getValues("personalInfo");

  // Collect non-empty contact fields dynamically
  const contactFields = [
    ["city", "state", "country"]
      .map((key) => contactInformation.address[key])
      .filter((value) => value?.trim())
      .join(", "),
    contactInformation?.phone,
    contactInformation?.email,
    contactInformation?.linkedIn,
    contactInformation?.website,
    contactInformation.otherLinks.length > 0 ? contactInformation.otherLinks.join(", ") : null
  ].filter(Boolean); // Remove empty values

  return (
    <div className="section">
      {/* Top Section: Name and Title */}
      <div className="mb-4">
        <h1
          className={`font-bold mb-[8px] tracking-[2.56px] uppercase ${config.headerText}`}
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "heading"),
          }}
        >
          {`${personalInfo.firstName} ${personalInfo.lastName}`}
        </h1>

        {personalInfo.jobTitle && (
          <div
            className={`h-[29px] p-2 inline-flex justify-center items-center ${config.boxBg}`}
          >
            <p
              className={` ${config.headlineText} font-normal tracking-wide uppercase`}
              style={{
                fontSize: calculateFontSize(toolbarProps.fontSize, "subheading"),
              }}
            >
              {personalInfo.jobTitle}
            </p>
          </div>
        )}
      </div>

      {/* Contact Information */}
      <div
        className={`justify-start items-center gap-1.5 flex ${config.textColor} font-[500] mb-2 flex-wrap`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "contactValue"),
        }}
      >
        {contactFields.map((value, index) => (
          <div
            key={index}
            className={`pr-[7px] ${index !== contactFields.length - 1 ? `border-r ${config.border}` : ""}`}
          >
            <span>{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;
