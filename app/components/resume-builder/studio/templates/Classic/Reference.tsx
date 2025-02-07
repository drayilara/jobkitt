import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  MoveButton,
  renderHeading,
  renderText,
} from "../ModularFunc";

const ReferenceSection = () => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();
  const references = getValues("references");
  return (
    <div className=" space-y-[12px]">
      {renderHeading(
        references[0],
        <h2
          className=" font-[600] text-[#11092d] mb-[16px]"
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
          className="mb-[24px] font-[400] text-[#8A8A8A] last:mb-0 relative"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
          }}
        >
            {index > 0 && (
            <MoveButton
              index={index}
              config={"text-[#8A8A8A]"}
              setValue={setValue}
              fieldArrayName="references"
              fieldArray={references}
              direction="up"
              additionalUpStyles="left-[-23px]"
            />
          )}
          {index === 0 && (
            <MoveButton
              index={index}
              config={"text-[#8A8A8A]"}
              setValue={setValue}
              fieldArrayName="references"
              fieldArray={references}
              direction="down"
              
            />
          )}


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
