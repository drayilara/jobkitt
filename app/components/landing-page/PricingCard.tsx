import Button from "@/app/components/landing-page/LandingPageButton"

const PricingCard = ({
  title,
  price,
  description,
  features,
  buttonText,
  isHighlighted,
  onButtonClick,
}) => {
  return (
    <div
      className={`p-[40px] rounded-[32px] w-[382px] max-[382px] ${
        isHighlighted
          ? "bg-[#141415] text-jkitt-purple-50"
          : "bg-[#F5F5F7] text-jkitt-dark-400"
      }`}
    >
      {/* Title */}
      <h3 className="text-[16px] font-[500]">{title}</h3>

      {/* Price */}
      <p className="text-[32px] font-[600] my-1">{price}</p>

      {/* Description */}
      <p
        className={`text-[12px] font-[500] ${
          isHighlighted ? "text-jkitt-purple-50" : "text-jkitt-purple-500"
        }`}
      >
        {description}
      </p>

      <hr className={`my-[24px] ${
          isHighlighted ? "border-white opacity-10" : "border-[#323232] opacity-10"
        }`}/>

      {/* Features */}
      <ul className="space-y-[17px] mb-[64px]">
        {features.map((feature, index) => (
          <li key={index} className="flex space-x-[9px]">
            <CheckmarkIcon />
            <span className="text-[12px] font-[400]">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Button */}
      <Button colorScheme="primary" py="12px" onClick={onButtonClick}>Get Started</Button>
    </div>
  );
};

export default PricingCard;

const CheckmarkIcon = () => {
  return (
      <svg
      className="mt-1"
      xmlns="http://www.w3.org/2000/svg"
      width="23"
      height="14"
      viewBox="0 0 18 14"
      fill="none"
    >
      <path
        d="M17 1.5L6 12.5L1 7.5"
        stroke="#6B41F6"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

