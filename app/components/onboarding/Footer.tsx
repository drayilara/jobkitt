import React from "react";
import Link from "next/link";

const legal = [
  { id: 1, label: "Privacy policy", path: "#" },
  { id: 2, label: "Terms of use", path: "#" },
];

const Footer = () => {
  return (
    <footer className="flex text-[12px] text-[#928E9E] gap-[48px] py-[24px]">
      <em className="not-italic">Jobkitt &copy; 2024</em>
      <ul className="flex gap-[48px]">
        {legal.map((item) => (
          <li key={item.id}>
            <Link href={item.path} className="underline">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
};

export default Footer;
