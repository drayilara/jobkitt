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
          className={`font-bold  mb-[8px]  tracking-[2.56px]  uppercase ${
            config.darkHeading === "" ? config.heading : config.darkHeading
          }`}
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "heading"),
          }}
        >
          {`${personalInfo.firstName} ${personalInfo.lastName}`}
        </h1>
        {renderIfNotEmpty(
          personalInfo.jobTitle,
          <div
            className={`h-[29px] p-2 inline-flex justify-center items-center ${config.headlineBg}`}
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
        className={` justify-start items-center gap-3 flex  font-normal  flex-wrap ${config.paragraphText}`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "contactValue"),
        }}
      >
        {renderIfNotEmpty(
          contactInformation?.address?.city,
          <div className={`flex gap-1.5 items-center`}>
            <HomeIcon
              outerFill={config.outerFill}
              innerFill={config.innerFill}
            />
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
          <div className={`flex gap-1.5 items-center`}>
            <PhoneIcon
              outerFill={config.outerFill}
              innerFill={config.innerFill}
            />
            <span>{contactInformation.phone}</span>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.email,
          <div className={`flex gap-1.5 items-center`}>
            <MailIcon
              outerFill={config.outerFill}
              innerFill={config.innerFill}
            />
            <span>{contactInformation.email}</span>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.linkedIn,
          <div className={`flex gap-1.5 items-center`}>
            <LinkedinIcon
              outerFill={config.outerFill}
              innerFill={config.innerFill}
            />
            <span>{contactInformation.linkedIn}</span>
          </div>
        )}
        {renderIfNotEmpty(
          contactInformation?.website,
          <div className={`flex gap-1.5 items-center`}>
            <WebIcon
              outerFill={config.outerFill}
              innerFill={config.innerFill}
            />
            <span>{contactInformation.website} </span>
          </div>
        )}
        {contactInformation.otherLinks.length > 0 && (
          <div className={`flex gap-1.5 items-center`}>
            <WebIcon
              outerFill={config.outerFill}
              innerFill={config.innerFill}
            />
            <span>{contactInformation.otherLinks}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hero;

const HomeIcon = ({ outerFill, innerFill }) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="16" height="16" rx="8" fill={outerFill} />
      <path
        d="M11.6917 6.48727L8.8042 4.17894C8.35836 3.82061 7.63753 3.82061 7.19586 4.17477L4.30836 6.48727C3.98336 6.74561 3.77503 7.29144 3.84586 7.69977L4.40003 11.0164C4.50003 11.6081 5.0667 12.0873 5.6667 12.0873H10.3334C10.9292 12.0873 11.5 11.6039 11.6 11.0164L12.1542 7.69977C12.2209 7.29144 12.0125 6.74561 11.6917 6.48727ZM8.00003 9.45811C7.42503 9.45811 6.95836 8.99144 6.95836 8.41644C6.95836 7.84144 7.42503 7.37477 8.00003 7.37477C8.57503 7.37477 9.0417 7.84144 9.0417 8.41644C9.0417 8.99144 8.57503 9.45811 8.00003 9.45811Z"
        fill={innerFill}
      />
    </svg>
  );
};

const PhoneIcon = ({ outerFill, innerFill }) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="16" height="16" rx="8" fill={outerFill} />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M7.80522 8.19667C9.46734 9.85832 9.8444 7.93597 10.9027 8.99351C11.9229 10.0135 12.5093 10.2178 11.2167 11.5101C11.0548 11.6403 10.026 13.2058 6.41058 9.59136C2.79471 5.9765 4.35932 4.94669 4.48948 4.78482C5.78527 3.48894 5.9861 4.07875 7.00636 5.09872C8.06464 6.15671 6.1431 6.53501 7.80522 8.19667Z"
        fill={innerFill}
      />
    </svg>
  );
};

const MailIcon = ({ outerFill, innerFill }) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="16" height="16" rx="8" fill={outerFill} />
      <path
        d="M9.75 4.4585H5.58333C4.33333 4.4585 3.5 5.0835 3.5 6.54183V9.4585C3.5 10.9168 4.33333 11.5418 5.58333 11.5418H9.75C11 11.5418 11.8333 10.9168 11.8333 9.4585V6.54183C11.8333 5.0835 11 4.4585 9.75 4.4585ZM9.94583 6.996L8.64167 8.03766C8.36667 8.2585 8.01667 8.36683 7.66667 8.36683C7.31667 8.36683 6.9625 8.2585 6.69167 8.03766L5.3875 6.996C5.25417 6.88766 5.23333 6.68766 5.3375 6.55433C5.44583 6.421 5.64167 6.396 5.775 6.50433L7.07917 7.546C7.39583 7.80016 7.93333 7.80016 8.25 7.546L9.55417 6.50433C9.6875 6.396 9.8875 6.41683 9.99167 6.55433C10.1 6.68766 10.0792 6.88766 9.94583 6.996Z"
        fill={innerFill}
      />
    </svg>
  );
};

