import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const Hero = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const contactInformation = getValues("contactInformation");
  const personalInfo = getValues("personalInfo");
  return (
    <div className="section font-['Palatino']   ">
      {/* Top Section: Name and Title */}
      <div>
        <h1 className="text-[32px] font-bold text-jkitt-dark-500 mb-[8px] leading-[38.40px] tracking-[2.56px]  uppercase">
          {`${personalInfo.firstName} ${personalInfo.lastName}`}
        </h1>
        <p className="text-sm text-[#8A8A8A] font-normal leading-[21px] tracking-wide uppercase">
          {personalInfo.jobTitle}
        </p>
      </div>
      {/* Bottom Section: Contact Details */}
      <div className="h-3 justify-start items-center gap-1.5 flex text-jkitt-dark-200 font-normal text-[10px] leading-[15px] flex-wrap mt-[6.5px]">
        {renderIfNotEmpty(
          contactInformation?.address?.city,
          <div className=" h-3 border-r border-[#928e9e] pr-[7px]">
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
          <div className="h-3 border-r border-[#928e9e] pr-[7px]">
            <span>{contactInformation.phone}</span>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.email,
          <div className="h-3 border-r border-[#928e9e] pr-[7px]">
            <span>{contactInformation.email}</span>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.linkedIn,
          <div className="h-3 border-r border-[#928e9e] pr-[7px]">
            <span>{contactInformation.linkedIn}</span>
          </div>
        )}

        <div
          className={`h-3 ${
            contactInformation.otherLinks.length > 0
              ? "border-r border-[#928e9e] pr-[7px]"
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
