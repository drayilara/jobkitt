import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
  renderText,
} from "../ModularFunc";
import SectionHeader from "./SectionHeader";

const References = ({ config }) => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();
  const references = getValues("references");
  return renderHeading(
    references[0],
    <div className={`section ${config.background} mt-8 relative`}>
      {renderHeading(
        references[0],
        <SectionHeader title="REFERENCE" config={config} />
      )}
      <div className="flex flex-col gap-y-4">
        {references.map((ref, index) => (
          <div
            key={index}
            className={` font-[400] ${config.textColor} flex flex-col gap-1 relative`}
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            }}
          >
            <MoveButton
              index={index}
              config={config.textColor}
              setValue={setValue}
              fieldArrayName="references"
              fieldArray={references}
              direction="up"
            />
            <MoveButton
              index={index}
              config={config.textColor}
              setValue={setValue}
              fieldArrayName="references"
              fieldArray={references}
              direction="down"
            />
            {renderIfNotEmpty(
              ref.name || ref.title,
              <h3
                className={`${config.textColor} font-semibold`}
                style={{
                  fontSize: calculateFontSize(
                    toolbarProps.fontSize,
                    "bodyText"
                  ),
                }}
              >
                {ref.name} {ref.name && ref.title? "|":""} {ref.title}
              </h3>
            )}
            <p className="font-[500]">{renderText(ref.company, "")}</p>
            <p>{renderText(ref.email, "")}</p>
            <p>{renderText(ref.phone, "")}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default References;
