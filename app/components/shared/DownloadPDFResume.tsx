import { useState } from 'react';
import ReactDOMServer from 'react-dom/server';
import Button from "@/app/components/shared/Button"
import toast from 'react-hot-toast';
import useIsMobile from '@/app/hooks/useIsMobile';
import { FaFileDownload } from 'react-icons/fa';

import useUser from "@/app/hooks/useUser"
import {useGlobalContext} from "@/app/context/GlobalContext";
import generateHtml from "@/app/lib/generateHtml"
import generateAndDownloadPdf from "@/app/lib/generateAndDownloadPdf"

const DownloadPDFResumeButton = ({ resume = "" }) => {
  const [loading, setLoading] = useState(false);
  const {user} = useUser()
  const {setOpenPricingModal} = useGlobalContext();

  console.log("User: ", user)

  const handleDownload = async () => {
    console.log("clicked download button ")
    try {
      if(!user?.isPremiumUser) {
        setOpenPricingModal(true)
        return;
      }

      setLoading(true);

      const fullHtmlContent = generateHtml();

      await generateAndDownloadPdf(fullHtmlContent, "resume.pdf");
    } catch (error) {
      console.error('Error downloading PDF:', error);
      toast("An error occured downloading your resume.")
    } finally {
      setLoading(false);
    }
  };
const mobile=useIsMobile()
  return (
    <Button colorScheme={mobile ?'mobile-light' : 'primary'} iconPath={mobile ? <FaFileDownload />:''} onClick={handleDownload} disabled={loading} loading={loading}  paddingY={mobile ? 'py-[4px] rounded-[8px] text-[12px]':'py-[8px]'} font={mobile ? 'text-[12px]':'text-[14px]'}>
      {loading ? 'Generating PDF' : 'Download PDF'}
    </Button>
  );
};


export default DownloadPDFResumeButton
