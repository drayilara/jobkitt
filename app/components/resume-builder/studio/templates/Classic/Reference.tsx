import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const ReferenceSection = () => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const references = getValues("references");
  return (
    <div className="border-r border-jkitt-dark-50">
      {renderIfNotEmpty(
        references[0]?.name,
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
          <p>{ref.name}</p>
          <p>{ref.title}</p>
          <p>{ref.company}</p>
          <p>{ref.email}</p>
          <p>{ref.phone}</p>
        </div>
      ))}
    </div>
  );
};

export default ReferenceSection;
