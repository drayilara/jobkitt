import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const ReferenceSection = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const references = getValues("references");
  return (
    <div className="border-r border-jkitt-dark-50">
      {renderIfNotEmpty(
        references[0]?.name,
        <h2 className="text-[16px] font-[600] text-jkitt-dark-500 mb-[16px]">
          REFERENCE
        </h2>
      )}
      {references.map((ref, index) => (
        <div
          key={index}
          className="mb-[24px] text-[12px] font-[400] text-[#8A8A8A] last:mb-0"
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
