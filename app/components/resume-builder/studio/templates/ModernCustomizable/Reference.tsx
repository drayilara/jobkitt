import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const References = ({ config }) => {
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
          className={` font-bold  ${config.heading} mb-2 tracking-wider `}
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          REFERENCE
        </h2>
      )}
      <div className="flex flex-col gap-y-4">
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
