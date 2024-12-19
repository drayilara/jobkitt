import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const References = ({
  config = {
    headlineText: "text-[#8A8A8A]",
    paragraphText: "text-jkitt-dark-200",
    border: "border-[#928e9e]",
    headlineBorderBottom: "border-jkitt-dark-500",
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
      {renderIfNotEmpty(
        references[0]?.name,
        <h2
          className={` font-bold  text-jkitt-dark-500 mb-2 tracking-wider inline-block ${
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
            <p>{ref.name}</p>
            <p>{ref.title}</p>
            <p>{ref.company}</p>
            <p>{ref.email}</p>
            <p>{ref.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default References;
