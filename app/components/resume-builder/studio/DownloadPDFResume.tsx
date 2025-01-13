import { useState } from "react";
import ReactDOMServer from "react-dom/server";
import Button from "@/app/components/shared/Button";
import toast from "react-hot-toast";
import useUser from "@/app/hooks/useUser";
import { useGlobalContext } from "@/app/context/GlobalContext";
import generateHtml from "@/app/lib/generateHtml";
import generateAndDownloadPdf from "@/app/lib/generateAndDownloadPdf";
import useAccess from "@/app/hooks/useAccess";
import useIsMobile from "@/app/hooks/useIsMobile";
import { trackResumeDownload } from "@/app/lib/db";

const DownloadPDFResumeButton = ({ resume = "" }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const { setOpenPricingModal } = useGlobalContext();
  const { canAccess } = useAccess();

  const mobile=useIsMobile()

  const handleDownload = async () => {
    console.log("clicked download button ");
    try {
      await trackResumeDownload(user?.uid)
      if (!canAccess) {
        console.log("called modal....")
        setOpenPricingModal(true);
        return;
      }

      setLoading(true);

      const fullHtmlContent = generateHtml();

      await generateAndDownloadPdf(fullHtmlContent, "resume.pdf");
    } catch (error) {
      console.error("Error downloading PDF:", error);
      toast("An error occured downloading your resume.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button colorScheme={mobile ?'mobile-light' : 'primary'}  onClick={handleDownload} disabled={loading} loading={loading}  paddingY={mobile ? 'py-[4px] rounded-[8px] text-[12px]':'py-[8px]'} font={mobile ? 'text-[12px]':'text-[14px]'} loadingColor={mobile ? 'text-jkitt-purple-500' : 'text-white'}>
      {loading ? 'Generating PDF' : 'Download PDF'}
    </Button>
  );
};

export default DownloadPDFResumeButton;
