import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";
import SectionHeader from "./SectionHeader";

const Courses = ({ config }) => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();

  const courses = getValues("courses");

  return renderHeading(
    courses[0],
    <div
      className={`section border-b ${config.dividerColor} ${config.background} mt-8 pb-4 relative`}
    >
      <SectionHeader title="COURSES" config={config} />
      <div className="flex flex-col gap-y-4">
        {courses.map((course, index) => (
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
              fieldArrayName="courses"
              fieldArray={courses}
              direction="up"
            />
            <MoveButton
              index={index}
              config={config.textColor}
              setValue={setValue}
              fieldArrayName="courses"
              fieldArray={courses}
              direction="down"
            />
            <div className="flex justify-between font-semibold">
              {renderIfNotEmpty(
                course.instituition,
                <p
                  style={{
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "bodyText"
                    ),
                  }}
                >
                  {course.instituition}
                </p>
              )}
              {renderIfNotEmpty(
                course.completionDate,
                <p>{course.completionDate}</p>
              )}
            </div>
            {renderIfNotEmpty(course.courseName, <p>{course.courseName}</p>)}
            {renderIfNotEmpty(
              course.certificateURL,
              <a
                href={course.certificateURL || "#"}
                className={`underline font-semibold`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {course.certificateURL}
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
