import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";

const Projects = ({
  config = {
    headlineText: "text-[#8A8A8A]",
    paragraphText: "text-[#928e9e]",
    textHex: "#928e9e",
    border: "border-[#928e9e]",
    headlineBorderBottom: "border-[#11092d]",
    wavy: false,
    squareBg: "bg-[#ebeef2]",
  },
}) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const projects = getValues("projects");
  return renderHeading(
    projects[0],
    <div className="section  ">
      <h2
        className={` font-bold  text-[#11092d] mb-2 tracking-wider inline-block ${
          config.wavy
            ? "relative border-wavy"
            : `leading-[1.4] border-b-2 ${config.headlineBorderBottom}`
        }`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        PROJECTS
      </h2>
      <div className="grid grid-cols-2 justify-between gap-4">
        {projects.map((project, index) => (
          <div
            key={`${project.projectTitle}-${index}`}
            className="flex flex-col gap-1"
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            }}
          >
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
                {`${project.startDate} - ${project.endDate}`}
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
