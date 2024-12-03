const EllipsisButton = ({ className = "", square = false }) => {
  return (
    <button
      className={`flex items-center justify-center rounded-[12px] ${
        square ? "w-[32px] h-[32px]" : "w-[60px] h-[40px]"
      } bg-jkitt-neutral-600 border-[1.5px] border-jkitt-neutral-600 ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
      >
        <path
          d="M12.75 9C12.75 9.41421 13.0858 9.75 13.5 9.75C13.9142 9.75 14.25 9.41421 14.25 9C14.25 8.58579 13.9142 8.25 13.5 8.25C13.0858 8.25 12.75 8.58579 12.75 9Z"
          stroke="#928E9E"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M8.25 9C8.25 9.41421 8.58579 9.75 9 9.75C9.41421 9.75 9.75 9.41421 9.75 9C9.75 8.58579 9.41421 8.25 9 8.25C8.58579 8.25 8.25 8.58579 8.25 9Z"
          stroke="#928E9E"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M3.75 9C3.75 9.41421 4.08579 9.75 4.5 9.75C4.91421 9.75 5.25 9.41421 5.25 9C5.25 8.58579 4.91421 8.25 4.5 8.25C4.08579 8.25 3.75 8.58579 3.75 9Z"
          stroke="#928E9E"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  );
};

export default EllipsisButton;

export const EllipsisWithoutBorder = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="19"
      viewBox="0 0 18 19"
      fill="none"
      className="cursor-pointer"
    >
      <path
        d="M12.75 9.5C12.75 9.91421 13.0858 10.25 13.5 10.25C13.9142 10.25 14.25 9.91421 14.25 9.5C14.25 9.08579 13.9142 8.75 13.5 8.75C13.0858 8.75 12.75 9.08579 12.75 9.5Z"
        stroke="#928E9E"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M8.25 9.5C8.25 9.91421 8.58579 10.25 9 10.25C9.41421 10.25 9.75 9.91421 9.75 9.5C9.75 9.08579 9.41421 8.75 9 8.75C8.58579 8.75 8.25 9.08579 8.25 9.5Z"
        stroke="#928E9E"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M3.75 9.5C3.75 9.91421 4.08579 10.25 4.5 10.25C4.91421 10.25 5.25 9.91421 5.25 9.5C5.25 9.08579 4.91421 8.75 4.5 8.75C4.08579 8.75 3.75 9.08579 3.75 9.5Z"
        stroke="#928E9E"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
