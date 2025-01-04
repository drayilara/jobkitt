import DownloadPDFResume from "@/app/components/resume-builder/studio/DownloadPDFResume";


const DownloadSection = ({resume}) => {
  return (
    <div className="flex items-center space-x-[12px]">
      <DownloadPDFResume resume={resume}/>
    </div>
  );
};

export default DownloadSection;


