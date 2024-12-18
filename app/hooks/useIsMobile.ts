import { MOBILE_BREAKPOINT } from "@/app/lib/constants";
import { useMediaQuery } from 'usehooks-ts';

const useIsMobile = () => {
  const isMobile = useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT}px)`);
  return isMobile;
};

export default useIsMobile;
