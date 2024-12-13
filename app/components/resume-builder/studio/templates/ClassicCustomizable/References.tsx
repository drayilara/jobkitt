import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const References = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const references = getValues("references");
  return (
    <div className="section  font-['Palatino']">
      {renderIfNotEmpty(
        references[0]?.name,
        <h2 className="text-base font-bold leading-normal text-jkitt-dark-500 mb-4 tracking-wider w-[107px] h-6 border-b-2 border-jkitt-dark-500 fex items-start">
          REFERENCE
        </h2>
      )}
      <div className="grid grid-cols-2 justify-between gap-y-4">
        {references.map((ref, index) => (
          <div
            key={index}
            className="text-[12px] font-[400] text-[#8A8A8A] flex flex-col gap-1"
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
