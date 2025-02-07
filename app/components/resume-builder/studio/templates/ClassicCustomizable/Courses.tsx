import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
  renderText,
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
    <div className={`section  ${config.background} mt-6 relative`}>
      <SectionHeader title="COURSES" config={config} />

      <div className="grid grid-cols-2 justify-between gap-4">
        {courses.map((course, index) => (
          <div
            key={`${course.courseName}-${index}`}
            className={`${config.paragraphText}  font-[400] col-span-1  flex flex-col gap-1 relative`}
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            }}
          >
            {index === 0 && (
              <MoveButton
                index={index}
                config={config.paragraphText}
                setValue={setValue}
                fieldArrayName="courses"
                fieldArray={courses}
                direction="down"
                additionalStyles="right-[44px]"
              />
            )}
            {index > 0 && (
              <MoveButton
                index={index}
                config={config.paragraphText}
                setValue={setValue}
                fieldArrayName="courses"
                fieldArray={courses}
                direction="up"
              />
            )}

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
