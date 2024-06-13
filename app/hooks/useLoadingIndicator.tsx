import { useCallback } from 'react';
import GenericLoadingIndicator from '../components/GenericLoadingIndicator';
import { toast } from 'react-toastify';

const useLoadingIndicator = () => {
  const run = useCallback((content?: string) => {
    toast(<GenericLoadingIndicator content={content} />, {
      containerId: 'loading_indicator',
    });
  }, []);

  return run;
};

export default useLoadingIndicator;
