import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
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
    <div
      className={`section border-b ${config.dividerColor} ${config.background} mt-8 pb-4 relative`}
    >
      <SectionHeader title="REFERENCES" config={config} />
      <div className="flex flex-col gap-y-4">
        {references.map((ref, index) => (
          <div
            key={index}
            className={`flex flex-col gap-1 ${config.textColor} relative`}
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
                className="font-semibold"
                style={{
                  fontSize: calculateFontSize(
                    toolbarProps.fontSize,
                    "bodyText"
                  ),
                }}
              >
                {ref.name}
              </h3>
            )}
            {renderIfNotEmpty(ref.title, <p>{ref.title}</p>)}
            {renderIfNotEmpty(ref.company, <p>{ref.company}</p>)}
            {renderIfNotEmpty(ref.email, <p>{ref.email}</p>)}
            {renderIfNotEmpty(ref.phone, <p>{ref.phone}</p>)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default References;
