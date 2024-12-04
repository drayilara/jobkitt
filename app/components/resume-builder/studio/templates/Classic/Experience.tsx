const WorkExperience = () => {
  const experiences = [
    {
      company: "Slack",
      role: "Lead Designer",
      location: "Ontario, Canada",
      year: "2018 - 2019",
      responsibilities: [
        "Developed the company’s brand identity and created design assets for social media and print materials.",
        "Leading a team of product and graphic designers to ensure successful delivery of digital products and social media content.",
      ],
    },
    {
      company: "Spotify",
      role: "Sr. Product Designer",
      location: "Texas, USA",
      year: "2018 - 2019",
      responsibilities: [
        "Developed the company’s brand identity and created design assets for social media and print materials.",
        "Leading a team of product and graphic designers to ensure successful delivery of digital products and social media content.",
      ],
    },
  ];

  return (
    <div className="">
      <h2 className="text-[16px] font-[600] text-jkitt-dark-500 mb-[16px]">
        WORK EXPERIENCE
      </h2>
      {experiences.map((exp, index) => (
        <div key={index} className="mb-[24px] last:mb-0">
          <div className="flex justify-between items-start mb-[12px]">
            <div>
              <p className="text-jkitt-dark-500 text-[14px] font-[600]">
                {exp.company}
              </p>
              <p className="text-jkitt-dark-300 text-[12px] font-[500]">
                {exp.role}
              </p>
              <p className="text-[#8A8A8A] text-[12px] font-[500]">
                {exp.location}
              </p>
            </div>
            <p className="text-[#8A8A8A] text-[12px] font-[500]">{exp.year}</p>
          </div>
          <ul className="list-disc list-inside text-[#8A8A8A] text-[12px] font-[400] mt-[12px]">
            {exp.responsibilities.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default WorkExperience;
