import SectionBadge from "@/app/components/resume-builder/studio/SectionBadge";
import { motion } from "framer-motion";

const TemplatePaneWrapper = ({ children, showTemplates }) => {
  return (
    <motion.div
      initial={{ x: showTemplates ? "-100%" : "0%" }}
      animate={{ x: showTemplates ? "0%" : "-100%" }}
      exit={{ x: showTemplates ? "-100%" : "0%" }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="flex flex-col p-[24px] bg-jkitt-neutral-50 rounded-2xl overflow-scroll shadow-md sidebar_scrollbar min-w-[320px]"
    >
      <div className="mb-[24px] p-0 mt-0">
        <SectionBadge label="Templates" icon={TemplatesIcon} />
      </div>
      {children}
    </motion.div>
  );
};

export default TemplatePaneWrapper;

const TemplatesIcon = () => {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9.45421 10.5H3.43421C2.22087 10.5 1.44754 9.19999 2.03421 8.13333L3.58754 5.30666L5.04087 2.65999C5.64754 1.55999 7.23421 1.55999 7.84088 2.65999L9.30087 5.30666L10.0009 6.57999L10.8542 8.13333C11.4409 9.19999 10.6675 10.5 9.45421 10.5Z"
        fill="#11092D"
      />
      <path
        d="M15.6012 11.1667C15.6012 13.56 13.6611 15.5 11.2678 15.5C9.23448 15.5 7.53448 14.1067 7.06115 12.2134C7.01448 12.0134 7.16782 11.8334 7.37448 11.8334H9.88782C10.8145 11.8334 11.6545 11.3534 12.1278 10.56C12.5945 9.76002 12.6145 8.80002 12.1611 7.98669L11.8278 7.37335C11.7011 7.14669 11.8812 6.87335 12.1345 6.92002C14.1078 7.32002 15.6012 9.06669 15.6012 11.1667Z"
        fill="#11092D"
      />
    </svg>
  );
};
