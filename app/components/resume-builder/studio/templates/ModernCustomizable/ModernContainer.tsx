const ModernContainer = ({ children, rectBg = "bg-[#171619]" }) => {
  return (
    <div
      className={`gap-y-[32px] flex flex-col w-[736px] min-h-screen p-12  bg-jkitt-neutral-50 rounded-[6px] mt-[50px] overlow-scroll relative`}
    >
      <div
        className={`w-[120px] h-4 ${rectBg} absolute top-0 left-0 rounded-tl-[6px]`}
      />
      <div
        className={`w-[120px] h-4 ${rectBg} absolute bottom-0 right-0 rounded-br-[6px]`}
      />
      {children}
    </div>
  );
};

export default ModernContainer;
