import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const Hero = ({
  config = {
    headlineText: "text-[#8A8A8A]",
    paragraphText: "text-[#928e9e]",
    border: "border-[#928e9e]",
    headlineBorderBottom: "border-[#11092d]",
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
    contactInformation.otherLinks.length > 0 ? contactInformation.otherLinks.join(", ") : null,
  ].filter(Boolean); // Remove empty values

  return (
    <div className="section">
      {/* Top Section: Name and Title */}
      <div>
        <h1
          className="font-bold text-[#11092d] mb-[8px] tracking-[2.56px] uppercase"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "heading"),
          }}
        >
          {`${personalInfo.firstName} ${personalInfo.lastName}`}
        </h1>
        {personalInfo.jobTitle && (
          <p
            className={`${config.headlineText} font-normal tracking-wide uppercase`}
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "subheading"),
            }}
          >
            {personalInfo.jobTitle}
          </p>
        )}
      </div>

      {/* Bottom Section: Contact Details */}
      <div
        className={`justify-start items-center gap-1.5 flex ${config.paragraphText} font-normal flex-wrap mt-[6.5px]`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "contactValue"),
        }}
      >
        {contactFields.map((value, index) => (
          <div key={index} className="flex gap-1.5 items-center">
            <span>{value}</span>
            {index !== contactFields.length - 1 && (
              <div className={`w-1 h-1 ${config.border} rounded-full`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;
