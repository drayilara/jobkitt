import { XS_BREAKPOINT } from "@/app/lib/constants";
import { useMediaQuery } from "usehooks-ts";

const useIsXs = () => {
  const isXs = useMediaQuery(`(max-width: ${XS_BREAKPOINT}px)`);
  return isXs;
};

export default useIsXs;
