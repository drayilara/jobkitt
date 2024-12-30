import SectionBadge from "@/app/components/resume-builder/studio/SectionBadge";
import { motion } from "framer-motion";
const FormPaneWrapper = ({ children, showTemplates }) => {
  return (
    <motion.div
      initial={{ x: showTemplates ? "0%" : "-100%" }}
      animate={{ x: showTemplates ? "-100%" : "0%" }}
      exit={{ x: showTemplates ? "0%" : "-100%" }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="flex flex-col px-[32px] py-[24px] bg-jkitt-neutral-50 rounded-2xl max-h-full h-full overflow-y-auto shadow-md sidebar_scrollbar min-w-[330px]"
    >
      <div className="mb-[24px] p-0 mt-0">
        <SectionBadge label="Editing" icon={EditIcon} />
      </div>
      {children}
    </motion.div>
  );
};

export default FormPaneWrapper;

const EditIcon = () => {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3.16602 11.1667V13.8333L5.83268 13.8333L13.0784 6.58755C13.3424 6.32354 13.4745 6.19151 13.5239 6.03929C13.5674 5.9054 13.5674 5.76122 13.5239 5.62732C13.4745 5.4751 13.3424 5.34307 13.0784 5.07906L11.9202 3.92088L11.9198 3.92043C11.6561 3.65672 11.5242 3.52484 11.3721 3.47541C11.2382 3.4319 11.0939 3.4319 10.96 3.47541C10.8078 3.52487 10.6758 3.65687 10.4118 3.92088L3.16602 11.1667Z"
        stroke="#11092D"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
