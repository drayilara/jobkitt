"use client";

const FormPreviewAndTemplateWrapper = ({ children }) => {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-[17px] pt-[12px] h-screen overflow-hidden`}
      style={{ minWidth: "0" }}
    >
      {children}
    </div>
  );
};

export default FormPreviewAndTemplateWrapper;
