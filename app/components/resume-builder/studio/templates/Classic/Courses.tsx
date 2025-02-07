import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  MoveButton,
  renderHeading,
  renderText,
} from "../ModularFunc";

const CourseSection = () => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();
  const courses = getValues("courses");
  return (
    <div className="space-y-[12px]">
      {renderHeading(
        courses[0],
        <h2
          className=" font-[600] text-[#11092d] mb-[16px]"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          COURSE
        </h2>
      )}

      {courses.map((course, index) => (
        <div
          key={index}
          className="mb-[4px] text-[#8A8A8A] font-[400] last:mb-0 relative"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
          }}
        >
          <MoveButton
            index={index}
            config={"text-[#8A8A8A]"}
            setValue={setValue}
            fieldArrayName="courses"
            fieldArray={courses}
            direction="up"
            additionalUpStyles="left-[-23.7px]"
          />
          <MoveButton
            index={index}
            config={"text-[#8A8A8A]"}
            setValue={setValue}
            fieldArrayName="courses"
            fieldArray={courses}
            direction="down"
          />
          <p>{renderText(course.instituition, "")}</p>
          <p>{renderText(course.courseName, "")}</p>
          <p>{renderText(course.completionDate, "")}</p>
          <a
            href={course.certificateURL || "#"}
            className="text-blue-600 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {renderText(course.certificateURL, "")}
          </a>
        </div>
      ))}
    </div>
  );
};

export default CourseSection;
