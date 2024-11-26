const TemplatePaneWrapper = ({ children }) => {
  return (
    <div className="flex flex-col p-[24px]  bg-jkitt-neutral-50 rounded-2xl overflow-scroll shadow-md">
      {children}
    </div>
  );
};

export default TemplatePaneWrapper;
