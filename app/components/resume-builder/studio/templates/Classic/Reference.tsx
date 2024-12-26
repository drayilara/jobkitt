import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderHeading, renderText } from "../ModularFunc";

const ReferenceSection = () => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const references = getValues("references");
  return (
    <div className="border-r border-jkitt-dark-50">
      {renderHeading(
        references[0],
        <h2
          className=" font-[600] text-jkitt-dark-500 mb-[16px]"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          REFERENCE
        </h2>
      )}
      {references.map((ref, index) => (
        <div
          key={index}
          className="mb-[24px] font-[400] text-[#8A8A8A] last:mb-0"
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
  );
};

export default ReferenceSection;
