const LandingPageButton = ({
  colorScheme,
  onClick = () => {},
  px = "16px", 
  py = "12px",
  children
}) => {
  const getStyles = (scheme: string) => {
    switch (scheme) {
      case "primary":
        return {
          bg: "bg-gradient-to-b from-[#6B41F6] to-[#8967F8]",
          text: "text-jkitt-neutral-50 text-[18px] font-[600]",
        };
      case "secondary":
        return {
          bg: "bg-white",
          text: "text-[#6B41F6]",
          border: "border border-[#6B41F6]",
        };
      default:
        return {};
    }
  };

  const styles = getStyles(colorScheme);

  return (
    <button
      className={`rounded-[12px] flex items-center justify-center w-full ${
        styles.bg
      } ${styles.text} ${styles.border || ""} transition-all duration-300`}
      style={{
        padding: `${py} ${px}`,
      }}
      onClick={onClick}
      type="button" // Default type
    >
        {children}
    </button>
  );
};

export default LandingPageButton;
