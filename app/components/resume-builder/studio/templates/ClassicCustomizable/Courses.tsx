import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const Courses = ({
  headlineBorderBottom = "border-jkitt-dark-500",
  paragraphText = "text-[#8A8A8A]",
  wavy = false,
}) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const courses = getValues("courses");
  return (
    <div className="section">
      {renderIfNotEmpty(
        courses[0]?.courseName,
        <h2
          className={` font-bold  text-jkitt-dark-500 mb-2 tracking-wider inline-block ${
            wavy
              ? "relative border-wavy"
              : `leading-[1.4] border-b-2 ${headlineBorderBottom}`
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
            className={`${paragraphText}  font-[400] col-span-1  flex flex-col gap-1`}
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            }}
          >
            <p>{course.instituition}</p>
            <p>{course.courseName}</p>
            <p>{course.completionDate}</p>
            <a
              href={course.certificateURL}
              className={`${paragraphText}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {course.certificateURL}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
