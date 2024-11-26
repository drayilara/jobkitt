const PreviewWrapper = ({ children }) => {
  return (
    <>
    {/* tools section here */}
    <div className="flex flex-col p-[64px] bg-jkitt-neutral-200"> {/* this is the preview itself */}
      {children}
    </div>

    {/* pagination section here */}
    </>
  );
};

export default PreviewWrapper;
