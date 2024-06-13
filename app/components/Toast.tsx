import React, { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

type status = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  title?: string;
  content: string | ReactNode;
  status: status;
  class_name?: string;
  icon?: ReactNode | string;
  toast_props: any;
}

// TODO: Update based on styles from design theme.
const classes_by_status = {
  success: {
    title: `text-black`,
    content: `text-black`,
    body: `bg-green-300`,
  },
  error: {
    title: `text-black`,
    content: `text-black`,
    body: `bg-red-300`,
  },
  warning: {
    title: `text-black`,
    content: `text-black`,
    body: `bg-yellow-300`,
  },
  info: {
    title: `text-black`,
    content: `text-black`,
    body: `bg-blue-300`,
  },
};

const Toast = ({
  content,
  toast_props,
  title,
  status,
  class_name,
  icon,
}: ToastProps) => {
  // Generic across all toast.
  const default_title_classes = ``;
  const default_content_classes = `text-xs`;
  const default_body_classes = `h-full p-4`;

  return (
    <div
      className={twMerge(
        default_body_classes,
        classes_by_status[status].body,
        class_name
      )}
    >
      <article className="grid grid-cols-[2rem_1fr_2rem] gap-2 items-start">
        {/* TODO: add icons accordingly*/}
        <figure>
          {!icon && status === 'error' && '❌'}
          {!icon && status === 'success' && '✅'}
          {!icon && status === 'info' && 'ℹ️'}
          {!icon && status === 'warning' && '⚠️'}
          {icon && icon}
        </figure>

        <div>
          <h3
            className={twMerge(
              default_title_classes,
              classes_by_status[status].title
            )}
          >
            {title}
          </h3>

          <p
            className={twMerge(
              default_content_classes,
              classes_by_status[status].content
            )}
          >
            {content}
          </p>
        </div>

        <button
          type="button"
          onClick={toast_props.closeToast}
          className="text-sm"
        >
          {/* TODO: Add icon for close button */} ❌
        </button>
      </article>
    </div>
  );
};

export default Toast;
