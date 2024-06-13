import { useCallback } from 'react';
import { toast } from 'react-toastify';
import Toast from '../components/Toast';

interface ToastProps {
  error?: Error | string;
  title: string;
  status: 'success' | 'error' | 'info' | 'warning';
  content?: string;
}
const useToast = () => {
  const run = useCallback(({ error, status, title, content }: ToastProps) => {
    const message = () => {
      if (error && typeof error === 'string') return error;
      if (error && error instanceof Error) return error.message;

      if (!error && content) return content;
    };

    toast((props) => (
      <Toast
        toast_props={props}
        status={status}
        title={title}
        content={message()}
      />
    ));
  }, []);

  return run;
};

export default useToast;
