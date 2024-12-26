import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderHeading, renderText } from "../ModularFunc";

const Courses = ({ config }) => {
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
          className={` font-bold  ${config.heading} mb-2 tracking-wider `}
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          COURSE
        </h2>
      )}

      <div className="flex flex-col gap-y-4">
        {courses.map((course, index) => (
          <div
            key={`${course.courseName}-${index}`}
            className={`${config.paragraphText}  font-[400]   flex flex-col gap-1`}
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            }}
          >
            <div className="flex justify-between">
              <p>{renderText(course.instituition, "")}</p>
              <p>{renderText(course.completionDate, "")}</p>
            </div>
            <p>{renderText(course.courseName, "")}</p>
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
