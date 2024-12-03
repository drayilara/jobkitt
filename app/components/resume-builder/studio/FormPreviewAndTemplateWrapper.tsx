"use client"

const FormPreviewAndTemplateWrapper = ({ children, showTemplates }) => {

  const templateToggleStyles = showTemplates ? "md:grid-cols-[1fr_2fr_1fr]" : "md:grid-cols-[1fr_2fr]"
  return (
    <div className={`grid grid-cols-1 ${templateToggleStyles} gap-[17px] py-[12px] h-[92%]`}>
      {children}
    </div>
  );
};

export default FormPreviewAndTemplateWrapper;
