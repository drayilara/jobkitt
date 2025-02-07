import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  MoveButton,
  renderHeading,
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
    <div className={`section ${config.background} mt-8 relative`}>
      <SectionHeader title="COURSES" config={config} />
      <div className="flex flex-col gap-y-4">
        {courses.map((course, index) => (
          <div
            key={`${course.courseName}-${index}`}
            className={`${config.textColor} font-[400]   flex flex-col gap-1 relative`}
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
            <div className="flex justify-between">
              <p
                className={` font-semibold`}
                style={{
                  fontSize: calculateFontSize(
                    toolbarProps.fontSize,
                    "bodyText"
                  ),
                }}
              >
                {renderText(course.instituition, "")}
              </p>
              <p className="italic">{renderText(course.completionDate, "")}</p>
            </div>
            <p className="font-[500]">{renderText(course.courseName, "")}</p>
            <a
              href={course.certificateURL || "#"}
              className={`${config.textColor} italic`}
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