const LinkedinIcon = ({ outerFill, innerFill }) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="16" height="16" rx="8" fill={outerFill} />
      <g clip-path="url(#clip0_3053_3883)">
        <path
          d="M11.4094 4H4.59056C4.43393 4 4.28372 4.06222 4.17297 4.17297C4.06222 4.28372 4 4.43393 4 4.59056V11.4094C4 11.5661 4.06222 11.7163 4.17297 11.827C4.28372 11.9378 4.43393 12 4.59056 12H11.4094C11.5661 12 11.7163 11.9378 11.827 11.827C11.9378 11.7163 12 11.5661 12 11.4094V4.59056C12 4.43393 11.9378 4.28372 11.827 4.17297C11.7163 4.06222 11.5661 4 11.4094 4ZM6.38444 10.815H5.18167V6.99444H6.38444V10.815ZM5.78222 6.465C5.64579 6.46423 5.51264 6.42307 5.39958 6.3467C5.28652 6.27033 5.19861 6.16218 5.14696 6.0359C5.0953 5.90962 5.08222 5.77086 5.10934 5.63715C5.13647 5.50344 5.2026 5.38076 5.29939 5.28459C5.39617 5.18843 5.51927 5.12309 5.65316 5.09682C5.78704 5.07055 5.9257 5.08453 6.05165 5.137C6.1776 5.18946 6.28518 5.27806 6.36082 5.3916C6.43646 5.50515 6.47677 5.63856 6.47667 5.775C6.47795 5.86634 6.46084 5.95701 6.42634 6.0416C6.39184 6.12619 6.34066 6.20297 6.27586 6.26736C6.21105 6.33174 6.13395 6.38243 6.04914 6.41638C5.96433 6.45034 5.87356 6.46687 5.78222 6.465ZM10.8178 10.8183H9.61556V8.73111C9.61556 8.11556 9.35389 7.92556 9.01611 7.92556C8.65945 7.92556 8.30944 8.19444 8.30944 8.74667V10.8183H7.10667V6.99722H8.26333V7.52667H8.27889C8.395 7.29167 8.80167 6.89 9.42222 6.89C10.0933 6.89 10.8183 7.28833 10.8183 8.455L10.8178 10.8183Z"
          fill={innerFill}
        />
      </g>
      <defs>
        <clipPath id="clip0_3053_3883">
          <rect
            width="8"
            height="8"
            fill={innerFill}
            transform="translate(4 4)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

const WebIcon = ({ outerFill, innerFill }) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="16" height="16" rx="8" fill={outerFill} />
      <g clip-path="url(#clip0_3053_3888)">
        <path
          d="M4.25 8.5625H11.75V7.4375H4.25V8.5625ZM8 11.1875C6.23959 11.1875 4.8125 9.76041 4.8125 8H3.6875C3.6875 10.3817 5.61827 12.3125 8 12.3125V11.1875ZM4.8125 8C4.8125 6.23959 6.23959 4.8125 8 4.8125V3.6875C5.61827 3.6875 3.6875 5.61827 3.6875 8H4.8125ZM8 4.8125C9.76041 4.8125 11.1875 6.23959 11.1875 8H12.3125C12.3125 5.61827 10.3817 3.6875 8 3.6875V4.8125ZM11.1875 8C11.1875 9.76041 9.76041 11.1875 8 11.1875V12.3125C10.3817 12.3125 12.3125 10.3817 12.3125 8H11.1875ZM8 11.1875C7.95291 11.1875 7.8657 11.1684 7.73904 11.0478C7.60948 10.9245 7.46722 10.7195 7.33551 10.4232C7.07272 9.83193 6.89583 8.97567 6.89583 8H5.77083C5.77083 9.0954 5.96704 10.1141 6.30747 10.8801C6.47737 11.2624 6.69424 11.6066 6.96348 11.8628C7.23562 12.1218 7.58685 12.3125 8 12.3125V11.1875ZM6.89583 8C6.89583 7.02433 7.07272 6.16807 7.33551 5.5768C7.46722 5.28046 7.60948 5.07546 7.73904 4.95217C7.8657 4.83163 7.95291 4.8125 8 4.8125V3.6875C7.58685 3.6875 7.23562 3.87824 6.96348 4.13722C6.69424 4.39345 6.47737 4.73763 6.30747 5.1199C5.96704 5.88586 5.77083 6.9046 5.77083 8H6.89583ZM8 4.8125C8.04709 4.8125 8.13431 4.83163 8.26096 4.95217C8.39052 5.07546 8.53278 5.28046 8.66449 5.5768C8.92728 6.16807 9.10417 7.02433 9.10417 8H10.2292C10.2292 6.9046 10.033 5.88586 9.69253 5.1199C9.52263 4.73763 9.30576 4.39345 9.03652 4.13722C8.76439 3.87824 8.41315 3.6875 8 3.6875V4.8125ZM9.10417 8C9.10417 8.97567 8.92728 9.83193 8.66449 10.4232C8.53278 10.7195 8.39052 10.9245 8.26096 11.0478C8.13431 11.1684 8.04709 11.1875 8 11.1875V12.3125C8.41315 12.3125 8.76439 12.1218 9.03652 11.8628C9.30576 11.6066 9.52263 11.2624 9.69253 10.8801C10.033 10.1141 10.2292 9.0954 10.2292 8H9.10417Z"
          fill={innerFill}
        />
      </g>
      <defs>
        <clipPath id="clip0_3053_3888">
          <rect
            width="10"
            height="10"
            fill={innerFill}
            transform="translate(3 3)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};
