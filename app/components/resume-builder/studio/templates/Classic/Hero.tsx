import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const HeroSection = () => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const contactInformation = getValues("contactInformation");
  const personalInfo = getValues("personalInfo");
  return (
    <div
      className={`section flex justify-between items-center gap-3  ${
        personalInfo?.firstName ? "border-[#e7e6ea] border-b" : "" 
      } mb-[16px] pb-4`}
    >
      {/* Left Section: Name and Title */}
      <div>
        <h1
          className=" font-[700] text-[#11092d] mb-[8px] uppercase"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "heading"),
          }}
        >
          {`${personalInfo.firstName} ${personalInfo.lastName}`}
        </h1>
        <p
          className=" text-[#8A8A8A] font-[500] uppercase"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "subheading"),
          }}
        >
          {personalInfo.jobTitle}
        </p>
      </div>

      {/* Right Section: Contact Details */}
      <div
        className="flex flex-col text-[#928e9e] gap-[12px]"
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "contactValue"),
        }}
      >
        {["city", "state", "country"].some((key) => contactInformation.address[key]?.trim()) && (
          
          <div className="flex items-center gap-[8px]">
            <HomeIcon />
            <p className="text-[#928e9e] font-[400]">
              {[
                contactInformation.address.city,
                contactInformation.address.state,
                contactInformation.address.country,
              ]
                .filter(Boolean) 
                .join(", ")}
            </p>
          </div>
        )}

        {renderIfNotEmpty(
          contactInformation?.phone,
          <div className="flex items-center gap-[8px]">
            <PhoneIcon />
            <p className=" text-[#928e9e] font-[400]">
              {contactInformation.phone}
            </p>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.email,
          <div className="flex items-center gap-[8px]">
            <MailIcon />
            <p className=" text-[#928e9e] font-[400]">
              {contactInformation.email}
            </p>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.linkedIn,
          <div className="flex items-center gap-[8px]">
            <LinkedinIcon />
            <p className=" text-[#928e9e] font-[400]">
              {contactInformation.linkedIn}
            </p>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.website,
          <div className="flex items-center gap-[8px]">
            <WebIcon />
            <p className=" text-[#928e9e] font-[400]">
              {contactInformation.website}
            </p>
          </div>
        )}
        {contactInformation.otherLinks.length > 0 && (
          <div className="flex items-center gap-[8px]">
            <WebIcon />
            <p className=" text-[#928e9e] font-[400]">
              {contactInformation.otherLinks}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroSection;

const HomeIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M13.9066 5.57974L9.28664 1.8864C8.57331 1.31307 7.41997 1.31307 6.71331 1.87974L2.09331 5.57974C1.57331 5.99307 1.23997 6.8664 1.35331 7.51974L2.23997 12.8264C2.39997 13.7731 3.30664 14.5397 4.26664 14.5397H11.7333C12.6866 14.5397 13.6 13.7664 13.76 12.8264L14.6466 7.51974C14.7533 6.8664 14.42 5.99307 13.9066 5.57974ZM7.99997 10.3331C7.07997 10.3331 6.33331 9.5864 6.33331 8.6664C6.33331 7.7464 7.07997 6.99974 7.99997 6.99974C8.91997 6.99974 9.66664 7.7464 9.66664 8.6664C9.66664 9.5864 8.91997 10.3331 7.99997 10.3331Z"
        fill="#928E9E"
      />
    </svg>
  );
};

const PhoneIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M6.68779 7.31476C9.34718 9.97341 9.95048 6.89765 11.6437 8.58971C13.2761 10.2217 14.2144 10.5486 12.1461 12.6163C11.887 12.8245 10.241 15.3293 4.45636 9.54628C-1.32903 3.7625 1.17435 2.1148 1.38261 1.8558C3.45587 -0.217599 3.7772 0.726092 5.40962 2.35806C7.10287 4.05083 4.0284 4.65611 6.68779 7.31476Z"
        fill="#928E9E"
      />
    </svg>
  );
};

const MailIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M11.3334 2.3335H4.66671C2.66671 2.3335 1.33337 3.3335 1.33337 5.66683V10.3335C1.33337 12.6668 2.66671 13.6668 4.66671 13.6668H11.3334C13.3334 13.6668 14.6667 12.6668 14.6667 10.3335V5.66683C14.6667 3.3335 13.3334 2.3335 11.3334 2.3335ZM11.6467 6.3935L9.56004 8.06016C9.12004 8.4135 8.56004 8.58683 8.00004 8.58683C7.44004 8.58683 6.87337 8.4135 6.44004 8.06016L4.35337 6.3935C4.14004 6.22016 4.10671 5.90016 4.27337 5.68683C4.44671 5.4735 4.76004 5.4335 4.97337 5.60683L7.06004 7.2735C7.56671 7.68016 8.42671 7.68016 8.93337 7.2735L11.02 5.60683C11.2334 5.4335 11.5534 5.46683 11.72 5.68683C11.8934 5.90016 11.86 6.22016 11.6467 6.3935Z"
        fill="#928E9E"
      />
    </svg>
  );
};

const LinkedinIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <g clip-path="url(#clip0_2557_8743)">
        <path
          d="M14.8189 0H1.18111C0.867861 0 0.567441 0.124438 0.34594 0.34594C0.124438 0.567441 0 0.867861 0 1.18111V14.8189C0 15.1321 0.124438 15.4326 0.34594 15.6541C0.567441 15.8756 0.867861 16 1.18111 16H14.8189C15.1321 16 15.4326 15.8756 15.6541 15.6541C15.8756 15.4326 16 15.1321 16 14.8189V1.18111C16 0.867861 15.8756 0.567441 15.6541 0.34594C15.4326 0.124438 15.1321 0 14.8189 0ZM4.76889 13.63H2.36333V5.98889H4.76889V13.63ZM3.56445 4.93C3.29158 4.92846 3.02528 4.84613 2.79916 4.69339C2.57304 4.54065 2.39723 4.32435 2.29392 4.07179C2.19061 3.81923 2.16443 3.54173 2.21869 3.2743C2.27294 3.00688 2.4052 2.76152 2.59877 2.56919C2.79234 2.37686 3.03854 2.24618 3.30631 2.19364C3.57408 2.1411 3.85141 2.16906 4.1033 2.27399C4.35519 2.37892 4.57036 2.55611 4.72164 2.78321C4.87293 3.01031 4.95355 3.27713 4.95333 3.55C4.95591 3.73269 4.92167 3.91403 4.85267 4.0832C4.78368 4.25238 4.68132 4.40593 4.55171 4.53471C4.42211 4.66349 4.2679 4.76486 4.09828 4.83277C3.92867 4.90068 3.74711 4.93375 3.56445 4.93ZM13.6356 13.6367H11.2311V9.46222C11.2311 8.23111 10.7078 7.85111 10.0322 7.85111C9.31889 7.85111 8.61889 8.38889 8.61889 9.49333V13.6367H6.21333V5.99445H8.52667V7.05333H8.55778C8.79 6.58333 9.60333 5.78 10.8444 5.78C12.1867 5.78 13.6367 6.57667 13.6367 8.91L13.6356 13.6367Z"
          fill="#928E9E"
        />
      </g>
      <defs>
        <clipPath id="clip0_2557_8743">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

const WebIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M2 8.5625H14V7.4375H2V8.5625ZM8 13.4375C4.99695 13.4375 2.5625 11.003 2.5625 8H1.4375C1.4375 11.6244 4.37563 14.5625 8 14.5625V13.4375ZM2.5625 8C2.5625 4.99695 4.99695 2.5625 8 2.5625V1.4375C4.37563 1.4375 1.4375 4.37563 1.4375 8H2.5625ZM8 2.5625C11.003 2.5625 13.4375 4.99695 13.4375 8H14.5625C14.5625 4.37563 11.6244 1.4375 8 1.4375V2.5625ZM13.4375 8C13.4375 11.003 11.003 13.4375 8 13.4375V14.5625C11.6244 14.5625 14.5625 11.6244 14.5625 8H13.4375ZM8 13.4375C7.81484 13.4375 7.59609 13.3554 7.34979 13.121C7.1006 12.8839 6.85059 12.5141 6.6284 12.0142C6.18465 11.0157 5.89583 9.59699 5.89583 8H4.77083C4.77083 9.71672 5.07897 11.298 5.60036 12.4711C5.86074 13.057 6.18536 13.5659 6.57423 13.936C6.96601 14.3088 7.44878 14.5625 8 14.5625V13.4375ZM5.89583 8C5.89583 6.40301 6.18465 4.98425 6.6284 3.98581C6.85059 3.48588 7.1006 3.11613 7.34979 2.87898C7.59609 2.64459 7.81484 2.5625 8 2.5625V1.4375C7.44878 1.4375 6.96601 1.6912 6.57423 2.06404C6.18536 2.43412 5.86074 2.94305 5.60036 3.52891C5.07897 4.70204 4.77083 6.28328 4.77083 8H5.89583ZM8 2.5625C8.18516 2.5625 8.40391 2.64459 8.65021 2.87898C8.8994 3.11613 9.14941 3.48588 9.3716 3.98581C9.81535 4.98425 10.1042 6.40301 10.1042 8H11.2292C11.2292 6.28328 10.921 4.70204 10.3996 3.52891C10.1393 2.94305 9.81464 2.43412 9.42577 2.06404C9.03399 1.6912 8.55122 1.4375 8 1.4375V2.5625ZM10.1042 8C10.1042 9.59699 9.81535 11.0157 9.3716 12.0142C9.14941 12.5141 8.8994 12.8839 8.65021 13.121C8.40391 13.3554 8.18516 13.4375 8 13.4375V14.5625C8.55122 14.5625 9.03399 14.3088 9.42577 13.936C9.81464 13.5659 10.1393 13.057 10.3996 12.4711C10.921 11.298 11.2292 9.71672 11.2292 8H10.1042Z"
        fill="#928E9E"
      />
    </svg>
  );
};
