const CancelIcon = () => (
  <svg
    className="cursor-pointer"
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M20.5 20.5L11.5 11.5M20.5 11.5L11.5 20.5"
      stroke="#B5B3BE"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

export default CancelIcon;

export const GreyCancelIcon = () => (
  <svg
    width="33"
    height="32"
    viewBox="0 0 33 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="0.5" width="32" height="32" rx="16" fill="#B5B3BE" />
    <path
      d="M21 20.5L12 11.5M21 11.5L12 20.5"
      stroke="#F9FAFB"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);
