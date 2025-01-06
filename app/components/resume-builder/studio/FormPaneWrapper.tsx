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
      {children}
    </motion.div>
  );
};

export default FormPaneWrapper;