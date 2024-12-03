const Wrapper = ({ children }) => {
  return (
    <div className="flex flex-col gap-y-[20px] items-center justify-center w-[736px] h-[834px] p-12 bg-jkitt-neutral-50 shadow-[8px_8px_12px_rgba(0,0,0,0.1)] rounded-[6px] overflow-scroll">
      {children}
    </div>
  );
};

export default Wrapper;
