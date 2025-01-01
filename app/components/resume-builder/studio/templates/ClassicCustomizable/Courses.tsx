import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  renderHeading,
  renderIfNotEmpty,
  renderText,
} from "../ModularFunc";

const Courses = ({
  config = {
    headlineText: "text-[#8A8A8A]",
    paragraphText: "text-[#928e9e]",
    border: "border-[#928e9e]",
    headlineBorderBottom: "border-[#11092d]",
    wavy: false,
    squareBg: "bg-[#ebeef2]",
  },
}) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const courses = getValues("courses");
  return (
    <div className="section">
      {renderHeading(
        courses[0],
        <h2
          className={` font-bold  text-[#11092d] mb-2 tracking-wider inline-block ${
            config.wavy
              ? "relative border-wavy"
              : `leading-[1.4] border-b-2 ${config.headlineBorderBottom}`
          }`}
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          COURSE
        </h2>
      )}

      <div className="grid grid-cols-2 justify-between gap-y-4">
        {courses.map((course, index) => (
          <div
            key={`${course.courseName}-${index}`}
            className={`${config.paragraphText}  font-[400] col-span-1  flex flex-col gap-1`}
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            }}
          >
            <p>{renderText(course.instituition, "")}</p>
            <p>{renderText(course.courseName, "")}</p>
            <p>{renderText(course.completionDate, "")}</p>
            <a
              href={course.certificateURL || "#"}
              className={`${config.paragraphText}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {renderText(course.certificateURL, "")}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
