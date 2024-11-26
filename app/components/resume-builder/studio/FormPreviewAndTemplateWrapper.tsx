const FormPreviewAndTemplateWrapper = ({ children }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-[17px] py-[12px] h-[90%]"> {/*  try some complex calculation to get this to be full height w/o scroll */}
      {children}
    </div>
  );
};

export default FormPreviewAndTemplateWrapper;
