import { useState } from "react";
import Button from "@/app/components/shared/Button";
import toast from "react-hot-toast";
import useUser from "@/app/hooks/useUser";
import { useGlobalContext } from "@/app/context/GlobalContext";
import generateHtml from "@/app/lib/generateHtml";
import generateAndDownloadPdf from "@/app/lib/generateAndDownloadPdf";
import useAccess from "@/app/hooks/useAccess";
import useIsMobile from "@/app/hooks/useIsMobile";
import { trackResumeDownload } from "@/app/lib/db";
import TabButton from "./mobile/TabButton";
import LoadingIcon from "../../icons/LoadingIcon";
import { FaDownload } from "react-icons/fa6";

const DownloadPDFResumeButton = ({ resume = "" }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const { setOpenPricingModal } = useGlobalContext();
  const { canAccess } = useAccess();

  const mobile = useIsMobile();

  const handleDownload = async () => {
    console.log("clicked download button ");
    try {
      await trackResumeDownload(user?.uid);
      // if (!canAccess) {
      //   console.log("called modal....");
      //   setOpenPricingModal(true);
      //   return;
      // }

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
    <div className="flex max-[1300px]:justify-center">
      {!mobile ? (
        <Button
          colorScheme={"primary"}
          onClick={handleDownload}
          disabled={loading}
          loading={loading}
          paddingY={"py-[8px]"}
          font={"text-[14px]"}
          loadingColor={"text-white"}
        >
          {loading ? "Generating PDF" : "Download PDF"}
        </Button>
      ) : (
        <TabButton
          colorScheme={"light"}
          iconPath={
            loading ? (
              <LoadingIcon
                textColor={"text-jkitt-purple-500"}
                dimension="h-5 w-5"
              />
            ) : (
              <FaDownload />
            )
          }
          onClick={handleDownload}
          children={loading ? "Generating" : "Download"}
          loading={loading}
        />
      )}
    </div>
  );
};

export default DownloadPDFResumeButton;
