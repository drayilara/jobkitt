import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";

const Project = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const projects = getValues("projects");
  return renderHeading(
    projects[0],
    <div className="section  ">
      <h2
        className={` font-bold  ${config.heading} mb-2 tracking-wider `}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        PROJECTS
      </h2>
      <div className="flex flex-col gap-4">
        {projects.map((project, index) => (
          <div
            key={`${project.projectTitle}-${index}`}
            className="flex flex-col gap-1"
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            }}
          >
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
                  {`${project.startDate} - ${project.endDate}`}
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
