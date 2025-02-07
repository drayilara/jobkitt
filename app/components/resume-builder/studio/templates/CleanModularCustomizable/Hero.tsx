import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const Hero = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const contactInformation = getValues("contactInformation");
  const personalInfo = getValues("personalInfo");

  // Collect non-empty fields in order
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
    <div className="flex flex-col justify-center text-center">
      <h1
        className={`font-bold ${config.textColor} tracking-[2.56px] uppercase`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "heading"),
        }}
      >
        {`${personalInfo.firstName} ${personalInfo.lastName}`}
      </h1>
      
      {/* Contact Information Section */}
      <div
        className={`justify-center items-center gap-1.5 flex ${config.textColor} font-[500] mb-2 flex-wrap`}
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

      {/* Job Title */}
      <p
        className={`${config.textColor} font-semibold tracking-wide uppercase`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "subheading"),
        }}
      >
        {personalInfo.jobTitle}
      </p>
    </div>
  );
};

export default Hero;
