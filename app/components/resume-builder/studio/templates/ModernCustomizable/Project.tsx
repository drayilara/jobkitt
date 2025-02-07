import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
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
    <div className={`section  ${config.background} mt-8 relative`}>
      <SectionHeader title="PROJECTS" config={config} />
      <div className="flex flex-col gap-4">
        {projects.map((project, index) => (
          <div
            key={`${project.projectTitle}-${index}`}
            className="flex flex-col gap-1 relative"
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            }}
          >
            <MoveButton
              index={index}
              config={config.paragraphText}
              setValue={setValue}
              fieldArrayName="projects"
              fieldArray={projects}
              direction="up"
            />
            <MoveButton
              index={index}
              config={config.paragraphText}
              setValue={setValue}
              fieldArrayName="projects"
              fieldArray={projects}
              direction="down"
            />
            <div className="flex justify-between">
              <h3
                className={`font-bold ${config.heading}`}
                style={{
                  fontSize: calculateFontSize(
                    toolbarProps.fontSize,
                    "bodyText"
                  ),
                }}
              >
                {project.projectTitle}
              </h3>
              {renderIfNotEmpty(
                project.startDate || project.endDate,
                <p className={`${config.lightText}   `}>
                  {project.startDate} {project.startDate && project.endDate ? "-":""} {project.endDate}
                </p>
              )}
            </div>

            {renderIfNotEmpty(
              projects[index]?.description?.html,
              <p className={` font-[500] mt-2 ${config.boldText}`}>
                Description :
              </p>
            )}
            {renderIfNotEmpty(
              projects[index]?.description?.html,
              <div
                className={` font-[400]  ${config.paragraphText} ql-editor template-quill`}
                dangerouslySetInnerHTML={{
                  __html:
                    project.description?.html ||
                    project.description?.text ||
                    "",
                }}
              />
            )}

            {renderIfNotEmpty(
              projects[index]?.toolsUsed,
              <div className="flex items-start gap-[12px] font-[500]  ">
                <span className={`${config.paragraphText}`}>Tools Used:</span>{" "}
                <span className={`${config.boldText}`}>
                  {project.toolsUsed}
                </span>
              </div>
            )}
            {renderIfNotEmpty(
              projects[index]?.url,
              <div className="flex items-start gap-[12px] font-[500] ">
                <span className={`${config.paragraphText}`}>URL:</span>{" "}
                <a
                  href={project.url}
                  className={`${config.boldText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.url}
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Project;
