const PreStudioBtn = ({
  onClick,
  disabled = false,
  btnClass,
  isNextBtn = false,
  isIcon = null,
  cta,
  type = "button",
}) => {
  return (
    <button
      onClick={onClick}
      className={`${btnClass} text-sm rounded-xl font-medium px-4 py-2 ${
        isNextBtn
          ? " bg-jkitt-purple-500 text-white "
          : "border border-jkitt-purple-500  text-jkitt-purple-500"
      }`}
      disabled={disabled}
      type={type as "button" | "submit" | "reset"}
    >
      {isIcon}
      {cta}
    </button>
  );
};
export default PreStudioBtn;
