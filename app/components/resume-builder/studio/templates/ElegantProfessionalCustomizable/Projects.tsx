import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
  renderText,
} from "../ModularFunc";
import SectionHeader from "./SectionHeader";

const Project = ({ config }) => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();

  const projects = getValues("projects");
  return renderHeading(
    projects[0],
    <div
      className={`section border-b ${config.dividerColor} ${config.background} mt-8 pb-4 relative`}
    >
      <SectionHeader title="PROJECTS" config={config} />
      <div className="space-y-4">
        {projects.map((project, index) => (
          <div
            key={`${project.projectTitle}-${index}`}
            className={`${config.textColor} space-y-1 relative`}
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            }}
          >
            <MoveButton
              index={index}
              config={config.textColor}
              setValue={setValue}
              fieldArrayName="projects"
              fieldArray={projects}
              direction="up"
            />
            <MoveButton
              index={index}
              config={config.textColor}
              setValue={setValue}
              fieldArrayName="projects"
              fieldArray={projects}
              direction="down"
            />
            <div className="flex justify-between">
              {renderIfNotEmpty(
                project.projectTitle,
                <h3
                  className={`${config.textColor} font-semibold`}
                  style={{
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "bodyText"
                    ),
                  }}
                >
                  {project.projectTitle}
                </h3>
              )}
              {renderIfNotEmpty(
                project.startDate || project.endDate,
                <p className={`${config.textColor} font-semibold`}>
                  {project.startDate} {project.startDate && project.endDate ? "-":""} {project.endDate}
                </p>
              )}
            </div>
            {renderIfNotEmpty(
              projects[index]?.toolsUsed,
              <div className="flex items-start gap-[12px] font-[500]  ">
                <span>Tools Used:</span> <span>{project.toolsUsed}</span>
              </div>
            )}
            {renderIfNotEmpty(
              projects[index]?.url,
              <div className="flex items-start gap-[12px] font-[500] ">
                <span>URL:</span>{" "}
                <a
                  href={project.url}
                  className={`underline font-semibold`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.url}
                </a>
              </div>
            )}
            {renderIfNotEmpty(
              projects[index]?.description?.html,
              <div
                className={` ${config.textColor} list-disc list-inside ql-editor template-quill`}
                dangerouslySetInnerHTML={{
                  __html:
                    project.description?.html ||
                    project.description?.text ||
                    "",
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Project;
