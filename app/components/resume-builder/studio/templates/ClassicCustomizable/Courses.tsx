import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  renderHeading,
  renderIfNotEmpty,
  renderText,
} from "../ModularFunc";
import SectionHeader from "./SectionHeader";

const Courses = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const courses = getValues("courses");
  return renderHeading(
    courses[0],
    <div className={`section  ${config.background} mt-6 relative`}>
      <SectionHeader title="COURSES" config={config} />

      <div className="grid grid-cols-2 justify-between gap-4">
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
