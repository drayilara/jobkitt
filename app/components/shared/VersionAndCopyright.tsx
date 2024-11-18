import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="flex justify-center items-center text-[10px] text-jkitt-dark-100 font-[500] mt-[24px]">
      <p className="text-gray-400 text-sm">&copy; {currentYear} Jobkitt.com v1.0</p>
    </div>
  );
};

export default Footer;
