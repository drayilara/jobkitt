
const FormPaneWrapper = ({ children }) => {
  return (
    <div className="flex flex-col px-[32px] py-[24px] gap-6 bg-jkitt-neutral-50 rounded-2xl max-h-full overflow-scroll shadow-md">
      {children}
    </div>
  );
};

export default FormPaneWrapper;
