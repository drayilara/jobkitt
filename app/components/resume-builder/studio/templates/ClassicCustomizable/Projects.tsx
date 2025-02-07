import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";
import SectionHeader from "./SectionHeader";

const Projects = ({ config }) => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();
  const projects = getValues("projects");
  return renderHeading(
    projects[0],
    <div className={`section  ${config.background} mt-6 relative`}>
      <SectionHeader title="PROJECTS" config={config} />
      <div className="grid grid-cols-2 justify-between gap-4">
        {projects.map((project, index) => (
          <div
            key={`${project.projectTitle}-${index}`}
            className="flex flex-col gap-1 relative"
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            }}
          >
            {index === 0 && (
              <MoveButton
                index={index}
                config={config.paragraphText}
                setValue={setValue}
                fieldArrayName="projects"
                fieldArray={projects}
                direction="down"
                additionalStyles="right-[44px]"
              />
            )}
            {index > 0 && (
              <MoveButton
                index={index}
                config={config.paragraphText}
                setValue={setValue}
                fieldArrayName="projects"
                fieldArray={projects}
                direction="up"
              />
            )}

            <h3
              className="font-[600] text-[#11092d]"
              style={{
                fontSize: calculateFontSize(toolbarProps.fontSize, "bodyText"),
              }}
            >
              {project.projectTitle}
            </h3>
            {renderIfNotEmpty(
              project.startDate || project.endDate,
              <p className={`${config.paragraphText}  font-[500] `}>
                {project.startDate} {project.startDate && project.endDate ? "-":""} {project.endDate}
              </p>
            )}
            {renderIfNotEmpty(
              projects[index]?.toolsUsed,
              <div className="flex items-start gap-[12px] font-[500]  ">
                <span className={`${config.paragraphText}`}>Tools Used:</span>{" "}
                <span className="text-[#413a57]">{project.toolsUsed}</span>
              </div>
            )}
            {renderIfNotEmpty(
              projects[index]?.url,
              <div className="flex items-start gap-[12px] font-[500] ">
                <span className={`${config.paragraphText}`}>URL:</span>{" "}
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
              <p className={` font-[500] mt-2 ${config.paragraphText}`}>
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
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
