const CourseSection = () => {
  const courses = [
    {
      platform: "Udemy",
      title: "Design System",
      year: "2019",
      link: "https://udemycourse/design.com",
    },
  ];

  return (
    <div className="">
      <h2 className="text-[16px] font-[600] text-jkitt-dark-500 mb-[16px]">
        COURSE
      </h2>
      {courses.map((course, index) => (
        <div
          key={index}
          className="mb-[4px] text-[#8A8A8A] text-[12px] font-[400] last:mb-0"
        >
          <p>{course.platform}</p>
          <p>{course.title}</p>
          <p>{course.year}</p>
          <a
            href={course.link}
            className="text-blue-600 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {course.link}
          </a>
        </div>
      ))}
    </div>
  );
};

export default CourseSection;
