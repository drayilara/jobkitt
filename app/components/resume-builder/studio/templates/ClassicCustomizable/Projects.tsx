import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const Projects = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const projects = getValues("projects");
  return (
    <div className="section  font-['Palatino']">
      {renderIfNotEmpty(
        projects[0]?.title,
        <h2 className="text-base font-bold leading-normal text-jkitt-dark-500 mb-2 tracking-wider w-[92px] h-6 border-b-2 border-jkitt-dark-500 fex items-start">
          PROJECTS
        </h2>
      )}

      <div className="grid grid-cols-2 justify-between gap-4">
        {projects.map((project, index) => (
          <div
            key={`${project.title}-${index}`}
            className="flex flex-col gap-1"
          >
            <h3 className="font-[600] text-[14px] text-jkitt-dark-500">
              {project.title}
            </h3>
            {renderIfNotEmpty(
              projects[index]?.startDate,
              <p className="text-[#8A8A8A] text-[12px] font-[500] ">
                {`${project.startDate} - ${project.endDate}`}
              </p>
            )}
            {renderIfNotEmpty(
              projects[index]?.tools,
              <div className="flex items-start gap-[12px] font-[500] text-[12px] ">
                <span className=" text-[#8A8A8A]">Tools Used:</span>{" "}
                <span className="text-jkitt-dark-400">{project.tools}</span>
              </div>
            )}
            {renderIfNotEmpty(
              projects[index]?.url,
              <div className="flex items-start gap-[12px] font-[500] text-[12px]">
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
              <p className="text-[12px] font-[500] mt-2 text-[#8A8A8A]">
                Description :
              </p>
            )}
            {renderIfNotEmpty(
              projects[index]?.description?.html,
              <p
                className="text-[12px] font-[400] leading-[18px]  text-[#8A8A8A] ql-editor"
                dangerouslySetInnerHTML={{
                  __html: project.description?.html,
                }}
                style={{ padding: 0 }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
