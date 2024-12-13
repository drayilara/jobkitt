import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const Courses = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const courses = getValues("courses");
  return (
    <div className="section  font-['Palatino']">
      {renderIfNotEmpty(
        courses[0]?.courseName,
        <h2 className="text-base font-bold leading-normal text-jkitt-dark-500 mb-2 tracking-wider w-[72px] h-6 border-b-2 border-jkitt-dark-500 fex items-start">
          COURSE
        </h2>
      )}

      <div className="grid grid-cols-2 justify-between gap-y-4">
        {courses.map((course, index) => (
          <div
            key={`${course.courseName}-${index}`}
            className=" text-[#8A8A8A] text-[12px] font-[400] col-span-1 leading-[18px] flex flex-col gap-1"
          >
            <p>{course.instituition}</p>
            <p>{course.courseName}</p>
            <p>{course.completionDate}</p>
            <a
              href={course.certificateURL}
              className="text-[#8A8A8A]"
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
