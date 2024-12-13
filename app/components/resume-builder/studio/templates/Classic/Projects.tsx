import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import React from "react";
import { renderIfNotEmpty } from "../ModularFunc";

const ProjectsSection = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const projects = getValues("projects");

  return (
    <div className="">
      {renderIfNotEmpty(
        projects[0]?.title,
        <h2 className="text-[16px] font-[600] text-jkitt-dark-500 mb-[16px]">
          PROJECTS
        </h2>
      )}

      {projects.map((project, index) => (
        <div key={index} className="mb-8 last:mb-0">
          <div className="flex justify-between items-start mb-[12px]">
            <h3 className="font-[600] text-[14px] text-jkitt-dark-500">
              {project.title}
            </h3>
            {renderIfNotEmpty(
              projects[index]?.startDate,
              <p className="text-[#8A8A8A] text-[12px] font-[500]">
                {`${project.startDate} - ${project.endDate}`}
              </p>
            )}
          </div>
          {renderIfNotEmpty(
            projects[index]?.tools,
            <div className="flex items-start gap-[12px] font-[500] text-[12px] mb-[4px]">
              <span className=" text-[#8A8A8A]">Tools Used:</span>{" "}
              <span className="text-jkitt-dark-400">{project.tools}</span>
            </div>
          )}
          {renderIfNotEmpty(
            projects[index]?.url,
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
          )}

          {renderIfNotEmpty(
            projects[index]?.description?.html,
            <p className="text-[12px] font-[500] mt-[12px] text-[#8A8A8A]">
              Description :
            </p>
          )}
          {renderIfNotEmpty(
            projects[index]?.description?.html,
            <p
              className="text-[12px] font-[400]  text-[#8A8A8A] ql-editor"
              dangerouslySetInnerHTML={{ __html: project?.description?.html }}
              style={{ padding: 0 }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default ProjectsSection;
