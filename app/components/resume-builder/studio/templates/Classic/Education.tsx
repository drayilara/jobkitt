const EducationalSummary = () => {
  const educationData = [
    {
      period: "2014 - 2019",
      degree: "Bsc. Computer Science",
      institution: "Nile University",
      grade: "Second Class Upper",
      achievements: [
        "Best student CPI 451",
        "Best Project",
        "Departmental BGS",
      ],
    },
    {
      period: "2019 - 2021",
      degree: "Msc. Computer Science",
      institution: "Covenant University",
      grade: "Distinctions",
      achievements: ["Best student CPI 752", "Best Thesis"],
    },
  ];

  return (
    <div className="border-r border-jkitt-dark-50 space-y-[12px]">
      <h2 className="text-[16px] font-[600] text-jkitt-dark-500">
        EDUCATIONAL SUMMARY
      </h2>

      {educationData.map((edu, index) => (
        <div key={index} className="text-[#8A8A8A] text-[12px] font-[400]">
          <div className="space-y-[4px]">
            <p>{edu.period}</p>
            <p>{edu.degree}</p>
            <p>{edu.institution}</p>
            <p>{edu.grade}</p>
          </div>

          <p className="text-[12px] font-[500] mt-[16px]">Achievements</p>
          <ul className="list-disc list-inside text-[#8A8A8A] text-[12px] font-[400] space-y-[8px]">
            {edu.achievements.map((achievement, idx) => (
              <li key={idx}>{achievement}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default EducationalSummary;
