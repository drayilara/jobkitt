import { DownArrow } from "./FormIcons";

const FieldsWrapper = ({ field, expand, accordions, onClick }) => {
  return (
    <section className="w-full">
      <div className="flex justify-between">
        <h3 className="text-sm text-jkitt-dark-500 font-medium mb-4">
          {field}
        </h3>
        <span className="cursor-pointer" onClick={onClick}>
          <DownArrow
            className={`transform transition-transform duration-300 ${
              expand ? "rotate-180" : ""
            }`}
          />
        </span>
      </div>
      <section className={expand ? "flex w-full" : "hidden w-full"}>
        {accordions}
      </section>
    </section>
  );
};

export default FieldsWrapper;
