import React from "react";

const ProjectsSection = () => {
  const projects = [
    {
      title: "MINDGATE",
      tools: "Figma, Notion, Miro",
      url: "https://dsfxcvbnmasdfghj",
      description:
        "Developed the company’s brand identity and created design assets for social media and print materials. Leading a team of product and graphic designers to ensure successful delivery of digital products and social media content.",
      year: "2018 - 2019",
    },
    {
      title: "MINDGATE",
      tools: "Figma, Notion, Miro",
      url: "https://dsfxcvbnmasdfghj",
      description:
        "Developed the company’s brand identity and created design assets for social media and print materials. Leading a team of product and graphic designers to ensure successful delivery of digital products and social media content.",
      year: "2018 - 2019",
    },
  ];

  return (
    <div className="">
      <h2 className="text-[16px] font-[600] text-jkitt-dark-500 mb-[16px]">
        PROJECTS
      </h2>
      {projects.map((project, index) => (
        <div key={index} className="mb-8 last:mb-0">
          <div className="flex justify-between items-start mb-[12px]">
            <h3 className="font-[600] text-[14px] text-jkitt-dark-500">
              {project.title}
            </h3>
            <p className="text-[#8A8A8A] text-[12px] font-[500]">
              {project.year}
            </p>
          </div>
          <div className="flex items-start gap-[12px] font-[500] text-[12px] mb-[4px]">
            <span className=" text-[#8A8A8A]">Tools Used:</span>{" "}
            <span className="text-jkitt-dark-400">
              {project.tools}
            </span>
          </div>
          <div className="flex items-start gap-[12px] font-[500] text-[12px] mb-[4px]">
            <span className=" text-[#8A8A8A]">URL:</span>{" "}
            <a
              href={project.url}
              className="text-jkitt-dark-400"
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.url}
            </a>
          </div>
          <p className="text-[12px] font-[400] mt-[12px] text-[#8A8A8A]">
            {project.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ProjectsSection;
