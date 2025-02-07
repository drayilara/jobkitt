import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import React from "react";
import {
  calculateFontSize,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";

const ProjectsSection = () => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();
  const projects = getValues("projects");

  return (
    <div className="">
      {renderHeading(
        projects[0],
        <h2
          className=" font-[600] text-[#11092d] mb-[16px]"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          PROJECTS
        </h2>
      )}

      {projects.map((project, index) => (
        <div key={index} className="mb-8 last:mb-0 relative">
          <MoveButton
            index={index}
            config={"text-[#11092d]"}
            setValue={setValue}
            fieldArrayName="projects"
            fieldArray={projects}
            direction="up"
            additionalUpStyles="left-[-23px]"
          />
          <MoveButton
            index={index}
            config={"text-[#11092d]"}
            setValue={setValue}
            fieldArrayName="projects"
            fieldArray={projects}
            direction="down"
          />
          <div className="flex justify-between items-start mb-[12px]">
            <h3
              className="font-[600]  text-[#11092d]"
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
                {project.startDate} {project.startDate && project.endDate ? "-":""} {project.endDate}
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
              <span className="text-[#413a57]">{project.toolsUsed}</span>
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
                className="text-[#413a57]"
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
            <div
              className=" font-[400]  text-[#8A8A8A] ql-editor template-quill"
              dangerouslySetInnerHTML={{
                __html:
                  project.description?.html || project?.description?.text || "",
              }}
              style={{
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
