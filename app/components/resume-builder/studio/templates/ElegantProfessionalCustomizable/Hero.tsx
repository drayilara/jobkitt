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
    <div
      className={`section text-center ${
        personalInfo?.firstName || personalInfo?.lastName || personalInfo?.jobTitle
          ? `${config.dividerColor} border-b`
          : ""
      } pb-4`}
    >
      {/* Name & Job Title */}
      <h1
        className={`font-bold ${config.headerText} tracking-[2.56px] uppercase`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "heading"),
        }}
      >
        {`${personalInfo.firstName} ${personalInfo.lastName}`}
      </h1>

      {personalInfo.jobTitle && (
        <p
          className={`${config.textColor} font-semibold tracking-wide uppercase`}
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "subheading"),
          }}
        >
          {personalInfo.jobTitle}
        </p>
      )}

      {/* Contact Information */}
      <div
        className={`justify-center items-center gap-1.5 flex ${config.textColor} font-[500] mt-2 flex-wrap`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "contactValue"),
        }}
      >
        {contactFields.map((value, index) => (
          <div key={index} className="flex gap-1.5 items-center">
            <span>{value}</span>
            {index !== contactFields.length - 1 && (
              <div className={`w-1 h-1 ${config.circleBg} rounded-full`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;
