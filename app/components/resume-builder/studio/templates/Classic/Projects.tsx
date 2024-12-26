import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import React from "react";
import {
  calculateFontSize,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";

const ProjectsSection = () => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const projects = getValues("projects");

  return (
    <div className="">
      {renderHeading(
        projects[0],
        <h2
          className=" font-[600] text-jkitt-dark-500 mb-[16px]"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          PROJECTS
        </h2>
      )}

      {projects.map((project, index) => (
        <div key={index} className="mb-8 last:mb-0">
          <div className="flex justify-between items-start mb-[12px]">
            <h3
              className="font-[600]  text-jkitt-dark-500"
              style={{
                fontSize: calculateFontSize(toolbarProps.fontSize, "bodyText"),
              }}
            >
              {project.projectTitle}
            </h3>
            {renderIfNotEmpty(
              project.startDate || project.endDate,
              <p
                className="text-[#8A8A8A]  font-[500]"
                style={{
                  fontSize: calculateFontSize(
                    toolbarProps.fontSize,
                    "smallText"
                  ),
                }}
              >
                {`${project.startDate} - ${project.endDate}`}
              </p>
            )}
          </div>
          {renderIfNotEmpty(
            projects[index]?.toolsUsed,
            <div
              className="flex items-start gap-[12px] font-[500]  mb-[4px]"
              style={{
                fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
              }}
            >
              <span className=" text-[#8A8A8A]">Tools Used:</span>{" "}
              <span className="text-jkitt-dark-400">{project.toolsUsed}</span>
            </div>
          )}
          {renderIfNotEmpty(
            projects[index]?.url,
            <div
              className="flex items-start gap-[12px] font-[500]  mb-[4px]"
              style={{
                fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
              }}
            >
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
            <p
              className=" font-[500] mt-[12px] mb-2 text-[#8A8A8A]"
              style={{
                fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
              }}
            >
              Description :
            </p>
          )}
          {renderIfNotEmpty(
            projects[index]?.description?.html,
            <p
              className=" font-[400]  text-[#8A8A8A] ql-editor"
              dangerouslySetInnerHTML={{ __html: project?.description?.html }}
              style={{
                padding: 0,
                fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default ProjectsSection;
