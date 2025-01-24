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
    <div className="section">
      {/* Top Section: Name and Title */}
      <div className="mb-4">
        <h1
          className={`font-bold  mb-[8px]  tracking-[2.56px]  uppercase ${config.headerText}`}
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "heading"),
          }}
        >
          {`${personalInfo.firstName} ${personalInfo.lastName}`}
        </h1>
        {renderIfNotEmpty(
          personalInfo.jobTitle,
          <div
            className={`h-[29px] p-2 inline-flex justify-center items-center ${config.boxBg}`}
          >
            <p
              className={` ${config.headlineText}  font-normal  tracking-wide uppercase`}
              style={{
                fontSize: calculateFontSize(
                  toolbarProps.fontSize,
                  "subheading"
                ),
              }}
            >
              {personalInfo.jobTitle}
            </p>
          </div>
        )}
      </div>
      <div
        className={`justify-start items-center gap-1.5 flex ${config.textColor} font-[500] mb-2  flex-wrap`}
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
    </div>
  );
};

export default Hero;
