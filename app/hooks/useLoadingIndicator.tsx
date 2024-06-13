import { useCallback, useRef } from 'react';
import GenericLoadingIndicator from '../components/GenericLoadingIndicator';
import { toast } from 'react-toastify';

const useLoadingIndicator = () => {
  const toastId = useRef(null);

  const notify = useCallback((content?: string) => {
    toastId.current = toast(<GenericLoadingIndicator content={content} />, {
      containerId: 'loading_indicator',
    });
  }, []);

  const dismiss = () => {
    toast.dismiss(toastId.current);
  };

  return { notify, dismiss };
};

export default useLoadingIndicator;
