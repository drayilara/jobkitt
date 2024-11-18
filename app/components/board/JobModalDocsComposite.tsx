import DocumentUpload from "@/app/components/board/DocumentUpload"
import EmptyFolderIcon from "@/app/components/icons/EmptyFolder";

const JobModalDocumentComposite = () => {
  
const handleFileUpload = (files) => {
  console.log("Uploaded files:", files);
};

  return (
    <DocumentUpload 
    headingText="Upload Your Document"                
    subText={
        <>
            <p className="m-0">Drag and drop or click to select a file.</p>
            <p className="m-0">We currently support only .pdf, .doc, .docx.</p>
        </>
    }
    onFileUpload={handleFileUpload}
    icon={<EmptyFolderIcon />}
/>

  );
};

export default JobModalDocumentComposite;


