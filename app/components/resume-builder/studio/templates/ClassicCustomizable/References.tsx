import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderHeading, renderText } from "../ModularFunc";

const References = ({
  config = {
    headlineText: "text-[#8A8A8A]",
    paragraphText: "text-[#928e9e]",
    border: "border-[#928e9e]",
    headlineBorderBottom: "border-[#11092d]",
    wavy: false,
    squareBg: "bg-[#ebeef2]",
  },
}) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const references = getValues("references");
  return (
    <div className="section  ">
      {renderHeading(
        references[0],
        <h2
          className={` font-bold  text-[#11092d] mb-2 tracking-wider inline-block ${
            config.wavy
              ? "relative border-wavy"
              : `leading-[1.4] border-b-2 ${config.headlineBorderBottom}`
          }`}
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          REFERENCE
        </h2>
      )}
      <div className="grid grid-cols-2 justify-between gap-y-4">
        {references.map((ref, index) => (
          <div
            key={index}
            className={` font-[400] ${config.paragraphText} flex flex-col gap-1`}
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            }}
          >
            <p>{renderText(ref.name, "")}</p>
            <p>{renderText(ref.title, "")}</p>
            <p>{renderText(ref.company, "")}</p>
            <p>{renderText(ref.email, "")}</p>
            <p>{renderText(ref.phone, "")}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default References;
