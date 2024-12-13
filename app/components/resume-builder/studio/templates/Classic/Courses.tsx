import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const CourseSection = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const courses = getValues("courses");
  return (
    <div className="">
      {renderIfNotEmpty(
        courses[0]?.courseName,
        <h2 className="text-[16px] font-[600] text-jkitt-dark-500 mb-[16px]">
          COURSE
        </h2>
      )}

      {courses.map((course, index) => (
        <div
          key={index}
          className="mb-[4px] text-[#8A8A8A] text-[12px] font-[400] last:mb-0"
        >
          <p>{course.instituition}</p>
          <p>{course.courseName}</p>
          <p>{course.completionDate}</p>
          <a
            href={course.certificateURL}
            className="text-blue-600 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {course.certificateURL}
          </a>
        </div>
      ))}
    </div>
  );
};

export default CourseSection;
