import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderHeading, renderText } from "../ModularFunc";
import SectionHeader from "./SectionHeader";

const References = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const references = getValues("references");
  return renderHeading(
    references[0],
    <div className={`section  ${config.background} mt-6 relative`}>
      <SectionHeader title="REFERENCES" config={config} />
      <div className="grid grid-cols-2 justify-between gap-4">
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
